/* Pantalla de progreso: racha, últimos siete días, dominio por lección y copia de seguridad */
const META = 15; // respuestas por día
function racha() {
  let n = 0,
    d = Almacen.d.dias[hoy()] ? 0 : -1; // si hoy aún no practica, la racha de ayer sigue viva
  while (Almacen.d.dias[hoy(d)]) {
    n++;
    d--;
  }
  return n;
}
// Barras de los últimos siete días
function graficoSemana(cl = "") {
  const sem = [-6, -5, -4, -3, -2, -1, 0].map(k => {
      const f = new Date();
      f.setDate(f.getDate() + k);
      return [f.toLocaleDateString("es-PE", { weekday: "short" }), Almacen.d.dias[hoy(k)] || 0];
    }),
    max = Math.max(META, ...sem.map(x => x[1]));
  return `<div class="semana ${cl}">${sem.map(([n, x]) => `<div>${x || ""}<i class="${x ? "con" : ""}" style="height:${(x / max) * 58}%"></i><small>${n}</small></div>`).join("")}</div>`;
}
function verProgreso(v) {
  const [d, t] = SECCIONES.map(s => dominio(s)).reduce(([a, b], [x, y]) => [a + x, b + y], [0, 0]),
    it = Object.values(Almacen.d.items),
    ok = it.reduce((a, x) => a + x.ok, 0),
    tot = ok + it.reduce((a, x) => a + x.mal, 0),
    notas = Object.entries(Almacen.d.marcas || {})
      .filter(([k]) => k.endsWith("-examen"))
      .map(([k, x]) => [ambito(k.slice(0, -7)), x])
      .filter(([a]) => a);
  v.innerHTML = `<div class="marco"><h1>Tu progreso</h1><ul class="cifras"><li><b>${racha()}</b> ${racha() === 1 ? "día seguido" : "días seguidos"}</li><li><b>${tot}</b> respuestas</li><li><b>${tot ? Math.round((100 * ok) / tot) + " %" : "–"}</b> correctas</li><li><b>${d} de ${t}</b> ejercicios dominados</li></ul>
    <p class="suave">Un ejercicio queda dominado cuando lo aciertas en tres repasos espaciados.</p>
    <h2>Respuestas de los últimos 7 días</h2>${graficoSemana("grande")}
    ${notas.length ? `<h2>Mejores notas</h2><ul class="partes">${notas.map(([a, x]) => `<li><span class="medio"><a href="#${a.volver}"><strong>${esc(a.rotulo)}</strong></a></span><b class="nota-ex">${num(x, 1)} / 20</b><a class="btn" href="#e/${a.id}">Mejorarla</a></li>`).join("")}</ul>` : ""}
    <h2>Avance por sección</h2>${tablaAvance()}
    <h2>Copia de seguridad</h2><p>Tu progreso se guarda solo en este navegador. Descarga una copia para no perderlo o para llevarlo a otro equipo.</p>
    <div class="fila"><button class="btn" id="bajar">${ico("bajar")} Descargar copia</button><button class="btn" id="subir">${ico("subir")} Recuperar copia</button><input type="file" id="archivo" accept=".json" hidden></div><p id="msj" role="status"></p></div>`;
  $("#bajar").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(Almacen.d, null, 1)], { type: "application/json" }));
    a.download = `jmg-cne-progreso-${hoy()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $("#subir").onclick = () => $("#archivo").click();
  $("#archivo").onchange = async e => {
    let nuevo = null;
    try {
      nuevo = JSON.parse(await e.target.files[0].text());
    } catch (x) {}
    e.target.value = "";
    if (!esProgreso(nuevo))
      return void ($("#msj").textContent = "Ese archivo no es una copia de JMG - CNE. Tu progreso no cambió.");
    if (!confirm("Esto reemplaza tu progreso actual por el de la copia. ¿Continuar?")) return;
    Almacen.d = nuevo;
    Almacen.guardar();
    mostrar();
  };
}
