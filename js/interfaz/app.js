/* Navegación por la dirección: #inicio, #normas, #n/cne (norma), #s/050 (sección), #s/050/l1 (lección), #m/050 (mapa),
   #t/050 (texto), #p/050/mixta (práctica), #p/todo/repaso, #repaso, #buscar, #progreso */
const ir = r => {
  if (location.hash === "#" + r) mostrar();
  else location.hash = r;
};
// Norma abierta según la dirección, para marcarla en el menú y en las migas
function normaAbierta() {
  const [p, id] = location.hash.slice(1).split("/");
  return p === "n" ? norma(id) : /^[smtp]$/.test(p) && seccion(id) ? norma(seccion(id).norma) : null;
}
function dibujarLateral() {
  const h = location.hash.slice(1) || "inicio",
    rep = pendientes().length,
    abierta = normaAbierta();
  const a = (r, i, t, si = h === r, n = 0) =>
    `<a href="#${r}"${si ? ' aria-current="page"' : ""}>${ico(i)}<span>${t}</span>${n ? `<b class="cuenta">${n}</b>` : ""}</a>`;
  const grupo = g => {
    const ns = NORMAS.filter(n => n.g === g.id);
    return `<details name="tema"${ns.includes(abierta) || (!abierta && g === GRUPOS_NORMAS[0]) ? " open" : ""}><summary>${esc(g.t)}</summary><div>${ns
      .map(
        n =>
          `<a href="#n/${n.id}"${n === abierta ? ' aria-current="true"' : ""}>${esc(n.corto)}${seccionesDe(n).length ? '<span class="punto" title="Con lecciones"></span>' : ""}</a>`
      )
      .join("")}</div></details>`;
  };
  $("#lateral").innerHTML =
    `<a class="marca" href="#inicio"><span class="cuadro">${ico("rayo")}</span><span><b>JMG CNE</b><small>Código y normas eléctricas</small></span></a>${a("inicio", "inicio", "Inicio")}${a("normas", "libro", "Normas", /^normas/.test(h))}${a("repaso", "repaso", "Repaso", h === "repaso" || h === "p/todo/repaso", rep)}${a("buscar", "buscar", "Buscar")}${a("progreso", "progreso", "Progreso")}<div class="arbol">${GRUPOS_NORMAS.map(grupo).join("")}</div>`;
  dibujarBarra();
}
// Dónde estás: Normas > CNE Utilización > Sección 050 > lección
function migas() {
  const [p, id, x] = (location.hash.slice(1) || "inicio").split("/"),
    n = normaAbierta(),
    s = n && p !== "n" ? seccion(id) : null,
    l = s && p === "s" && x ? s.lecciones.findIndex(k => k.id === x) + 1 : 0,
    fijas = { normas: "Normas", repaso: "Repaso", buscar: "Buscar", progreso: "Progreso", p: "Repaso" };
  if (!n) return `<b>${fijas[p] || "Inicio"}</b>`;
  const sec = s && s.id !== n.id ? "Sección " + s.id : s && l ? "Lecciones" : "";
  const partes = [
    ["normas", "Normas"],
    ["n/" + n.id, n.corto]
  ];
  if (sec) partes.push(["s/" + s.id, sec]);
  if (l) partes.push(["", "Lección " + l]);
  // En el celular solo se ven las dos últimas
  const k = partes.length;
  return partes
    .map(([h, t], i) => {
      const cl = i < k - 2 ? ' class="medio-miga"' : "";
      return i === k - 1 ? `<b>${esc(t)}</b>` : `<a${cl} href="#${h}">${esc(t)}</a><i${cl}></i>`;
    })
    .join("");
}
// Barra superior: ubicación, racha, meta del día y tema
function dibujarBarra() {
  const n = Almacen.d.dias[hoy()] || 0,
    r = racha(),
    gris = document.documentElement.dataset.tema === "gris",
    c = 2 * Math.PI * 9;
  $("#barra").innerHTML =
    `<nav class="migas" aria-label="Ubicación">${migas()}</nav><div class="estado-dia"><span class="dato${r ? " viva" : ""}" title="Días seguidos">${ico("racha")}<b>${r}</b><span class="larga">día${r === 1 ? "" : "s"}</span></span>
    <span class="dato" title="Respuestas de hoy"><svg class="aro" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9" stroke-dasharray="${Math.min(1, n / META) * c} ${c}"/></svg><b>${n}/${META}</b><span class="larga">hoy</span></span>
    <button type="button" class="btn-ico" id="tema" aria-label="${gris ? "Usar tema claro" : "Usar tema gris"}" title="${gris ? "Tema claro" : "Tema gris"}">${ico("tema")}</button></div>`;
  $("#tema").onclick = () => {
    const t = gris ? "claro" : "gris";
    document.documentElement.dataset.tema = t;
    try {
      localStorage.setItem("jmg-cne-tema", t);
    } catch (e) {}
    dibujarBarra();
  };
}
function mostrar() {
  const [p, id, x] = (location.hash.slice(1) || "inicio").split("/"),
    v = $("#vista"),
    s = seccion(id);
  $("#regla").hidden = true;
  dibujarLateral();
  if (s) actual(s.id);
  if (p === "normas") verBiblioteca(v);
  else if (p === "n" && norma(id)) verNorma(v, norma(id), x);
  else if (p === "repaso") verRepaso(v);
  else if (p === "buscar") verBuscar(v);
  else if (p === "progreso") verProgreso(v);
  else if (p === "s" && s) x ? verLeccion(v, s, x) : verSeccion(v, s);
  else if (p === "m" && s) verMapa(v, s, x);
  else if (p === "t" && s) verBuscar(v, s);
  else if (p === "p" && (s || id === "todo")) verPractica(v, s, s ? x || "mixta" : "repaso");
  else verInicio(v);
  if (Almacen.falla)
    v.insertAdjacentHTML(
      "afterbegin",
      '<p class="aviso">El navegador no deja guardar tu progreso. Revisa que no estés en modo privado.</p>'
    );
  v.scrollTop = 0;
  // #normas/seguridad abre la biblioteca en ese tema, y #n/cne/060 señala esa parte del índice
  if (p === "normas" && id) $("#g-" + id)?.scrollIntoView();
  $(".senalada")?.scrollIntoView({ block: "center" });
}
document.addEventListener("click", e => {
  const r = e.target.closest("[data-regla]");
  if (r) {
    e.preventDefault();
    abrirRegla(r.dataset.regla);
  }
  if (e.target.closest("[data-cerrar]")) $("#regla").hidden = true;
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") $("#regla").hidden = true;
});
addEventListener("hashchange", mostrar);
Almacen.leer();
mostrar();
