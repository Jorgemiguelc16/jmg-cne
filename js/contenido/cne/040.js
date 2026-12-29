/* CNE, Sección 040. Formato en js/base/indice.js */
SECCION("040", {
  lecciones: [
    ["l1", "Cuántas conexiones y cuántas acometidas", "Una por edificación, y cuándo se permiten más.", [
      { s: "La regla general" },
      "A un predio o edificación no se le instalan dos o más conexiones de tensión y características **iguales** ([[040-102(1)]]).",
      { s: "Las excepciones" },
      { l: ["Bombas contra incendio y otros sistemas de emergencia.", "Industrias y estructuras complejas.", "Locales independientes, que no estén en niveles superpuestos y tengan ingreso separado desde el suelo."] },
      { s: "Desde la red" },
      { k: [["3", "Acometidas como máximo derivadas del cable mensajero, en redes autosoportadas", "040-104"]] },
      { s: "Dos fuentes de energía" },
      "Si la instalación tiene dos sistemas (por ejemplo, red y grupo electrógeno), debe ser **imposible** conectar uno antes de desconectar el otro ([[040-106]]).",
      { c: "En la práctica se logra con un conmutador o con enclavamiento mecánico. Es lo que evita que el grupo electrógeno energice la red de la calle." }
    ]],
    ["l2", "La acometida aérea: alturas y soportes", "Las distancias que se verifican en la fachada.", [
      { s: "Hasta dónde sube" },
      { k: [["9 m", "Altura máxima del punto de fijación sobre el piso o la vereda", "040-112(2)"]] },
      { s: "Cuánto debe librar" },
      { t: [["Zona", "Distancia mínima al piso"], [["Pistas, avenidas y calles", "5,5 m"], ["Ingreso de vehículos a predios comerciales e industriales", "5,0 m"], ["Ingreso a garajes residenciales", "4,0 m"], ["Áreas solo peatonales", "3,5 m"]]] },
      "Todas salen de la Regla [[040-112(2)]].",
      { s: "Cerca de ventanas" },
      "Si el conductor pasa a la altura de ventanas, puertas o porches, va separado por lo menos **1,0 m** ([[040-112(3)]]).",
      { s: "Que no entre agua" },
      "El extremo de la canalización lleva una cabeza terminal hermética a la lluvia ([[040-114(1)]]) y los conductores se disponen para que el agua no entre ([[040-114(6)]]).",
      { o: "Estas son las alturas del Código. La distribuidora puede tener requisitos propios: revisa también los de SEAL." }
    ]],
    ["l3", "Conductores y tubería de acometida", "4 mm², 20 mm, neutro sin empalmes y qué puede ir en el tubo.", [
      { s: "El conductor" },
      { k: [["4 mm²", "Sección mínima de los conductores de acometida, de cobre", "040-302(4)"], ["60 cm", "Longitud que se prolonga el alimentador dentro de la caja de conexión o de toma", "040-302(6)"]] },
      { s: "La tubería" },
      "La canalización de la acometida ([[040-306]]):",
      { l: ["Lleva **solo** conductores de acometida.", "Va protegida contra daños mecánicos.", "Si es circular, tiene al menos **20 mm** de diámetro interior."] },
      { s: "El neutro, de una sola pieza" },
      "El neutro de la acometida no lleva uniones entre el punto de conexión y la caja, salvo los casos que la regla permite ([[040-310]]).",
      { s: "Por dentro o por fuera" },
      "La acometida va por el **exterior** de la edificación, a menos que esté empotrada bajo 50 mm de concreto o mampostería, enterrada bajo losa, o en un sótano que cumpla condiciones ([[040-208(1)]])."
    ]],
    ["l4", "Caja, medidor y diferencial general", "Dónde va la caja, bancos de medidores y la protección de la vivienda.", [
      { s: "Dónde va la caja" },
      "En un lugar que acepte la distribuidora, **fácilmente accesible**, que no pase de 30 °C y lo más cerca posible de donde entra la acometida ([[040-206(1)]]).",
      { s: "Una caja por conexión" },
      "Cada conexión tiene su propia caja. La excepción es el **banco de medidores**, con características no mayores de 300 A y 250 V a tierra ([[040-200(2)]]).",
      { s: "Rotula" },
      "Si hay más de una caja, cada una se rotula para saber qué alimenta ([[040-214]]).",
      { s: "Diferencial general en vivienda" },
      "Toda vivienda lleva **interruptor diferencial general** en su tablero, aguas abajo del interruptor termomagnético ([[040-216(1)]]).",
      { l: ["Con más de tres circuitos, se pueden agrupar de a tres, con un diferencial de 30 mA por grupo ([[040-216(3)]]).", "O un diferencial de 30 mA en cada circuito, para mejorar la confiabilidad ([[040-216(4)]])."] },
      { s: "Espacio para el medidor" },
      "Lo define la entidad que suministra la energía ([[040-410]]). Por eso se consulta antes de cerrar el plano."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Para cuál de estos casos se permite una conexión adicional de iguales características?", ["Bombas contra incendio", "Tener dos recibos más baratos", "Un segundo tablero en la sala", "Un piso superior de la misma casa"], "Se permiten conexiones adicionales para bombas contra incendio y otros sistemas de emergencia.", "040-102(1)"],
    ["q2", "l1", "op", "En una red autosoportada, ¿cuántas acometidas se derivan como máximo del cable mensajero?", ["Tres", "Una", "Dos", "Cinco"], "Se permite como máximo la derivación de tres acometidas soportadas por el cable mensajero.", "040-104"],
    ["q3", "l1", "op", "Un hotel tiene red pública y grupo electrógeno. ¿Qué exige el Código?", ["Que sea imposible conectar una fuente sin desconectar la otra", "Que ambas trabajen siempre en paralelo", "Que el grupo tenga otra tensión", "Nada en particular"], "El equipo de control debe impedir conectar un sistema antes de desconectar el otro.", "040-106"],
    ["q4", "l2", "rel", "Une cada zona con la altura mínima de la acometida.", [["Calle o avenida", "5,5 m"], ["Ingreso vehicular a industria", "5,0 m"], ["Ingreso a garaje residencial", "4,0 m"], ["Zona peatonal", "3,5 m"]], "Son las distancias de seguridad al piso terminado de la Regla 040-112 (2).", "040-112(2)"],
    ["q5", "l2", "op", "¿A qué altura máxima puede estar el punto de fijación de la acometida?", ["9 m", "5,5 m", "7 m", "12 m"], "El punto de fijación no debe estar a más de 9 m del piso terminado o de la vereda.", "040-112(2)"],
    ["q6", "l2", "op", "Un conductor de acometida pasa a la altura de una ventana. ¿Qué separación mínima debe tener?", ["1,0 m", "0,5 m", "30 cm", "2,5 m"], "Se mantiene una separación de seguridad no menor que 1,0 m de ventanas, puertas y porches.", "040-112(3)"],
    ["q7", "l3", "op", "¿Cuál es la sección mínima de un conductor de acometida?", ["4 mm²", "2,5 mm²", "6 mm²", "10 mm²"], "Los conductores de acometida deben tener una sección no menor de 4 mm² de cobre.", "040-302(4)"],
    ["q8", "l3", "vf", "Para ahorrar tubo, se puede pasar un circuito de alumbrado por la tubería de la acometida.", false, "La canalización de la acometida contiene solamente conductores de acometida, salvo excepción autorizada.", "040-306"],
    ["q9", "l3", "op", "Si la tubería de acometida es circular, su diámetro interior mínimo es:", ["20 mm", "15 mm", "35 mm", "50 mm"], "El diámetro interior no debe ser menor de 20 mm.", "040-306"],
    ["q10", "l3", "vf", "La acometida puede pasar por dentro de la edificación si está cubierta por 50 mm de concreto.", true, "Se permite si está empotrada y cubierta por no menos de 50 mm de concreto o mampostería.", "040-208(1)"],
    ["q11", "l4", "op", "¿Dónde se ubica el diferencial general de una vivienda?", ["En el tablero, aguas abajo del termomagnético", "En la calle, antes del medidor", "En cada luminaria", "En el pozo de tierra"], "Va en el tablero de la vivienda, aguas abajo del interruptor automático termomagnético.", "040-216(1)"],
    ["q12", "l4", "op", "Una vivienda tiene seis circuitos y quiere agruparlos con diferenciales de 30 mA. ¿Cómo se agrupan?", ["De a tres por diferencial", "De a seis por diferencial", "De a cinco por diferencial", "No se pueden agrupar"], "Pueden agruparse de a tres, con un diferencial de 30 mA a la cabeza de cada grupo.", "040-216(3)"],
    ["q13", "l4", "op", "¿Quién define el espacio para instalar los medidores?", ["La entidad suministradora de energía", "El arquitecto", "El propietario", "La municipalidad"], "El espacio debe estar de acuerdo con lo establecido por la entidad suministradora.", "040-410"],
    ["q14", "l4", "ord", "Ordena el recorrido de la energía en una vivienda.", ["Red de distribución", "Conductores de acometida", "Caja de conexión con medidor", "Interruptor termomagnético del tablero", "Interruptor diferencial general"], "El diferencial general va en el tablero, aguas abajo del termomagnético.", "040-216(1)"]
  ],
  mapa: ["Conexión", "Sección 040: de la red pública hasta el tablero.", ["040-000"], [
    ["Cantidad", "se limita en", "Una por edificación, con excepciones.", ["040-102"], [["3 del mensajero", "máximo", "Acometidas en red autosoportada.", ["040-104"]], ["Dos fuentes", "ojo con", "Con enclavamiento obligatorio.", ["040-106"]]]],
    ["Acometida aérea", "llega por", "Con alturas mínimas.", ["040-112"], [["5,5 m en calles", "a", "Distancia al piso en vías transitables.", ["040-112(2)"]], ["1 m a ventanas", "y a", "Separación de seguridad.", ["040-112(3)"]]]],
    ["Conductores", "usa", "Aptos para intemperie.", ["040-302"], [["4 mm² mínimo", "de", "De cobre.", ["040-302(4)"]], ["Tubo de 20 mm", "en", "Exclusivo para la acometida.", ["040-306"]]]],
    ["Caja y medidor", "termina en", "Accesible y rotulada.", ["040-206"], [["Banco de medidores", "o en", "Varias cajas con una sola acometida.", ["040-200(2)"]]]],
    ["Diferencial general", "se protege con", "En toda vivienda.", ["040-216"], [["Grupos de tres", "admite", "Con diferencial de 30 mA por grupo.", ["040-216(3)"]]]]
  ]]
});
