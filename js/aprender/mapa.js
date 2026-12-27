/* Mapa conceptual: explorar (tocar un concepto) y completar (reponer los conceptos borrados) */
const NW = 168,
  NH = 42;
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
    const h = huecos?.has(n.id);
    return `<g class="nodo g-${n.g}${h ? " hueco" : ""}" data-nodo="${n.id}" tabindex="0" role="button" aria-label="${h ? "Concepto por completar" : esc(n.t)}"><rect x="${n.x - NW / 2}" y="${n.y - NH / 2}" width="${NW}" height="${NH}" rx="8"/><text x="${n.x}" y="${n.y}">${h ? "?" : esc(n.t)}</text></g>`;
  });
  return `<svg viewBox="0 0 1070 660" role="group" aria-label="Mapa conceptual"><defs><marker id="flecha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--muted)"/></marker></defs>${lineas.join("")}${nodos.join("")}</svg>`;
}
function verMapa(v, s, modo) {
  const m = s.mapa,
    completar = modo === "completar",
    huecos = new Set(
      completar
        ? mezclar(m.nodos)
            .slice(0, 7)
            .map(n => n.id)
        : []
    );
  let fichas = mezclar(m.nodos.filter(n => huecos.has(n.id))),
    ficha = null,
    errores = 0;
  v.innerHTML = `<div class="ancho">${cabeceraSeccion(s, "mapa")}<p class="suave">${
    completar
      ? "Elige un concepto y tócalo en el hueco donde va. Guíate por las flechas."
      : "Toca un concepto para ver qué significa y con qué se relaciona."
  }</p><div class="fila"><a class="btn" href="#m/${s.id}"${completar ? "" : ' aria-current="page"'}>Explorar</a><button class="btn" id="completar">${completar ? "Otro intento" : "Completar el mapa"}</button>
    <span class="fila leyenda suave">${Object.entries(m.grupos)
      .map(([k, t]) => `<span style="--c:var(--g-${k})">${esc(t)}</span>`)
      .join("")}</span></div>
    <div id="fichas" class="fichas"></div><div class="mapa">${svgMapa(m, huecos)}</div><div class="panel detalle" id="detalle" aria-live="polite">${
      completar ? "Quedan 7 conceptos." : "Empieza por «Carga conectada» y sigue las flechas."
    }</div></div>`;
  $("#completar").onclick = () => (completar ? verMapa(v, s, modo) : ir(`m/${s.id}/completar`));
  const pintaFichas = () => {
    $("#fichas").innerHTML = fichas
      .map(n => `<button class="btn" data-ficha="${n.id}" aria-pressed="${n.id === ficha}">${esc(n.t)}</button>`)
      .join("");
  };
  pintaFichas();
  $("#fichas").onclick = e => {
    const b = e.target.closest("[data-ficha]");
    if (!b) return;
    ficha = b.dataset.ficha;
    pintaFichas();
  };
  const detalle = n => {
    const t = id => esc(m.nodos.find(x => x.id === id).t),
      l = m.lazos.filter(([a, b]) => a === n.id || b === n.id);
    $("#detalle").innerHTML = `<h2 style="margin-top:0">${esc(n.t)}</h2><p>${esc(n.d)} ${n.r.map(cita).join(", ")}</p>${
      completar ? "" : `<ul>${l.map(([a, b, x]) => `<li>${t(a)} <em>${esc(x)}</em> ${t(b)}</li>`).join("")}</ul>`
    }`;
  };
  const tocar = g => {
    const n = m.nodos.find(x => x.id === g.dataset.nodo);
    if (huecos.has(n.id)) {
      if (!ficha) return void ($("#detalle").textContent = "Primero elige un concepto de la lista de arriba.");
      if (ficha !== n.id) {
        errores++;
        $("#detalle").textContent = "Ahí no va. Lee las flechas que entran y salen de ese hueco.";
        return;
      }
      huecos.delete(n.id);
      fichas = fichas.filter(f => f.id !== n.id);
      ficha = null;
      g.classList.remove("hueco");
      g.setAttribute("aria-label", n.t);
      $("text", g).textContent = n.t;
      pintaFichas();
      detalle(n);
      $("#detalle").insertAdjacentHTML(
        "afterbegin",
        `<strong>${fichas.length ? `Correcto. Quedan ${fichas.length}.` : `Mapa completo, con ${errores} error${errores === 1 ? "" : "es"}.`}</strong>`
      );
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
    $("#detalle").scrollIntoView({ block: "nearest" });
  };
  const svg = $(".mapa svg");
  svg.onclick = e => {
    const g = e.target.closest(".nodo");
    if (g) tocar(g);
    else $$(".apagado,.nodo.sel", v).forEach(x => x.classList.remove("apagado", "sel"));
  };
  svg.onkeydown = e => {
    const g = e.target.closest(".nodo");
    if (g && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      tocar(g);
    }
  };
}
