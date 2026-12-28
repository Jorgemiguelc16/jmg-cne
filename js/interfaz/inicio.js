/* Inicio, portada de la sección y pantalla de repaso */
const dominio = (s, l) => {
  const it = itemsDe(s).filter(p => !l || p.l === l);
  return [it.filter(p => Almacen.dominada(p.id)).length, it.length];
};
const barra = (d, t) => `<div class="barra"><i style="width:${t ? (d / t) * 100 : 0}%"></i></div>`;
const leida = (s, l) => !!Almacen.d.lecciones[s.id + "-" + l.id];
// Sección en curso: la última que se abrió
const CLAVE_ACTUAL = "jmg-cne-actual";
function actual(id) {
  try {
    if (id) localStorage.setItem(CLAVE_ACTUAL, id);
    return seccion(localStorage.getItem(CLAVE_ACTUAL)) || SECCIONES[0];
  } catch (e) {
    return SECCIONES[0];
  }
}
// Tabla «qué repasar»: una fila por norma y sección
const tablaRepaso = () =>
  `<ul class="partes repasar">${SECCIONES.map(s => {
    const [d, t] = dominio(s),
      r = pendientes(s).length,
      n = s.lecciones.filter(l => leida(s, l)).length;
    return `<li class="abierta"><span class="medio"><strong>${esc(s.rotulo)}</strong><span>${esc(s.t)}</span></span><span class="av"><small>${n} de ${s.lecciones.length} lecciones, ${d} de ${t} dominados</small>${barra(d, t)}</span>${
      r
        ? `<a class="btn fuerte" href="#p/${s.id}/repaso">Repasar ${r}</a>`
        : `<a class="btn" href="#s/${s.id}">${n ? "Continuar" : "Empezar"}</a>`
    }</li>`;
  }).join("")}</ul>`;
function verInicio(v) {
  const s = actual(),
    sig = s.lecciones.find(l => !leida(s, l)),
    n = s.lecciones.filter(l => leida(s, l)).length,
    rep = pendientes(s).length,
    proy = (l, dib, t, x) =>
      `<a href="#s/050/${l}"><img src="img/proy-${dib}.jpg" alt="" width="104" height="62"><span><strong>${t}</strong><small>${x}</small></span></a>`;
  v.innerHTML = `<section class="hero"><div><span class="hero-norma">${esc(s.rotulo)}</span><h1>${sig ? esc(sig.t) : "Terminaste estas lecciones"}</h1>
      <p>${sig ? esc(sig.min) : "Ahora toca practicar hasta dominarlas."}</p>
      <div class="fila"><a class="btn" href="#${sig ? `s/${s.id}/${sig.id}` : `p/${s.id}/mixta`}">${sig ? (n ? "Continuar con la lección " + (s.lecciones.indexOf(sig) + 1) : "Empezar desde cero") : "Práctica mixta"} ${ico("flecha")}</a><a class="btn" href="#normas">Elegir otra norma</a></div>
      <div class="hero-av">${barra(n, s.lecciones.length)}<span>${n} de ${s.lecciones.length} lecciones leídas</span></div></div>
      <figure class="unifilar">${UNIFILAR}<figcaption>Toca una parte de la instalación para ver su sección del CNE.</figcaption></figure></section>
    <nav class="franja" aria-label="Normas principales">${[
      ["cne", "CNE-U", "Código Nacional de<br>Electricidad - Utilización"],
      ["rm175", "RM 175", "Modificación<br>del CNE"],
      ["em010", "EM.010", "RNE, instalaciones<br>eléctricas interiores"],
      ["simbolos", "DGE", "Símbolos gráficos<br>en electricidad"],
      ["metrados", "OE.5", "Norma Técnica<br>de Metrados"]
    ]
      .map(([id, c, t]) => `<a href="#n/${id}"><b>${c}</b><span>${t}</span></a>`)
      .join("")}</nav>
    <div class="marco"><div class="dos"><section><h2>Qué repasar, por norma</h2>${tablaRepaso()}<div class="llevar" id="llevar" aria-live="polite"></div></section>
    <section class="hoy"><h2>¿Cuánto tiempo tienes?</h2><p class="suave">${esc(s.rotulo)}. ${rep ? "Primero lo que te toca repasar, luego ejercicios nuevos." : "Sigue el orden de las lecciones."}</p>
      <div class="fila">${[10, 20, 30].map(m => `<a class="btn tiempo" href="#p/${s.id}/min${m}"><b>${m}</b>min</a>`).join("")}</div><strong>Respuestas de esta semana</strong>${graficoSemana()}</section></div>
    <h2>Tus normas, por tema</h2><div class="directorio">${GRUPOS_NORMAS.map(
      g =>
        `<section><h3><a href="#normas/${g.id}">${esc(g.t)}</a></h3><ul>${NORMAS.filter(x => x.g === g.id)
          .map(
            x =>
              `<li><a href="#n/${x.id}">${esc(x.corto)}${seccionesDe(x).length ? '<span class="etq">Con lecciones</span>' : ""}</a></li>`
          )
          .join("")}</ul></section>`
    ).join("")}</div>
    <h2>Demanda según tu proyecto</h2><div class="proyectos">${proy("l6", "vivienda", "Vivienda unifamiliar", "CNE 050-200")}${proy("l7", "edificio", "Edificio de departamentos", "CNE 050-202")}${proy("l8", "oficinas", "Oficinas, escuelas y hoteles", "CNE 050-204 a 050-210")}</div></div>`;
  pintarLlevar();
}
const listaLecciones = s =>
  `<ol class="lista-lec">${s.lecciones
    .map((l, i) => {
      const [d, t] = dominio(s, l.id),
        h = leida(s, l);
      return `<li class="${h ? "hecha" : ""}"><a href="#s/${s.id}/${l.id}"><span class="n">${h ? ico("listo") : i + 1}</span><span class="cuerpo"><strong>${esc(l.t)}</strong><span class="suave">${esc(l.min)}</span></span><span class="dom suave">${d} de ${t} dominados${barra(d, t)}</span></a></li>`;
    })
    .join("")}</ol>`;
