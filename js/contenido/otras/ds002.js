/* DS 002-2018-PCM: inspecciones técnicas de seguridad en edificaciones. Formato en js/base/indice.js */
SECCION("ds002", {
  lecciones: [
    ["l1", "Antes o después de la licencia", "El nivel de riesgo decide cuándo llega el inspector.", [
      { s: "Qué es la ITSE" },
      "La inspección que evalúa el riesgo y las condiciones de seguridad de un local ([[DS002-2]]).",
      { s: "Según el riesgo" },
      { t: [["Riesgo", "Cuándo se inspecciona", "Quién"], [["Bajo o medio", "**Después** de la licencia", "Un inspector"], ["Alto", "**Antes** de la licencia", "Dos especializados"], ["Muy alto", "**Antes** de la licencia", "Tres especializados"]]] },
      "Artículos [[DS002-18]], [[DS002-22]] y [[DS002-27]].",
      { s: "Vigencia" },
      { k: [["2 años", "Vigencia del certificado ITSE", "DS002-15"]] },
      "Si modificas el local y afecta la seguridad, pides una nueva ([[DS002-14]])."
    ]],
    ["l2", "Lo que entrega el electricista", "Los dos documentos eléctricos y los plazos para corregir.", [
      { s: "Riesgo alto y muy alto: requisitos eléctricos" },
      { l: ["Plano de distribución de tableros, **diagramas unifilares** y cuadro de cargas.", "Certificado vigente de medición de la **resistencia de puesta a tierra**."] },
      "Artículo [[DS002-25]].",
      { s: "Riesgo bajo y medio" },
      "Basta una **declaración jurada**, que luego se verifica ([[DS002-20]]).",
      { s: "Si hay observaciones" },
      { t: [["Tipo de ITSE", "Plazo máximo para subsanar"], [["Posterior a la licencia", "3 días hábiles [[DS002-23]]"], ["Previa a la licencia", "20 días hábiles [[DS002-28]]"]]] },
      { c: "Tres días es muy poco para corregir un tablero. Conviene revisar antes con la lista del Manual ITSE." },
      { s: "Espectáculos" },
      "Tienen su propia evaluación, la ECSE, que vale como máximo **tres meses** ([[DS002-40]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "cla", "¿Cuándo es la inspección?", { "Antes de la licencia": ["Riesgo alto", "Riesgo muy alto"], "Después de la licencia": ["Riesgo bajo", "Riesgo medio"] }, "Lo define la Matriz de Riesgos.", "DS002-18"],
    ["q2", "l1", "op", "¿Cuánto dura el certificado ITSE?", ["Dos años", "Seis meses", "Un año", "Es indefinido"], "Vigencia de dos años desde su expedición.", "DS002-15"],
    ["q3", "l1", "op", "Riesgo muy alto. ¿Cuántos inspectores especializados?", ["Tres", "Uno", "Dos", "Cuatro"], "Dos para riesgo alto y tres para muy alto.", "DS002-27"],
    ["q4", "l2", "op", "¿Qué documento eléctrico pide la ITSE previa?", ["Unifilares, cuadro de cargas y certificado de puesta a tierra", "Solo el recibo de luz", "Solo la garantía del tablero", "El contrato con la distribuidora"], "Literales c) y d) de los requisitos.", "DS002-25"],
    ["q5", "l2", "op", "ITSE posterior con observaciones leves. ¿Plazo máximo para subsanar?", ["3 días hábiles", "1 día hábil", "10 días hábiles", "20 días hábiles"], "No mayor a tres días hábiles.", "DS002-23"],
    ["q6", "l2", "vf", "Ampliar el local y afectar la seguridad obliga a pedir una nueva ITSE.", true, "La modificación o ampliación que afecta las condiciones exige nueva ITSE.", "DS002-14"]
  ],
  mapa: ["DS 002-2018", "Reglamento de la ITSE.", ["DS002-2"], [
    ["Riesgo", "clasifica por", "Matriz de Riesgos.", ["DS002-19"], [["Bajo y medio: después", "si es", "Declaración jurada.", ["DS002-18"]], ["Alto y muy alto: antes", "si es", "Con documentos técnicos.", ["DS002-18"]]]],
    ["Documentos", "pide", "Planos y certificados.", ["DS002-25"], [["Unifilar y cargas", "con", "Tableros.", ["DS002-25"]], ["Medición de tierra", "y la", "Vigente.", ["DS002-25"]]]],
    ["Certificado", "y entrega el", "Si todo está conforme.", ["DS002-15"], [["2 años", "que vale", "Renovable.", ["DS002-15"]]]]
  ]]
});
