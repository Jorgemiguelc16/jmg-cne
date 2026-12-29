/* CNE, Sección 270. Formato en js/base/indice.js */
SECCION("270", {
  lecciones: [
    ["l1", "Calefacción eléctrica fija", "Circuito exclusivo, límites de corriente y temperatura.", [
      { s: "Circuito solo para calefacción" },
      "Los circuitos derivados que alimentan calefacción no alimentan otra cosa ([[270-108(1)]]).",
      { k: [["30 A", "Si un artefacto consume más, necesita su propio circuito", "270-114(1)"], ["80 %", "Carga máxima si el equipo está marcado para operación continua al 80 %", "270-114(6)"]] },
      { s: "Temperatura" },
      "Los materiales combustibles cercanos no deben pasar de **90 °C** ([[270-110(1)]]).",
      { s: "Peso" },
      { t: [["Artefacto", "Soporte"], [["Más de 12,5 kg", "No desde una caja montada en barra"], ["Más de 22,5 kg", "Independiente de la caja de salida"]]] },
      "Regla [[270-110]].",
      { s: "Lugares especiales" },
      "En zonas húmedas, corrosivas o peligrosas, el equipo debe estar marcado para ese lugar ([[270-104]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "Un calefactor fijo consume 35 A. ¿Cómo se alimenta?", ["Con un circuito derivado solo para él", "Junto con el alumbrado", "Del circuito de cocina", "Con dos enchufes en paralelo"], "Con consumo mayor a 30 A se alimenta desde un circuito que no sirva a otros equipos.", "270-114(1)"],
    ["q2", "l1", "op", "¿Temperatura máxima en el material combustible cercano?", ["90 °C", "60 °C", "120 °C", "150 °C"], "Los materiales combustibles adyacentes no deben superar los 90 °C.", "270-110(1)"],
    ["q3", "l1", "vf", "El circuito de calefacción puede alimentar también tomacorrientes generales.", false, "Los conductores deben ser utilizados únicamente para esos equipos.", "270-108(1)"],
    ["q4", "l1", "op", "Un artefacto pesa 25 kg. ¿Cómo se soporta?", ["Independiente de la caja de salida", "Desde la caja de salida", "Desde su propio cable", "Con cinta aislante"], "Con más de 22,5 kg se soporta en forma independiente de la caja de salida.", "270-110(5)"],
    ["q5", "l1", "vf", "Un calefactor en zona húmeda debe estar marcado como adecuado para ese lugar.", true, "También en lugares peligrosos o con condiciones corrosivas.", "270-104"]
  ],
  mapa: ["Calefacción", "Sección 270: superficies y locales.", ["270-000"], [
    ["Circuito exclusivo", "exige", "Solo para calefacción.", ["270-108"], [["Más de 30 A: propio", "si toma", "Un circuito por artefacto.", ["270-114(1)"]]]],
    ["Temperatura", "limita la", "En materiales cercanos.", ["270-110"], [["90 °C", "hasta", "Si son combustibles.", ["270-110(1)"]]]],
    ["Soporte", "y cuida el", "Según el peso.", ["270-110"], [["22,5 kg", "desde", "Independiente de la caja.", ["270-110(5)"]]]]
  ]]
});
