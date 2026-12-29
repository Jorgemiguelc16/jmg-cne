/* Inicio: elegir la norma. También el repaso de hoy y las piezas comunes de avance */
const barra = (d, t) => `<div class="barra"><i style="width:${t ? (d / t) * 100 : 0}%"></i></div>`;
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
// Sección en curso: la última que se abrió
const CLAVE_ACTUAL = "jmg-cne-actual";
function actual(id) {
  try {
    if (id) localStorage.setItem(CLAVE_ACTUAL, id);
    return seccion(localStorage.getItem(CLAVE_ACTUAL));
  } catch (e) {
    return undefined;
  }
}
// La norma en la que cae una sección: el CNE tiene su página; las demás, su ruta de estudio
const rutaNorma = n => "n/" + n.id;
const avanceNorma = n => {
  const ss = seccionesDe(n);
  return [suma(ss, leidas), suma(ss, s => s.lecciones.length)];
};
// Qué sigue en una sección: el primer paso que falta
function siguiente(s) {
  const l = s.lecciones.find(l => !leida(s, l)),
    it = itemsDe(s);
  if (l) return { h: `s/${s.id}/${l.id}`, t: l.t, d: `Lección ${s.lecciones.indexOf(l) + 1} de ${s.lecciones.length}` };
  if (Almacen.marca(s.id + "-mapa") === undefined)
    return { h: `m/${s.id}/completar`, t: "Completa el mapa conceptual", d: "Conecta los conceptos" };
  if (acertados(s) < it.length)
    return {
      h: `p/${s.id}/min10`,
      t: "Practica lo que falta",
      d: `${acertados(s)} de ${it.length} ejercicios acertados`
    };
  if (Almacen.marca(s.id + "-examen") === undefined) return { h: "e/" + s.id, t: "Da el examen", d: "Nota sobre 20" };
  return null;
}
function tarjetaNorma(n) {
  const [d, t] = avanceNorma(n),
    r = pendientes(seccionesDe(n)).length;
  return `<li class="${n.id === "cne" ? "grande" : ""}"><a href="#${rutaNorma(n)}"><b class="codigo">${esc(n.corto)}</b><strong>${esc(n.nombre)}</strong><p>${esc(n.para)}</p><span class="pie">${barra(d, t)}<small>${d ? `${d} de ${plural(t, "lección", "lecciones")}` : plural(t, "lección", "lecciones")}</small>${r ? `<small class="toca-hoy">${r} por repasar</small>` : ""}</span></a></li>`;
}
function verInicio(v) {
  const s = actual(),
    sig = s && siguiente(s),
    rep = pendientes().length,
    tar = tarjetasHoy().length;
  v.innerHTML = `<section class="hero"><div><h1>¿Qué norma vas a estudiar?</h1><p>${NORMAS.length} documentos, de cero, con lecciones, mapas, práctica y examen.</p></div>
    <div class="ahora">${
      sig
        ? `<a href="#${sig.h}"><small>Continuar en ${esc(s.rotulo)}</small><strong>${esc(sig.t)}</strong><span>${esc(sig.d)}</span>${ico("flecha")}</a>`
        : `<a href="#s/010"><small>Si empiezas de cero</small><strong>Introducción al CNE</strong><span>CNE, Sección 010</span>${ico("flecha")}</a>`
    }${rep || tar ? `<a href="#repaso"><small>Repaso de hoy</small><strong>${[rep && plural(rep, "ejercicio", "ejercicios"), tar && plural(tar, "tarjeta", "tarjetas")].filter(Boolean).join(" y ")}</strong><span>Para que no se te olvide</span>${ico("repaso")}</a>` : ""}</div></section>
    <div class="marco">${GRUPOS_NORMAS.map(
      g =>
        `<section class="tema" id="g-${g.id}"><header><h2>${esc(g.t)}</h2><p>${esc(g.d)}</p></header><ul class="elegir">${NORMAS.filter(
          n => n.g === g.id
        )
          .map(tarjetaNorma)
          .join("")}</ul></section>`
    ).join("")}<div class="llevar" id="llevar" aria-live="polite"></div></div>`;
  pintarLlevar();
}
// Avance por norma, con las secciones empezadas del CNE
const filaAvance = (h, t, sub, d, tot, r, rep) =>
  `<li><span class="medio"><a href="#${h}"><strong>${esc(t)}</strong></a>${sub ? `<small>${esc(sub)}</small>` : ""}</span><span class="av"><small>${d} de ${plural(tot, "ejercicio dominado", "ejercicios dominados")}</small>${barra(d, tot)}</span>${r ? `<a class="btn fuerte" href="#${rep}">Repasar ${r}</a>` : '<span class="hueco-btn"></span>'}</li>`;
function tablaAvance() {
  const empezada = s => leidas(s) || itemsDe(s).some(p => Almacen.d.items[p.id]),
    ss = SECCIONES.filter(empezada);
  return ss.length
    ? `<ul class="partes repasar">${ss.map(s => filaAvance("s/" + s.id, s.rotulo, s.rotulo === s.t ? "" : s.t, ...dominio(s), pendientes([s]).length, `p/${s.id}/repaso`)).join("")}</ul>`
    : `<p>Aquí aparecerá cada sección que empieces. <a href="#inicio">Elige una norma</a>.</p>`;
}
// Repaso general: lo de hoy, por norma, y las reglas que más se fallan
function verRepaso(v) {
  const rep = pendientes().length,
    tar = tarjetasHoy().length,
    fallas = {};
  for (const s of SECCIONES)
    for (const p of itemsDe(s)) {
      const x = Almacen.d.items[p.id];
      if (!x || !x.mal || Almacen.dominada(p.id)) continue;
      const r = p.r || p.gen().r;
      fallas[r] ??= { n: 0, l: `s/${s.id}/${p.l}`, t: s.lecciones.find(l => l.id === p.l).t };
      fallas[r].n += x.mal;
    }
  const peor = Object.entries(fallas)
      .sort((a, b) => b[1].n - a[1].n)
      .slice(0, 8),
    bloque = (n, uno, varios, h, x) =>
      `<li class="${n ? "" : "vacio"}"><b>${n}</b><span>${n === 1 ? uno : varios}</span><small>${x}</small>${n ? `<a class="btn fuerte" href="#${h}">Empezar</a>` : "<small>Nada por hoy</small>"}</li>`;
  v.innerHTML = `<div class="marco"><h1>Repaso de hoy</h1><p class="bajada">Lo que aciertas vuelve cada vez más tarde: 1, 3, 7, 15 y 30 días. Lo que fallas vuelve el mismo día.</p>
    <ul class="para-hoy">${bloque(rep, "ejercicio", "ejercicios", "p/todo/repaso", "De todas tus normas")}${bloque(tar, "tarjeta", "tarjetas", "k/todo", "Cifras y datos clave")}<li><b>${ico("rayo")}</b><span>Con poco tiempo</span><small>De lo que ya empezaste</small><a class="btn" href="#r/todo">Reto de ${RETO} s</a></li></ul>
    <h2>Por sección</h2>${tablaAvance()}
    <h2>Reglas que más fallas</h2>${
      peor.length
        ? `<ul class="partes">${peor.map(([r, x]) => `<li><span class="medio"><span>${cita(r)}</span><small>${esc(x.t)}</small></span><span class="pag">${plural(x.n, "error", "errores")}</span><a class="btn" href="#${x.l}">Ver lección</a></li>`).join("")}</ul>`
        : "<p>Aquí aparecerán las reglas exactas cuando falles alguna pregunta.</p>"
    }</div>`;
}
