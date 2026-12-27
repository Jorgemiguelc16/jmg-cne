/* Navegación por la dirección: #inicio, #s/050, #s/050/l1, #m/050, #m/050/completar, #p/050/mixta, #normas */
const ir = r => {
  if (location.hash === "#" + r) mostrar();
  else location.hash = r;
};
function dibujarLateral() {
  const h = location.hash.slice(1) || "inicio",
    rep = pendientes().length;
  const a = (r, t, si = h === r) => `<a href="#${r}"${si ? ' aria-current="page"' : ""}>${t}</a>`;
  $("#lateral").innerHTML =
    `<div class="marca">JMG <span>CNE</span></div>${a("inicio", "Inicio")}${a("p/050/repaso", `Repaso de hoy${rep ? ` (${rep})` : ""}`)}${a("normas", "Buscar en la norma")}
    <div class="grupo">Sección 050</div>${a("s/050", "Lecciones", h.startsWith("s/050"))}${a("m/050", "Mapa conceptual", h.startsWith("m/050"))}${a("p/050/mixta", "Práctica mixta")}${a("p/050/casos", "Casos con cálculo")}
    <div class="grupo">Próximas secciones</div>${SECCIONES.filter(s => !s.lecciones)
      .map(s => `<div class="pronto">${s.id} ${esc(s.t)}</div>`)
      .join("")}
    <div class="pie"><button type="button" id="tema">${document.documentElement.dataset.tema === "gris" ? "Usar tema claro" : "Usar tema gris"}</button></div>`;
  $("#tema").onclick = () => {
    const t = document.documentElement.dataset.tema === "gris" ? "claro" : "gris";
    document.documentElement.dataset.tema = t;
    try {
      localStorage.setItem("jmg-cne-tema", t);
    } catch (e) {}
    dibujarLateral();
  };
}
function mostrar() {
  const [p, id, x] = (location.hash.slice(1) || "inicio").split("/"),
    v = $("#vista"),
    s = seccion(id);
  $("#regla").hidden = true;
  dibujarLateral();
  if (p === "normas") verNormas(v);
  else if (p === "s" && s?.lecciones) x ? verLeccion(v, s, x) : verSeccion(v, s);
  else if (p === "m" && s?.mapa) verMapa(v, s, x);
  else if (p === "p" && s?.preguntas) verPractica(v, s, x || "mixta");
  else verInicio(v);
  if (Almacen.falla)
    v.insertAdjacentHTML(
      "afterbegin",
      '<p class="aviso">El navegador no deja guardar tu progreso. Revisa que no estés en modo privado.</p>'
    );
  v.scrollTop = 0;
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
