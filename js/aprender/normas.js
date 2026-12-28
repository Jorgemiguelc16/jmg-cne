/* Texto literal de la norma: panel lateral de una regla y buscador */
// Los PDF están solo en la laptop: en el sitio publicado se muestra el número de página, sin enlace
const HAY_PDF = location.protocol === "file:" || location.hostname === "localhost";
const urlPdf = (pag, id) =>
  (location.protocol === "file:"
    ? "../jmg-electric/codigos%20aplicados/" + encodeURIComponent(norma(id).archivo)
    : `/normas/${id}.pdf`) +
  "#page=" +
  pag;
// «050-104(3)» o «EM010-7.1»: la regla, y la ruta del párrafo dentro de ella
function buscarRegla(ref) {
  for (const s of SECCIONES)
    for (const regla of s.reglas) {
      const ruta = ref.slice(regla.id.length);
      if (ref.startsWith(regla.id) && (!ruta || /^[(.]/.test(ruta))) return { s, regla, ruta };
    }
  return null;
}
function abrirRegla(ref) {
  const b = buscarRegla(ref),
    caja = $("#regla");
  if (!b) return;
  const { s, regla, ruta } = b,
    n = norma(s.norma),
    pag = regla.p.find(p => p.r === ruta && ruta)?.pag || regla.pag;
  caja.innerHTML = `<header><div><small class="suave">${esc(n.nombre)}</small><h2>${esc(nombreRegla(regla.id))}. ${esc(regla.t)}</h2></div><button type="button" class="btn" data-cerrar>Cerrar</button></header>
    <p>${HAY_PDF ? `<a href="${urlPdf(pag, n.id)}" target="_blank" rel="noopener">Ver en el PDF, página ${pag}</a>` : `Página ${pag} del PDF`}</p>
    <div class="norma">${regla.p
      .map(
        p =>
          `<p class="n${p.n}${ruta && (p.r === ruta || p.r.startsWith(ruta + "(")) ? " aqui" : ""}">${p.m ? `<b>${/[.)]/.test(p.m) ? p.m : `(${p.m})`}</b>` : ""}<span>${esc(p.x)}</span></p>`
      )
      .join("")}</div>
    <p class="suave">Texto literal de ${esc(n.doc)}, según tu PDF.</p>`;
  caja.hidden = false;
  caja.scrollTop = 0;
  $(".aqui", caja)?.scrollIntoView({ block: "center" });
  $("[data-cerrar]", caja).focus({ preventScroll: true });
}
// Buscador en el texto de todas las normas que se pueden estudiar, o el índice de una sección (soloEsta)
function verBuscar(v, soloEsta) {
  v.innerHTML = `<div class="marco busca">${soloEsta ? cabeceraSeccion(soloEsta, "texto") : `<h1>Buscar en las normas</h1><p class="bajada">Busca en el texto literal de ${SECCIONES.map(s => esc(s.rotulo)).join(" y ")}.</p>`}
    <label for="q">Palabra o número de regla</label><input id="q" class="buscar" type="search" autocomplete="off"><div id="res" aria-live="polite"></div></div>`;
  const marca = (x, q) => {
    const i = sinTildes(x).indexOf(q);
    return i < 0
      ? esc(x)
      : `${esc(x.slice(0, i))}<mark>${esc(x.slice(i, i + q.length))}</mark>${esc(x.slice(i + q.length))}`;
  };
  const pinta = () => {
    const q = sinTildes($("#q").value.trim());
    let total = 0;
    const html = (soloEsta ? [soloEsta] : SECCIONES)
      .map(s => {
        const res = [];
        for (const r of s.reglas) {
          if (!q || sinTildes(nombreRegla(r.id) + " " + r.t).includes(q)) res.push([r.id, r.t]);
          if (q) for (const p of r.p) if (sinTildes(p.x).includes(q)) res.push([r.id + p.r, p.x]);
        }
        total += res.length;
        return res.length
          ? `<h2>${esc(s.rotulo)} <small class="suave">${res.length} resultado${res.length === 1 ? "" : "s"}</small></h2>${res.map(([r, x]) => `<p class="hallazgo">${cita(r)}<span>${marca(x, q)}</span></p>`).join("")}`
          : "";
      })
      .join("");
    $("#res").innerHTML = total
      ? html
      : "<p>No hay resultados en las normas que ya se pueden estudiar. Prueba con otra palabra.</p>";
  };
  $("#q").oninput = pinta;
  pinta();
}
