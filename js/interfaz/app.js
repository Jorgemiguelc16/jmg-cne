/* Navegación por la dirección. id = sección (050), norma (rm111, cne) o «todo»:
   #inicio, #n/id (norma), #s/id (ruta de estudio), #s/050/l1 (lección), #m/050 y #m/050/completar (mapa),
   #p/050/mixta (práctica), #k/050 (tarjetas), #r/050 (reto), #e/050 (examen), #t/050 (texto), #repaso, #buscar, #progreso */
const ir = r => {
  if (location.hash === "#" + r) mostrar();
  else location.hash = r;
};
const partesRuta = () => (location.hash.slice(1) || "inicio").split("/");
// Norma abierta según la dirección, para marcarla en el menú y en la ubicación
function normaAbierta() {
  const [p, id] = partesRuta();
  return /^[nsmtpkre]$/.test(p) ? norma(id) || (seccion(id) && norma(seccion(id).norma)) : null;
}
function dibujarLateral() {
  const h = partesRuta().join("/"),
    [, id] = partesRuta(),
    rep = pendientes().length + tarjetasHoy().length,
    abierta = normaAbierta(),
    antes = $("#lateral .arbol")?.scrollTop;
  const a = (r, i, t, si = h === r, n = 0) =>
    `<a href="#${r}"${si ? ' aria-current="page"' : ""}>${ico(i)}<span>${t}</span>${n ? `<b class="cuenta">${n}</b>` : ""}</a>`;
  const hecha = s => (leidas(s) === s.lecciones.length ? ico("listo") : "");
  // Dentro del CNE, el menú muestra sus secciones; fuera, las normas por tema
  const arbol =
    abierta?.id === "cne"
      ? `<a class="titulo-arbol" href="#n/cne"${id === "cne" ? ' aria-current="page"' : ""}>CNE Utilización</a>${GRUPOS_CNE.map(
          (g, i) => {
            const dentro = g.s.includes(id);
            return `<details name="tema"${dentro || (id === "cne" && !i) ? " open" : ""}><summary>${esc(g.t)}</summary><div>${g.s
              .map(
                k =>
                  `<a href="#s/${k}"${k === id ? ' aria-current="true"' : ""}><b>${k === "Tablas" ? "Tab." : k}</b><span>${esc(seccion(k).t)}</span>${hecha(seccion(k))}</a>`
              )
              .join("")}</div></details>`;
          }
        ).join("")}<a class="otras" href="#inicio">${ico("atras")}<span>Todas las normas</span></a>`
      : GRUPOS_NORMAS.map(
          g =>
            `<div class="tema-menu"><small>${esc(g.t)}</small>${NORMAS.filter(n => n.g === g.id)
              .map(
                n =>
                  `<a href="#${rutaNorma(n)}"${n === abierta ? ' aria-current="true"' : ""}><span>${esc(n.corto)}</span></a>`
              )
              .join("")}</div>`
        ).join("");
  $("#lateral").innerHTML =
    `<a class="marca" href="#inicio">${LOGO}<small>CNE y normas eléctricas</small></a>${a("inicio", "inicio", "Normas", h === "inicio" || h === "normas")}${a("repaso", "repaso", "Repaso", h === "repaso" || id === "todo", rep)}${a("buscar", "buscar", "Buscar", /^buscar/.test(h))}${a("progreso", "progreso", "Progreso")}<div class="arbol">${arbol}</div>`;
  const ar = $("#lateral .arbol"),
    yo = $("[aria-current]", ar);
  ar.scrollTop = antes || 0;
  if (yo && (yo.offsetTop < ar.scrollTop || yo.offsetTop + yo.offsetHeight > ar.scrollTop + ar.clientHeight))
    ar.scrollTop = yo.offsetTop - ar.clientHeight / 2;
  dibujarBarra();
}
// Dónde estás: Normas > CNE Utilización > 050 > Lección 1
const NOMBRE_PASO = { m: "Mapa", t: "Texto", k: "Tarjetas", r: "Reto", e: "Examen" };
function migas() {
  const [p, id, x] = partesRuta(),
    n = normaAbierta(),
    s = seccion(id),
    fijas = { repaso: "Repaso de hoy", buscar: "Buscar", progreso: "Progreso" };
  if (!n && id !== "todo") return `<b>${fijas[p] || "Normas"}</b>`;
  const partes =
    id === "todo"
      ? [["repaso", "Repaso de hoy"]]
      : [
          ["inicio", "Normas"],
          [rutaNorma(n), n.corto]
        ];
  if (s && s.id !== n.id) partes.push(["s/" + s.id, s.id === "Tablas" ? "Tablas" : "Sección " + s.id]);
  const l = s && x ? s.lecciones.findIndex(k => k.id === x) + 1 : 0,
    paso =
      p === "p"
        ? NOMBRE_SESION[x] || (l ? "Práctica " + l : "Práctica")
        : p === "s" && l
          ? "Lección " + l
          : NOMBRE_PASO[p];
  if (paso) partes.push(["", paso]);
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
    `${LOGO}<nav class="migas" aria-label="Ubicación">${migas()}</nav><div class="estado-dia"><span class="dato${r ? " viva" : ""}" title="Días seguidos">${ico("racha")}<b>${r}</b><span class="larga">día${r === 1 ? "" : "s"}</span></span>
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
  const [p, id, x] = partesRuta(),
    v = $("#vista"),
    s = seccion(id),
    n = norma(id),
    a = ambito(id);
  $("#regla").hidden = true;
  if (s) actual(s.id);
  dibujarLateral();
  if (p === "n" && n) n.id === "cne" ? (seccion(x) ? ir("s/" + x) : verCNE(v)) : verSeccion(v, s);
  else if (p === "repaso") verRepaso(v);
  else if (p === "buscar") verBuscar(v, id);
  else if (p === "progreso") verProgreso(v);
  else if (p === "s" && s) x ? verLeccion(v, s, x) : verSeccion(v, s);
  else if (p === "m" && s) verMapa(v, s, x);
  else if (p === "t" && s) verTexto(v, s);
  else if (p === "p" && a) verPractica(v, a, x || (s ? "mixta" : "repaso"));
  else if (p === "k" && a) verTarjetas(v, a);
  else if (p === "r" && a) verReto(v, a);
  else if (p === "e" && a) verExamen(v, a);
  else verInicio(v);
  if (Almacen.falla)
    v.insertAdjacentHTML(
      "afterbegin",
      '<p class="aviso">El navegador no deja guardar tu progreso. Revisa que no estés en modo privado.</p>'
    );
  v.scrollTop = 0;
  // Las direcciones antiguas #normas/tema llevan a ese tema del inicio
  if (p === "normas" && id) $("#g-" + id)?.scrollIntoView();
}
document.addEventListener("click", e => {
  const r = e.target.closest("[data-regla]");
  if (r) {
    e.preventDefault();
    abrirRegla(r.dataset.regla);
  }
  if (e.target.closest("[data-cerrar]")) cerrarPanel();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") cerrarPanel();
});
addEventListener("hashchange", mostrar);
Almacen.leer();
mostrar();
