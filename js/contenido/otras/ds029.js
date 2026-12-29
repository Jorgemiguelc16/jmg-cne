/* DS 029-2019-VIVIENDA: licencias de habilitación urbana y de edificación. Formato en js/base/indice.js */
SECCION("ds029", {
  lecciones: [
    ["l1", "Las cuatro modalidades", "A, B, C o D: de eso depende quién revisa tu plano eléctrico.", [
      { s: "Quién evalúa" },
      { t: [["Modalidad", "Aprobación"], [["A", "Automática, con firma de profesionales"], ["B", "La municipalidad o revisores urbanos"], ["C", "Comisión Técnica o revisores urbanos"], ["D", "Comisión Técnica o revisores urbanos"]]] },
      "Artículo [[DS029-58]].",
      { s: "Ejemplos" },
      { t: [["Obra", "Modalidad"], [["Casa de hasta 120 m², única en el lote", "A"], ["Edificio de vivienda de hasta 5 pisos y 3 000 m²", "B"], ["Edificio de vivienda de más de 5 pisos", "C"], ["Vivienda con comercio", "C"], ["Colegio, clínica, hotel, grifo o industria", "D"]]] },
      "Artículo [[DS029-58]].",
      { o: "Es la versión de 2019 que tienes en tu carpeta. Las normas de licencias cambian seguido: confirma en la municipalidad si hay una más nueva." }
    ]],
    ["l2", "Tu parte del expediente", "Planos y memoria de eléctricas, y la factibilidad.", [
      { s: "Modalidad B" },
      "**Tres juegos** originales. Incluyen planos de instalaciones eléctricas, sellados y firmados por el profesional, con su **memoria descriptiva** ([[DS029-64]]).",
      { s: "Factibilidad de servicios" },
      { k: [["15 días útiles", "Plazo de la empresa eléctrica para emitirla", "DS029-59"], ["36 meses", "Vigencia del certificado", "DS029-59"]] },
      { c: "Pídela primero. Sin factibilidad, el expediente se detiene." },
      { s: "Remodelación o ampliación, modalidades C y D" },
      "Los planos de instalaciones separan lo que se agrega y lo que se elimina, y evalúan la **ampliación de carga** ([[DS029-65]]).",
      { s: "Si vence la licencia" },
      "Se revalida **una sola vez**, por el mismo plazo, si la obra ya tiene avance ([[DS029-4]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "cla", "¿Qué modalidad corresponde?", { "A": ["Casa única de 110 m²"], "B": ["Multifamiliar de 4 pisos y 900 m²"], "C": ["Multifamiliar de 8 pisos"], "D": ["Hotel", "Clínica"] }, "Según el tipo y tamaño de la edificación.", "DS029-58"],
    ["q2", "l1", "op", "¿Hasta cuántos m² construye una casa única en modalidad A?", ["120 m²", "80 m²", "200 m²", "300 m²"], "Vivienda unifamiliar de hasta 120 m² construidos, única en el lote.", "DS029-58"],
    ["q3", "l1", "vf", "La modalidad A la aprueba una Comisión Técnica.", false, "Es de aprobación automática con firma de profesionales.", "DS029-58"],
    ["q4", "l2", "op", "¿Cuánto dura el certificado de factibilidad de servicios?", ["36 meses", "6 meses", "12 meses", "24 meses"], "Vigencia de treinta y seis meses, prorrogable una vez por doce.", "DS029-59"],
    ["q5", "l2", "op", "Modalidad B: ¿cuántos juegos de la documentación técnica?", ["Tres", "Uno", "Dos", "Cinco"], "En tres juegos originales, además del archivo digital.", "DS029-64"],
    ["q6", "l2", "op", "¿Cuántas veces se revalida una licencia vencida?", ["Una", "Dos", "Las que haga falta", "Ninguna"], "Por única vez, por el mismo plazo.", "DS029-4"]
  ],
  mapa: ["DS 029-2019", "Licencias de edificación.", ["DS029-58"], [
    ["Modalidades", "se tramita por", "Cuatro.", ["DS029-58"], [["A: automática", "la", "Firma de profesionales.", ["DS029-58"]], ["B, C y D: evaluadas", "y las", "Municipalidad, revisores o comisión.", ["DS029-58"]]]],
    ["Antes", "pide", "Documentos previos.", ["DS029-59"], [["Factibilidad", "la", "36 meses.", ["DS029-59"]]]],
    ["Expediente", "revisa el", "Planos y memorias.", ["DS029-64"], [["Planos eléctricos", "con", "Firmados y con memoria.", ["DS029-64"]]]]
  ]]
});
