/* Pantalla de una lección: se avanza por pasos, con una pregunta corta en los que se puede comprobar algo */
const BLOQUES = {
  h: x => `<h2>${fmt(x)}</h2>`,
  figura: x => `<figure class="figura">${FIGURAS[x]}</figure>`,
  p: x => `<p>${fmt(x)}</p>`,
  lista: x => `<ul>${x.map(i => `<li>${fmt(i)}</li>`).join("")}</ul>`,
  tabla: x =>
    `<div class="tabla"><table><thead><tr>${x.c.map(c => `<th scope="col">${fmt(c)}</th>`).join("")}</tr></thead><tbody>${x.f
      .map(f => `<tr>${f.map(c => `<td>${fmt(c)}</td>`).join("")}</tr>`)
      .join("")}</tbody></table></div>`,
  ejemplo: x =>
    `<div class="ejemplo"><strong>Ejemplo.</strong> ${fmt(x.t)}<ol>${x.pasos.map(p => `<li>${fmt(p)}</li>`).join("")}</ol></div>`,
  ojo: x => `<div class="ojo">${ico("ojo")}<div><strong>Ojo.</strong> ${fmt(x)}</div></div>`,
  criterio: x =>
    `<div class="criterio">${ico("idea")}<div><strong>Criterio, no es norma.</strong> ${fmt(x)}</div></div>`,
  datos: x =>
    `<ul class="datos">${x.map(([d, t, r]) => `<li><b${d.length > 9 ? ' class="largo"' : ""}>${fmt(d)}</b><span>${fmt(t)}</span>${cita(r)}</li>`).join("")}</ul>`,
  galeria: x =>
    `<ul class="galeria">${x.map(c => `<li>${simbolo(c, SIMBOLOS[c])}<span>${esc(SIMBOLOS[c])}</span><small>${c}</small></li>`).join("")}</ul>`
};
const pintarBloque = b =>
  Object.entries(b)
    .map(([k, x]) => BLOQUES[k](x))
    .join("");
