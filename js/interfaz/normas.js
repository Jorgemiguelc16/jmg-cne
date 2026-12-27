/* Biblioteca de normas y página de cada una */
const seccionesDe = n => SECCIONES.filter(s => s.norma === n.id);
function verBiblioteca(v) {
  v.innerHTML = `<h1>Tus normas</h1><p class="bajada">${NORMAS.length} documentos ordenados por tema. Entra a una para ver sus secciones y qué estudiar en cada una.</p>${GRUPOS_NORMAS.map(
    g =>
      `<section class="grupo" id="g-${g.id}"><h2>${esc(g.t)}</h2><p class="suave">${esc(g.d)}</p><ul class="normas">${NORMAS.filter(
        n => n.g === g.id
      )
        .map(n => {
          const ss = seccionesDe(n),
            [d, t] = ss.reduce(([a, b], s) => [a + dominio(s)[0], b + dominio(s)[1]], [0, 0]);
          return `<li><a href="#n/${n.id}"><strong>${esc(n.corto)}</strong><span class="medio"><span>${esc(n.nombre)}</span><small>${esc(n.doc)}</small></span><span class="estado">${
            ss.length
              ? `<b>Para estudiar</b><small>${d} de ${t} dominados</small>`
              : `<small>${n.escaneado ? "Índice y PDF escaneado" : "Índice disponible"}</small>`
          }</span></a></li>`;
        })
        .join("")}</ul></section>`
  ).join("")}`;
}
function verNorma(v, n) {
  const fila = ([id, t, pag, esencial]) => {
    const s = seccion(id),
      doc = s && s.norma === n.id ? s : null,
      rep = doc ? pendientes(doc).length : 0,
      leidas = doc ? doc.lecciones.filter(l => Almacen.d.lecciones[doc.id + "-" + l.id]).length : 0,
      p = pag
        ? HAY_PDF
          ? `<a href="${urlPdf(pag, n.id)}" target="_blank" rel="noopener">PDF pág. ${pag}</a>`
          : `pág. ${pag}`
        : "";
    return `<li class="${doc ? "abierta" : ""}"><b>${esc(doc && doc.id === n.id ? "Todo" : id)}</b><span class="medio"><span>${doc ? `<a href="#s/${doc.id}">${esc(t)}</a>` : esc(t)}</span>${
      doc
        ? `<small>${leidas} de ${doc.lecciones.length} lecciones leídas${rep ? `, ${rep} por repasar` : ""}</small>`
        : ""
    }</span>${esencial ? '<span class="marca-es">Esencial</span>' : ""}<span class="pag">${p}</span>${doc ? `<a class="btn fuerte" href="#s/${doc.id}">Estudiar</a>` : '<span class="pronto">En preparación</span>'}</li>`;
  };
  v.innerHTML = `<a class="volver" href="#normas">${ico("atras")} Tus normas</a><h1>${esc(n.nombre)}</h1><p class="bajada">${esc(n.para)}</p>
    <dl class="ficha"><div><dt>Documento</dt><dd>${esc(n.doc)}</dd></div><div><dt>Extensión</dt><dd>${n.pags} páginas</dd></div>${
      HAY_PDF
        ? `<div><dt>Archivo</dt><dd><a href="${urlPdf(1, n.id)}" target="_blank" rel="noopener">Abrir el PDF</a></dd></div>`
        : ""
    }</dl>${n.nota ? `<div class="ojo">${ico("ojo")}<div>${esc(n.nota)}</div></div>` : ""}
    <h2>Qué contiene</h2><ul class="partes">${n.partes.map(fila).join("")}</ul>
    <p class="suave">«Esencial» es un criterio de estudio para instalaciones interiores, no lo dice la norma. No he verificado modificaciones posteriores a tu PDF.</p>`;
}
