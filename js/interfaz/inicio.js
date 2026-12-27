/* Inicio y portada de la sección */
const dominio = (s, l) => {
  const it = itemsDe(s).filter(p => !l || p.l === l);
  return [it.filter(p => Almacen.dominada(p.id)).length, it.length];
};
const barra = (d, t) => `<div class="barra"><i style="width:${t ? (d / t) * 100 : 0}%"></i></div>`;
function verInicio(v) {
  const s = seccion("050"),
    rep = pendientes().length,
    leida = l => Almacen.d.lecciones[s.id + "-" + l.id],
    sig = s.lecciones.find(l => !leida(l)),
    n = s.lecciones.filter(leida).length,
    modo = (h, i, t, x) => `<a class="modo" href="#${h}">${ico(i)}<strong>${t}</strong><span>${x}</span></a>`,
    foto = (l, f, t, x) =>
      `<a class="foto" href="#s/050/${l}"><img src="img/${f}.jpg" alt="" loading="lazy"><div><strong>${t}</strong><span>${x}</span></div></a>`;
  v.innerHTML = `<section class="hero"><div><h1>${sig ? esc(sig.t) : "Terminaste las lecciones de la Sección 050"}</h1>
      <p>${sig ? esc(sig.min) : "Ahora toca practicar hasta dominarlas."}</p>
      <div class="fila"><a class="btn oro" href="#${sig ? "s/050/" + sig.id : "p/050/mixta"}">${sig ? (n ? "Continuar con la lección " + (n + 1) : "Empezar desde cero") : "Práctica mixta"} ${ico("flecha")}</a><a class="btn claro" href="#s/050">Ver todas las lecciones</a></div>
      <div class="hero-av">${barra(n, s.lecciones.length)}<span>${n} de ${s.lecciones.length} lecciones leídas</span></div></div></section>
    <section class="sesion-hoy"><div><h2>¿Cuánto tiempo tienes hoy?</h2><p class="suave">${rep ? `Empieza por ${rep === 1 ? "la pregunta que te toca" : `las ${rep} preguntas que te toca`} repasar y sigue con ejercicios nuevos.` : "Arma una práctica con ejercicios nuevos y los que ya te toca repasar."}</p></div>
      <div class="fila">${[10, 20, 30].map(m => `<a class="btn tiempo" href="#p/050/min${m}"><b>${m}</b> min</a>`).join("")}</div></section>
    <h2>Elige cómo aprender</h2><div class="modos">${modo("s/050", "libro", "Lecciones", "Desde cero, con esquemas y ejemplos resueltos")}${modo("m/050", "mapa", "Mapa conceptual", "Explora las relaciones o completa lo borrado")}${modo("p/050/mixta", "practica", "Práctica mixta", "Alternativas, relacionar, ordenar y más")}${modo("p/050/casos", "calculo", "Casos con cálculo", "Números distintos y solución paso a paso")}</div>
    <h2>Aprende con un proyecto en mente</h2><div class="fotos">${foto("l6", "proy-vivienda", "Vivienda unifamiliar", "Regla 050-200")}${foto("l7", "proy-edificio", "Edificio de departamentos", "Regla 050-202")}${foto("l8", "proy-oficinas", "Oficinas, escuelas y hoteles", "Reglas 050-204 a 050-210")}</div>
    <h2>Tu ruta por el Código</h2><ol class="ruta">${SECCIONES.map(x => {
      const c = `<b>${x.id}</b><span>${esc(x.t)}</span>`;
      return x.lecciones
        ? `<li class="lista"><a href="#s/${x.id}">${c}<em>Disponible</em></a></li>`
        : `<li><div>${c}<em>En preparación</em></div></li>`;
    }).join("")}</ol>`;
}
const listaLecciones = s =>
  `<ol class="lista-lec">${s.lecciones
    .map((l, i) => {
      const [d, t] = dominio(s, l.id),
        h = Almacen.d.lecciones[s.id + "-" + l.id];
      return `<li class="${h ? "hecha" : ""}"><a href="#s/${s.id}/${l.id}"><span class="n">${h ? ico("listo") : i + 1}</span><span class="cuerpo"><strong>${esc(l.t)}</strong><span class="suave">${esc(l.min)}</span></span><span class="dom suave">${d} de ${t} dominados${barra(d, t)}</span></a></li>`;
    })
    .join("")}</ol>`;
function verSeccion(v, s) {
  const [d, t] = dominio(s);
  v.innerHTML = `<section class="hero baja"><div><h1>${esc(s.t)}</h1><p>Sección ${s.id} del Código Nacional de Electricidad - Utilización</p>
    <ul class="cifras"><li><b>${s.lecciones.length}</b> lecciones</li><li><b>${s.preguntas.length}</b> preguntas</li><li><b>${s.casos.length}</b> tipos de casos</li><li><b>${Math.round((100 * d) / t)} %</b> dominado</li></ul></div></section>${listaLecciones(s)}`;
}
