/* Ruta de estudio de una sección o norma, y página del CNE con todas sus secciones */
function ficha(n) {
  return `<dl class="ficha"><div><dt>Documento</dt><dd>${esc(n.doc)}</dd></div><div><dt>Extensión</dt><dd>${plural(n.pags, "página", "páginas")}</dd></div>${
    HAY_PDF
      ? `<div><dt>Archivo</dt><dd><a href="${urlPdf(1, n.id)}" target="_blank" rel="noopener">Abrir el PDF</a></dd></div>`
      : ""
  }</dl>`;
}
const notaNorma = n => (n.nota ? `<div class="ojo">${ico("ojo")}<div>${esc(n.nota)}</div></div>` : "");
// La ruta: siempre los mismos pasos y en el mismo orden, para no perderse
function verSeccion(v, s) {
  const n = norma(s.norma),
    sola = n.id !== "cne",
    it = itemsDe(s),
    nl = leidas(s),
    ok = acertados(s),
    tar = tarjetasDe(s),
    vistas = tar.filter(tarjetaVista).length,
    mapa = Almacen.marca(s.id + "-mapa"),
    reto = Almacen.marca(s.id + "-reto"),
    examen = Almacen.marca(s.id + "-examen"),
    rep = pendientes([s]).length,
    sig = siguiente(s),
    parte = n.partes.find(p => p[0] === s.id);
  const boton = (h, t, i) => `<a class="btn" href="#${h}">${ico(i)}${t}</a>`;
  const pasos = [
    [
      "Aprende",
      "Lecciones cortas, por pasos y con preguntas al momento.",
      `${nl} de ${s.lecciones.length}`,
      nl === s.lecciones.length,
      listaLecciones(s)
    ],
    [
      "Conecta",
      "Mapa conceptual: míralo y luego repón los conceptos que faltan.",
      mapa === undefined ? "" : mapa === 100 ? "Sin errores" : mapa + " %",
      mapa !== undefined,
      `<div class="fila">${boton("m/" + s.id, "Ver el mapa", "mapa")}${boton(`m/${s.id}/completar`, "Completarlo", "practica")}</div>`
    ],
    [
      "Practica",
      "Alternativas, relacionar, ordenar, clasificar y casos con números que cambian.",
      `${ok} de ${it.length} acertados`,
      ok === it.length,
      `<div class="fila">${boton(`p/${s.id}/mixta`, "Mixta", "practica")}${s.casos.length ? boton(`p/${s.id}/casos`, "Casos con cálculo", "calculo") : ""}<span id="cifras"></span></div>`
    ],
    [
      "Memoriza",
      "Tarjetas con las cifras y los datos clave.",
      tar.length ? `${vistas} de ${tar.length} vistas` : "",
      tar.length > 0 && vistas === tar.length,
      `<div class="fila">${boton("k/" + s.id, "Abrir tarjetas", "libro")}</div>`
    ],
    [
      "Reto",
      `Todas las que puedas en ${RETO} segundos.`,
      reto === undefined ? "" : `Récord: ${reto}`,
      reto !== undefined,
      `<div class="fila">${boton("r/" + s.id, "Empezar el reto", "rayo")}</div>`
    ],
    [
      "Examen",
      "Sin ayudas y con nota sobre 20. Se corrige al final.",
      examen === undefined ? "" : `${num(examen, 1)} / 20`,
      examen !== undefined,
      `<div class="fila">${boton("e/" + s.id, "Dar el examen", "progreso")}</div>`
    ]
  ].filter(p => p[0] !== "Memoriza" || tar.length);
  v.innerHTML = `<div class="marco dos ruta-pag"><div><span class="rotulo">${esc(sola ? n.doc : s.rotulo)}</span><h1 class="tras-rotulo">${esc(s.t)}</h1>${sola ? `<p class="bajada">${esc(n.para)}</p>${notaNorma(n)}` : ""}
    ${sig ? `<a class="sigue" href="#${sig.h}"><span><small>${nl ? "Te toca" : "Empieza aquí"}</small><strong>${esc(sig.t)}</strong></span>${ico("flecha")}</a>` : `<p class="sigue lista">${ico("listo")}<span><strong>Ruta completa.</strong> Mantenla viva con el repaso.</span></p>`}
    <ol class="ruta">${pasos.map(([t, d, e, h, c], i) => `<li class="${h ? "hecho" : ""}"><span class="num">${h ? ico("listo") : i + 1}</span><div><header><h2>${t}</h2><span class="estado">${e}</span></header><p>${d}</p>${c}</div></li>`).join("")}</ol></div>
    <aside class="apoyo"><h2>Repaso de hoy</h2><div class="caja">${rep ? `<p>${plural(rep, "ejercicio te toca", "ejercicios te tocan")} hoy.</p><a class="btn fuerte" href="#p/${s.id}/repaso">Repasar</a>` : `<p>${ok ? "Al día. Nada por repasar." : "Empieza a practicar y aquí verás lo que te toca."}</p>`}</div>
      <h2>¿Cuánto tiempo tienes?</h2><div class="caja tiempos">${[10, 20, 30].map(m => `<a class="btn" href="#p/${s.id}/min${m}"><b>${m}</b> min</a>`).join("")}</div>
      <h2>Texto de la norma</h2><div class="caja">${sola ? ficha(n) : `<p>${enlacePdf(parte[2], "cne", `Desde la página ${parte[2]}`)}.</p>`}<a class="btn" href="#t/${s.id}">${ico("libro")}${s.id === "Tablas" ? "Lista de tablas" : "Leer el texto"}</a></div></aside></div>`;
  // Si el texto trae suficientes cantidades, se ofrece el ejercicio de cifras
  traerCifras([s]).then(c => {
    const e = $("#cifras");
    if (e?.isConnected && location.hash.endsWith("/" + s.id) && c.length >= 4)
      e.outerHTML = boton(`p/${s.id}/cifras`, "Cifras del texto", "buscar");
    else e?.remove();
  });
}
const listaLecciones = s =>
  `<ul class="lista-lec">${s.lecciones
    .map((l, i) => {
      const h = leida(s, l);
      return `<li class="${h ? "hecha" : ""}"><a href="#s/${s.id}/${l.id}"><span class="n">${h ? ico("listo") : i + 1}</span><span><strong>${esc(l.t)}</strong><small>${esc(l.min)}</small></span></a></li>`;
    })
    .join("")}</ul>`;
