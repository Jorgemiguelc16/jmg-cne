/* Biblioteca de normas y página de cada una */
const seccionesDe = n => SECCIONES.filter(s => s.norma === n.id);
function verBiblioteca(v) {
  v.innerHTML = `<div class="marco"><h1>Tus normas</h1><p class="bajada">${NORMAS.length} documentos ordenados por tema. Entra a una para ver sus secciones y qué estudiar en cada una.</p>${GRUPOS_NORMAS.map(
    g =>
      `<section class="grupo" id="g-${g.id}"><div><h2>${esc(g.t)}</h2><p class="suave">${esc(g.d)}</p></div><ul class="normas">${NORMAS.filter(
        n => n.g === g.id
      )
        .map(n => {
          const ss = seccionesDe(n),
            [d, t] = ss.reduce(([a, b], s) => [a + dominio(s)[0], b + dominio(s)[1]], [0, 0]);
          return `<li><a href="#n/${n.id}"><strong>${esc(n.corto)}</strong><span class="medio"><span>${esc(n.nombre)}</span><small>${esc(n.doc)}</small></span>${ss.length ? `<span class="etq">${d} de ${t} dominados</span>` : ""}<span class="pag">${n.pags} págs.</span></a></li>`;
        })
        .join("")}</ul></section>`
  ).join("")}</div>`;
}
function verNorma(v, n, senal) {
  const fila = ([id, t, pag, esencial]) => {
    const s = seccion(id),
      doc = s && s.norma === n.id ? s : null,
      rep = doc ? pendientes(doc).length : 0,
      leidas = doc ? doc.lecciones.filter(l => Almacen.d.lecciones[doc.id + "-" + l.id]).length : 0,
      p = pag
        ? HAY_PDF
          ? `<a href="${urlPdf(pag, n.id)}" target="_blank" rel="noopener">pág. ${pag}</a>`
          : `pág. ${pag}`
        : "";
    return `<li class="${doc ? "abierta" : ""}${id === senal ? " senalada" : ""}"${esencial ? " data-es" : ""}><b>${esc(doc && doc.id === n.id ? "Todo" : id)}</b><span class="medio"><span>${doc ? `<a href="#s/${doc.id}">${esc(t)}</a>` : esc(t)}</span>${
      doc
        ? `<small>${leidas} de ${doc.lecciones.length} lecciones leídas${rep ? `, ${rep} por repasar` : ""}</small>`
        : ""
    }</span>${esencial ? '<span class="marca-es">Esencial</span>' : ""}<span class="pag">${p}</span>${doc ? `<a class="btn fuerte" href="#s/${doc.id}">Estudiar</a>` : '<span class="hueco-btn"></span>'}</li>`;
  };
  const con = seccionesDe(n).length;
  v.innerHTML = `<div class="marco"><h1>${esc(n.nombre)}</h1><p class="bajada">${esc(n.para)}</p>
    <dl class="ficha"><div><dt>Documento</dt><dd>${esc(n.doc)}</dd></div><div><dt>Extensión</dt><dd>${n.pags} páginas</dd></div>${
      HAY_PDF
        ? `<div><dt>Archivo</dt><dd><a href="${urlPdf(1, n.id)}" target="_blank" rel="noopener">Abrir el PDF</a></dd></div>`
        : ""
    }</dl>${n.nota ? `<div class="ojo">${ico("ojo")}<div>${esc(n.nota)}</div></div>` : ""}
    <div class="cab-indice"><h2>Qué contiene</h2>${
      n.partes.length > 9
        ? '<div class="filtro" id="filtro"><button type="button" data-f="" aria-pressed="true">Todo</button><button type="button" data-f="es" aria-pressed="false">Solo lo esencial</button></div>'
        : ""
    }</div><ul class="partes indice">${n.partes.map(fila).join("")}</ul>
    <p class="pie-nota">${con ? "" : "Esta norma todavía no tiene lecciones, solo el índice con sus páginas. "}«Esencial» es un criterio de estudio para instalaciones interiores, no lo dice la norma. No he verificado modificaciones posteriores a tu PDF.</p></div>`;
  $$("#filtro button").forEach(
    b =>
      (b.onclick = () => {
        $$("#filtro button").forEach(x => x.setAttribute("aria-pressed", x === b));
        $$(".indice li").forEach(x => (x.hidden = !!b.dataset.f && !("es" in x.dataset)));
      })
  );
}
