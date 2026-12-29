/* Tablas del CNE: cómo se usan. Los valores salen de js/calculo/tablas.js. Formato en js/base/indice.js */
SECCION("Tablas", {
  lecciones: [
    ["l1", "Elegir un cable en cuatro pasos", "Tabla 2, corrección por temperatura y corrección por agrupamiento.", [
      { s: "Paso 1: el método de instalación" },
      { t: [["Método", "Cómo va el cable"], [["A1, A2", "En tubo dentro de pared aislante"], ["B1, B2", "En tubo sobre pared o empotrado en mampostería"], ["C", "Fijado directo a la pared"], ["D", "Enterrado en ducto"]]] },
      "La [[T-2]] da la corriente para cada método. La regla que manda usarla es la [[030-004(1)]].",
      { s: "Paso 2: la corriente de la tabla" },
      { t: [["Cobre, PVC, método B1", "2 conductores cargados", "3 conductores cargados"], [["2,5 mm²", "24 A", "21 A"], ["4 mm²", "32 A", "28 A"], ["6 mm²", "41 A", "36 A"], ["10 mm²", "57 A", "50 A"]]] },
      { s: "Paso 3: corregir" },
      { l: ["Por temperatura ambiente, distinta de 30 °C: [[T-5A]].", "Por varios circuitos juntos: [[T-5C]]."] },
      { s: "Paso 4: comparar" },
      "Corriente de la carga ≤ dispositivo ≤ capacidad corregida del cable ([[080-104]]).",
      { e: ["Dos circuitos de 4 mm², PVC, en el mismo tubo (B1, 2 conductores cargados), a 35 °C.", ["Tabla 2: 32 A.", "Temperatura, 35 °C con PVC: 0,94.", "Dos circuitos agrupados: 0,80.", "32 × 0,94 × 0,80 = 24,1 A.", "Un interruptor de 20 A lo protege. Uno de 25 A ya no."]] }
    ]],
    ["l2", "Tablas de protección y de tierra", "Tablas 13, 16, 17 y 29: cuándo se usa cada una.", [
      { s: "Cuál uso" },
      { t: [["Tabla", "Sirve para", "Se entra con"], [["[[T-13]]", "Dispositivo que se permite para un conductor", "Capacidad del conductor"], ["[[T-16]]", "Conductor de **enlace** de los equipos", "Dispositivo de sobrecorriente"], ["[[T-17]]", "Conductor de **puesta a tierra** del sistema", "Capacidad de la acometida"], ["[[T-29]]", "Protección de motores", "Corriente a plena carga"], ["[[T-53]]", "Profundidad de cables enterrados", "Tensión"]]] },
      { s: "Las dos de tierra se confunden" },
      { c: "La 16 es el cable verde que va con cada circuito. La 17 es el que baja del tablero al pozo." },
      { t: [["Tabla 16: dispositivo hasta", "Enlace, cobre"], [["20 A", "2,5 mm²"], ["30 A", "4 mm²"], ["60 A", "6 mm²"], ["100 A", "10 mm²"], ["200 A", "16 mm²"]]] },
      { t: [["Tabla 17: acometida hasta", "Puesta a tierra, cobre"], [["100 A", "10 mm²"], ["125 A", "16 mm²"], ["200 A", "25 mm²"], ["260 A", "35 mm²"]]] },
      { s: "Profundidad: Tabla 53" },
      { t: [["Tensión entre fases", "Profundidad mínima"], [["Hasta 600 V", "600 mm"], ["601 V a 50 000 V", "1 000 mm"], ["50 001 V a 250 000 V", "1 500 mm"]]] }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "ord", "Ordena la elección de un cable.", ["Identificar el método de instalación", "Leer la corriente en la Tabla 2", "Aplicar los factores de corrección", "Comparar con la carga y el interruptor"], "La capacidad de la tabla se corrige antes de compararla.", "030-004"],
    ["q2", "l1", "op", "¿Con qué tabla corriges por temperatura ambiente?", ["Tabla 5A", "Tabla 2", "Tabla 13", "Tabla 17"], "La Tabla 5A trae los factores por temperatura ambiente.", "T-5A"],
    ["q3", "l1", "op", "Tres circuitos van en el mismo tubo. ¿Qué tabla corrige su capacidad?", ["Tabla 5C", "Tabla 5A", "Tabla 16", "Tabla 53"], "La Tabla 5C trae los factores por circuitos agrupados.", "T-5C"],
    ["q4", "l2", "rel", "Une cada tabla con su uso.", [["Tabla 13", "Dispositivo para un conductor"], ["Tabla 16", "Conductor de enlace de equipos"], ["Tabla 17", "Conductor de puesta a tierra del sistema"], ["Tabla 53", "Profundidad de enterramiento"]], "Cada tabla indica bajo su título la regla que la usa.", "T-16"],
    ["q5", "l2", "op", "Cable de 220 V enterrado. ¿Profundidad mínima sin protección mecánica?", ["600 mm", "300 mm", "450 mm", "1 000 mm"], "Para tensiones de hasta 600 V, 600 mm.", "T-53"],
    ["q6", "l2", "op", "¿Con qué dato entras a la Tabla 16?", ["El dispositivo de sobrecorriente del circuito", "La resistencia del pozo", "La potencia del transformador", "La longitud del circuito"], "La sección del enlace depende del dispositivo que protege el circuito.", "T-16"]
  ],
  casos: [
    { id: "c1", l: "l1", r: "T-2", gen: () => { const i = azar([1, 2, 3, 4, 5]), n = azar([0, 1]), m = azar(["B1", "B2", "C"]), v = TABLA_2.PVC[m][n][i]; return { q: `Según la Tabla 2, ¿cuántos amperios admite un conductor de cobre de ${num(SECCIONES_MM2[i], 1)} mm² con PVC, método ${m}, con ${n + 2} conductores cargados?`, v, u: "A", pasos: [`Bloque PVC, método ${m}, columna de ${n + 2} conductores`, `Fila de ${num(SECCIONES_MM2[i], 1)} mm²: ${num(v, 1)} A`] }; } },
    { id: "c2", l: "l1", r: "T-5C", gen: () => { const i = azar([1, 2, 3, 4]), g = azar([2, 3, 4]), t = azar([35, 40]), b = TABLA_2.PVC.B1[0][i], a = TABLA_5A.PVC[t], c = TABLA_5C[g], v = b * a * c; return { q: `Van ${g} circuitos en el mismo tubo, con conductores de ${num(SECCIONES_MM2[i], 1)} mm², PVC, método B1, 2 conductores cargados y ambiente de ${t} °C. La Tabla 2 da ${b} A, el factor por temperatura es ${num(a, 2)} y por agrupamiento, ${num(c, 2)}. ¿Capacidad corregida?`, v, u: "A", pasos: [`${b} × ${num(a, 2)} × ${num(c, 2)}`, `= ${num(v, 1)} A`] }; } },
    { id: "c3", l: "l2", r: "T-16", gen: () => { const a = azar([16, 20, 25, 32, 40, 50, 63, 100, 125, 160, 200]), v = enTabla(TABLA_16, a); return { q: `Un circuito está protegido con ${a} A. Según la Tabla 16, ¿sección mínima del conductor de enlace de cobre?`, v, u: "mm²", pasos: [`Se busca la primera fila que alcance ${a} A`, `Corresponde ${num(v, 1)} mm²`] }; } }
  ],
  mapa: ["Tablas del Código", "Los números que usan las reglas.", ["030-004"], [
    ["Elegir cable", "sirven para", "Capacidad de corriente.", ["T-2"], [["Tabla 2", "con la", "Capacidad por método.", ["T-2"]], ["Tablas 5A y 5C", "corregida con las", "Temperatura y agrupamiento.", ["T-5A", "T-5C"]]]],
    ["Proteger", "para", "Elegir el dispositivo.", ["080-104"], [["Tabla 13", "con la", "Según el conductor.", ["T-13"]], ["Tabla 29", "o la", "Para motores.", ["T-29"]]]],
    ["Poner a tierra", "y para", "Dimensionar el cable de tierra.", ["060-814"], [["Tabla 16", "enlace:", "Según el dispositivo.", ["T-16"]], ["Tabla 17", "sistema:", "Según la acometida.", ["T-17"]]]]
  ]]
});
