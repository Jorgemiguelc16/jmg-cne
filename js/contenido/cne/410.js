/* CNE, Sección 410. Formato en js/base/indice.js */
SECCION("410", {
  lecciones: [
    ["l1", "Protección catódica", "Corriente continua para que una tubería enterrada no se corroa.", [
      { s: "Qué es" },
      { c: "Se hace pasar corriente continua del suelo hacia la tubería para frenar su corrosión. La fuente es un rectificador." },
      { s: "Cableado de corriente continua" },
      { t: [["Instalación bajo tierra", "Profundidad mínima"], [["Directo", "450 mm"], ["En canalización o con protección", "200 mm"]]] },
      "Regla [[410-002(1)]]. Conductores de **4 mm²** como mínimo ([[410-004(1)]]).",
      { s: "Circuito del rectificador" },
      "Solo para el rectificador, con interruptor que se bloquee en cerrado ([[410-008]]).",
      { s: "Seguridad de las personas" },
      { k: [["10 V", "Diferencia máxima entre el sistema y un punto a 1 m, si hay más de 50 V disponibles", "410-010"]] },
      "Se colocan avisos para apagar el sistema antes de desconectar o cambiar una tubería ([[410-012]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Sección mínima de los conductores de corriente continua?", ["4 mm²", "1,5 mm²", "2,5 mm²", "10 mm²"], "No menor de 4,0 mm², salvo instrumentación y referencia.", "410-004(1)"],
    ["q2", "l1", "vf", "El circuito del rectificador puede alimentar también una luminaria.", false, "Debe proporcionar energía solamente para el rectificador.", "410-008"],
    ["q3", "l1", "op", "¿Qué se hace antes de cambiar un tramo de tubería protegida?", ["Apagar la protección catódica", "Mojar la tubería", "Aumentar la tensión", "Nada"], "El aviso debe advertir que se apague antes de reemplazar o modificar.", "410-012(2)"],
    ["q4", "l1", "op", "Cable directamente enterrado: ¿profundidad mínima?", ["450 mm", "200 mm", "300 mm", "1 000 mm"], "No menos de 450 mm; 200 mm con canalización o protección mecánica.", "410-002(1)"]
  ],
  mapa: ["Protección catódica", "Sección 410.", ["410-000"], [
    ["Cableado", "define el", "En corriente continua.", ["410-002"], [["450 mm", "a", "Directamente enterrado.", ["410-002(1)"]], ["4 mm²", "de", "Como mínimo.", ["410-004(1)"]]]],
    ["Rectificador", "alimenta el", "Con circuito propio.", ["410-008"], []],
    ["Avisos", "y exige", "Apagar antes de intervenir.", ["410-012"], [["10 V", "y no más de", "A 1 m de distancia.", ["410-010"]]]]
  ]]
});
