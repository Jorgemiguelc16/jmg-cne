/* Pantalla de una lección */
const BLOQUES = {
  p: x => `<p>${fmt(x)}</p>`,
  lista: x => `<ul>${x.map(i => `<li>${fmt(i)}</li>`).join("")}</ul>`,
  tabla: x =>
    `<div class="tabla"><table><thead><tr>${x.c.map(c => `<th scope="col">${fmt(c)}</th>`).join("")}</tr></thead><tbody>${x.f
      .map(f => `<tr>${f.map(c => `<td>${fmt(c)}</td>`).join("")}</tr>`)
      .join("")}</tbody></table></div>`,
  ejemplo: x =>
    `<div class="ejemplo"><strong>Ejemplo.</strong> ${fmt(x.t)}<ol>${x.pasos.map(p => `<li>${fmt(p)}</li>`).join("")}</ol></div>`,
  ojo: x => `<div class="ojo"><strong>Ojo.</strong> ${fmt(x)}</div>`,
  criterio: x => `<div class="criterio"><strong>Criterio, no es norma.</strong> ${fmt(x)}</div>`
};
function verLeccion(v, s, id) {
  const i = s.lecciones.findIndex(l => l.id === id),
    l = s.lecciones[i];
  if (!l) return ir("s/" + s.id);
  v.innerHTML = `<p><a href="#s/${s.id}">Sección ${s.id}</a></p><h1>${i + 1}. ${esc(l.t)}</h1><p class="suave">${esc(l.min)}</p>
    <article class="leccion">${l.b
      .map(b =>
        Object.entries(b)
          .map(([k, x]) => BLOQUES[k](x))
          .join("")
      )
      .join("")}</article>
    <div class="fila"><button class="btn fuerte" id="listo">Entendido, practicar esto</button>${
      s.lecciones[i + 1] ? `<a class="btn" href="#s/${s.id}/${s.lecciones[i + 1].id}">Siguiente lección</a>` : ""
    }</div>`;
  $("#listo").onclick = () => {
    Almacen.leccion(s.id + "-" + l.id);
    ir(`p/${s.id}/${l.id}`);
  };
}
