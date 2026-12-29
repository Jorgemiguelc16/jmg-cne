/* CNE, Sección 370. Formato en js/base/indice.js */
SECCION("370", {
  lecciones: [
    ["l1", "Alarma contra incendio", "Conductores, circuito independiente y el interruptor rojo.", [
      { s: "Conductores" },
      "De cobre, aislados para al menos 300 V, y de **1,5 mm²** si se jalan por canalización ([[370-100(3)]]).",
      "Van totalmente **independientes** del resto del alambrado ([[370-102(3)]]).",
      { s: "Alimentación" },
      { l: ["Circuito independiente ([[370-108(1)]]).", "Interruptor identificado, **pintado de rojo** y bloqueado en «cerrado» ([[370-108(2)]])."] },
      { c: "Se bloquea en cerrado para que nadie deje sin energía la alarma por error." },
      { s: "Detector de humo en vivienda" },
      "Puede ir en un circuito de iluminación y tomacorrientes, sin ningún interruptor entre el detector y la protección del circuito ([[370-110]])."
    ]],
    ["l2", "Bomba contra incendio", "El motor que debe funcionar aunque se queme.", [
      { s: "Conductor" },
      { k: [["125 %", "De la corriente a plena carga del motor", "370-200"]] },
      { s: "Protecciones distintas a las normales" },
      { t: [["Protección", "En la bomba contra incendio"], [["Sobrecorriente", "Sí, y puede ajustarse a la corriente de rotor bloqueado [[370-208(1)]]"], ["Sobrecarga", "No se requiere [[370-210]]"], ["Falla a tierra", "**No** se instala [[370-212]]"]]] },
      { c: "En un incendio, perder el motor importa menos que quedarse sin agua. Por eso no se pone un relé que lo pare." },
      { s: "Rotor bloqueado" },
      "Si la placa no lo indica, se toma **600 %** de la corriente nominal ([[370-208(2)]]).",
      { s: "Caja de toma" },
      "Puede ser independiente, y va rotulada como suministro de la bomba contra incendio ([[370-204]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Cómo se identifica el interruptor de la alarma contra incendio?", ["Pintado de rojo y bloqueado en cerrado", "Pintado de verde y abierto", "Sin rótulo", "Oculto en el techo"], "Los medios de desconexión se pintan de rojo y se bloquean en la posición cerrado.", "370-108(2)"],
    ["q2", "l1", "vf", "Los cables de la alarma pueden ir en el tubo de los tomacorrientes.", false, "Deben ser enteramente independientes de todos los otros alambrados.", "370-102(3)"],
    ["q3", "l1", "op", "¿Sección mínima de un conductor individual jalado en canalización?", ["1,5 mm²", "0,5 mm²", "0,75 mm²", "2,5 mm²"], "1,5 mm² para conductores jalados en canalizaciones.", "370-100(3)"],
    ["q4", "l2", "cla", "Bomba contra incendio: ¿qué protección corresponde?", { "Se instala": ["Protección contra sobrecorriente"], "No se instala o no se requiere": ["Protección contra fallas a tierra", "Protección contra sobrecarga"] }, "La continuidad de la bomba tiene prioridad.", "370-212"],
    ["q5", "l2", "op", "El motor de la bomba toma 40 A. ¿Capacidad mínima del conductor?", ["50 A", "40 A", "46 A", "100 A"], "125 % de la corriente nominal a plena carga: 50 A.", "370-200"],
    ["q6", "l2", "op", "La placa no indica la corriente de rotor bloqueado. ¿Qué valor se considera?", ["600 % de la nominal", "125 % de la nominal", "200 % de la nominal", "1 300 % de la nominal"], "Puede ser considerada como el 600 % de la corriente nominal.", "370-208(2)"]
  ],
  casos: [{ id: "c1", l: "l2", r: "370-208(2)", gen: () => { const i = azar([15, 20, 28, 34, 40, 52, 65]); return { q: `El motor de una bomba contra incendio toma ${i} A y su placa no indica la corriente de rotor bloqueado. ¿Qué valor se considera?`, v: 6 * i, u: "A", pasos: ["Sin dato de placa: 600 % de la nominal", `6 × ${i} = ${6 * i} A`] }; } }],
  mapa: ["Incendio", "Sección 370: alarmas y bombas.", ["370-000"], [
    ["Alarma", "protege la", "Con circuito propio.", ["370-108"], [["Interruptor rojo", "con", "Bloqueado en cerrado.", ["370-108(2)"]], ["Cables aparte", "y", "Independientes.", ["370-102(3)"]]]],
    ["Bomba", "y la", "Debe seguir funcionando.", ["370-200"], [["125 %", "con cable al", "De plena carga.", ["370-200"]], ["Sin falla a tierra", "y", "No se instala esa protección.", ["370-212"]]]]
  ]]
});
