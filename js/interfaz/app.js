/* Navegación por la dirección: #inicio, #normas, #n/cne (norma), #s/050 (sección), #s/050/l1 (lección), #m/050 (mapa),
   #t/050 (texto), #p/050/mixta (práctica), #p/todo/repaso, #repaso, #buscar, #progreso */
const ir = r => {
  if (location.hash === "#" + r) mostrar();
  else location.hash = r;
};
function dibujarLateral() {
  const h = location.hash.slice(1) || "inicio",
    rep = pendientes().length;
  const a = (r, i, t, si = h === r, n = 0) =>
    `<a href="#${r}"${si ? ' aria-current="page"' : ""}>${ico(i)}<span>${t}</span>${n ? `<b class="cuenta">${n}</b>` : ""}</a>`;
  const enNormas = /^(normas|n\/|s\/|m\/|t\/|p\/)/.test(h) && !h.endsWith("/repaso");
  $("#lateral").innerHTML =
    `<a class="marca" href="#inicio" aria-label="JMG CNE, inicio">${ico("rayo")}</a>${a("inicio", "inicio", "Inicio")}${a("normas", "libro", "Normas", enNormas)}${a("repaso", "repaso", "Repaso", h === "repaso" || h.endsWith("/repaso"), rep)}${a("buscar", "buscar", "Buscar")}${a("progreso", "progreso", "Progreso")}`;
  dibujarBarra();
}
// Barra superior: racha, meta del día y tema
function dibujarBarra() {
  const n = Almacen.d.dias[hoy()] || 0,
    r = racha(),
    gris = document.documentElement.dataset.tema === "gris",
    c = 2 * Math.PI * 9;
  $("#barra").innerHTML =
    `<a class="nombre" href="#inicio">JMG <span>CNE</span></a><div class="fila"><span class="chip${r ? " viva" : ""}">${ico("racha")}<b>${r}</b> día${r === 1 ? "" : "s"}</span>
    <span class="chip"><svg class="aro" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9" stroke-dasharray="${Math.min(1, n / META) * c} ${c}"/></svg><b>${n}/${META}</b> hoy</span>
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
  if (p === "normas") {
    verBiblioteca(v);
  } else if (p === "n" && norma(id)) verNorma(v, norma(id));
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
  // #normas/seguridad abre la biblioteca en ese tema
  if (p === "normas" && id) $("#g-" + id)?.scrollIntoView();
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