// Parte la lección: en cada subtítulo o, si no tiene, cada par de ideas
function pasosDe(l) {
  const pasos = [];
  if (l.b.some(b => b.h)) {
    for (const b of l.b) {
      if (!pasos.length || (b.h && pasos.at(-1).some(x => x.h))) pasos.push([]);
      pasos.at(-1).push(b);
    }
    return pasos;
  }
  let largo = 0;
  for (const b of l.b) {
    if (!pasos.length || largo > 420) {
      pasos.push([]);
      largo = 0;
    }
    pasos.at(-1).push(b);
    largo += JSON.stringify(b).length;
  }
  // Un último paso muy corto se queda con el anterior
  if (pasos.length > 1 && JSON.stringify(pasos.at(-1)).length < 200) pasos[pasos.length - 2].push(...pasos.pop());
  return pasos;
}
const citasEn = t => [...new Set([...JSON.stringify(t).matchAll(/\[\[([^\[\]"]+)\]\]/g)].map(m => m[1]))];
const CLAVE_SEGUIDO = "jmg-cne-seguido";
const leeSeguido = () => {
  try {
    return localStorage.getItem(CLAVE_SEGUIDO) === "1";
  } catch (e) {
    return false;
  }
};
// Reparte las preguntas de la lección: cada una va al paso que cita su regla y más se le parece
function preguntasPorPaso(s, l, pasos) {
  const base = r => r.replace(/\(.*$/, ""),
    palabras = t => new Set(sinTildes(t).match(/[a-z]{5,}|\d+(?:,\d+)?/g)),
    textos = pasos.map(b => ({
      citas: [...citasEn(b), ...b.flatMap(x => (x.datos || []).map(d => d[2]))],
      pal: palabras(JSON.stringify(b))
    })),
    sal = pasos.map(() => null);
  for (const p of mezclar(s.preguntas.filter(p => p.l === l.id && /op|vf|com/.test(p.k)))) {
    const pal = [...palabras(p.q + " " + (p.k === "vf" ? "" : p.o[0]) + " " + p.e)];
    let mejor = -1,
      puntos = 2; // con menos coincidencias la pregunta sería de otra cosa
    textos.forEach((t, k) => {
      if (!t.citas.some(r => base(r) === base(p.r))) return;
      const n = pal.filter(x => t.pal.has(x)).length + (t.citas.includes(p.r) ? 1 : 0);
      if (n > puntos) [mejor, puntos] = [k, n];
    });
    if (mejor >= 0) sal[mejor] ??= p;
  }
  return sal;
}
function verLeccion(v, s, id) {
  const i = s.lecciones.findIndex(l => l.id === id),
    l = s.lecciones[i];
  if (!l) return ir("s/" + s.id);
  const ant = s.lecciones[i - 1],
    sig = s.lecciones[i + 1],
    pasos = pasosDe(l),
    preguntas = preguntasPorPaso(s, l, pasos),
    n = itemsDe(s).filter(p => p.l === id).length,
    citadas = [...new Set([...citasEn(l.b), ...l.b.flatMap(b => (b.datos || []).map(d => d[2]))])];
  // Una lección ya leída se abre completa
  let seguido = leeSeguido() || leida(s, l),
    hasta = 0;
  v.innerHTML = `<div class="marco dos"><div><div class="lec-cab"><span class="rotulo">Lección ${i + 1} de ${s.lecciones.length}</span><button type="button" class="enlace" id="seguido"></button></div>
    <h1>${esc(l.t)}</h1><p class="bajada">${esc(l.min)}</p><div class="pasos-lec" id="avance"></div>
    <article class="leccion" id="pasos"></article><div id="pie"></div>
    <nav class="ant-sig" aria-label="Otras lecciones">${ant ? `<a href="#s/${s.id}/${ant.id}">${ico("atras")}<span>${esc(ant.t)}</span></a>` : "<span></span>"}${
      sig ? `<a href="#s/${s.id}/${sig.id}"><span>${esc(sig.t)}</span>${ico("flecha")}</a>` : ""
    }</nav></div><aside class="apoyo">${
      s.lecciones.length > 1
        ? `<h2>${esc(s.rotulo)}</h2><ol>${s.lecciones
            .map(
              (x, k) =>
                `<li><a href="#s/${s.id}/${x.id}"${x.id === id ? ' aria-current="page"' : ""}><b>${leida(s, x) ? ico("listo") : k + 1}</b>${esc(x.t)}</a></li>`
            )
            .join("")}</ol>`
        : ""
    }${citadas.length ? `<h2>Reglas de esta lección</h2><ul>${citadas.map(r => `<li>${cita(r)}</li>`).join("")}</ul>` : ""}</aside></div>`;
  const caja = $("#pasos");
  const mini = (p, dentro) => {
    dentro.insertAdjacentHTML(
      "beforeend",
      `<div class="mini t-${p.k}"><span class="etiqueta">Compruébalo</span><p>${enunciado(p)}</p><div></div><div aria-live="polite"></div></div>`
    );
    const m = dentro.lastElementChild,
      [ops, res] = $$(":scope > div", m),
      ej = EJERCICIOS[p.k](ops, p, () => {
        const bien = ej.revisar(true);
        $$("button", ops).forEach(b => (b.disabled = true));
        res.innerHTML = `<p class="${bien ? "si" : "no"}"><strong>${bien ? "Correcto." : "No es correcto."}</strong> ${fmt(p.e)}</p>`;
        Almacen.responder(p.id, bien);
        dibujarBarra();
      });
  };
  const ponerPaso = k => {
    const d = document.createElement("section");
    d.className = "paso";
    d.innerHTML = pasos[k].map(pintarBloque).join("");
    caja.append(d);
    if (preguntas[k]) mini(preguntas[k], d);
    return d;
  };
  const pintaPie = () => {
    const ultimo = hasta >= pasos.length - 1;
    $("#avance").innerHTML = pasos
      .map((_, k) => `<i class="${k < hasta ? "hecha" : k === hasta ? "aqui" : ""}"></i>`)
      .join("");
    $("#seguido").textContent = seguido ? "Ver por pasos" : "Ver todo seguido";
    $("#pie").innerHTML = ultimo
      ? `<div class="cierre"><div><h2>Ahora practícala</h2><p>${n} ejercicio${n === 1 ? "" : "s"} de esta lección.</p></div><button class="btn fuerte" id="listo">Practicar ${ico("flecha")}</button></div>`
      : `<button class="btn fuerte seguir-paso" id="mas">Continuar <small>${hasta + 1} de ${pasos.length}</small></button>`;
    if (ultimo) {
      // Cuenta como leída cuando se llega al final
      const fin = new IntersectionObserver(e => {
        if (!e.some(x => x.isIntersecting)) return;
        fin.disconnect();
        if (!leida(s, l)) Almacen.leccion(s.id + "-" + l.id);
      });
      fin.observe($(".cierre"));
      $("#listo").onclick = () => ir(`p/${s.id}/${l.id}`);
    } else
      $("#mas").onclick = () => {
        const d = ponerPaso(++hasta);
        pintaPie();
        d.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "start"
        });
        d.tabIndex = -1;
        d.focus({ preventScroll: true });
      };
  };
  const empezar = () => {
    caja.innerHTML = "";
    hasta = seguido ? pasos.length - 1 : 0;
    for (let k = 0; k <= hasta; k++) ponerPaso(k);
    pintaPie();
  };
  $("#seguido").onclick = () => {
    seguido = !seguido;
    try {
      localStorage.setItem(CLAVE_SEGUIDO, seguido ? "1" : "0");
    } catch (e) {}
    empezar();
  };
  empezar();
}
