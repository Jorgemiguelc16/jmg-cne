/* Texto literal de la norma: panel lateral de una regla y buscador */
// El PDF está solo en la laptop: en el sitio publicado se muestra el número de página, sin enlace
const HAY_PDF = location.protocol === "file:" || location.hostname === "localhost";
const urlPdf = pag =>
  (location.protocol === "file:" ? "../jmg-electric/codigos%20aplicados/CNE%20-%202006.pdf" : "/normas/cne.pdf") +
  "#page=" +
  pag;
function buscarRegla(ref) {
  const m = ref.match(/^(\d{3})-\d{3}/),
    regla = m && (seccion(m[1])?.reglas || []).find(r => r.id === m[0]);
  if (!regla) return null;
  const ruta = ref.slice(m[0].length);
  return { regla, ruta, existe: !ruta || regla.p.some(p => p.r === ruta) };
}
function abrirRegla(ref) {
  const b = buscarRegla(ref),
    caja = $("#regla");
  if (!b) return;
  const { regla, ruta } = b,
    pag = regla.p.find(p => p.r === ruta && ruta)?.pag || regla.pag;
  caja.innerHTML = `<header><h2>${regla.id} ${esc(regla.t)}</h2><button type="button" class="btn" data-cerrar>Cerrar</button></header>
    <p>${HAY_PDF ? `<a href="${urlPdf(pag)}" target="_blank" rel="noopener">Ver en el PDF, página ${pag}</a>` : `Página ${pag} del PDF del CNE - Utilización 2006`}</p>
    <div class="norma">${regla.p
      .map(
        p =>
          `<p class="n${p.n}${ruta && p.r.startsWith(ruta) ? " aqui" : ""}">${p.m ? `<b>(${p.m})</b>` : ""}<span>${esc(p.x)}</span></p>`
      )
      .join("")}</div>
    <p class="suave">Texto literal del CNE - Utilización 2006, con sus erratas.</p>`;
  caja.hidden = false;
  caja.scrollTop = 0;
  $(".aqui", caja)?.scrollIntoView({ block: "center" });
  $("[data-cerrar]", caja).focus({ preventScroll: true });
}
function verNormas(v) {
  v.innerHTML = `<div class="hoja"><h1>Buscar en la norma</h1><p class="suave">Texto literal de la Sección 050. Prueba con «sótano», «cocina» o «050-104».</p>
    <label for="q">Palabra o número de regla</label><input id="q" class="buscar" type="search" autocomplete="off"><div id="res" aria-live="polite"></div></div>`;
  const pinta = () => {
    const q = sinTildes($("#q").value.trim()),
      reglas = SECCIONES.flatMap(s => s.reglas || []);
    if (!q) {
      $("#res").innerHTML = `<ul class="lista-lec">${reglas
        .map(r => `<li><a href="#" data-regla="${r.id}"><strong>${r.id}</strong><span>${esc(r.t)}</span></a></li>`)
        .join("")}</ul>`;
      return;
    }
    const res = [];
    for (const r of reglas) {
      if (sinTildes(r.id + " " + r.t).includes(q)) res.push([r.id, r.t]);
      for (const p of r.p) if (sinTildes(p.x).includes(q)) res.push([r.id + p.r, p.x]);
    }
    const marca = x => {
      // sinTildes conserva el largo en este texto (letras con tilde precompuestas)
      const i = sinTildes(x).indexOf(q);
      return i < 0
        ? esc(x)
        : `${esc(x.slice(0, i))}<mark>${esc(x.slice(i, i + q.length))}</mark>${esc(x.slice(i + q.length))}`;
    };
    $("#res").innerHTML = res.length
      ? `<p class="suave">${res.length} resultado${res.length > 1 ? "s" : ""}</p>${res.map(([r, x]) => `<p class="hallazgo">${cita(r)}<br>${marca(x)}</p>`).join("")}`
      : "<p>No hay resultados en la Sección 050. Prueba con otra palabra.</p>";
  };
  $("#q").oninput = pinta;
  pinta();
}
