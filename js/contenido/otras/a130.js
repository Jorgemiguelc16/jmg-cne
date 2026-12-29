/* A.130 del Reglamento Nacional de Edificaciones. Formato en js/base/indice.js */
SECCION("a130", {
  lecciones: [
    ["l1", "Luces de emergencia y señales", "Lux, minutos y dónde va cada señal.", [
      { s: "Iluminación de emergencia" },
      { k: [["10 lux", "Nivel mínimo medido en el suelo", "A130-40(a)"], ["1 ½ hora", "Duración en los medios de evacuación", "A130-40"], ["10 s", "Demora máxima si la transferencia es automática", "A130-40(b)"]] },
      "Si falla una lámpara, ningún área debe quedar a oscuras ([[A130-40(c)]]).",
      { s: "Cómo se conecta" },
      "Se alimenta del circuito que normalmente alumbra esa área, **antes** de cualquier interruptor local ([[A130-40(e)]]).",
      { c: "Así, si alguien apaga la luz con el interruptor, la luz de emergencia no se enciende por error. Solo actúa si falta la energía." },
      { s: "Equipos autónomos con batería" },
      "En locales con público, las rutas llevan unidades con batería de **60 minutos** ([[A130-41]]).",
      { o: "La norma da dos tiempos: 1 ½ hora en el Artículo 40 y 60 minutos en el 41. El CNE también fija su tiempo en [[010-010(3)]]. Usa el más exigente que corresponda a tu local." },
      { s: "Señales" },
      { l: ["SALIDA en cada puerta de la ruta, menos la principal.", "Flechas donde la ruta no se vea continua.", "No usar en caso de emergencia, en cada ascensor."] },
      "Las señales tienen **50 lux** ([[A130-39]])."
    ]],
    ["l2", "Detección y alarma", "Dos fuentes, 60 metros y la altura del pulsador.", [
      { s: "Estaciones manuales" },
      { k: [["1,10 a 1,40 m", "Altura del pulsador en la pared", "A130-62"], ["60 m", "Recorrido máximo hasta un pulsador, en el mismo piso", "A130-63"]] },
      "Además, una en el ingreso a cada salida de evacuación de cada piso ([[A130-63]]).",
      { s: "Energía" },
      "Todo sistema de detección y alarma tiene **dos fuentes** de energía ([[A130-55]]).",
      { s: "Detectores" },
      { l: ["Se sostienen por sí mismos, no de los cables ([[A130-59]]).", "Los de pila solo valen dentro de viviendas y edificios residenciales ([[A130-60]]).", "Deben ser accesibles para mantenimiento ([[A130-59]])."] },
      { s: "Diseño" },
      "Diseño, instalación, pruebas y mantenimiento siguen también la NFPA 72 ([[A130-53]])."
    ]],
    ["l3", "Qué exige cada edificio", "Vivienda, oficinas y la energía de bombas y ventiladores.", [
      { s: "Vivienda multifamiliar" },
      { t: [["Altura", "Qué exige"], [["Más de 5 niveles", "Red de agua, extintores, **detección y alarma** [[A130-66]]"], ["Más de 10, hasta 20", "Bomba automática, pulsadores y detección en hall de ascensores [[A130-69]]"], ["Más de 20", "Lo anterior y rociadores en todo el edificio [[A130-70]]"]]] },
      { s: "Bomba contra incendios eléctrica" },
      "Su alimentación es **independiente**: no la controla el interruptor general del edificio ([[A130-156]]).",
      "En edificios residenciales no es obligatoria la segunda fuente ([[A130-156]]).",
      { s: "Ventilador de presurización de escaleras" },
      { l: ["Dos fuentes independientes, con transferencia automática en 30 s ([[A130-34]]).", "Cables protegidos contra el fuego 2 horas ([[A130-34]]).", "Los cables de alarma también, mínimo 2 horas ([[A130-33]])."] },
      { c: "La A.130 cita artículos del Tomo V, el Código anterior. Para el diseño actual usa el CNE-Utilización: [[240-200]] para emergencia." }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Nivel mínimo de la iluminación de emergencia, medido en el suelo?", ["10 lux", "1 lux", "50 lux", "100 lux"], "Mínimo de 10 lux medidos en el nivel del suelo.", "A130-40(a)"],
    ["q2", "l1", "op", "¿Dónde conectas la luz de emergencia?", ["Al circuito de alumbrado del área, antes del interruptor local", "Después del interruptor local", "A un tomacorriente cualquiera", "Al circuito de la bomba"], "Conectada antes que cualquier interruptor local, para que encienda solo ante la falta de energía.", "A130-40(e)"],
    ["q3", "l1", "rel", "Une cada valor con su uso.", [["10 lux", "Suelo de la ruta de evacuación"], ["50 lux", "Iluminación de la señal"], ["60 minutos", "Unidades autónomas con batería"], ["10 segundos", "Demora máxima de transferencia"]], "Artículos 39, 40 y 41.", "A130-41"],
    ["q4", "l1", "vf", "Los ascensores llevan una señal de no usar en casos de emergencia.", true, "Se coloca en cada uno, porque no son medios de evacuación.", "A130-39(c)"],
    ["q5", "l2", "op", "¿A qué altura va la estación manual de alarma?", ["Entre 1,10 y 1,40 m", "Entre 0,40 y 0,90 m", "Entre 1,60 y 1,80 m", "A 2,10 m"], "No menos de 1,10 m ni más de 1,40 m.", "A130-62"],
    ["q6", "l2", "op", "¿Máximo recorrido hasta un pulsador en el mismo piso?", ["60 m", "30 m", "45 m", "100 m"], "No debe superar los 60 m.", "A130-63"],
    ["q7", "l2", "vf", "Un detector de humo a pilas sirve para una oficina.", false, "Los de estación simple solo se permiten en edificaciones residenciales y dentro de las viviendas.", "A130-60"],
    ["q8", "l2", "op", "¿Cuántas fuentes de energía necesita la alarma de incendios?", ["Dos", "Una", "Tres", "Ninguna, usa pilas"], "Deberá contar con dos fuentes de suministro.", "A130-55"],
    ["q9", "l3", "op", "Edificio de departamentos. ¿Desde cuándo exige detección y alarma?", ["Más de 5 niveles", "Más de 2 niveles", "Más de 10 niveles", "Más de 20 niveles"], "Multifamiliares de más de 5 niveles.", "A130-66"],
    ["q10", "l3", "vf", "La bomba contra incendios puede alimentarse después del interruptor general del edificio.", false, "Su fuente es independiente y no la controla el interruptor general.", "A130-156"],
    ["q11", "l3", "op", "Cables del ventilador de presurización de escaleras: ¿protección contra el fuego?", ["2 horas", "30 minutos", "1 hora", "No necesita"], "Protección cortafuego para mínimo 2 horas.", "A130-34"]
  ],
  mapa: ["A.130 Seguridad", "Lo que toca a la instalación eléctrica.", ["A130-40"], [
    ["Evacuación", "ilumina la", "Rutas y señales.", ["A130-40"], [["10 lux, 1 ½ hora", "con", "En el suelo.", ["A130-40"]], ["Señal a 50 lux", "y", "Visible siempre.", ["A130-39"]]]],
    ["Detección y alarma", "avisa con", "Detectores y pulsadores.", ["A130-55"], [["Dos fuentes", "con", "De energía.", ["A130-55"]], ["Pulsador cada 60 m", "y un", "De 1,10 a 1,40 m de alto.", ["A130-63"]]]],
    ["Bombas y ventiladores", "mantiene vivos", "Equipos contra incendios.", ["A130-156"], [["Independiente del general", "alimentación", "La bomba no se apaga con el edificio.", ["A130-156"]], ["Cables 2 horas", "con", "Protección contra el fuego.", ["A130-34"]]]]
  ]]
});
