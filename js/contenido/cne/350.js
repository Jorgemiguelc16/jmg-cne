/* CNE, Sección 350. Formato en js/base/indice.js */
SECCION("350", {
  lecciones: [
    ["l1", "Paneles solares", "Tensión y corriente de diseño, rótulo y desconexión.", [
      { s: "De la celda a la matriz" },
      { l: ["**Celda**: genera electricidad con la luz.", "**Panel**: módulos unidos y prealambrados.", "**Matriz**: paneles con su estructura."] },
      "Regla [[350-002]].",
      { s: "Con qué valores se diseña" },
      { t: [["Magnitud", "Valor que se usa"], [["Tensión nominal", "La de **circuito abierto**"], ["Corriente, sin protección prevista", "La de **cortocircuito**"]]] },
      "Reglas [[350-006]] y [[350-008]].",
      { c: "Son los peores casos: la tensión más alta aparece sin carga y la corriente más alta, en cortocircuito." },
      { s: "Desconexión" },
      "Entre todos los equipos, incluido el inversor, en los conductores no puestos a tierra ([[350-014(1)]]).",
      { o: "Un panel con sol siempre tiene tensión, aunque abras el interruptor. La regla exige poder aislar partes de la matriz si se superan los 30 V ([[350-014(3)]])." },
      { s: "Rótulo" },
      "Permanente, con tensión y corriente de operación, tensión de circuito abierto y corriente de cortocircuito ([[350-004]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Qué tensión se toma como nominal del circuito fotovoltaico?", ["La de circuito abierto", "La de máxima potencia", "La de la batería", "220 V"], "La tensión nominal debe ser la de circuito abierto.", "350-006"],
    ["q2", "l1", "op", "Sin protección contra sobrecorriente prevista, ¿qué corriente nominal se considera?", ["La de cortocircuito", "La de operación", "La mitad de la de operación", "La del inversor"], "La corriente de cortocircuito disponible.", "350-008"],
    ["q3", "l1", "ord", "Ordena de menor a mayor.", ["Celda", "Módulo", "Panel", "Matriz"], "Varias celdas forman un módulo; varios módulos, un panel; varios paneles, la matriz.", "350-002"],
    ["q4", "l1", "vf", "El rótulo del sistema debe indicar la corriente de cortocircuito.", true, "También la tensión y corriente de operación y la tensión a circuito abierto.", "350-004"],
    ["q5", "l1", "vf", "Un conector fotovoltaico puede ser compatible con los tomacorrientes de la casa.", false, "Su configuración no debe ser intercambiable con la de otro sistema del local.", "350-018"]
  ],
  mapa: ["Fotovoltaicos", "Sección 350: energía solar.", ["350-000"], [
    ["Diseño", "parte del", "Peores valores.", ["350-006"], [["Circuito abierto", "con tensión de", "La más alta.", ["350-006"]], ["Cortocircuito", "y corriente de", "La más alta.", ["350-008"]]]],
    ["Desconexión", "exige", "Entre todos los equipos.", ["350-014"], [["Inversor incluido", "con el", "Acondicionamiento de energía.", ["350-014(1)"]]]],
    ["Rótulo", "y un", "Permanente y accesible.", ["350-004"], []]
  ]]
});
