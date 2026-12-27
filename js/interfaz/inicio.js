/* Inicio: qué toca hoy, avance de la sección y respaldo del progreso */
const dominio = (s, l) => {
  const it = itemsDe(s).filter(p => !l || p.l === l);
  return [it.filter(p => Almacen.dominada(p.id)).length, it.length];
};
function verInicio(v) {
  const s = seccion("050"),
    rep = pendientes().length,
    sig = s.lecciones.find(l => !Almacen.d.lecciones[s.id + "-" + l.id]),
    [d, t] = dominio(s);
  v.innerHTML = `<h1>${rep ? `Tienes ${rep} ${rep > 1 ? "preguntas" : "pregunta"} para repasar` : sig ? `Sigue con: ${esc(sig.t)}` : "Lecciones completas. Toca practicar"}</h1>
    <p class="suave">${Almacen.d.dias[hoy()] || 0} respuestas hoy. ${d} de ${t} ejercicios dominados en la Sección 050.</p>
    <div class="fila">${rep ? '<a class="btn fuerte" href="#p/050/repaso">Repasar ahora</a>' : ""}${sig ? `<a class="btn${rep ? "" : " fuerte"}" href="#s/050/${sig.id}">${rep ? "Continuar lecciones" : "Empezar la lección"}</a>` : ""}<a class="btn" href="#p/050/mixta">Práctica mixta</a></div>
    <h2>Sección 050: Cargas de circuitos y factores de demanda</h2>${listaLecciones(s)}
    <h2>Tu progreso</h2><p>Se guarda solo en este navegador. Descarga una copia de vez en cuando para no perderlo.</p>
    <div class="fila"><button class="btn" id="bajar">Descargar copia</button><button class="btn" id="subir">Recuperar copia</button><input type="file" id="archivo" accept=".json" hidden></div><p id="msj" role="status"></p>`;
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
const listaLecciones = s =>
  `<ol class="lista-lec">${s.lecciones
    .map((l, i) => {
      const [d, t] = dominio(s, l.id),
        h = Almacen.d.lecciones[s.id + "-" + l.id];
      return `<li class="${h ? "hecha" : ""}"><a href="#s/${s.id}/${l.id}"><span class="n">${i + 1}</span><span><strong>${esc(l.t)}</strong><span class="suave">${esc(l.min)}</span></span><span class="dom suave">${d} de ${t} dominados</span></a></li>`;
    })
    .join("")}</ol>`;
function verSeccion(v, s) {
  v.innerHTML = `<h1>Sección ${s.id}: ${esc(s.t)}</h1><p class="suave">${s.lecciones.length} lecciones, ${s.preguntas.length} preguntas y ${s.casos.length} tipos de casos con cálculo.</p>${listaLecciones(s)}`;
}
