/* Metrados para obras de edificación y habilitaciones urbanas (RD 073-2010). Formato en js/base/indice.js */
SECCION("metrados", {
  lecciones: [
    ["l1", "Cómo se mide una instalación", "Salidas por unidad, tubería por metro y cable por conductor.", [
      { s: "Cada partida con su unidad" },
      { t: [["Partida", "Unidad"], [["OE.5.1 Conexión a la red externa", "Global"], ["OE.5.2.1 Salida", "Unidad"], ["OE.5.2.2 Canalizaciones o tuberías", "Metro"], ["OE.5.2.3 Conductores en tuberías", "Metro"], ["OE.5.2.6 Tableros principales", "Unidad"], ["OE.5.2.8 Dispositivos de protección", "Unidad"], ["OE.5.4 Pozo de puesta a tierra", "Unidad"]]] },
      { s: "Qué es una salida" },
      "La **caja** donde se instala la luminaria, el tomacorriente o el interruptor. Incluye sus accesorios y la mano de obra ([[OE-5.2.1]]).",
      { o: "La tubería y el cable no van dentro de la salida: son partidas aparte ([[OE-5.2.2]] y [[OE-5.2.3]])." },
      { s: "Cuántos metros de cable" },
      "Metros de tubería por número de conductores, si son iguales ([[OE-5.2.3]]).",
      { e: ["18 m de tubería con fase, neutro y tierra del mismo tipo y sección.", ["Tubería: 18 m.", "Cable: 18 × 3 = 54 m."]] }
    ]],
    ["l2", "Tableros, tierra y comunicaciones", "Qué incluye cada partida para no cobrar dos veces ni olvidar nada.", [
      { s: "Tablero" },
      "Se cuenta por unidad y **incluye todos los elementos** que lo integran ([[OE-5.2.6]]).",
      { c: "Si metras el tablero completo, no vuelvas a sumar sus interruptores como OE.5.2.8. Decide una forma y escríbela." },
      { s: "Puesta a tierra" },
      { l: ["Pozo o malla.", "Conductor hasta la barra de tierra del tablero general, con su ducto.", "Medición de la resistividad y de la resistencia."] },
      "Partida [[OE-5.4]].",
      { s: "Artefactos" },
      "La luminaria es otra partida, distinta de su salida ([[OE-5.5]]).",
      { s: "Comunicaciones" },
      { t: [["Partida", "Unidad"], [["Cableado estructurado", "Punto de red [[OE-6.1]]"], ["Canaletas y tuberías", "Metro [[OE-6.2]]"], ["Rack", "Unidad [[OE-6.6]]"]]] }
    ]],
    ["l3", "Redes en habilitaciones urbanas", "Los 10 metros y el 5 % que se agregan al cable.", [
      { s: "El cable de red" },
      { k: [["+ 10 m", "Cable en el interior de las subestaciones", "HU-4.2"], ["+ 5 %", "Del total, para retaceo y desperdicio", "HU-4.2"]] },
      "Vale para redes subterráneas y también para aéreas ([[HU-4.3.1]]).",
      { e: ["Un circuito subterráneo de 200 m de recorrido.", ["Más subestación: 200 + 10 = 210 m.", "Más 5 %: 210 × 1,05 = 220,5 m."]] },
      { o: "Si ya pusiste el desperdicio en el metrado, no lo pongas otra vez en el análisis de precios ([[HU-4.3.1]])." },
      { s: "Otras unidades" },
      { l: ["Zanjas y cruzadas: metro ([[HU-4.2]]).", "Postes: unidad, por tipo, con cimentación ([[HU-4.3.2]]).", "Empalmes: unidad ([[HU-4.2]])."] }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "cla", "¿En qué unidad se mide?", { "Unidad": ["Salida de alumbrado", "Tablero", "Pozo a tierra"], "Metro": ["Tubería", "Conductores"], "Global": ["Conexión a la red externa"] }, "Cada partida indica su unidad de medida.", "OE-5.2.1"],
    ["q2", "l1", "vf", "La partida de salida incluye la tubería y el cable hasta el tablero.", false, "Incluye la caja, sus accesorios y la mano de obra. Tubería y conductores son otras partidas.", "OE-5.2.1"],
    ["q3", "l1", "op", "25 m de tubería con 3 conductores iguales. ¿Metros de cable?", ["75 m", "25 m", "50 m", "100 m"], "Metros de tubería por número de conductores.", "OE-5.2.3"],
    ["q4", "l2", "op", "¿Qué incluye el cómputo de un tablero principal?", ["Todos los elementos que lo integran", "Solo el gabinete", "Solo los interruptores", "El alimentador"], "El cómputo incluye todos los elementos que lo integran.", "OE-5.2.6"],
    ["q5", "l2", "vf", "La medición de la resistencia del pozo forma parte de la partida de puesta a tierra.", true, "Comprende las pruebas y la medición de resistividad y de resistencia.", "OE-5.4"],
    ["q6", "l3", "op", "¿Cuánto se agrega al cable de red por retaceo y desperdicio?", ["5 % del total", "1 % del total", "3 % del total", "10 % del total"], "Más el 5 % del total para retaceo y desperdicios.", "HU-4.2"],
    ["q7", "l3", "op", "¿Cuánto cable se agrega por el interior de las subestaciones?", ["10 m", "2 m", "5 m", "20 m"], "El recorrido total más 10 m.", "HU-4.2"]
  ],
  casos: [
    { id: "c1", l: "l1", r: "OE-5.2.3", gen: () => { const a = azar([12, 15, 18, 22, 27, 35]), n = azar([3, 4, 5]); return { q: `Un tramo de ${a} m de tubería lleva ${n} conductores del mismo tipo y sección. ¿Metros de conductor?`, v: a * n, u: "m", pasos: [`${a} × ${n} = ${a * n} m`] }; } },
    { id: "c2", l: "l3", r: "HU-4.2", gen: () => { const a = azar([80, 120, 150, 200, 260, 340]), v = (a + 10) * 1.05; return { q: `Un cable subterráneo recorre ${a} m según el proyecto y entra a la subestación. ¿Metrado con los 10 m interiores y el 5 % de desperdicio?`, v, u: "m", pasos: [`${a} + 10 = ${a + 10} m`, `${a + 10} × 1,05 = ${num(v, 1)} m`] }; } }
  ],
  mapa: ["Metrados eléctricos", "Partidas OE.5, OE.6 y HU.4.", ["OE-5"], [
    ["Por unidad", "cuenta", "Se cuentan piezas.", ["OE-5.2.1"], [["Salidas", "como", "Cajas instaladas.", ["OE-5.2.1"]], ["Tableros y pozos", "y", "Completos.", ["OE-5.2.6", "OE-5.4"]]]],
    ["Por metro", "mide", "Se mide longitud.", ["OE-5.2.2"], [["Tubería", "la", "Recorrido.", ["OE-5.2.2"]], ["Cable", "y el", "Tubería por conductores.", ["OE-5.2.3"]]]],
    ["Redes urbanas", "y agrega en", "Habilitaciones.", ["HU-4"], [["+10 m y +5 %", "con", "Subestación y retaceo.", ["HU-4.2"]]]]
  ]]
});
