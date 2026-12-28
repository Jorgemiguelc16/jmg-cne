/* Pantalla de una lección */
const BLOQUES = {
  figura: x => `<figure class="figura">${FIGURAS[x]}</figure>`,
  p: x => `<p>${fmt(x)}</p>`,
  lista: x => `<ul>${x.map(i => `<li>${fmt(i)}</li>`).join("")}</ul>`,
  tabla: x =>
    `<div class="tabla"><table><thead><tr>${x.c.map(c => `<th scope="col">${fmt(c)}</th>`).join("")}</tr></thead><tbody>${x.f
      .map(f => `<tr>${f.map(c => `<td>${fmt(c)}</td>`).join("")}</tr>`)
      .join("")}</tbody></table></div>`,
  ejemplo: x =>
    `<div class="ejemplo"><strong>Ejemplo.</strong> ${fmt(x.t)}<ol>${x.pasos.map(p => `<li>${fmt(p)}</li>`).join("")}</ol></div>`,
  ojo: x => `<div class="ojo">${ico("ojo")}<div><strong>Ojo.</strong> ${fmt(x)}</div></div>`,
  criterio: x =>
    `<div class="criterio">${ico("idea")}<div><strong>Criterio, no es norma.</strong> ${fmt(x)}</div></div>`
};
function verLeccion(v, s, id) {
  const i = s.lecciones.findIndex(l => l.id === id),
    l = s.lecciones[i];
  if (!l) return ir("s/" + s.id);
  const ant = s.lecciones[i - 1],
    sig = s.lecciones[i + 1],
    citadas = [...new Set([...JSON.stringify(l.b).matchAll(/\[\[([\w.()-]+)\]\]/g)].map(m => m[1]))];
  v.innerHTML = `<div class="marco dos"><div><div class="pasos-lec" aria-label="Lección ${i + 1} de ${s.lecciones.length}">${s.lecciones
    .map(x => `<i class="${x.id === id ? "aqui" : Almacen.d.lecciones[s.id + "-" + x.id] ? "hecha" : ""}"></i>`)
    .join("")}</div>
    <h1>${esc(l.t)}</h1><p class="bajada">${esc(l.min)}</p>
    <article class="leccion">${l.b
      .map(b =>
        Object.entries(b)
          .map(([k, x]) => BLOQUES[k](x))
          .join("")
      )
      .join("")}</article>
    <div class="cierre"><div><h2>¿Quedó claro?</h2><p>Compruébalo ahora con ${itemsDe(s).filter(p => p.l === id).length} ejercicios de esta lección.</p></div>
    <button class="btn fuerte" id="listo">Practicar esta lección ${ico("flecha")}</button></div>
    <nav class="ant-sig" aria-label="Otras lecciones">${ant ? `<a href="#s/${s.id}/${ant.id}">${ico("atras")}<span>${esc(ant.t)}</span></a>` : "<span></span>"}${
      sig ? `<a href="#s/${s.id}/${sig.id}"><span>${esc(sig.t)}</span>${ico("flecha")}</a>` : ""
    }</nav></div><aside class="apoyo"><h2>${esc(s.rotulo)}</h2><ol>${s.lecciones
      .map(
        (x, k) =>
          `<li><a href="#s/${s.id}/${x.id}"${x.id === id ? ' aria-current="page"' : ""}><b>${k + 1}</b>${esc(x.t)}</a></li>`
      )
      .join(
        ""
      )}</ol>${citadas.length ? `<h2>Reglas de esta lección</h2><ul>${citadas.map(r => `<li>${cita(r)}</li>`).join("")}</ul>` : ""}</aside></div>`;
  $("#listo").onclick = () => {
    Almacen.leccion(s.id + "-" + l.id);
    ir(`p/${s.id}/${l.id}`);
  };
}
