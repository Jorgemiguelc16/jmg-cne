/* CNE, Sección 020. Formato en js/base/indice.js */
SECCION("020", {
  lecciones: [
    ["l1", "Materiales, permisos y calidad del trabajo", "Qué puedes instalar, qué te pueden rechazar y qué debe quedar a la vista.", [
      { s: "Solo material aprobado" },
      "Todo material y equipo debe estar aprobado y ser de la **clase, tipo y valor nominal** que corresponde a su uso ([[020-024]]). La Autoridad puede rechazarlo si no tiene aprobación o si no es adecuado para esas condiciones ([[020-026]]).",
      { s: "Antes de tapar la pared" },
      "La instalación debe ser accesible para la inspección **antes** de terminar los acabados ([[020-028]]).",
      { c: "Toma fotos con medida de cada pared y losa antes del tarrajeo. Si después hay una duda, tienes cómo responder sin picar." },
      { s: "Si no hay el equipo exacto" },
      "Puedes usar el de características **inmediatas superiores**, no uno menor ([[020-104]]).",
      { s: "Dos reglas cortas que se olvidan" },
      { l: ["Cuando el Código habla de la sección de un conductor sin decir el material, se refiere a **cobre** ([[020-116]]).", "**No** se permite madera como anclaje en mampostería o concreto para apoyar equipo eléctrico ([[020-110]]).", "Evita juntar metales diferentes donde pueda haber corrosión galvánica ([[020-112(2)]])."] }
    ]],
    ["l2", "Que se lea: marcado de equipos y tableros", "Qué debe decir la placa de un equipo y el directorio de un tablero.", [
      { s: "La placa del equipo" },
      "Cada equipo lleva el marcado necesario para identificarlo: fabricante, tipo, tensión, corriente, potencia, fases, frecuencia y otros ([[020-100(1)]]).",
      { s: "El directorio del tablero" },
      "En cada tablero de distribución, para **cada** interruptor o fusible, se indica de forma visible y clara ([[020-100(3)]]):",
      { l: ["Qué parte de la instalación controla.", "La capacidad nominal del dispositivo de sobrecorriente permitido."] },
      { e: ["Un rótulo que cumple y uno que no.", ["No cumple: «C3».", "Cumple: «C3, tomacorrientes de cocina, 20 A». Dice qué controla y cuál es la capacidad del dispositivo."]] },
      { s: "Equipo rebobinado" },
      "Si un equipo se rebobina y cambian sus características, necesita **una nueva placa** con las nuevas características y el responsable del trabajo ([[020-102(1)]])."
    ]],
    ["l3", "Fuego: propagación, sellado y tipo de cable", "Lo que cambió la RM 175-2008 sobre cables no propagadores.", [
      { s: "La idea" },
      "En un incendio, el cable no debe ayudar a que el fuego o el humo pasen de un ambiente a otro. La RM 175-2008 reescribió estas reglas, así que estudia esa versión ([[RM175-020-124]]).",
      { s: "Sella los pasos" },
      "Si una canalización o cable atraviesa un tabique antifuego, pared, piso o techo resistente al fuego, la abertura alrededor se cierra o sella con métodos **cortafuego** ([[RM175-020-124(2)]]).",
      { s: "Qué cable en qué lugar" },
      { t: [["Lugar", "Cable"], [["En general", "No propagador de la llama [[RM175-020-126(2)]]"], ["Locales con afluencia de público de la Regla 010-010 (4)", "No propagador del incendio, con baja emisión de humos, libre de halógenos y ácidos corrosivos [[RM175-020-126(3)]]"]]] },
      "En esos locales con público, además, el alambrado va protegido de daños mecánicos y cubierto con material **incombustible** ([[RM175-020-126(4)]]).",
      { o: "«No propagador de la llama» y «no propagador del incendio» no son lo mismo. El primero se ensaya con un cable; el segundo, con cables reunidos en posición vertical ([[RM175-1]])." }
    ]],
    ["l4", "El interruptor diferencial", "30 mA, dónde es obligatorio y por qué no reemplaza a la puesta a tierra.", [
      { s: "Qué hace" },
      "Compara la corriente que sale con la que regresa. Si falta corriente, es porque se está yendo a tierra, quizá a través de una persona. Entonces corta el circuito.",
      { s: "Dónde es obligatorio" },
      "**Toda** instalación eléctrica debe estar protegida con interruptor diferencial ([[RM175-020-132]]).",
      { k: [["30 mA", "Umbral máximo del diferencial donde usan equipos personas no calificadas", "RM175-020-132"]] },
      "En viviendas, además, se cumple la Regla [[150-400]], que dice cómo repartir los diferenciales en el tablero.",
      { s: "No es un reemplazo" },
      { o: "En ningún caso el diferencial se usa como **sustituto** de la puesta a tierra ([[RM175-020-132]]). Trabajan juntos." },
      { c: "Sin tierra, el diferencial recién actúa cuando alguien toca la parte con falla. Con tierra, la corriente de falla circula sola y el diferencial corta antes de que alguien toque." }
    ]],
    ["l5", "Espacio alrededor del tablero y trabajo seguro", "Distancias, escape, orden y desconexión antes de intervenir.", [
      { s: "Espacio de trabajo" },
      { k: [["1 m", "Espacio mínimo de trabajo, con piso no deslizante, alrededor de tableros", "020-308(1)"], ["2,20 m", "Altura mínima del espacio de trabajo si hay partes vivas expuestas", "020-308(4)"], ["1,5 m", "Ancho mínimo en equipos de más de 1 200 A o 1 000 V si el escape obliga a pasar delante de la falla", "020-310(2)"]] },
      "Las puertas deben abrir desde el lado de los equipos **sin llaves ni herramientas** ([[020-310(4)]]).",
      { s: "No es un depósito" },
      "Los espacios de trabajo no se usan como almacén ([[020-312]]) y no se guarda material inflamable cerca del equipo ([[020-316]]).",
      { s: "Antes de meter la mano" },
      "No se altera ni repara un equipo energizado, salvo que no sea posible desconectarlo ([[020-304(1)]]). Para que nadie lo reconecte, se usa bloqueo, avisos o un vigilante ([[020-304(3)]]).",
      { o: "Los interruptores de tres o cuatro vías (conmutación) **no** cuentan como medio de desconexión ([[020-304(2)]])." },
      { s: "Partes vivas" },
      "Las partes vivas desnudas se protegen con guardas o gabinetes ([[020-202(1)]]). Donde las haya expuestas, se señaliza prohibiendo el ingreso de personal no calificado ([[020-202(3)]])."
    ]],
    ["l6", "Cubiertas IP y tensiones normales", "Qué IP pide el Código para interior, intemperie y agua, y con qué tensiones se alimenta.", [
      { s: "El código IP" },
      "Las cubiertas se nombran con la clasificación IEC ([[020-400(1)]]):",
      { t: [["Tipo", "Para qué"], [["IP21", "Bajo techo, locales ordinarios"], ["IP22", "Bajo techo, con posible goteo por condensación"], ["IP24", "A la intemperie"], ["IP45", "Corrientes de agua"], ["IP55", "Bajo techo, con acumulación de polvo, pelusa o fibras"]]] },
      { c: "La primera cifra habla de sólidos y polvo; la segunda, de agua. A mayor número, más protección." },
      { s: "Tensiones desde la red pública" },
      { l: ["Trifásico 380/220 V, 4 hilos.", "Monofásico 220 V, 2 hilos.", "Trifásico 220 V, 3 hilos, para los sistemas aislados."] },
      "Así lo fija la Regla [[020-500(2)]]. La frecuencia nominal es de 60 Hz ([[020-502]]).",
      { k: [["250 V", "Tensión máxima contra tierra en circuitos derivados de vivienda", "020-106"]] }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "No hay interruptor de la capacidad exacta que pide el diseño del equipo. ¿Qué permite el Código?", ["Uno de características inmediatas superiores", "Uno de características inmediatas inferiores", "Dos menores en paralelo", "Ninguno: se detiene la obra"], "Cuando no se dispone del equipo requerido, se puede utilizar el de dimensiones y características nominales inmediatas superiores.", "020-104"],
    ["q2", "l1", "op", "Un plano dice «conductor de 4 mm²» y no indica el material. Según el Código, es de:", ["Cobre", "Aluminio", "Cobre o aluminio, a elección", "Acero cobreado"], "Si no se especifica el material, se refiere a conductores de cobre.", "020-116"],
    ["q3", "l1", "vf", "Se puede fijar un tablero a un muro de ladrillo con tacos de madera.", false, "No se permite madera u otro material similar como anclaje en mampostería o concreto.", "020-110"],
    ["q4", "l1", "op", "¿Cuándo debe poder inspeccionarse la instalación?", ["Antes de culminar los acabados", "Solo cuando la obra esté pintada", "Un año después de la entrega", "Solo si el dueño lo pide"], "Debe ser accesible para la inspección antes de culminar los trabajos de acabado.", "020-028"],
    ["q5", "l2", "op", "¿Qué debe indicar el tablero de distribución junto a cada interruptor?", ["Qué parte controla y la capacidad del dispositivo", "Solo la marca", "El nombre del instalador", "La fecha de compra"], "Se indica la porción de la instalación que controla y la capacidad nominal del dispositivo de sobrecorriente permitido.", "020-100(3)"],
    ["q6", "l2", "vf", "Si un motor se rebobina y cambia su potencia, puede conservar solo su placa original.", false, "Debe llevar una nueva placa con las nuevas características y la marca o nombre del responsable.", "020-102(1)"],
    ["q7", "l3", "op", "¿Qué cable corresponde en un centro comercial con afluencia de público?", ["No propagador del incendio, baja emisión de humos y libre de halógenos", "Solo no propagador de la llama", "Cualquiera de cobre", "Cable flexible con cubierta de PVC"], "En locales con afluencia de público se exige el tipo no propagador del incendio, con baja emisión de humos y libre de halógenos y ácidos corrosivos.", "RM175-020-126(3)"],
    ["q8", "l3", "op", "Una tubería atraviesa una pared resistente al fuego. ¿Qué se hace con la abertura alrededor?", ["Se sella con un método cortafuego", "Se deja libre para ventilar", "Se tapa con cartón", "Se pinta del color de la pared"], "La abertura debe cerrarse o sellarse con métodos cortafuego o antifuego adecuados.", "RM175-020-124(2)"],
    ["q9", "l3", "com", "Los conductores y cables eléctricos en general deben ser no propagadores de ___.", ["la llama", "la humedad", "la corriente", "el ruido"], "Es el requisito general; en locales con público se pide más.", "RM175-020-126(2)"],
    ["q10", "l4", "op", "¿Cuál es el umbral máximo del diferencial donde personas no calificadas usan equipos?", ["30 mA", "300 mA", "100 mA", "500 mA"], "Debe ser de no más de 30 mA de umbral de operación de corriente residual.", "RM175-020-132"],
    ["q11", "l4", "vf", "Si pongo un diferencial de 30 mA, ya no necesito puesta a tierra.", false, "En ningún caso el diferencial debe usarse como sustituto del sistema de puesta a tierra.", "RM175-020-132"],
    ["q12", "l5", "op", "¿Cuánto espacio mínimo de trabajo se deja alrededor de un tablero de distribución?", ["1 m", "50 cm", "80 cm", "2 m"], "Se provee un espacio mínimo de trabajo de 1 m, con piso no deslizante.", "020-308(1)"],
    ["q13", "l5", "op", "El cuarto de tableros tiene cajas guardadas junto al equipo. ¿Qué dice el Código?", ["Ese espacio no debe usarse como almacén", "Se permite si las cajas son de cartón", "Se permite hasta 1 m de altura", "Se permite de noche"], "Los pasajes y espacios de trabajo no deben ser usados como almacén y deben mantenerse libres.", "020-312"],
    ["q14", "l5", "vf", "Un interruptor de tres vías sirve como medio de desconexión para reparar una luminaria.", false, "Los interruptores de tres o cuatro vías no deben considerarse medios de desconexión.", "020-304(2)"],
    ["q15", "l5", "cla", "Clasifica estas medidas según la regla de desconexión y mantenimiento.", { "Correcto": ["Bloquear el interruptor", "Colocar un aviso de advertencia", "Poner un vigilante"], "Incorrecto": ["Reparar con tensión por ahorrar tiempo", "Confiar en el interruptor de tres vías"] }, "Bloqueo, avisos y vigilantes evitan la reconexión. No se repara equipo energizado, salvo que no sea posible desconectarlo.", "020-304"],
    ["q16", "l6", "rel", "Une la cubierta con su uso.", [["IP21", "Bajo techo, local ordinario"], ["IP24", "Intemperie"], ["IP45", "Corrientes de agua"], ["IP55", "Acumulación de polvo o pelusa"]], "Son las designaciones que fija la Regla 020-400 (1).", "020-400(1)"],
    ["q17", "l6", "op", "¿Cuál es la tensión máxima contra tierra en los circuitos derivados de una vivienda?", ["250 V", "380 V", "110 V", "440 V"], "No deben tener una tensión contra tierra que exceda los 250 V.", "020-106"],
    ["q18", "l6", "op", "¿Cuál de estas NO es una alimentación en baja tensión desde la red pública según la regla?", ["Monofásico de 110 V, 2 hilos", "Trifásico de 380/220 V, 4 hilos", "Monofásico de 220 V, 2 hilos", "Trifásico de 220 V, 3 hilos"], "La regla solo menciona 380/220 V de 4 hilos, 220 V de 2 hilos y 220 V de 3 hilos.", "020-500(2)"]
  ],
  mapa: ["Sección 020", "Reglas generales que valen para toda instalación.", ["020-008"], [
    ["Materiales", "exige", "Aprobados y del tipo correcto.", ["020-024"], [["Cobre", "por defecto", "La sección sin material indicado es de cobre.", ["020-116"]], ["Marcado", "con su", "Placa del equipo y directorio del tablero.", ["020-100"]]]],
    ["Fuego", "limita el", "Que la instalación no lo propague.", ["RM175-020-124"], [["Sellado", "con", "Aberturas cerradas con método cortafuego.", ["RM175-020-124(2)"]], ["Libre de halógenos", "en locales públicos", "No propagador del incendio y con baja emisión de humos.", ["RM175-020-126(3)"]]]],
    ["Diferencial", "obliga al", "En toda instalación eléctrica.", ["RM175-020-132"], [["30 mA", "de máximo", "Para personas no calificadas.", ["RM175-020-132"]], ["No reemplaza tierra", "pero", "Nunca sustituye la puesta a tierra.", ["RM175-020-132"]]]],
    ["Trabajo seguro", "ordena el", "Mantenimiento y operación.", ["020-300"], [["1 m libre", "con", "Espacio alrededor del tablero.", ["020-308(1)"]], ["Desconectar", "primero", "Y bloquear para que nadie reconecte.", ["020-304"]]]],
    ["Cubiertas IP", "clasifica las", "Según agua y polvo.", ["020-400"], [["IP24 intemperie", "como", "Para uso a la intemperie.", ["020-400(1)"]]]]
  ]]
});
