/* CNE, Sección 060. Formato en js/base/indice.js */
SECCION("060", {
  lecciones: [
    ["l1", "Por qué se pone a tierra", "Los propósitos de la puesta a tierra y la diferencia con el enlace equipotencial.", [
      { s: "Dos ideas distintas" },
      "**Enlace equipotencial**: une todas las partes metálicas para que estén a la misma tensión. **Puesta a tierra**: lleva ese conjunto al suelo mediante un electrodo.",
      { c: "Piensa en una lavadora con carcasa metálica. El enlace es el cable verde que une la carcasa con el tablero. La puesta a tierra es el cable que va del tablero al pozo." },
      { s: "Para qué sirve" },
      { l: ["Proteger a las personas y la propiedad enlazando las partes metálicas normalmente **no** energizadas.", "Limitar las tensiones en los circuitos.", "En general, limitar la tensión de fase a tierra a **250 V o menos** en alambrado interior.", "Limitar sobretensiones por rayos.", "Facilitar la operación de equipos y sistemas."] },
      "Son los objetivos de la Regla [[060-002]].",
      { s: "Es obligatorio" },
      "**Todas** las instalaciones deben tener puesta a tierra y enlace equipotencial, salvo que otra regla diga lo contrario ([[RM175-060-000(2)]]).",
      { s: "Qué es una tierra efectiva" },
      "Un camino **permanente y continuo**, con capacidad para la corriente de falla y de **impedancia baja**, para que la protección actúe ([[060-500]])."
    ]],
    ["l2", "El electrodo: varilla, placa o cimentación", "Medidas mínimas de cada uno y la separación entre ellos.", [
      { s: "Varilla" },
      { k: [["2 m", "Longitud mínima de la varilla", "060-702(3)"], ["2,5 m", "Profundidad mínima que debe alcanzar", "060-702(3)"], ["16 mm", "Diámetro mínimo si es de acero revestido con cobre", "060-702(3)"], ["13 mm", "Diámetro mínimo si es de cobre", "060-702(3)"]] },
      { o: "Longitud y profundidad son requisitos distintos. Una varilla de 2 m debe quedar con su extremo a 2,5 m de profundidad." },
      { s: "Si aparece roca" },
      "La regla permite colocarla horizontal, a no menos de 600 mm bajo el piso ([[060-702(3)]]).",
      { s: "Placa" },
      "Al menos **0,2 m²** de contacto con el terreno, enterrada a 600 mm o más. Grosor: 6 mm si es de hierro o acero, 1,5 mm si es de metal no ferroso ([[060-702(4)]]).",
      { s: "Embutido en concreto" },
      "Un conductor de cobre desnudo de **6 m** o más en la zapata de cimentación, con la sección de la Tabla 43 ([[060-702(2)]]).",
      { s: "Separación" },
      { k: [["2 m", "Distancia mínima entre electrodos artificiales (o al menos su longitud)", "060-702(6)"]] },
      "Si hay varios electrodos en la edificación, se **enlazan entre sí** ([[060-700(2)]]). Entre electrodos artificiales se permite cobre de 16 mm² ([[060-700(3)]])."
    ]],
    ["l3", "El conductor de puesta a tierra", "Material, sección con la Tabla 17, recorrido y empalmes.", [
      { s: "Qué une" },
      "Va del equipo de conexión o del sistema hasta el electrodo. Es de **cobre**, desnudo o aislado ([[060-802]]).",
      { s: "Qué sección" },
      "Se elige con la Tabla 17, según la capacidad del conductor de acometida ([[060-812]]).",
      { t: [["Capacidad de la acometida", "Conductor de puesta a tierra"], [["100 A o menos", "10 mm²"], ["101 a 125 A", "16 mm²"], ["126 a 200 A", "25 mm²"], ["201 a 260 A", "35 mm²"], ["261 a 355 A", "50 mm²"]]] },
      { e: ["Acometida con conductores de 90 A de capacidad.", ["90 A está en la fila «100 A o menos».", "Conductor de puesta a tierra: 10 mm² de cobre."]] },
      { s: "Sin empalmes" },
      "No lleva uniones ni empalmes en toda su longitud, salvo soldadura exotérmica, conectores de compresión y los demás casos de la regla ([[060-806(1)]]).",
      { s: "Protegido" },
      "Con 10 mm² o menos va dentro de tubería metálica o cable armado ([[060-806(3)]]). Desde 16 mm² puede ir engrapado a la vista si no está expuesto a golpes ([[060-806(2)]]).",
      { o: "No se ponen fusibles ni seccionadores automáticos en los conductores de tierra o de enlace, a menos que al abrirse desconecten todas las fuentes ([[060-800]])." }
    ]],
    ["l4", "El conductor de enlace equipotencial", "El cable verde de cada circuito: Tabla 16, continuidad y qué se enlaza.", [
      { s: "Qué sección" },
      "Sale de la Tabla 16, según el **dispositivo de sobrecorriente** del circuito. No necesita ser mayor que la fase ([[060-814(1)]]).",
      { t: [["Dispositivo", "Enlace mínimo"], [["20 A", "2,5 mm²"], ["30 A", "4 mm²"], ["40 y 60 A", "6 mm²"], ["100 A", "10 mm²"], ["200 A", "16 mm²"]]] },
      { o: "No confundas las tablas. Tabla **16**: enlace, según el interruptor. Tabla **17**: puesta a tierra, según la acometida." },
      { s: "Qué se enlaza" },
      "Las partes metálicas expuestas de equipos fijos, en los casos de la Regla [[060-400]]: ambiente húmedo, al alcance de una persona parada en el piso, lugar peligroso y otros.",
      "También las tuberías metálicas de agua, con cobre de **16 mm²** o más ([[060-406(2)]]).",
      { s: "Tubería de PVC" },
      "Si el alambrado es no metálico, en **todas las salidas** debe haber conexión de enlace, y las cajas metálicas se enlazan ([[060-404(1)]]).",
      { s: "Que no se corte" },
      "Al retirar un tomacorriente, el enlace de los demás debe seguir unido ([[060-808(2)]], [[060-906(6)]]).",
      { s: "Lo que no sirve como tierra" },
      { l: ["El **neutro**, en el lado de la carga ([[060-516(1)]]).", "La **cadena** que sostiene una luminaria ([[060-514(2)]]).", "La armadura de un tubo metálico flexible por sí sola ([[060-510(3)]])."] }
    ]],
    ["l5", "Dónde y cómo se conecta", "Una conexión por acometida, uniones firmes y equipos con doble aislamiento.", [
      { s: "En el lado de la acometida" },
      "Cada acometida tiene su conexión a un electrodo, hecha en el **lado de alimentación** del dispositivo de desconexión ([[060-204(1)]]).",
      "Si el sistema de alimentación no está puesto a tierra, la instalación debe tener un dispositivo que **detecte e indique** la falla a tierra ([[060-106(2)]]).",
      { s: "La unión con el electrodo" },
      "Grapa empernada, soldadura exotérmica u otro método igual de efectivo ([[060-908(1)]]). En lugar húmedo o enterrado, la grapa es de cobre, bronce o latón ([[060-908(2)]]).",
      { l: ["Un solo conductor por grapa, salvo que esté diseñada para varios ([[060-908(5)]]).", "Se retira la pintura o esmalte de las superficies de contacto ([[060-600]])."] },
      { s: "Equipos portátiles" },
      "Se enlazan mediante un tomacorriente con toma de tierra ([[060-512]]). Las herramientas con **doble aislamiento** y bien rotuladas no lo necesitan ([[060-408(3)]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "rel", "Une cada concepto con su función.", [["Enlace equipotencial", "Une las partes metálicas entre sí"], ["Puesta a tierra", "Lleva el sistema al suelo"], ["Electrodo", "Hace contacto con el terreno"]], "El enlace asegura continuidad entre metales; la puesta a tierra conduce la falla al electrodo.", "010-D"],
    ["q2", "l1", "op", "En general, ¿a cuánto se busca limitar la tensión de fase a tierra en alambrado interior?", ["250 V o menos", "380 V o menos", "50 V o menos", "440 V o menos"], "Uno de los objetivos es limitar la tensión de fase a tierra a 250 V o menos en circuitos de alambrado interior.", "060-002"],
    ["q3", "l1", "op", "¿Qué debe cumplir el camino a tierra?", ["Ser permanente, continuo y de baja impedancia", "Ser largo y de alta impedancia", "Poder abrirse con un interruptor", "Pasar por el neutro del tomacorriente"], "Debe ser permanente y continuo, con capacidad suficiente e impedancia suficientemente baja.", "060-500"],
    ["q4", "l1", "vf", "Una vivienda pequeña puede construirse sin puesta a tierra si tiene pocos circuitos.", false, "Todas las instalaciones deben contar con puesta a tierra y enlace equipotencial, salvo que otra regla indique lo contrario.", "RM175-060-000(2)"],
    ["q5", "l2", "op", "¿Qué profundidad mínima debe alcanzar un electrodo de varilla?", ["2,5 m", "1 m", "2 m", "4 m"], "La varilla mide al menos 2 m, pero debe alcanzar una profundidad no menor de 2,5 m.", "060-702(3)"],
    ["q6", "l2", "op", "Diámetro mínimo de una varilla de acero revestido con cobre:", ["16 mm", "13 mm", "10 mm", "25 mm"], "16 mm (5/8 pulgada) para acero-cobre y 13 mm (½ pulgada) para cobre.", "060-702(3)"],
    ["q7", "l2", "op", "¿Cuánto se separan como mínimo dos electrodos artificiales?", ["2 m, o al menos su longitud", "50 cm", "1 m", "10 m"], "Cada electrodo artificial debe estar separado por lo menos 2 m, o al menos su longitud, de cualquier otro.", "060-702(6)"],
    ["q8", "l2", "vf", "Si una edificación tiene varios electrodos, deben mantenerse sin conexión entre ellos.", false, "Cuando existe más de uno, deben ser enlazados entre sí.", "060-700(2)"],
    ["q9", "l3", "op", "La acometida tiene conductores de 90 A de capacidad. ¿Qué conductor de puesta a tierra corresponde como mínimo?", ["10 mm²", "4 mm²", "6 mm²", "16 mm²"], "Tabla 17: para 100 A o menos, 10 mm² de cobre.", "060-812"],
    ["q10", "l3", "vf", "El conductor de puesta a tierra puede empalmarse retorciendo los hilos y con cinta aislante.", false, "No debe tener uniones ni empalmes, salvo soldadura exotérmica, conectores de compresión y los otros casos de la regla.", "060-806(1)"],
    ["q11", "l3", "op", "¿Desde qué sección puede ir engrapado a la vista, si no está expuesto a daños?", ["16 mm²", "4 mm²", "6 mm²", "10 mm²"], "Un conductor de cobre de 16 mm² o más puede colocarse sin protección si está libre de exposición a daños.", "060-806(2)"],
    ["q12", "l4", "rel", "Une el interruptor del circuito con su enlace mínimo (Tabla 16).", [["20 A", "2,5 mm²"], ["30 A", "4 mm²"], ["60 A", "6 mm²"], ["100 A", "10 mm²"]], "La Tabla 16 usa la capacidad del dispositivo de sobrecorriente del circuito.", "060-814(1)"],
    ["q13", "l4", "op", "¿Qué dato necesitas para entrar a la Tabla 16?", ["La capacidad del dispositivo de sobrecorriente", "La longitud del circuito", "La resistencia del pozo", "La potencia del transformador de la calle"], "La Tabla 16 se lee con la máxima capacidad o ajuste del dispositivo de sobrecorriente.", "060-814(1)"],
    ["q14", "l4", "vf", "Se puede usar el neutro del tomacorriente para poner a tierra la carcasa de un equipo.", false, "El neutro en el lado de la carga no debe usarse para enlazar a tierra los equipos, salvo una excepción autorizada.", "060-516(1)"],
    ["q15", "l4", "cla", "¿Sirve como conductor de enlace?", { "Sí": ["Conductor verde de cobre", "Conductor verde con franja amarilla"], "No": ["Cadena de la luminaria", "Tubo metálico flexible por sí solo", "Neutro en el lado de la carga"] }, "La cadena, el tubo flexible solo y el neutro en el lado de la carga no cumplen esa función.", "060-510"],
    ["q16", "l5", "op", "¿Qué herramienta portátil no necesita enlazarse a tierra?", ["Una con doble aislamiento, rotulada", "Una con carcasa metálica simple", "Una usada en piso mojado", "Una de más de 250 V a tierra"], "Las herramientas con doble aislamiento o protección equivalente, debidamente rotuladas, no lo necesitan.", "060-408(3)"],
    ["q17", "l5", "op", "La grapa va directamente enterrada. ¿De qué material debe ser?", ["Cobre, bronce o latón", "Acero galvanizado", "Aluminio", "Plástico reforzado"], "En ubicación húmeda o enterrada, la grapa debe ser de cobre, bronce o latón.", "060-908(2)"],
    ["q18", "l5", "ord", "Ordena el camino de una corriente de falla en una lavadora con carcasa metálica.", ["Carcasa del equipo", "Conductor de enlace equipotencial", "Barra de tierra del tablero", "Conductor de puesta a tierra", "Electrodo"], "El enlace lleva la falla al tablero; el conductor de puesta a tierra, al electrodo.", "010-D"]
  ],
  casos: [
    { id: "c1", l: "l4", r: "060-814(1)", gen: () => { const [a, s] = azar(TABLA_16.slice(0, 8)); return { q: `Un circuito está protegido por un interruptor de ${a} A. ¿Qué sección mínima tiene su conductor de enlace, según la Tabla 16?`, v: s, u: "mm²", pasos: ["Tabla 16: se entra con la capacidad del dispositivo de sobrecorriente", `${a} A → ${num(s, 1)} mm²`] }; } },
    { id: "c2", l: "l3", r: "060-812", gen: () => { const a = azar([60, 90, 100, 115, 140, 180, 230, 300]), s = enTabla(TABLA_17, a); return { q: `El conductor de acometida tiene una capacidad de ${a} A. ¿Qué sección mínima tiene el conductor de puesta a tierra, según la Tabla 17?`, v: s, u: "mm²", pasos: ["Tabla 17: se entra con la capacidad del conductor de acometida", `${a} A → ${num(s)} mm² de cobre`] }; } }
  ],
  mapa: ["Tierra y enlace", "Sección 060: cómo se protege a las personas de una falla.", ["RM175-060-000"], [
    ["Objetivo", "tienen como", "Proteger personas y propiedad.", ["060-002"], [["250 V a tierra", "limitar a", "Tensión de fase a tierra en alambrado interior.", ["060-002"]], ["Baja impedancia", "con", "Para que actúe la protección.", ["060-500"]]]],
    ["Electrodo", "terminan en el", "Contacto con el terreno.", ["060-700"], [["Varilla", "puede ser", "2 m de largo, a 2,5 m de profundidad.", ["060-702(3)"]], ["Placa", "o", "0,2 m² de contacto.", ["060-702(4)"]], ["Cimentación", "o en la", "6 m de cobre desnudo en la zapata.", ["060-702(2)"]]]],
    ["Puesta a tierra", "usan el conductor de", "Del tablero al electrodo.", ["060-812"], [["Tabla 17", "se elige con", "Según la acometida.", ["060-812"]], ["Sin empalmes", "va", "Salvo métodos permitidos.", ["060-806(1)"]]]],
    ["Enlace", "y el conductor de", "Del equipo al tablero.", ["060-814"], [["Tabla 16", "se elige con", "Según el interruptor del circuito.", ["060-814(1)"]], ["Verde", "es de color", "Verde o verde con amarillo.", ["030-036(1)"]]]]
  ]]
});
