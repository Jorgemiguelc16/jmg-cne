/* CNE, Sección 190. Formato en js/base/indice.js */
SECCION("190", {
  lecciones: [
    ["l1", "Alta tensión en el CNE", "Qué tensiones cubre, con quién se coordina y qué avisos lleva.", [
      { s: "Alcance" },
      { k: [["1 000 V a 36 000 V", "Tensiones que cubre esta Sección", "190-000(1)"]] },
      "Se complementa con el CNE - Suministro y las normas DGE. El proyecto se coordina con la distribuidora **antes** de ejecutar ([[190-000(2)]]).",
      { s: "Solo personal autorizado" },
      "Las partes vivas son accesibles únicamente a personal autorizado ([[190-004]]).",
      { s: "Avisos" },
      "«¡Peligro!» y «Riesgo Eléctrico» en cámaras, accesos a conductores, y cada **10 m** como máximo en bandejas y cables expuestos ([[190-006(1)]]).",
      { l: ["Aviso para no operar seccionadores con carga ([[190-006(2)]]).", "Aviso para no cambiar fusibles con el alimentador energizado ([[190-006(3)]])."] },
      { s: "Diagrama unifilar" },
      "Donde haya posibilidad de tensión de retorno, un unifilar permanente a la vista ([[190-006(4)]])."
    ]],
    ["l2", "Protección y malla de tierra", "Fusibles con enclavamiento y el electrodo de una subestación.", [
      { s: "Fusibles" },
      "Su compartimiento tiene **enclavamiento**: no se abre si el seccionamiento aguas arriba está cerrado ([[190-208]]).",
      { s: "Dos tensiones que hay que conocer" },
      { t: [["Tensión", "Entre qué puntos"], [["De contacto", "Una estructura metálica y el suelo, al alcance de la mano"], ["De paso", "Dos puntos del suelo separados un paso (1 m)"]]] },
      "Regla [[190-002]].",
      { s: "Electrodo de una subestación a la intemperie" },
      { k: [["2 varillas", "Como mínimo, de al menos 2 m y 16 mm de diámetro", "190-302(1)"], ["70 mm²", "Sección mínima del conductor desnudo que las une", "190-302(1)"]] }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Qué tensiones cubre la Sección 190?", ["Más de 1 000 V hasta 36 000 V", "220 V a 380 V", "Hasta 1 000 V", "Más de 36 000 V"], "Por encima de 36 000 V se aplica el CNE - Suministro.", "190-000(1)"],
    ["q2", "l1", "op", "¿Cada cuánto, como máximo, va el aviso en una bandeja con conductores de alta tensión?", ["10 m", "3 m", "25 m", "50 m"], "Con un espaciamiento máximo de 10 m.", "190-006(1)"],
    ["q3", "l1", "vf", "Los fusibles de alta tensión se pueden reemplazar con el alimentador energizado.", false, "Debe haber letreros que adviertan que no se reemplacen con el circuito energizado.", "190-006(3)"],
    ["q4", "l2", "op", "¿Qué es la tensión de paso?", ["La que hay entre dos puntos del suelo separados 1 m", "La que hay entre una estructura metálica y el suelo", "La que hay entre dos fases", "La que hay entre el neutro y tierra"], "Entre una estructura metálica y el suelo es la tensión de contacto.", "190-002"],
    ["q5", "l2", "op", "¿Cuántas varillas lleva como mínimo el electrodo de una subestación a la intemperie?", ["Dos", "Una", "Tres", "Cuatro"], "Al menos dos varillas de no menos de 2 m y 16 mm de diámetro.", "190-302(1)"],
    ["q6", "l2", "op", "¿Qué impide abrir un compartimiento de fusibles con tensión?", ["El enclavamiento", "El aviso", "La malla de tierra", "El diagrama unifilar"], "La cubierta o puerta está enclavada con el medio de seccionamiento.", "190-208"]
  ],
  mapa: ["Alta tensión", "Sección 190: de 1 000 V a 36 000 V.", ["190-000"], [
    ["Acceso", "restringe el", "Solo personal autorizado.", ["190-004"], [["Avisos cada 10 m", "con", "Peligro y Riesgo Eléctrico.", ["190-006(1)"]]]],
    ["Protección", "exige", "En cada punto de suministro.", ["190-204"], [["Enclavamiento", "con", "En fusibles.", ["190-208"]]]],
    ["Puesta a tierra", "y una", "Malla y varillas.", ["190-302"], [["2 varillas", "de al menos", "De 2 m y 16 mm.", ["190-302(1)"]], ["70 mm²", "unidas con", "Cobre desnudo.", ["190-302(1)"]]]],
    ["Distribuidora", "se coordina con la", "Antes de ejecutar.", ["190-000(2)"], []]
  ]]
});