let soloEsencial = false;
function verCNE(v) {
  const n = norma("cne"),
    ss = seccionesDe(n),
    [d, t] = avanceNorma(n),
    rep = pendientes(ss).length,
    nota = Almacen.marca("cne-examen");
  const fila = id => {
    const s = seccion(id),
      nl = leidas(s),
      r = pendientes([s]).length;
    return `<li${s.esencial ? " data-es" : ""}><a href="#s/${id}"><b>${id === "Tablas" ? "Tab." : id}</b><span class="medio"><strong>${esc(s.t)}</strong><small>${nl ? `${nl} de ${plural(s.lecciones.length, "lección", "lecciones")}` : plural(s.lecciones.length, "lección", "lecciones")}${r ? `, ${r} por repasar` : ""}</small></span>${s.esencial ? '<span class="marca-es">Esencial</span>' : ""}<span class="av">${barra(nl, s.lecciones.length)}</span></a></li>`;
  };
  v.innerHTML = `<section class="hero cne"><div><span class="hero-norma">${esc(n.doc)}</span><h1>${esc(n.nombre).replace(" - ", "&nbsp;- ")}</h1><p>${esc(n.para)}</p><div class="hero-av">${barra(d, t)}<span>${d} de ${t} lecciones</span></div></div>
      <figure class="unifilar">${UNIFILAR}<figcaption>Toca una parte de la instalación para estudiar su sección.</figcaption></figure></section>
    <div class="marco"><nav class="acciones" aria-label="Todo el CNE">${[
      ["e/cne", "progreso", "Examen general", nota === undefined ? "20 preguntas" : `Mejor nota: ${num(nota, 1)}`],
      [
        "r/cne",
        "rayo",
        `Reto de ${RETO} s`,
        Almacen.marca("cne-reto") === undefined ? "Contra el reloj" : `Récord: ${Almacen.marca("cne-reto")}`
      ],
      ["k/cne", "libro", "Tarjetas", "Cifras y datos clave"],
      ["p/cne/repaso", "repaso", "Repaso", rep ? `${rep} para hoy` : "Al día"]
    ]
      .map(([h, i, a, b]) => `<a href="#${h}">${ico(i)}<span><strong>${a}</strong><small>${b}</small></span></a>`)
      .join("")}</nav>
    <div class="cab-indice"><h2>Elige una sección</h2><div class="filtro" id="filtro"><button type="button" data-f="" aria-pressed="${!soloEsencial}">Todas</button><button type="button" data-f="es" aria-pressed="${soloEsencial}">Solo lo esencial</button></div></div>
    <div class="grupos-cne">${GRUPOS_CNE.map((g, i) => `<section class="grupo-cne"><h3><span>${i + 1}</span>${esc(g.t)}</h3><ul class="secciones">${g.s.map(fila).join("")}</ul></section>`).join("")}</div>
    ${notaNorma(n)}<p class="pie-nota">El orden y lo «esencial» son un criterio de estudio para instalaciones interiores; no los dice la norma. ${n.partes
      .filter(p => !seccion(p[0]))
      .map(p => `${esc(p[1])}: ${enlacePdf(p[2], "cne", "página " + p[2])}.`)
      .join(" ")} No he verificado modificaciones posteriores a tu PDF.</p></div>`;
  const filtrar = () => {
    $$("#filtro button").forEach(x => x.setAttribute("aria-pressed", !!x.dataset.f === soloEsencial));
    $$(".secciones li").forEach(x => (x.hidden = soloEsencial && !("es" in x.dataset)));
    $$(".grupo-cne").forEach(g => (g.hidden = !$("li:not([hidden])", g)));
  };
  $$("#filtro button").forEach(
    b =>
      (b.onclick = () => {
        soloEsencial = !!b.dataset.f;
        filtrar();
      })
  );
  filtrar();
}
