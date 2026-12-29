/* Texto de las normas: panel de una regla, lectura por capítulos y buscador */
// Los PDF están solo en la laptop: en el sitio publicado se muestra el número de página, sin enlace
const HAY_PDF = location.protocol === "file:" || location.hostname === "localhost";
const urlPdf = (pag, id) =>
  (location.protocol === "file:"
    ? "../jmg-electric/codigos%20aplicados/" + encodeURIComponent(norma(id).archivo)
    : `/normas/${id}.pdf`) +
  "#page=" +
  pag;
const enlacePdf = (pag, id, t = `página ${pag}`) =>
  HAY_PDF ? `<a href="${urlPdf(pag, id)}" target="_blank" rel="noopener">${t} del PDF</a>` : `${t} del PDF`;
const normaDe = doc => norma(doc) || norma("cne");
// De dónde sale el texto que se muestra: no todos los PDF se dejan leer igual
function procedencia(doc) {
  const n = normaDe(doc);
  if (doc === "ntp399")
    return "Resumen con palabras propias: la NTP tiene derechos reservados y su texto no se copia aquí.";
  if (doc === "ds002" || doc === "ds029")
    return `El PDF de ${n.doc} es una imagen: este texto se leyó con reconocimiento de letra y se corrigió a mano. Ante la duda, manda el PDF.`;
  if (doc === "medidores") return "Medidas y notas leídas de las láminas. Ante la duda, manda el dibujo.";
  if (/^(seal|itse|simbolos)$/.test(doc)) return `Copiado a mano de tu PDF (${n.doc}).`;
  return `Texto literal de ${n.doc}, según tu PDF.`;
}
const parrafos = (regla, ruta = "") =>
  `<div class="norma">${regla.p
    .map(
      p =>
        `<p class="n${Math.max(0, p.n)}${p.n < 0 ? " vi" : ""}${ruta && (p.r === ruta || p.r.startsWith(ruta + "(") || p.r.startsWith(ruta + ".")) ? " aqui" : ""}">${p.m ? `<b>${/[.)]/.test(p.m) ? esc(p.m) : `(${esc(p.m)})`}</b>` : ""}<span>${esc(p.x)}</span></p>`
    )
    .join("")}</div>`;
// Tablas del CNE pasadas a la plataforma: se dibujan al abrir su cita
const TABLAS_VISTAS = {
  2: () =>
    ["PVC", "XLPE"]
      .map(a =>
        [2, 3]
          .map(
            (c, k) =>
              `<h3>${a === "PVC" ? "PVC, 70 °C" : "XLPE o EPR, 90 °C"}, ${c} conductores cargados</h3>${tablaDe(
                ["mm²", ...Object.keys(TABLA_2[a])],
                SECCIONES_MM2.map((s, i) => [s, ...Object.values(TABLA_2[a]).map(m => m[k][i])])
              )}`
          )
          .join("")
      )
      .join("") +
    `<p class="suave">Amperios, conductores de cobre. Hasta 120 mm²; el PDF sigue hasta secciones mayores. En XLPE, A2 con 3 conductores, el PDF trae 69 A para 25 mm², casi igual que los 68 A de 16 mm²: parece una errata. Aquí se copia tal cual.</p>`,
  "5A": () =>
    tablaDe(
      ["Ambiente", "PVC", "XLPE o EPR"],
      Object.keys(TABLA_5A.PVC).map(t => [t + " °C", TABLA_5A.PVC[t], TABLA_5A.XLPE[t]])
    ),
  "5C": () =>
    tablaDe(["Circuitos agrupados", "Factor"], Object.entries(TABLA_5C)) +
    '<p class="suave">Solo el ítem 1: agrupados al aire, sobre una superficie, empotrados o encerrados.</p>',
  13: () =>
    tablaDe(
      ["Capacidad del conductor, hasta", "Dispositivo"],
      TABLA_13.map(([a, b]) => [a + " A", b + " A"])
    ) + '<p class="suave">Hasta 125 A; el PDF sigue con capacidades mayores.</p>',
  16: () =>
    tablaDe(
      ["Dispositivo, hasta", "Enlace de cobre"],
      TABLA_16.map(([a, b]) => [num(a) + " A", num(b, 1) + " mm²"])
    ),
  17: () =>
    tablaDe(
      ["Acometida, hasta", "Puesta a tierra, cobre"],
      TABLA_17.map(([a, b]) => [a === Infinity ? "Más de 475 A" : a + " A", num(b, 1) + " mm²"])
    )
};
const celda = x => (typeof x === "number" ? num(x, 2) : esc(x));
const tablaDe = (c, f) =>
  `<div class="tabla"><table><thead><tr>${c.map(x => `<th scope="col">${esc(x)}</th>`).join("")}</tr></thead><tbody>${f.map(r => `<tr>${r.map(x => `<td>${celda(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
let vuelveA = null;
function panel(html) {
  const caja = $("#regla");
  if (caja.hidden) vuelveA = document.activeElement;
  caja.innerHTML = html;
  caja.hidden = false;
  caja.scrollTop = 0;
  $("[data-cerrar]", caja).focus({ preventScroll: true });
  return caja;
}
function cerrarPanel() {
  if ($("#regla").hidden) return;
  $("#regla").hidden = true;
  vuelveA?.isConnected && vuelveA.focus({ preventScroll: true });
}
const cabPanel = (sub, t) =>
  `<header><div><small class="suave">${esc(sub)}</small><h2>${esc(t)}</h2></div><button type="button" class="btn" data-cerrar>Cerrar</button></header>`;
async function abrirRegla(ref) {
  if (ref.startsWith("T-")) {
    const k = ref.slice(2),
      [pag, t] = TABLAS_CNE[k];
    panel(
      `${cabPanel(norma("cne").nombre, `CNE Tabla ${k}. ${t}`)}<p>${enlacePdf(pag, "cne", `Página ${pag}`)}</p>${TABLAS_VISTAS[k] ? TABLAS_VISTAS[k]() : "<p>Esta tabla es extensa: mírala en el PDF, en la página indicada.</p>"}`
    );
    return;
  }
  const doc = textoDe(ref),
    n = normaDe(doc);
  try {
    await cargarTexto(doc);
  } catch (e) {
    return void panel(
      `${cabPanel(n.nombre, nombreRegla(ref))}<p>No se pudo abrir el texto. Conéctate una vez para guardarlo en este equipo.</p>`
    );
  }
  const b = buscarRegla(ref);
  if (!b) return;
  const { regla, ruta } = b,
    pag = regla.p.find(p => p.r === ruta && ruta)?.pag || regla.pag,
    lista = reglasDe(doc),
    k = lista.indexOf(regla),
    otra = (r, i, t) =>
      r
        ? `<button type="button" class="btn-ico" data-regla="${esc(r.id)}" aria-label="${t}" title="${esc(nombreRegla(r.id))}">${ico(i)}</button>`
        : "";
  const caja = panel(
    `${cabPanel(n.nombre, nombreRegla(regla.id) + (regla.t ? ". " + regla.t : ""))}<div class="panel-nav"><span>${enlacePdf(pag, n.id, `Página ${pag}`)}</span><span class="fila">${otra(lista[k - 1], "atras", "Anterior")}${otra(lista[k + 1], "flecha", "Siguiente")}</span></div>
    ${parrafos(regla, ruta)}<p class="suave">${esc(procedencia(doc))}</p>`
  );
  $(".aqui", caja)?.scrollIntoView({ block: "center" });
}
// Lectura del texto de una sección o norma, por capítulos
async function verTexto(v, s) {
  const n = norma(s.norma);
  v.innerHTML = `<div class="marco angosto"><span class="rotulo">${esc(s.rotulo)}</span><h1 class="tras-rotulo">Texto de la norma</h1><p class="bajada">${esc(s.id === "Tablas" ? "Título y página de cada tabla." : procedencia(s.id))}</p><div id="texto"><p class="suave">Abriendo…</p></div></div>`;
  const caja = $("#texto");
  if (s.id === "Tablas") {
    // Las claves con número y letra («5A») van en su sitio, no al final
    const ks = Object.keys(TABLAS_CNE).sort((a, b) => parseInt(a) - parseInt(b) || a.localeCompare(b));
    caja.innerHTML = `<ul class="partes">${ks.map(k => `<li><button type="button" class="cita" data-regla="T-${k}">Tabla ${k}</button><span class="medio"><span>${esc(TABLAS_CNE[k][1])}</span></span><span class="pag">${enlacePdf(TABLAS_CNE[k][0], "cne", "pág. " + TABLAS_CNE[k][0]).replace(" del PDF", "")}</span></li>`).join("")}</ul>`;
    return;
  }
  let reglas;
  try {
    reglas = await cargarTexto(s.id);
  } catch (e) {
    if (caja.isConnected)
      caja.innerHTML = "<p>No se pudo abrir el texto. Conéctate una vez para guardarlo en este equipo.</p>";
    return;
  }
  if (!caja.isConnected) return; // cambió de pantalla mientras cargaba
  // Capítulos: en el CNE, el subtítulo que trae cada regla; en las demás, las partes de normas.js
  const caps = [],
    inicio = n.id === "cne" ? {} : Object.fromEntries(n.partes.filter(p => p[4]).map(p => [p[4], p]));
  for (const r of reglas) {
    const p = inicio[r.id];
    if (p) caps.push({ t: p[0] === p[1] ? p[1] : `${p[0]}. ${p[1]}`, l: [] });
    else if (n.id === "cne" && r.g && r.g !== caps.at(-1)?.t) caps.push({ t: r.g, l: [] });
    if (!caps.length) caps.push({ t: "", l: [] });
    caps.at(-1).l.push(r);
  }
  const abiertas = reglas.length <= 8;
  caja.innerHTML = `<label class="busca-aqui" for="q">Buscar aquí<input id="q" class="buscar" type="search" autocomplete="off" placeholder="Palabra o número"></label>${caps
    .map(
      c =>
        `<section class="capitulo">${c.t ? `<h2>${esc(c.t)}</h2>` : ""}${c.l.map(r => `<details data-id="${esc(r.id)}"${abiertas ? " open" : ""}><summary><b>${esc(nombreRegla(r.id).replace(/^CNE (\d)/, "$1"))}</b><span>${esc(r.t || r.p[0]?.x.slice(0, 90) + "…" || "")}</span></summary></details>`).join("")}</section>`
    )
    .join("")}<p class="suave" id="nada" hidden>No aparece en este texto.</p>`;
  const de = Object.fromEntries(reglas.map(r => [r.id, r])),
    llenar = d => {
      if (d.children.length > 1) return;
      const r = de[d.dataset.id];
      d.insertAdjacentHTML(
        "beforeend",
        `<div>${parrafos(r)}<p class="suave">${enlacePdf(r.pag, n.id, `Página ${r.pag}`)}</p></div>`
      );
    };
  $$("details", caja).forEach(d => {
    if (abiertas) llenar(d);
    d.ontoggle = () => d.open && llenar(d);
  });
  const texto = Object.fromEntries(reglas.map(r => [r.id, sinTildes([r.id, r.t, ...r.p.map(p => p.x)].join(" "))]));
  $("#q").oninput = () => {
    const q = sinTildes($("#q").value.trim());
    let hay = 0;
    $$("details", caja).forEach(d => {
      d.hidden = !!q && !texto[d.dataset.id].includes(q);
      hay += !d.hidden;
    });
    $$(".capitulo", caja).forEach(c => (c.hidden = !$("details:not([hidden])", c)));
    $("#nada").hidden = hay > 0;
  };
}
/* Buscador en todas las normas. Los textos se cargan la primera vez que se busca */
const POR_NORMA = 6;
let filtroBusca = "",
  ultimaBusca = "";
async function todosLosTextos() {
  const ids = SECCIONES.map(s => s.id).filter(id => id !== "Tablas");
  await Promise.all(ids.map(id => cargarTexto(id).catch(() => [])));
}
function verBuscar(v, de) {
  if (de && norma(de)) filtroBusca = de;
  v.innerHTML = `<div class="marco busca"><h1>Buscar en las normas</h1><div class="busca-fila"><label for="q">Palabra o número de regla<input id="q" class="buscar" type="search" autocomplete="off" placeholder="diferencial, 060-712, pozo…" value="${esc(ultimaBusca)}"></label><label for="en">Dónde<select id="en" class="buscar"><option value="">Todas las normas</option>${NORMAS.map(n => `<option value="${n.id}"${n.id === filtroBusca ? " selected" : ""}>${esc(n.corto)}</option>`).join("")}</select></label></div><div id="res" aria-live="polite"></div></div>`;
  const abiertos = new Set();
  let espera;
  const marca = (x, q) => {
    const i = sinTildes(x).indexOf(q);
    if (i < 0) return esc(x);
    // Un párrafo largo se recorta alrededor de lo buscado
    const a = Math.max(0, i - 140),
      z = Math.min(x.length, i + q.length + 200);
    return `${a ? "…" : ""}${esc(x.slice(a, i))}<mark>${esc(x.slice(i, i + q.length))}</mark>${esc(x.slice(i + q.length, z))}${z < x.length ? "…" : ""}`;
  };
  const pinta = async () => {
    ultimaBusca = $("#q").value;
    const q = sinTildes(ultimaBusca.trim()),
      res = $("#res");
    if (q.length < 2) {
      res.innerHTML = `<p class="suave">Escribe al menos dos letras. Se busca en el texto, en los títulos y en las lecciones.</p>`;
      return;
    }
    if (Object.keys(TEXTO).length < SECCIONES.length - 1) {
      res.innerHTML = `<p class="suave">Abriendo las normas…</p>`;
      await todosLosTextos();
      if (!res.isConnected || sinTildes($("#q").value.trim()) !== q) return;
    }
    const ns = NORMAS.filter(n => !filtroBusca || n.id === filtroBusca),
      lecs = ns
        .flatMap(seccionesDe)
        .flatMap(s => s.lecciones.filter(l => sinTildes(l.t + " " + l.min).includes(q)).map(l => [s, l]));
    let total = 0;
    const html = ns
      .map(n => {
        const h = [];
        for (const s of seccionesDe(n)) {
          if (s.id === "Tablas") {
            for (const [k, [, t]] of Object.entries(TABLAS_CNE))
              if (sinTildes(`tabla ${k} ${t}`).includes(q)) h.push(["T-" + k, t, 0]);
            continue;
          }
          for (const r of reglasDe(s.id)) {
            if (sinTildes(nombreRegla(r.id) + " " + r.t).includes(q)) h.push([r.id, r.t || r.p[0]?.x || "", 0]);
            for (const p of r.p) if (sinTildes(p.x).includes(q)) h.push([r.id + p.r, p.x, 1]);
          }
        }
        // Primero los títulos
        h.sort((a, b) => a[2] - b[2]);
        total += h.length;
        if (!h.length) return "";
        const todo = abiertos.has(n.id) || ns.length === 1,
          l = todo ? h.slice(0, 200) : h.slice(0, POR_NORMA);
        return `<h2>${esc(n.corto)} <small class="suave">${h.length} resultado${h.length === 1 ? "" : "s"}</small></h2>${l.map(([r, x]) => `<p class="hallazgo">${cita(r)}<span>${marca(x, q)}</span></p>`).join("")}${l.length < h.length ? (todo ? `<p class="suave">Se muestran los primeros ${l.length}. Escribe algo más preciso.</p>` : `<button type="button" class="btn mas" data-mas="${n.id}">Ver los ${h.length}</button>`) : ""}`;
      })
      .join("");
    res.innerHTML =
      (lecs.length
        ? `<h2>Lecciones</h2><ul class="partes">${lecs
            .slice(0, 8)
            .map(
              ([s, l]) =>
                `<li><span class="medio"><a href="#s/${s.id}/${l.id}">${esc(l.t)}</a><small>${esc(s.rotulo)}</small></span></li>`
            )
            .join("")}</ul>`
        : "") + (total || lecs.length ? html : "<p>No hay resultados. Prueba con otra palabra o con menos letras.</p>");
  };
  $("#q").oninput = () => {
    clearTimeout(espera);
    abiertos.clear();
    espera = setTimeout(pinta, 180);
  };
  $("#en").onchange = e => {
    filtroBusca = e.target.value;
    pinta();
  };
  $("#res").onclick = e => {
    const b = e.target.closest("[data-mas]");
    if (!b) return;
    abiertos.add(b.dataset.mas);
    pinta();
  };
  pinta();
  if (matchMedia("(hover: hover)").matches) $("#q").focus();
}
