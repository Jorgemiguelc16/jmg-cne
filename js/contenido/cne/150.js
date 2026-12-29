/* CNE, Sección 150. Formato en js/base/indice.js */
SECCION("150", {
  lecciones: [
    ["l1", "El tablero de una vivienda", "Qué interruptores lleva, en qué orden y dónde va el diferencial.", [
      { s: "Un tablero por vivienda" },
      "Cada unidad de vivienda tiene su tablero, con un solo suministro ([[150-400(1)]], [[150-400(2)]]).",
      { s: "Lo que lleva adentro" },
      { t: [["Elemento", "Regla"], [["Interruptor termomagnético **general**", "[[150-400(4)]]"], ["Diferencial general de **30 mA**, al menos uno", "[[150-400(6)]]"], ["Un termomagnético por **cada** circuito derivado", "[[150-400(5)]]"]]] },
      { s: "El orden" },
      "El diferencial va **aguas abajo** del general. Su corriente nominal es igual o mayor que la del general ([[150-400(7)]]).",
      { s: "Tres formas de poner los diferenciales" },
      { l: ["Hasta tres circuitos: **uno** de cabecera ([[150-400(7)]]).", "Más de tres: **uno por cada grupo de tres** ([[150-400(8)]]).", "El más confiable: **uno por circuito**. Entonces puede omitirse el general ([[150-400(9)]])."] },
      { c: "Con un diferencial para todo, una falla en la ducha deja a oscuras la casa. Con uno por circuito, solo se apaga la ducha." }
    ]],
    ["l2", "Dónde van los tomacorrientes en una casa", "Distancias en dormitorios, sala, cocina, baño y pasillos.", [
      { s: "Sala y dormitorios" },
      "Ningún punto de la línea del piso de una pared utilizable queda a más de **2 m** de un tomacorriente ([[150-702(3)]]). Pared utilizable: **900 mm** de ancho o más ([[150-702(6)]]).",
      { e: ["Pared libre de 7 m sin puertas.", ["Cada tomacorriente cubre 2 m a cada lado: 4 m.", "7 ÷ 4 = 1,75. Se redondea a 2 tomacorrientes.", "Por ejemplo, a 2 m de cada esquina: entre ellos quedan 3 m, y el punto más lejano está a 2 m."]] },
      { s: "Cocina" },
      { l: ["Un tomacorriente por cada refrigerador.", "En el mostrador, ningún punto de la pared a más de **900 mm** de un tomacorriente.", "Nunca detrás del fregadero ([[150-702(9)]]).", "Nunca con el frente hacia arriba en el mostrador ([[150-702(10)]])."] },
      "Regla [[150-702(7)]].",
      { s: "Baño" },
      { k: [["500 mm", "Distancia mínima absoluta entre tomacorriente y tina o ducha", "150-702(14)"], ["1 m", "Distancia recomendada, en lo posible", "150-702(14)"], ["3 m", "Alrededor de bañera o ducha, el tomacorriente va con diferencial", "150-700(13)"]] },
      { s: "Pasillo, lavandería, exterior y garaje" },
      { t: [["Lugar", "Qué pide"], [["Pasillo", "Ningún punto a más de 4,5 m de un tomacorriente doble [[150-702(11)]]"], ["Lavandería y depósito", "Al menos uno doble [[150-702(12)]]"], ["Exterior", "Al menos uno doble, donde se usen artefactos [[150-702(18)]]"], ["Garaje", "Uno doble por cada espacio para auto [[150-702(20)]]"]]] }
    ]],
    ["l3", "Circuitos independientes", "Qué equipos necesitan un circuito solo para ellos.", [
      { s: "Los que van solos" },
      { t: [["Equipo o ambiente", "Regla"], [["Tomacorrientes de **lavandería**", "[[150-704(7)]]"], ["Aire acondicionado", "[[150-704(12)]]"], ["Congelador", "[[150-704(2)]]"], ["Puerta eléctrica de garaje (con sus tomacorrientes y luces)", "[[150-704(10)]]"], ["Artefacto de cocina de más de **1 500 W**", "[[150-746(1)]]"], ["Todo electrodoméstico de más de **15 A**", "[[150-702(2)]]"]]] },
      { s: "Cocina eléctrica" },
      "Si consume más de 15 A: circuito independiente e interruptor junto a la cocina ([[150-744(4)]]). Va en la pared de atrás, a no más de 250 mm sobre el borde superior de la cocina ([[150-744(5)]]).",
      { s: "Cada casa con lo suyo" },
      "Un circuito de un tablero no alimenta salidas de **otra** vivienda ([[150-704(1)]])."
    ]],
    ["l4", "Tomacorrientes: tipos e intemperie", "Capacidades, configuración con tierra y tapas para exterior.", [
      { s: "Capacidades" },
      "Aptos para **220 V** y de 10, 15, 20, 30, 50 o 60 A, según el Diagrama 1 ([[150-700(1)]]).",
      { o: "La RM 175-2008 cambió el Diagrama 1: tomacorriente tipo tres en línea de 10 A y tipo Schuko de 16 A, ambos de 250 V ([[RM175-D1]])." },
      { s: "Que no se confundan" },
      "Si en un ambiente hay circuitos de distinta tensión, los enchufes **no** deben ser intercambiables ([[150-700(3)]]).",
      { s: "Intemperie" },
      "El tomacorriente expuesto lleva placa a prueba de intemperie ([[150-708(1)]]).",
      { s: "Piso y techo" },
      "En piso, en caja para piso ([[150-700(6)]]). Boca abajo y de 30 A o más, con bloqueo ([[150-700(7)]])."
    ]],
    ["l5", "Transformadores: ubicación y protección", "Lo básico para un cuarto de transformador o una subestación de edificio.", [
      { s: "Seco, con ventilación abierta" },
      { k: [["150 mm", "Separación mínima entre cubiertas y a superficies cercanas", "150-248(1)"], ["300 mm", "Separación si la superficie es combustible", "150-248(2)"]] },
      { s: "Con líquido dieléctrico" },
      "En interiores, más de **23 litros** en un tanque (o 69 en un grupo) obliga a una **bóveda** ([[150-012(1)]]).",
      { s: "Medio de desconexión" },
      "Siempre hay uno en el **circuito primario** ([[150-250]]).",
      { s: "Protección del primario" },
      { t: [["Transformador", "Límite"], [["Más de 1 000 V, con fusible", "150 % de la corriente nominal primaria"], ["Más de 1 000 V, con interruptor automático", "300 %"]]] },
      "Regla [[150-252(1)]].",
      { s: "Tipo pedestal, al exterior" },
      "Lleno de líquido: a 3 m de superficies combustibles y a **6 m** de puertas y ventanas ([[150-242(2)]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "ord", "Ordena los elementos del tablero de una vivienda, siguiendo la corriente.", ["Interruptor termomagnético general", "Interruptor diferencial de 30 mA", "Termomagnético de cada circuito", "Circuito derivado"], "El diferencial de cabecera se instala aguas abajo del interruptor general y antes de los circuitos que agrupa.", "150-400(7)"],
    ["q2", "l1", "op", "Una vivienda tiene 6 circuitos. ¿Qué arreglo describe la Subregla (8)?", ["Un diferencial de 30 mA por cada tres circuitos", "Un diferencial de 300 mA para todos", "Ningún diferencial", "Un diferencial solo para alumbrado"], "Los circuitos pueden agruparse de a tres con un diferencial de 30 mA a la cabeza de cada grupo.", "150-400(8)"],
    ["q3", "l1", "op", "El general es de 40 A. ¿Qué corriente nominal debe tener el diferencial de cabecera?", ["40 A o más", "25 A", "30 mA", "La mitad del general"], "La corriente nominal del diferencial debe ser igual o mayor que la del interruptor general.", "150-400(7)"],
    ["q4", "l1", "vf", "Si cada circuito tiene su propio diferencial de 30 mA, puede omitirse el diferencial general.", true, "Así lo permite la Subregla (9) cuando todos los circuitos derivados cuentan con diferencial.", "150-400(9)"],
    ["q5", "l2", "op", "En un dormitorio, ¿a qué distancia máxima debe quedar un tomacorriente desde cualquier punto de la pared utilizable?", ["2 m", "1 m", "3 m", "4,5 m"], "Ningún punto debe encontrarse a más de 2 m de un tomacorriente, medido en forma horizontal.", "150-702(3)"],
    ["q6", "l2", "rel", "Une cada lugar con su distancia.", [["Pared de dormitorio", "2 m"], ["Mostrador de cocina", "900 mm"], ["Pasillo", "4,5 m"], ["Tina o ducha, mínimo absoluto", "500 mm"]], "Distancias de la Regla 150-702, Subreglas (3), (7), (11) y (14).", "150-702"],
    ["q7", "l2", "op", "¿Qué ancho mínimo tiene un espacio de pared «utilizable»?", ["900 mm", "450 mm", "600 mm", "1 200 mm"], "Comprende cualquier espacio de pared de 900 mm o más de ancho.", "150-702(6)"],
    ["q8", "l2", "cla", "Tomacorrientes en la cocina: ¿correcto o incorrecto?", { "Correcto": ["Uno para el refrigerador", "Uno doble en el comedor dentro de la cocina"], "Incorrecto": ["Detrás del fregadero", "Con el frente hacia arriba en el mostrador"] }, "No se ubican detrás del fregadero ni con el frente hacia arriba en superficies de trabajo.", "150-702"],
    ["q9", "l2", "op", "Un tomacorriente de baño está a 2 m de la ducha. ¿Qué necesita?", ["Protección con interruptor diferencial", "Nada especial", "Ser retirado", "Una tapa ciega"], "Los ubicados dentro de los 3 m de bañeras o duchas se protegen con diferencial.", "150-700(13)"],
    ["q10", "l3", "cla", "¿Necesita circuito independiente en una vivienda?", { "Sí": ["Tomacorrientes de lavandería", "Aire acondicionado", "Artefacto de cocina de 2 000 W"], "No necesariamente": ["Luminaria de la sala", "Tomacorriente de un dormitorio"] }, "Lavandería, aire acondicionado y artefactos de cocina de más de 1 500 W lo necesitan.", "150-704"],
    ["q11", "l3", "op", "¿Desde qué consumo un electrodoméstico se considera instalación fija con circuito propio?", ["Más de 15 A", "Más de 5 A", "Más de 10 A", "Más de 30 A"], "Todo electrodoméstico con capacidad nominal mayor de 15 A se alimenta desde un circuito derivado independiente.", "150-702(2)"],
    ["q12", "l3", "vf", "El circuito de alumbrado del departamento 201 puede alimentar una luz del 202.", false, "Los circuitos de un tablero no deben conectarse a salidas de otra unidad de vivienda.", "150-704(1)"],
    ["q13", "l4", "op", "Según la RM 175-2008, ¿qué configuración corresponde a 250 V y 16 A?", ["Schuko", "Tres en línea", "Dos espigas planas", "Trifásica de cuatro espigas"], "El Diagrama 1 modificado muestra el tipo Schuko de 250 V, 16 A y el tipo tres en línea de 250 V, 10 A.", "RM175-D1"],
    ["q14", "l4", "op", "Un tomacorriente en el patio, expuesto a la lluvia, necesita:", ["Placa a prueba de intemperie", "Solo pintura", "Estar a más de 5 m de altura", "Ser de 110 V"], "Los expuestos a la intemperie llevan una placa de cubierta a prueba de intemperie.", "150-708(1)"],
    ["q15", "l5", "op", "¿Dónde es obligatorio un medio de desconexión para un transformador?", ["En el circuito primario", "Solo en el neutro", "Solo en el secundario", "En el electrodo de tierra"], "Se instala un medio de desconexión en el circuito primario de cada transformador.", "150-250"],
    ["q16", "l5", "op", "Un transformador seco con ventilación abierta está junto a una superficie combustible. ¿Separación mínima?", ["300 mm", "50 mm", "100 mm", "150 mm"], "Si la superficie adyacente es de material combustible, la separación mínima es de 300 mm.", "150-248(2)"]
  ],
  casos: [
    { id: "c1", l: "l2", r: "150-702(3)", gen: () => { const m = azar([3, 5, 7, 9, 11]); return { q: `Una pared utilizable y continua mide ${m} m. Contando solo los tomacorrientes de esa misma pared, ¿cuántos necesitas como mínimo?`, v: Math.ceil(m / 4), u: "tomacorrientes", pasos: ["Ningún punto a más de 2 m: cada tomacorriente cubre 2 m a cada lado, es decir, 4 m", `${m} ÷ 4 = ${num(m / 4, 2)}`, `Se redondea hacia arriba: ${Math.ceil(m / 4)}`] }; } },
    { id: "c2", l: "l1", r: "150-400(8)", gen: () => { const c = azar([4, 5, 6, 7, 8, 9, 10, 12]); return { q: `Una vivienda tiene ${c} circuitos derivados y se agrupan de a tres. ¿Cuántos diferenciales de 30 mA necesitas como mínimo?`, v: Math.ceil(c / 3), u: "diferenciales", pasos: ["Un diferencial por cada grupo de hasta tres circuitos", `${c} ÷ 3 = ${num(c / 3, 2)} → ${Math.ceil(c / 3)}`] }; } }
  ],
  mapa: ["Equipo eléctrico", "Sección 150: tableros, tomacorrientes, transformadores y más.", ["150-000"], [
    ["Tablero de vivienda", "incluye el", "Uno por vivienda.", ["150-400"], [["General", "con un", "Termomagnético de cabecera.", ["150-400(4)"]], ["Diferencial 30 mA", "un", "Aguas abajo del general.", ["150-400(6)"]], ["Uno por circuito", "y", "Termomagnético por circuito derivado.", ["150-400(5)"]]]],
    ["Tomacorrientes", "ubica los", "Con distancias máximas.", ["150-702"], [["2 m en paredes", "a", "Dormitorios y sala.", ["150-702(3)"]], ["900 mm en cocina", "a", "Sobre el mostrador.", ["150-702(7)"]], ["Con tierra", "siempre", "Diagrama 1 modificado.", ["RM175-D1"]]]],
    ["Circuitos propios", "exige", "Para cargas grandes.", ["150-704"], [["Lavandería", "para la", "Circuito derivado independiente.", ["150-704(7)"]], ["Más de 1 500 W", "y cocina de", "Artefactos de cocina.", ["150-746(1)"]]]],
    ["Transformadores", "regula los", "Ubicación y protección.", ["150-240"], [["Desconexión", "con", "En el primario.", ["150-250"]]]]
  ]]
});
