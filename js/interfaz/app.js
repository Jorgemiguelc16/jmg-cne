/* Navegación por la dirección: #inicio, #s/050, #s/050/l1, #m/050, #m/050/completar, #p/050/mixta, #normas */
const ir = r => {
  if (location.hash === "#" + r) mostrar();
  else location.hash = r;
};
function dibujarLateral() {
  const h = location.hash.slice(1) || "inicio",
    rep = pendientes().length;
  const a = (r, i, t, si = h === r, n = 0) =>
    `<a href="#${r}"${si ? ' aria-current="page"' : ""}>${ico(i)}<span>${t}</span>${n ? `<b class="cuenta">${n}</b>` : ""}</a>`;
  $("#lateral").innerHTML =
    `<a class="marca" href="#inicio" aria-label="JMG CNE, inicio">${ico("rayo")}</a>${a("inicio", "inicio", "Inicio")}${a("s/050", "libro", "Lecciones", h.startsWith("s/"))}${a("m/050", "mapa", "Mapa", h.startsWith("m/"))}${a("p/050/mixta", "practica", "Práctica", /^p\/050\/(?!casos|repaso)/.test(h))}${a("p/050/casos", "calculo", "Casos")}${a("p/050/repaso", "repaso", "Repaso", h === "p/050/repaso", rep)}${a("normas", "buscar", "Norma")}${a("progreso", "progreso", "Progreso")}`;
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
  if (p === "normas") verNormas(v);
  else if (p === "progreso") verProgreso(v);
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
