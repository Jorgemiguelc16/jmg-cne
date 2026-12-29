/* CNE, Sección 030. Formato en js/base/indice.js */
SECCION("030", {
  lecciones: [
    ["l1", "La sección mínima y el material", "2,5 mm², 1,5 mm² y por qué siempre es cobre.", [
      { s: "Siempre cobre" },
      "Todos los conductores deben ser de **cobre** ([[030-002]]).",
      { s: "Las secciones mínimas" },
      { k: [["2,5 mm²", "Circuitos derivados de fuerza y alumbrado", "030-002"], ["1,5 mm²", "Circuitos de control de alumbrado", "030-002"], ["4 mm²", "Conductor neutro de la acometida, como mínimo", "030-022(3)"]] },
      { o: "El 1,5 mm² es para el **control** del alumbrado, no para el circuito de alumbrado completo." },
      { s: "Mínimo no es suficiente" },
      { c: "La sección mínima es solo el punto de partida. La sección final sale de revisar tres cosas: capacidad de corriente (esta sección), caída de tensión (Regla 050-102) y protección (Sección 080)." },
      { e: ["Un circuito de alumbrado de 9 A con poca distancia.", ["Por corriente quizá alcanzaría un conductor más delgado.", "Igual se usa 2,5 mm²: la Regla 030-002 no permite menos en circuitos derivados de alumbrado."]] }
    ]],
    ["l2", "Cuánta corriente aguanta un conductor", "Tablas 1 y 2, factores de corrección y casos que confunden.", [
      { s: "Qué tabla uso" },
      "La capacidad depende de la sección, el aislamiento y **cómo se instala** ([[030-004(1)]]):",
      { t: [["Cómo va el cable", "Tabla"], [["Al aire libre (métodos E, F y G)", "Tabla 1"], ["En conducto o canalización (A1, A2, B1, B2, C y D)", "Tabla 2"], ["Varios circuitos juntos", "Las mismas, con el factor de la Tabla 5C"]]] },
      { s: "Los factores que la bajan" },
      { t: [["Condición", "Factor"], [["Ambiente distinto de 30 °C al aire o 20 °C enterrado", "Tabla 5A [[030-004(8)]]"], ["Suelo con otra resistividad térmica", "Tabla 5B [[030-004(9)]]"], ["Agrupamiento de circuitos o cables", "Tabla 5C [[030-004(10)]]"]]] },
      { e: ["Un conductor con capacidad de tabla de 30 A y un factor de agrupamiento de 0,80 (valores de ejemplo).", ["Capacidad corregida = 30 × 0,80 = 24 A.", "El circuito se diseña con 24 A, no con 30 A."]] },
      { s: "¿El neutro cuenta?" },
      { l: ["Si solo lleva el **desbalance** de un circuito balanceado, no se cuenta ([[030-004(3)]]).", "Si lleva una corriente parecida a la de las fases, **sí** se cuenta ([[030-004(4)]]).", "El conductor de enlace equipotencial **no** se cuenta ([[030-004(6)]])."] },
      { s: "Tramos distintos" },
      "Si un circuito pasa por zonas con distinta capacidad, manda la **menor** ([[030-004(13)]]). Hay una excepción para tramos cortos: no más de 10 % de la longitud o 3 m, lo que sea menor, y no más de 4 conductores ([[030-004(14)]]).",
      { o: "Si mezclas conductores de distinta temperatura en una canalización, manda el de **menor** temperatura nominal ([[030-004(11)]])." }
    ]],
    ["l3", "El neutro", "Sección, neutro común y por qué no se debe cortar al cambiar un tomacorriente.", [
      { s: "Qué sección" },
      "El neutro debe poder llevar la carga desbalanceada ([[030-022(1)]]). Su sección no es menor que la del **mayor conductor de fase** ([[030-022(2)]]).",
      { s: "Compartir el neutro" },
      "Si todos los conductores están en la misma caja o cubierta metálica, un neutro común puede servir a ([[030-024]]):",
      { l: ["Dos o tres conjuntos de alimentadores **monofásicos** de 2 conductores.", "Dos conjuntos de alimentadores **trifásicos** de 4 conductores."] },
      { s: "Que no se corte" },
      "El neutro debe poder desconectarse de un elemento **sin afectar** al resto ([[030-026]]). Por eso, en un circuito multiconductor, la continuidad no depende del tomacorriente o portalámparas ([[030-034(4)]]).",
      { c: "Haz un empalme con un chicote hacia el tomacorriente. Si alguien retira el aparato, el neutro de los demás sigue unido." }
    ]],
    ["l4", "Los colores", "Verde, blanco, rojo, negro y azul: qué es obligatorio.", [
      { s: "Tierra" },
      "Verde, o verde con franjas amarillas. Y ese color **solo** se usa para tierra o enlace ([[030-036(1)]], [[030-036(2)]]).",
      { s: "Neutro" },
      "Hasta 35 mm², el neutro con aislamiento es **blanco o gris natural** ([[030-028(1)]]). Si es mayor, se puede marcar en sus extremos ([[030-030]]).",
      { s: "Fases, cuando se usa código de colores" },
      { t: [["Circuito", "Colores"], [["Trifásico", "Rojo (R), negro (S), azul (T) y blanco o gris si hay neutro"], ["Monofásico, 2 conductores", "Negro y rojo, o negro y blanco"], ["Monofásico, 3 conductores", "Negro, rojo y blanco"]]] },
      "Así lo indica la Regla [[030-036(3)]].",
      { k: [["35 mm²", "Hasta esta sección el color del neutro va en todo el aislamiento", "030-028(1)"]] }
    ]],
    ["l5", "Cordones flexibles: para qué sí y para qué no", "Extensiones, equipos portátiles y los errores más comunes.", [
      { s: "Para qué sirven" },
      "Para equipos que se mueven, artefactos colgantes, conexión de electrodomésticos y casos similares ([[030-010(2)]]).",
      { s: "Para qué no" },
      "Nunca como **sustituto del alambrado fijo**. No se fijan a la estructura ni pasan por agujeros de paredes, techos o pisos, ni por vanos de puertas o ventanas ([[030-010(3)]]).",
      { s: "Números que conviene saber" },
      { k: [["1,5 mm²", "Sección mínima de un cordón de extensión", "030-010(5)"], ["0,75 mm²", "Sección mínima general de un cordón flexible", "030-012"], ["2,3 kg", "Peso máximo que puede colgar de un cordón sin marcado especial", "030-010(3)"]] },
      { s: "Muchos conductores juntos" },
      "Con 4 a 6 conductores se usa el 80 % de la Tabla 12; de 7 a 24, el 70 % ([[030-014(1)]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Cuál es la sección mínima para un circuito derivado de alumbrado?", ["2,5 mm²", "1,5 mm²", "1 mm²", "4 mm²"], "No puede ser menor que 2,5 mm² en circuitos derivados de fuerza y alumbrado.", "030-002"],
    ["q2", "l1", "op", "¿Dónde se permite usar 1,5 mm² según la sección mínima?", ["En circuitos de control de alumbrado", "En tomacorrientes", "En la acometida", "En cualquier circuito corto"], "1,5 mm² es el mínimo para circuitos de control de alumbrado.", "030-002"],
    ["q3", "l1", "vf", "El Código permite alambrar una vivienda con conductores de aluminio.", false, "Todos los conductores deben ser de cobre.", "030-002"],
    ["q4", "l2", "rel", "Une cada situación con su tabla.", [["Cable al aire libre", "Tabla 1"], ["Conductores en tubería", "Tabla 2"], ["Temperatura ambiente distinta", "Tabla 5A"], ["Varios circuitos agrupados", "Tabla 5C"]], "Tabla 1 al aire, Tabla 2 en conducto o canalización, y las Tablas 5A y 5C corrigen por temperatura y agrupamiento.", "030-004"],
    ["q5", "l2", "vf", "El conductor de tierra (enlace equipotencial) se cuenta al calcular la capacidad de los demás conductores del tubo.", false, "El conductor de enlace equipotencial no debe tomarse en cuenta.", "030-004(6)"],
    ["q6", "l2", "op", "En una canalización hay conductores de 60 °C y de 90 °C. ¿Con cuál se determina la capacidad?", ["Con el de menor temperatura nominal", "Con el de mayor temperatura nominal", "Con el promedio", "Con el más largo"], "Se determina con base en el conductor de menor temperatura nominal.", "030-004(11)"],
    ["q7", "l2", "op", "Un circuito sale del suelo y sigue al aire, con dos capacidades distintas. En general, ¿cuál se usa?", ["La más baja", "La más alta", "La del tramo más largo", "La suma de ambas"], "Debe utilizarse el valor más bajo, salvo la excepción de tramos cortos.", "030-004(13)"],
    ["q8", "l3", "op", "¿Cuál es la referencia para la sección mínima del neutro?", ["La del mayor conductor de fase", "La mitad de la fase", "La del conductor de tierra", "Siempre 2,5 mm²"], "El neutro no debe tener una sección menor que la del mayor conductor de fase del sistema.", "030-022(2)"],
    ["q9", "l3", "op", "¿Para cuántos alimentadores trifásicos de 4 conductores puede servir un neutro común, si van en la misma cubierta metálica?", ["Dos conjuntos", "Tres conjuntos", "Uno solo", "Cuatro conjuntos"], "Puede servir a dos conjuntos de alimentadores trifásicos de 4 conductores.", "030-024"],
    ["q10", "l3", "vf", "Al retirar un tomacorriente, el neutro del resto del circuito multiconductor puede quedar cortado.", false, "La continuidad del conductor identificado debe ser independiente de las conexiones a los dispositivos.", "030-034(4)"],
    ["q11", "l4", "cla", "Clasifica cada color según su función en un circuito trifásico.", { "Tierra o enlace": ["Verde", "Verde con franja amarilla"], "Neutro": ["Blanco", "Gris natural"], "Fase": ["Rojo", "Negro", "Azul"] }, "Tierra: verde o verde con amarillo. Neutro: blanco o gris natural. Fases: rojo, negro y azul.", "030-036"],
    ["q12", "l4", "vf", "Si se acaba el cable negro, se puede usar cable verde como fase, marcado con cinta.", false, "Los conductores verdes solo deben usarse como conductores de tierra o de enlace equipotencial.", "030-036(2)"],
    ["q13", "l4", "op", "¿Hasta qué sección el neutro aislado debe llevar el color blanco o gris en su recubrimiento?", ["35 mm²", "10 mm²", "16 mm²", "70 mm²"], "Hasta 35 mm² se identifica con recubrimiento blanco o gris natural.", "030-028(1)"],
    ["q14", "l5", "cla", "¿Uso permitido o prohibido de un cordón flexible?", { "Permitido": ["Conectar una secadora de ropa", "Un artefacto colgante"], "Prohibido": ["Pasarlo por un agujero de la pared", "Fijarlo a la estructura como instalación permanente", "Pasarlo por el vano de una ventana"] }, "Los cordones no sustituyen el alambrado fijo de estructuras.", "030-010"],
    ["q15", "l5", "op", "¿Qué sección mínima debe tener un cordón de extensión?", ["1,5 mm²", "0,5 mm²", "0,75 mm²", "1 mm²"], "Cuando se usa como extensión, el mínimo es 1,5 mm² y con cubierta exterior.", "030-010(5)"]
  ],
  casos: [
    { id: "c1", l: "l2", r: "030-004", gen: () => { const i = azar([20, 26, 32, 40, 52]), f = azar([0.7, 0.8, 0.65, 0.57]); return { q: `Un conductor tiene una capacidad de tabla de ${i} A. Con el agrupamiento, el factor de corrección (dato) es ${num(f, 2)}. ¿Cuál es su capacidad corregida?`, v: i * f, u: "A", pasos: ["Capacidad corregida = capacidad de tabla × factor", `${i} × ${num(f, 2)} = ${num(i * f, 1)} A`] }; } },
    { id: "c2", l: "l2", r: "030-004(8)", gen: () => { const i = azar([30, 40, 55, 70]), ft = azar([0.94, 0.87, 0.82]), fa = azar([0.8, 0.7]); return { q: `Capacidad de tabla: ${i} A. Factor por temperatura (dato): ${num(ft, 2)}. Factor por agrupamiento (dato): ${num(fa, 2)}. ¿Cuál es la capacidad corregida?`, v: i * ft * fa, u: "A", pasos: ["Se aplican los dos factores: tabla × temperatura × agrupamiento", `${i} × ${num(ft, 2)} × ${num(fa, 2)} = ${num(i * ft * fa, 1)} A`] }; } },
    { id: "c3", l: "l5", r: "030-014(1)", gen: () => { const i = azar([10, 15, 20, 25]), [n, p] = azar([[5, 80], [12, 70], [30, 60], [44, 50]]); return { q: `La Tabla 12 da ${i} A para un cordón flexible (dato). Si el cordón tiene ${n} conductores, ¿qué capacidad se toma?`, v: (i * p) / 100, u: "A", pasos: [`Con ${n} conductores se usa el ${p} % de la Tabla 12`, `${i} × ${num(p / 100, 2)} = ${num((i * p) / 100, 1)} A`] }; } }
  ],
  mapa: ["Conductores", "Sección 030: cuál usar, cuánta corriente lleva y cómo se identifica.", ["030-000"], [
    ["Sección mínima", "tienen una", "Siempre de cobre.", ["030-002"], [["2,5 mm²", "de", "Circuitos derivados de fuerza y alumbrado.", ["030-002"]], ["1,5 mm²", "o de", "Solo control de alumbrado.", ["030-002"]]]],
    ["Capacidad", "llevan una", "Según sección, aislamiento e instalación.", ["030-004"], [["Tablas 1 y 2", "sale de", "Aire libre y canalización.", ["030-004(1)"]], ["Tablas 5A, 5B, 5C", "se corrige con", "Temperatura, suelo y agrupamiento.", ["030-004(8)", "030-004(10)"]]]],
    ["Neutro", "incluyen el", "Lleva el desbalance.", ["030-022"], [["Igual a la fase", "de sección", "No menor que el mayor conductor de fase.", ["030-022(2)"]], ["Sin cortes", "siempre", "Continuidad independiente de los aparatos.", ["030-034(4)"]]]],
    ["Colores", "se identifican por", "Código de colores.", ["030-036"], [["Verde: tierra", "como", "Solo para tierra o enlace.", ["030-036(2)"]], ["Blanco: neutro", "y", "Blanco o gris natural hasta 35 mm².", ["030-028(1)"]]]],
    ["Cordones flexibles", "se distinguen de", "Para equipos que se mueven.", ["030-010"], [["No es alambrado fijo", "porque", "No sustituyen la instalación permanente.", ["030-010(3)"]]]]
  ]]
});
