/* Mapa conceptual: explorar (tocar un concepto) y completar (reponer los conceptos borrados).
   Dos dibujos: en árbol, que se acomoda al celular, y a mano con flechas (Sección 050 y EM.010). */
const NW = 168,
  NH = 42,
  HUECOS = 7;
function bordeNodo(a, b) {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    k = Math.min(dx ? NW / 2 / Math.abs(dx) : Infinity, dy ? NH / 2 / Math.abs(dy) : Infinity);
  return [a.x + dx * k, a.y + dy * k];
}
function svgMapa(m, huecos) {
  const nodo = id => m.nodos.find(n => n.id === id);
  const lineas = m.lazos.map(([a, b, t]) => {
    const A = nodo(a),
      B = nodo(b),
      [x1, y1] = bordeNodo(A, B),
      [x2, y2] = bordeNodo(B, A);
    return `<g data-lazo="${a} ${b}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#flecha)"/><text class="rel" x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 4}">${esc(t)}</text></g>`;
  });
  const nodos = m.nodos.map(n => {
    const h = huecos.has(n.id);
    return `<g class="nodo g-${n.g}${h ? " hueco" : ""}" data-nodo="${n.id}" tabindex="0" role="button" aria-label="${h ? "Concepto por completar" : esc(n.t)}"><rect x="${n.x - NW / 2}" y="${n.y - NH / 2}" width="${NW}" height="${NH}" rx="8"/><text class="tn" x="${n.x}" y="${n.y}">${h ? "?" : esc(n.t)}</text></g>`;
  });
  return `<div class="mapa"><svg viewBox="0 0 1070 660" role="group" aria-label="Mapa conceptual"><defs><marker id="flecha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--muted)"/></marker></defs>${lineas.join("")}${nodos.join("")}</svg></div>`;
}
// Árbol: la raíz arriba, una columna por rama y sus hojas debajo; la relación va escrita sobre cada una
function arbolMapa(m, huecos) {
  const rel = id => m.lazos.find(l => l[1] === id)?.[2] || "",
    hijos = id => m.lazos.filter(l => l[0] === id).map(l => m.nodos.find(n => n.id === l[1]));
  const nodo = n => {
    const h = huecos.has(n.id);
    return `<button type="button" class="nodo-a ${n.g}${h ? " hueco" : ""}" data-nodo="${n.id}"${h ? ' aria-label="Concepto por completar"' : ' aria-expanded="false"'}><span class="tn">${h ? "?" : esc(n.t)}</span></button><div class="glosa" hidden></div>`;
  };
  const r = m.nodos[0];
  return `<div class="arbol-mapa"><div class="raiz-a">${nodo(r)}</div><div class="ramas">${hijos(r.id)
    .map(
      b =>
        `<section><em>${esc(rel(b.id))}</em>${nodo(b)}<ul>${hijos(b.id)
          .map(h => `<li><em>${esc(rel(h.id))}</em>${nodo(h)}</li>`)
          .join("")}</ul></section>`
    )
    .join("")}</div></div>`;
}
function verMapa(v, s, modo) {
  const m = s.mapa,
    completar = modo === "completar",
    posibles = m.arbol ? m.nodos.slice(1) : m.nodos,
    huecos = new Set(
      completar
        ? mezclar(posibles)
            .slice(0, Math.min(HUECOS, Math.ceil(posibles.length * 0.6)))
            .map(n => n.id)
        : []
    ),
    total = huecos.size;
  let fichas = mezclar(m.nodos.filter(n => huecos.has(n.id))),
    ficha = null,
    errores = 0;
  const nodoDe = id => m.nodos.find(n => n.id === id);
  v.innerHTML = `<div class="marco"><span class="rotulo">${esc(s.rotulo)}</span><h1 class="tras-rotulo">Mapa conceptual</h1><p class="bajada">${
    completar
      ? "Elige un concepto y tócalo en el hueco donde va."
      : "Toca un concepto para ver qué significa y qué regla lo dice."
  }</p><div class="fila modos"><div class="filtro"><a href="#m/${s.id}"${completar ? "" : ' aria-current="page"'}>Explorar</a><a href="#m/${s.id}/completar"${completar ? ' aria-current="page"' : ""}>Completar</a></div>${completar ? '<button class="btn" id="otro">Otro intento</button>' : ""}${
    m.arbol
      ? ""
      : `<span class="fila leyenda suave">${Object.entries(m.grupos)
          .map(([k, t]) => `<span style="--c:var(--g-${k})">${esc(t)}</span>`)
          .join("")}</span>`
  }</div>${completar ? '<div id="fichas" class="fichas"></div>' : ""}${m.arbol ? arbolMapa(m, huecos) : svgMapa(m, huecos)}<div class="detalle" id="detalle" aria-live="polite"${m.arbol && !completar ? " hidden" : ""}>${
    completar ? `Quedan ${total} conceptos.` : `Empieza por «${esc(m.nodos[0].t)}» y sigue las flechas.`
  }</div></div>`;
  if (completar) $("#otro").onclick = () => verMapa(v, s, modo);
  const det = $("#detalle");
  const pintaFichas = () => {
    if (completar)
      $("#fichas").innerHTML = fichas
        .map(
          n =>
            `<button type="button" class="btn" data-ficha="${n.id}" aria-pressed="${n.id === ficha}">${esc(n.t)}</button>`
        )
        .join("");
  };
  pintaFichas();
  if (completar)
    $("#fichas").onclick = e => {
      const b = e.target.closest("[data-ficha]");
      if (!b) return;
      ficha = b.dataset.ficha;
      pintaFichas();
      det.textContent = "Ahora toca el hueco donde va.";
    };
  const glosa = n => `<p>${esc(n.d)} ${n.r.map(cita).join(", ")}</p>`,
    detalle = n => {
      const t = id => esc(nodoDe(id).t),
        l = m.lazos.filter(([a, b]) => a === n.id || b === n.id);
      det.innerHTML = `<h2>${esc(n.t)}</h2>${glosa(n)}${
        completar ? "" : `<ul>${l.map(([a, b, x]) => `<li>${t(a)} <em>${esc(x)}</em> ${t(b)}</li>`).join("")}</ul>`
      }`;
    };
  const poner = (g, n) => {
    if (!ficha) return void (det.textContent = "Primero elige un concepto de la lista de arriba.");
    // Dos conceptos con el mismo nombre valen en cualquiera de sus huecos
    if (nodoDe(ficha).t !== n.t) {
      errores++;
      det.textContent = m.arbol
        ? "Ahí no va. Lee la relación escrita sobre ese hueco."
        : "Ahí no va. Lee las flechas que entran y salen de ese hueco.";
      g.classList.remove("tiembla");
      void g.getBoundingClientRect();
      g.classList.add("tiembla");
      return;
    }
    huecos.delete(n.id);
    fichas = fichas.filter(f => f.id !== ficha);
    ficha = null;
    g.classList.remove("hueco");
    g.classList.add("puesto");
    g.setAttribute("aria-label", n.t);
    $(".tn", g).textContent = n.t;
    pintaFichas();
    detalle(n);
    if (!fichas.length) Almacen.marcar(s.id + "-mapa", Math.round((100 * total) / (total + errores)));
    det.insertAdjacentHTML(
      "afterbegin",
      `<strong>${fichas.length ? `Correcto. Queda${fichas.length === 1 ? "" : "n"} ${fichas.length}.` : `Mapa completo${errores ? `, con ${errores} error${errores === 1 ? "" : "es"}` : " y sin errores"}.`}</strong>`
    );
    if (!fichas.length) det.scrollIntoView({ block: "nearest" });
  };
  const tocar = g => {
    const n = nodoDe(g.dataset.nodo);
    if (huecos.has(n.id)) return poner(g, n);
    if (m.arbol) {
      if (completar) return detalle(n);
      // En el árbol la explicación se abre debajo del concepto
      const c = g.nextElementSibling,
        abrir = c.hidden;
      c.hidden = !abrir;
      g.setAttribute("aria-expanded", abrir);
      if (abrir) c.innerHTML = glosa(n);
      return;
    }
    $$(".nodo", v).forEach(x => x.classList.toggle("sel", x === g));
    if (!completar) {
      const cerca = new Set([n.id]);
      $$("[data-lazo]", v).forEach(x => {
        const p = x.dataset.lazo.split(" "),
          si = p.includes(n.id);
        x.classList.toggle("apagado", !si);
        if (si) p.forEach(i => cerca.add(i));
      });
      $$(".nodo", v).forEach(x => x.classList.toggle("apagado", !cerca.has(x.dataset.nodo)));
    }
    detalle(n);
    det.scrollIntoView({ block: "nearest" });
  };
  const dib = $(".mapa svg,.arbol-mapa", v);
  dib.onclick = e => {
    const g = e.target.closest("[data-nodo]");
    if (g) tocar(g);
    else if (!m.arbol) $$(".apagado,.nodo.sel", v).forEach(x => x.classList.remove("apagado", "sel"));
  };
  if (!m.arbol)
    dib.onkeydown = e => {
      const g = e.target.closest("[data-nodo]");
      if (g && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        tocar(g);
      }
    };
}