// Cabecera común de una sección: de qué norma es y sus formas de estudio
function cabeceraSeccion(s, activa) {
  const r = pendientes(s).length,
    p = (id, h, i, t) => `<a href="#${h}"${id === activa ? ' aria-current="page"' : ""}>${ico(i)}${t}</a>`;
  return `<span class="rotulo">${esc(s.rotulo)}</span><h1 style="margin-top:12px">${esc(s.t)}</h1>
    <nav class="pestanas" aria-label="Formas de estudiar esta sección">${p("lec", "s/" + s.id, "libro", "Lecciones")}${p("mapa", "m/" + s.id, "mapa", "Mapa")}${p("mixta", `p/${s.id}/mixta`, "practica", "Práctica")}${p("casos", `p/${s.id}/casos`, "calculo", "Casos con cálculo")}${p("rep", `p/${s.id}/repaso`, "repaso", `Repaso${r ? ` (${r})` : ""}`)}${p("texto", "t/" + s.id, "buscar", "Texto de la norma")}</nav>`;
}
function verSeccion(v, s) {
  v.innerHTML = `<div class="marco">${cabeceraSeccion(s, "lec")}<p class="suave">${s.lecciones.length} lecciones, ${s.preguntas.length} preguntas y ${s.casos.length} tipos de casos con cálculo.</p>${listaLecciones(s)}</div>`;
}
// Repaso general: por norma, y las reglas que más se fallan
function verRepaso(v) {
  const tot = pendientes().length,
    fallas = {};
  for (const s of SECCIONES)
    for (const p of itemsDe(s)) {
      const x = Almacen.d.items[p.id];
      if (!x || !x.mal || Almacen.dominada(p.id)) continue;
      const r = p.r || p.gen().r;
      fallas[r] = fallas[r] || { n: 0, l: `s/${s.id}/${p.l}`, t: s.lecciones.find(l => l.id === p.l).t };
      fallas[r].n += x.mal;
    }
  const peor = Object.entries(fallas)
    .sort((a, b) => b[1].n - a[1].n)
    .slice(0, 8);
  v.innerHTML = `<div class="marco"><h1>Qué repasar</h1><p class="bajada">${tot ? `Hoy te ${tot === 1 ? "toca 1 pregunta" : `tocan ${tot} preguntas`}, separadas por norma.` : "Hoy no tienes repasos pendientes."}</p><h2>Por norma</h2>${tablaRepaso()}
    ${tot ? `<p style="margin-top:20px"><a class="btn" href="#p/todo/repaso">Repasar todas las normas juntas</a></p>` : ""}
    <h2>Reglas que más fallas</h2>${
      peor.length
        ? `<ul class="partes">${peor.map(([r, x]) => `<li><span class="medio"><span>${cita(r)}</span><small>${esc(x.t)}</small></span><span class="pag">${x.n} error${x.n === 1 ? "" : "es"}</span><a class="btn" href="#${x.l}">Ver lección</a></li>`).join("")}</ul>`
        : "<p>Aquí aparecerán las reglas exactas, con su norma, cuando falles alguna pregunta.</p>"
    }</div>`;
}
