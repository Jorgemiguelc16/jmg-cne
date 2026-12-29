/* CNE, Sección 120. Formato en js/base/indice.js */
SECCION("120", {
  lecciones: [
    ["l1", "Grifos y estaciones de servicio", "Hasta dónde llega el área peligrosa alrededor del surtidor.", [
      { s: "Alrededor del surtidor" },
      { t: [["Espacio", "Clasificación"], [["Dentro del receptor de la pistola", "Clase I, Zona 0"], ["Dentro del surtidor, hasta 1,2 m sobre su base", "Clase I, Zona 1"], ["Exterior, hasta 6 m del surtidor", "Clase I, Zona 2"], ["Hasta 3 m de la tubería de llenado del tanque", "Clase I, Zona 2"]]] },
      "Regla [[120-004]]. La Zona 2 exterior tiene también un límite de altura.",
      { s: "Qué instalar ahí" },
      "Todo cumple la Sección 110 ([[120-006(1)]]). Cada circuito que llega a la bomba se desconecta abriendo **a la vez** todos sus conductores no puestos a tierra ([[120-010]]).",
      { s: "Enlace a tierra" },
      "Bombas, tuberías metálicas y equipos se enlazan a tierra ([[120-014]]).",
      { o: "Para gas natural comprimido y licuado, revisa la modificación de 2008: [[RM175-120-062]]." }
    ]],
    ["l2", "Talleres y garajes", "Cuándo una cochera es un lugar peligroso.", [
      { s: "Taller y estacionamiento de más de tres vehículos" },
      { k: [["50 mm", "Altura sobre el piso que se considera Clase I, Zona 2", "120-102(1)"]] },
      "Los fosos son Zona 2 hasta el nivel del piso ([[120-102(4)]]).",
      { c: "Los vapores de gasolina pesan más que el aire: se juntan abajo. Por eso el peligro está a ras del piso." },
      { s: "Garaje de vivienda" },
      { l: ["Piso al nivel de la entrada o más alto, con puerta al exterior: **no** es peligroso ([[120-202]]).", "Piso más bajo que la pista: Zona 2 hasta 50 mm ([[120-204]])."] },
      { s: "Cargador de baterías" },
      "Fuera del área peligrosa ([[120-112]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "El interior de un surtidor, hasta 1,2 m sobre su base, es:", ["Clase I, Zona 1", "Clase I, Zona 2", "Clase II", "Lugar no peligroso"], "Incluye también el espacio bajo el surtidor que pueda contener alambrado.", "120-004(1)"],
    ["q2", "l1", "op", "En exteriores, ¿hasta qué distancia horizontal del surtidor se extiende la Zona 2?", ["6 m", "1,5 m", "3 m", "15 m"], "Hasta 6 m medidos horizontalmente desde la cubierta del surtidor.", "120-004(6)"],
    ["q3", "l1", "vf", "El interruptor de la bomba puede cortar solo una fase.", false, "Debe interrumpir simultáneamente todos los conductores no conectados a tierra.", "120-010"],
    ["q4", "l2", "op", "En un taller mecánico a nivel del suelo, ¿hasta qué altura llega la Zona 2?", ["50 mm sobre el piso", "450 mm sobre el piso", "1,2 m sobre el piso", "Hasta el techo"], "Toda el área, desde el piso hasta un nivel de 50 mm.", "120-102(1)"],
    ["q5", "l2", "cla", "¿El garaje de esta vivienda es lugar peligroso?", { "No peligroso": ["Piso al nivel de la entrada, con puerta al exterior"], "Peligroso hasta 50 mm": ["Piso más bajo que la pista de acceso", "Sótano con cochera"] }, "Depende de si el piso está por debajo del nivel del suelo o de la pista de acceso.", "120-204"]
  ],
  mapa: ["Combustibles", "Sección 120: grifos, gas, talleres y garajes.", ["120-000"], [
    ["Surtidor", "clasifica el", "Alrededores del despacho.", ["120-004"], [["Zona 1 adentro", "con", "Hasta 1,2 m sobre la base.", ["120-004(1)"]], ["Zona 2 a 6 m", "y", "En exteriores.", ["120-004(6)"]]]],
    ["Gas natural", "el", "Compresores y despacho.", ["120-062"], [["RM 175-2008", "ver la", "Cambió la Subregla (4).", ["RM175-120-062"]]]],
    ["Talleres", "los", "Más de tres vehículos.", ["120-102"], [["50 mm", "hasta", "Zona 2 a ras del piso.", ["120-102(1)"]]]],
    ["Garaje de vivienda", "y el", "Hasta tres vehículos.", ["120-200"], [["Bajo nivel: Zona 2", "si está", "Hasta 50 mm del piso.", ["120-204"]]]]
  ]]
});
