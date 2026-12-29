/* CNE, Sección 170. Formato en js/base/indice.js */
SECCION("170", {
  lecciones: [
    ["l1", "El circuito de alumbrado", "Tensión, protección máxima y sección de conductores.", [
      { s: "Protección máxima del circuito" },
      { t: [["Dónde", "Dispositivo máximo"], [["Vivienda", "15 A"], ["Otros, hasta 220 V", "20 A"], ["Otros, más de 220 V", "15 A"], ["No vivienda, con descarga de alta intensidad o los otros casos del párrafo (d)", "40 A"]]] },
      "Regla [[170-104]].",
      { s: "Conductores de la luminaria" },
      { k: [["1,5 mm²", "Sección mínima de los conductores con que se instala una luminaria", "170-404"]] },
      "Deben tener aislamiento adecuado para la tensión y la temperatura ([[170-404]]).",
      { o: "Son los conductores de la luminaria. La sección del circuito derivado se elige con la Sección 030: [[030-002]]." },
      { s: "Enlace a tierra" },
      "Las partes metálicas de las luminarias se enlazan a tierra ([[170-500]])."
    ]],
    ["l2", "Soporte y altura", "Cuánto peso aguanta una caja y cuándo hay que proteger la lámpara.", [
      { s: "Según el peso" },
      { t: [["Peso", "Cómo se soporta"], [["Más de 2,7 kg, o más de 400 mm", "No del casquillo del portalámparas"], ["Hasta 11,4 kg", "Puede colgar de la caja de salida"], ["Más de **11,4 kg**", "Independiente de la caja, o con gancho de fijación"]]] },
      "Regla [[170-302]].",
      { o: "Las cajas rígidas de PVC no soportan luminarias, salvo que estén marcadas para eso ([[170-302(5)]])." },
      { s: "Altura" },
      { k: [["2,1 m", "Por debajo de esta altura, una luminaria accesible se protege contra daños", "170-318(1)"]] },
      { s: "Gimnasios y similares" },
      "Donde vuelan objetos, la lámpara lleva reflector, pantalla metálica o cubierta resistente ([[170-320]])."
    ]],
    ["l3", "Calor: empotrados y materiales combustibles", "Distancias y temperaturas para que la luminaria no provoque un incendio.", [
      { s: "Luminarias empotradas" },
      { k: [["12,5 mm", "Separación mínima a material combustible", "170-308(1)"], ["90 °C", "Temperatura máxima en el material combustible cercano", "170-308(2)"]] },
      "No se cubren con aislamiento térmico, salvo que estén marcadas para ese uso ([[170-308(4)]]).",
      { s: "Depósitos con material combustible" },
      "Las luminarias llevan deflector o difusor, y no traen interruptor incorporado ([[170-200]]).",
      { s: "Armarios de ropa" },
      "La luminaria va en el techo o sobre la puerta. **Nada colgante** adentro ([[170-204]])."
    ]],
    ["l4", "Baños, lugares húmedos y muy baja tensión", "Qué luminaria usar y dónde queda el interruptor.", [
      { s: "Húmedo o mojado" },
      "La luminaria debe estar aprobada y **marcada** para esa ubicación. La de lugar mojado también sirve en lugar húmedo ([[170-324]]).",
      { s: "Interruptor del baño" },
      "No debe quedar al alcance de una persona que está en la ducha o en la tina ([[170-326(3)]]).",
      { s: "Alumbrado de extra baja tensión" },
      { l: ["Se alimenta con transformador de aislamiento ([[170-1204(2)]]).", "El lado de extra baja tensión **no** se pone a tierra ([[170-1204(3)]]).", "El sistema cableado, con conductores desnudos, no va en baños ([[170-1208(3)]])."] }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Capacidad máxima del interruptor de un circuito de alumbrado en una vivienda?", ["15 A", "10 A", "20 A", "40 A"], "En unidades de vivienda no se conectan luminarias a dispositivos de más de 15 A.", "170-104"],
    ["q2", "l1", "op", "En una oficina con circuito de 220 V, ¿cuál es el máximo?", ["20 A", "15 A", "32 A", "40 A"], "20 A en circuitos que no sean de vivienda, si la tensión no excede de 220 V.", "170-104"],
    ["q3", "l1", "op", "¿Sección mínima de los conductores con que se instala una luminaria?", ["1,5 mm²", "0,5 mm²", "2,5 mm²", "4 mm²"], "Las luminarias deben instalarse con conductores de sección no menor de 1,5 mm².", "170-404"],
    ["q4", "l2", "op", "Una lámpara decorativa pesa 15 kg. ¿Cómo se soporta?", ["Independiente de la caja de salida", "De la caja de salida", "Del portalámparas", "Del propio cable"], "Con más de 11,4 kg se soporta en forma independiente de la caja o con un gancho de fijación.", "170-302(4)"],
    ["q5", "l2", "vf", "Una caja de PVC rígido puede soportar cualquier luminaria liviana.", false, "No deben usarse para soportar luminarias, a menos que estén marcadas como adecuadas.", "170-302(5)"],
    ["q6", "l2", "op", "¿Por debajo de qué altura se protege contra daños una luminaria accesible?", ["2,1 m", "1,8 m", "2,5 m", "3 m"], "A menos de 2,1 m sobre el piso y fácilmente accesible, debe protegerse contra daños mecánicos.", "170-318(1)"],
    ["q7", "l3", "rel", "Une cada dato con lo que limita.", [["12,5 mm", "Separación de un empotrado a material combustible"], ["90 °C", "Temperatura del material combustible cercano"], ["11,4 kg", "Peso que puede colgar de la caja de salida"]], "Reglas 170-308 y 170-302.", "170-308"],
    ["q8", "l3", "cla", "Luminarias en un armario de ropa.", { "Permitido": ["En el techo", "En la pared sobre la puerta"], "No permitido": ["Colgante en el interior"] }, "Se ubican en el techo o en la pared frontal sobre la puerta; no se permiten las colgantes.", "170-204"],
    ["q9", "l4", "vf", "Una luminaria marcada para lugar mojado también puede usarse en un lugar húmedo.", true, "Así lo permite la Subregla (2).", "170-324(2)"],
    ["q10", "l4", "op", "¿Dónde no debe quedar el interruptor de la luz del baño?", ["Al alcance de quien está en la ducha", "Junto a la puerta", "Fuera del baño", "A 1,4 m del piso"], "Los interruptores no deben estar al alcance de una persona en la ducha o en la tina.", "170-326(3)"],
    ["q11", "l4", "vf", "El lado de extra baja tensión del alumbrado se conecta a tierra.", false, "El lado de extra baja tensión del sistema no debe ser puesto a tierra.", "170-1204(3)"]
  ],
  mapa: ["Alumbrado", "Sección 170: instalación de luminarias.", ["170-000"], [
    ["Circuito", "parte del", "Con protección limitada.", ["170-104"], [["15 A en vivienda", "de", "Como máximo.", ["170-104"]], ["1,5 mm²", "con", "Conductores de la luminaria.", ["170-404"]]]],
    ["Soporte", "cuida el", "Según el peso.", ["170-302"], [["11,4 kg", "hasta", "Desde la caja de salida.", ["170-302(3)"]]]],
    ["Calor", "controla el", "Cerca de combustibles.", ["170-308"], [["12,5 mm", "separa", "Empotradas.", ["170-308(1)"]], ["90 °C", "hasta", "En material combustible.", ["170-308(2)"]]]],
    ["Humedad", "y la", "Con luminaria marcada.", ["170-324"], [["Interruptor lejos", "con el", "Fuera del alcance desde la ducha.", ["170-326(3)"]]]]
  ]]
});
