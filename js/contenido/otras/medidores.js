/* Láminas de banco de medidores en 2 filas. Formato en js/base/indice.js */
SECCION("medidores", {
  lecciones: [
    ["l1", "Medidas del banco en dos filas", "Alturas, profundidad y cómo se calcula el ancho.", [
      { figura: "medidores" },
      { s: "Alturas" },
      { k: [["1,80 m", "Altura máxima del banco desde el suelo", "MED-1"], ["0,50 m", "Del suelo a la base de la caja toma", "MED-1"], ["0,21 m", "Profundidad de la cajuela", "MED-1"]] },
      { s: "Caja toma F1" },
      "0,34 m de ancho por 0,69 m de alto ([[MED-1]]).",
      { s: "Cajas de medidor" },
      { t: [["Caja", "Ancho", "Altura"], [["Monofásica (LRM)", "0,20 m", "0,40 m"], ["Trifásica (LTR)", "0,26 m", "0,47 m"]]] },
      { s: "Ancho de la fila" },
      "Después de la caja toma se dejan 0,20 m. Luego, D = número de conexiones × ancho de caja ([[MED-1]]).",
      { e: ["Fila de 5 medidores monofásicos.", ["D = 5 × 0,20 = 1,00 m.", "Ancho total: 0,34 + 0,20 + 1,00 = 1,54 m."]] },
      { s: "Entre filas" },
      "0,20 m libres entre la fila de abajo y la de arriba, y 0,05 m bajo la primera ([[MED-1]])."
    ]],
    ["l2", "Cables, rótulos y pared lateral", "Calibre interno, distancia a gas y agua, y lo que cambia en la segunda lámina.", [
      { s: "Calibre de la instalación interna" },
      { t: [["Conexión", "Potencia", "Sección mínima"], [["Monofásica", "Hasta 3 kW", "2,5 mm²"], ["Monofásica", "Hasta 6 kW", "6 mm²"], ["Monofásica", "Hasta 10 kW", "16 mm²"], ["Trifásica", "Hasta 10 kW", "6 mm²"]]] },
      "Cuadro de la lámina [[MED-1]]. Para trifásico hasta 20 kW la lámina da 16 mm² o 25 mm², tipo THW.",
      { s: "Lo que se olvida" },
      { l: ["Rotular cada salida con el número de departamento u oficina.", "Dejar **1,00 m** de cable en cada salida.", "Separarse **1 m** de instalaciones de gas, agua y desagüe.", "Fondo de la cajuela de material noble."] },
      "Notas de la lámina [[MED-1]].",
      { s: "En pared lateral" },
      "La canalización de 10 × 10 cm se cambia por un tubo de **3 pulgadas**, centrado y a **0,60 m** bajo el suelo ([[MED-2]]).",
      { o: "La lámina es una guía de la distribuidora. El alimentador de cada departamento se calcula con el CNE: [[050-200]]." }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Altura máxima del banco en dos filas?", ["1,80 m", "1,50 m", "2,00 m", "2,20 m"], "La lámina indica altura máxima de 1,80 m desde el suelo.", "MED-1"],
    ["q2", "l1", "rel", "Une cada medida con su lugar.", [["0,34 m", "Ancho de la caja toma F1"], ["0,69 m", "Alto de la caja toma F1"], ["0,21 m", "Profundidad de la cajuela"], ["0,20 m", "Ancho de caja monofásica"]], "Medidas de la lámina.", "MED-1"],
    ["q3", "l1", "op", "¿Cuánto espacio se deja entre las dos filas?", ["0,20 m", "0,05 m", "0,10 m", "0,50 m"], "0,20 m entre la fila de abajo y la de arriba.", "MED-1"],
    ["q4", "l2", "op", "¿Distancia a las instalaciones de gas, agua y desagüe?", ["1 m", "0,20 m", "0,50 m", "3 m"], "La cajuela debe respetar 1 m respecto a esas instalaciones.", "MED-1"],
    ["q5", "l2", "op", "¿Qué canalización usa el banco en pared lateral?", ["Tubo de 3 pulgadas", "Canal de 10 × 10 cm", "Bandeja", "Cable directo"], "Tubo de 3 pulgadas de diámetro, centrado.", "MED-2"],
    ["q6", "l2", "vf", "Cada salida debe rotularse con el número de departamento u oficina.", true, "Es una indicación de la lámina para las dos filas.", "MED-1"]
  ],
  casos: [
    { id: "c1", l: "l1", r: "MED-1", gen: () => { const n = azar([3, 4, 5, 6, 7, 8]), tri = azar([0, 1]), w = tri ? 0.26 : 0.2, v = 0.34 + 0.2 + n * w; return { q: `La fila de abajo de un banco lleva ${n} medidores ${tri ? "trifásicos" : "monofásicos"}. ¿Ancho total de la cajuela, con la caja toma?`, v, u: "m", pasos: [`D = ${n} × ${num(w, 2)} = ${num(n * w, 2)} m`, `Caja toma 0,34 + separación 0,20 + D`, `= ${num(v, 2)} m`] }; } }
  ],
  mapa: ["Banco de medidores", "Dos filas, según las láminas.", ["MED-1"], [
    ["Caja toma F1", "empieza en la", "0,34 × 0,69 m.", ["MED-1"], [["0,50 m del suelo", "a", "Base de la caja.", ["MED-1"]]]],
    ["Filas", "sigue con las", "Medidores alineados.", ["MED-1"], [["N × ancho de caja", "miden", "D de la lámina.", ["MED-1"]], ["Máximo 1,80 m", "hasta", "De altura.", ["MED-1"]]]],
    ["Alrededor", "y cuida lo de", "Otras instalaciones.", ["MED-1"], [["1 m a gas y agua", "a", "Y desagüe.", ["MED-1"]]]]
  ]]
});
