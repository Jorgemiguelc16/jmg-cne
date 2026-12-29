/* Requisitos de SEAL para nuevos suministros. Formato en js/base/indice.js */
SECCION("seal", {
  lecciones: [
    ["l1", "Los documentos", "Qué lleva una persona, qué agrega una empresa y qué no vale como propiedad.", [
      { s: "Persona natural" },
      { l: ["DNI.", "Título de propiedad o documento válido que la acredite.", "Croquis de ubicación del predio.", "Recibo de luz de un vecino o su número de suministro, de ser el caso."] },
      "Según el caso, también carta de solicitud, autorización legalizada del propietario o certificado de posesión municipal ([[SEAL-1]]).",
      { s: "Empresa" },
      "Agrega la constitución, la representación y la ficha RUC ([[SEAL-2]]).",
      { s: "Lo que no acredita propiedad" },
      { l: ["Autoavalúo.", "Constancia de posesión por asociación.", "Constatación judicial.", "Certificado domiciliario policial o notarial."] },
      "Regla [[SEAL-3]].",
      { s: "Media tensión" },
      "Se adjunta el certificado de conformidad de obra emitido por SEAL ([[SEAL-1]])."
    ]],
    ["l2", "Preparar el predio", "Nicho, altura de la caja y mástil, con sus medidas.", [
      { s: "El nicho" },
      { t: [["Medidor", "Ancho", "Largo", "Profundidad"], [["Monofásico", "23 cm", "37 cm", "13 cm"], ["Trifásico", "29 cm", "58 cm", "21 cm"]]] },
      "Regla [[SEAL-4]].",
      { s: "Altura de la base de la caja" },
      { k: [["1,00 m", "Si hay vereda", "SEAL-5"], ["1,20 m", "Si no hay vereda", "SEAL-5"]] },
      "Tolerancia: ±0,03 m ([[SEAL-5]]).",
      { s: "Mástil con murete" },
      { t: [["Acometida aérea", "Longitud mínima", "Empotramiento"], [["Con cruce de calle", "7,00 m", "1,00 m"], ["Sin cruce de calle", "5,00 m", "Máximo 0,50 m"]]] },
      "Regla [[SEAL-6]].",
      { s: "Con pared al límite" },
      "Si la pared no llega a **6 m** con cruce de calle, o a **4,5 m** sin cruce, se completa con un mástil adosado ([[SEAL-7]]).",
      { s: "Líneas de carga" },
      "Listas desde el medidor hasta el tablero general, con cable AWG 12 ([[SEAL-8]]).",
      { o: "Son requisitos de SEAL, de Arequipa. Otra distribuidora puede pedir otra cosa. Y el AWG 12 no te libra de calcular tu alimentador con el CNE: [[050-104]]." }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "cla", "¿Sirve para acreditar propiedad ante SEAL?", { "Sirve": ["Título de propiedad"], "No sirve": ["Autoavalúo", "Constancia de posesión por asociación", "Certificado domiciliario notarial"] }, "La nota del documento enumera los que no acreditan propiedad.", "SEAL-3"],
    ["q2", "l1", "op", "¿Qué agrega una persona jurídica?", ["Constitución, representación y ficha RUC", "Solo el DNI", "Licencia de conducir", "Recibo de agua"], "Documentación adicional para personas jurídicas.", "SEAL-2"],
    ["q3", "l2", "op", "¿Medidas del nicho para un medidor monofásico?", ["23 × 37 × 13 cm", "20 × 20 × 10 cm", "29 × 58 × 21 cm", "34 × 69 × 21 cm"], "23 cm de ancho, 37 cm de largo y 13 cm de profundidad.", "SEAL-4"],
    ["q4", "l2", "op", "No hay vereda. ¿A qué altura va la base de la caja?", ["1,20 m", "0,50 m", "1,00 m", "1,80 m"], "1,20 m sin vereda y 1,00 m con vereda, con ±0,03 m.", "SEAL-5"],
    ["q5", "l2", "op", "Murete con acometida que cruza la calle. ¿Longitud mínima del mástil?", ["7,00 m", "4,50 m", "5,00 m", "6,00 m"], "7,00 m, con empotramiento de 1,00 m.", "SEAL-6"],
    ["q6", "l2", "vf", "Una pared de 5 m basta para una acometida con cruce de calle.", false, "Con cruce de calle, si es menor de 6 m se completa con un mástil adosado.", "SEAL-7"]
  ],
  mapa: ["Suministro nuevo en SEAL", "Qué llevar y qué dejar listo.", ["SEAL-1"], [
    ["Documentos", "primero los", "Identidad y propiedad.", ["SEAL-1"], [["Empresa", "si es", "Constitución y RUC.", ["SEAL-2"]], ["No vale autoavalúo", "ojo:", "No acredita propiedad.", ["SEAL-3"]]]],
    ["Nicho", "luego el", "Medidas según medidor.", ["SEAL-4"], [["1,00 o 1,20 m", "a", "Con o sin vereda.", ["SEAL-5"]]]],
    ["Mástil", "y el", "Si no hay altura.", ["SEAL-6"], [["7 m con cruce", "de", "5 m sin cruce.", ["SEAL-6"]]]]
  ]]
});
