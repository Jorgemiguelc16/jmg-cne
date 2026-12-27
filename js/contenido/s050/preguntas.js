/* Banco de la Sección 050. k: op (alternativas, la correcta es la primera; se mezclan al mostrar), vf, rel (relacionar), ord (ordenar).
   l = lección, r = regla que lo sustenta, e = explicación. Los id no se cambian: el progreso se guarda con ellos. */
const PREGUNTAS_050 = [
  {
    id: "050-q01",
    k: "op",
    l: "l1",
    q: "¿Cómo se llama el tramo entre la caja de conexión y los dispositivos de sobrecorriente de los circuitos derivados?",
    o: ["Alimentador", "Acometida", "Circuito derivado", "Ramal principal"],
    e: "La acometida llega hasta la caja de conexión; de ahí al tablero sigue el alimentador. La definición está en la Sección 010.",
    r: "050-000"
  },
  {
    id: "050-q02",
    k: "op",
    l: "l1",
    q: "¿Qué es un ramal principal?",
    o: [
      "Cada uno de los dos circuitos que se derivan de un mismo interruptor",
      "El conductor que va del poste al medidor",
      "El circuito de mayor potencia de la casa",
      "El alimentador de un edificio"
    ],
    e: "El nombre engaña: no es el «más importante». Es uno de los dos circuitos que comparten un interruptor.",
    r: "050-002"
  },
  {
    id: "050-q03",
    k: "ord",
    l: "l1",
    q: "Ordena los tramos en el sentido en que viaja la energía.",
    o: ["Red de distribución", "Acometida", "Alimentador", "Circuito derivado", "Salida (tomacorriente)"],
    e: "Red → acometida → alimentador → circuito derivado → salida.",
    r: "050-000"
  },
  {
    id: "050-q04",
    k: "op",
    l: "l2",
    q: "¿Cuál es la caída de tensión máxima total, sumando alimentador y circuito derivado?",
    o: ["4 %", "2,5 %", "5 %", "3 %"],
    e: "Cada tramo admite 2,5 %, pero el total hasta la salida más alejada no debe pasar del 4 %.",
    r: "050-102(1)(b)"
  },
  {
    id: "050-q05",
    k: "vf",
    l: "l2",
    q: "Un alimentador con 2,5 % de caída y un circuito derivado con 2,5 % cumplen el Código.",
    v: false,
    e: "Cada tramo cumple por separado, pero suman 5 % y el máximo total es 4 %.",
    r: "050-102"
  },
  {
    id: "050-q06",
    k: "op",
    l: "l2",
    q: "No conoces la carga conectada al circuito derivado. ¿Con qué calculas la caída de tensión?",
    o: [
      "Con el 80 % de la menor capacidad nominal de su protección",
      "Con el 100 % de la protección",
      "Con el 50 % de la protección",
      "Con la capacidad del conductor en la Tabla 1"
    ],
    e: "Primero se usa la carga conectada, si se conoce. El 80 % es para cuando no se conoce.",
    r: "050-102(3)"
  },
  {
    id: "050-q07",
    k: "op",
    l: "l2",
    q: "¿Con qué tensión se calcula la corriente de una carga dada en watts?",
    o: [
      "Con la tensión nominal, por ejemplo 220 V o 380 V",
      "Con la tensión medida en la salida",
      "Con la nominal menos 4 %",
      "Siempre con 220 V"
    ],
    e: "Se usa la nominal que corresponda al sistema, no la medida ni la que queda tras la caída.",
    r: "050-100"
  },
  {
    id: "050-q08",
    k: "op",
    l: "l3",
    q: "Interruptor de 50 A y conductores de 46 A. ¿Cuál es la corriente nominal del circuito?",
    o: ["46 A", "50 A", "48 A", "40 A"],
    e: "Es la menor entre la protección y los conductores.",
    r: "050-104(1)"
  },
  {
    id: "050-q09",
    k: "rel",
    l: "l3",
    q: "Relaciona cada caso con el máximo de carga continua.",
    o: [
      ["Equipo al 100 % · Tabla 2", "100 %"],
      ["Equipo al 100 % · Tabla 1", "85 %"],
      ["Equipo al 80 % · Tabla 2", "80 %"],
      ["Equipo al 80 % · Tabla 1", "70 %"]
    ],
    e: "Con la Tabla 1 (al aire libre) el límite siempre es más bajo que con la Tabla 2.",
    r: "050-104(4)"
  },
  {
    id: "050-q10",
    k: "op",
    l: "l3",
    q: "Un interruptor no trae marca de operación al 80 % ni al 100 %. ¿Cómo lo consideras?",
    o: [
      "Apropiado para operación continua al 80 %",
      "Apropiado para operación continua al 100 %",
      "Prohibido para cargas continuas",
      "Apropiado para operación continua al 70 %"
    ],
    e: "Lo aclara la nota del Anexo B a esta regla: sin marca, se considera al 80 %.",
    r: "050-104(5)"
  },
  {
    id: "050-q11",
    k: "op",
    l: "l3",
    q: "Una carga de 100 A funciona como máximo 1 hora de cada 2. ¿Es continua?",
    o: ["No, si puedes demostrar ese tiempo", "Sí, siempre", "Sí, porque no pasa de 225 A", "Solo si es un motor"],
    e: "Hasta 225 A, deja de considerarse continua si se demuestra que no dura más de 1 hora en periodos de 2 horas.",
    r: "050-104(3)(a)"
  },
  {
    id: "050-q12",
    k: "vf",
    l: "l3",
    q: "La carga calculada de una vivienda según la Regla 050-200 se considera continua.",
    v: false,
    e: "La propia regla la exceptúa: no debe considerarse carga continua al aplicar la 050-104.",
    r: "050-200(3)"
  },
  {
    id: "050-q13",
    k: "vf",
    l: "l3",
    q: "Una carga cíclica o intermitente se debe considerar como continua.",
    v: true,
    e: "Parece contradictorio, pero la regla lo dice así, no obstante la 050-104(3).",
    r: "050-302(2)"
  },
  {
    id: "050-q14",
    k: "op",
    l: "l4",
    q: "Calefacción de 4 000 W y aire acondicionado de 3 000 W que no se usan a la vez. ¿Cuánto consideras?",
    o: ["4 000 W", "7 000 W", "3 000 W", "3 500 W"],
    e: "Si no son simultáneas, se considera la mayor; no se suman ni se promedian.",
    r: "050-106(4)"
  },
  {
    id: "050-q15",
    k: "op",
    l: "l4",
    q: "El cálculo pide 100 A. ¿Hasta qué capacidad menor puedes bajar con el tamaño normalizado inmediato inferior?",
    o: ["95 A", "90 A", "80 A", "No se puede bajar nada"],
    e: "Se admite hasta 5 % menos que lo calculado: 100 × 0,95 = 95 A.",
    r: "050-106(1)"
  },
  {
    id: "050-q16",
    k: "op",
    l: "l4",
    q: "Vas a ampliar una instalación existente. ¿Qué demanda existente puedes usar como base?",
    o: [
      "La máxima medida en los últimos 12 meses",
      "La potencia contratada",
      "El promedio del último mes",
      "La suma de todas las placas"
    ],
    e: "A esa máxima demanda medida se le suman las cargas nuevas, con sus factores de demanda.",
    r: "050-106(8)"
  },
  {
    id: "050-q17",
    k: "vf",
    l: "l4",
    q: "Un alimentador puede necesitar más capacidad que la acometida que lo abastece.",
    v: false,
    e: "No se requiere que exceda la capacidad de los conductores de los que se abastece.",
    r: "050-106(7)"
  },
  {
    id: "050-q18",
    k: "op",
    l: "l5",
    q: "¿Qué porcentaje del área del sótano cuenta para el área de vivienda?",
    o: ["75 %", "100 %", "50 %", "0 %"],
    e: "Primer piso y pisos superiores cuentan al 100 %; el sótano, al 75 %.",
    r: "050-110(1)(c)"
  },
  {
    id: "050-q19",
    k: "rel",
    l: "l5",
    q: "Relaciona el área de la vivienda con la demanda mínima a prever cuando no hay información.",
    o: [
      ["80 m²", "3 000 W"],
      ["120 m²", "5 000 W"],
      ["180 m²", "8 000 W"]
    ],
    e: "Los cortes son 90, 150 y 200 m².",
    r: "050-110(2)"
  },
  {
    id: "050-q20",
    k: "op",
    l: "l5",
    q: "Una vivienda tiene exactamente 90 m² y no hay datos de sus cargas. ¿Qué demanda mínima prevés?",
    o: ["3 000 W", "5 000 W", "2 500 W", "8 000 W"],
    e: "Es «hasta 90 m²», así que 90 todavía entra en el primer tramo. 2 500 W es otra cosa: la carga básica del cálculo detallado.",
    r: "050-110(2)(a)"
  },
  {
    id: "050-q21",
    k: "op",
    l: "l5",
    q: "Con la previsión de 3, 5 u 8 kW, ¿cuál es la sección mínima de los conductores?",
    o: [
      "4 mm² en acometida y 2,5 mm² en alimentador",
      "2,5 mm² en ambos",
      "6 mm² en acometida y 4 mm² en alimentador",
      "4 mm² en ambos"
    ],
    e: "Rige aunque la corriente mínima permita un conductor más delgado.",
    r: "050-106(9)"
  },
  {
    id: "050-q22",
    k: "rel",
    l: "l5",
    q: "Relaciona la carga prevista (monofásica) con su corriente mínima.",
    o: [
      ["Hasta 3 000 W", "15 A"],
      ["Más de 3 000 hasta 5 000 W", "25 A"],
      ["Más de 5 000 hasta 8 000 W", "40 A"]
    ],
    e: "En trifásico 380/220 V, el tercer caso baja a 15 A.",
    r: "050-106(9)"
  },
  {
    id: "050-q23",
    k: "op",
    l: "l6",
    q: "¿Cuál es la carga básica de una vivienda unifamiliar por los primeros 90 m²?",
    o: ["2 500 W", "1 500 W", "3 000 W", "1 000 W"],
    e: "1 500 W es la de un departamento, y por los primeros 45 m².",
    r: "050-200(1)(a)(i)"
  },
  {
    id: "050-q24",
    k: "op",
    l: "l6",
    q: "Una casa de 91 m², ¿cuánto suma por área en exceso?",
    o: ["1 000 W", "0 W", "11 W", "500 W"],
    e: "Es por cada 90 m² «o fracción»: 1 m² de exceso ya cuenta como una fracción completa.",
    r: "050-200(1)(a)(ii)"
  },
  {
    id: "050-q25",
    k: "op",
    l: "l6",
    q: "Cocina eléctrica de 10 kW en una vivienda. ¿Cuánto aporta a la acometida?",
    o: ["6 000 W", "10 000 W", "8 000 W", "4 000 W"],
    e: "Como no excede de 12 kW, son 6 000 W. Los 8 kW son para su circuito derivado.",
    r: "050-200(1)(a)(iv)"
  },
  {
    id: "050-q26",
    k: "op",
    l: "l6",
    q: "El cálculo detallado de una casa da 28 A. ¿Para cuánto dimensionas la acometida como mínimo?",
    o: ["40 A", "28 A", "25 A", "30 A"],
    e: "Se toma el mayor entre lo calculado y 40 A.",
    r: "050-200(1)(b)"
  },
  {
    id: "050-q27",
    k: "ord",
    l: "l6",
    q: "Ordena los pasos para hallar la capacidad mínima de una vivienda.",
    o: [
      "Hallar el área de vivienda",
      "Calcular carga básica y por área adicional",
      "Sumar clima, cocina y otras cargas con sus factores",
      "Convertir los watts a amperes",
      "Comparar con 40 A y tomar el mayor"
    ],
    e: "Primero el área, luego los watts, después los amperes y al final el piso mínimo.",
    r: "050-200(1)"
  },
  {
    id: "050-q28",
    k: "op",
    l: "l7",
    q: "¿Cuál es la capacidad mínima para una unidad de vivienda en un edificio de departamentos?",
    o: ["25 A", "40 A", "15 A", "30 A"],
    e: "40 A es el mínimo de la vivienda unifamiliar en el cálculo detallado.",
    r: "050-202(1)(b)"
  },
  {
    id: "050-q29",
    k: "rel",
    l: "l7",
    q: "Relaciona cada grupo de departamentos, de mayor a menor carga, con su factor.",
    o: [
      ["El de mayor carga", "100 %"],
      ["Los 2 siguientes", "65 %"],
      ["Los 2 que siguen a esos", "40 %"],
      ["Los 15 siguientes", "30 %"],
      ["Los restantes", "25 %"]
    ],
    e: "1 – 2 – 2 – 15 – resto, con 100 – 65 – 40 – 30 – 25.",
    r: "050-202(3)(a)"
  },
  {
    id: "050-q30",
    k: "op",
    l: "l7",
    q: "¿Con qué factor se suman las luces de pasillos y las bombas de un edificio?",
    o: ["75 %", "100 %", "65 %", "25 %"],
    e: "Son cargas no ubicadas en las unidades de vivienda.",
    r: "050-202(3)(d)"
  },
  {
    id: "050-q31",
    k: "vf",
    l: "l7",
    q: "Los factores 100-65-40-30-25 también se aplican al aire acondicionado de los departamentos.",
    v: false,
    e: "Se excluye la climatización; el aire acondicionado se suma después al 100 %.",
    r: "050-202(3)(c)"
  },
  {
    id: "050-q32",
    k: "op",
    l: "l8",
    q: "En escuelas, hospitales y hoteles, ¿cómo se mide el área del edificio?",
    o: ["Con las dimensiones exteriores", "Con las dimensiones interiores", "Solo el primer piso", "Al 75 %"],
    e: "En viviendas es al revés: dimensiones interiores.",
    r: "050-206(1)(a)"
  },
  {
    id: "050-q33",
    k: "rel",
    l: "l8",
    q: "Relaciona cada uso con su carga básica.",
    o: [
      ["Aulas de una escuela", "50 W/m²"],
      ["Resto de la escuela", "10 W/m²"],
      ["Hospital u hotel", "20 W/m²"],
      ["Salas de operación", "100 W/m²"]
    ],
    e: "Las salas de operación son áreas de alta intensidad de carga.",
    r: "050-204(1)"
  },
  {
    id: "050-q34",
    k: "op",
    l: "l8",
    q: "Hotel de más de 900 m². ¿Qué factores usas, sin contar la calefacción?",
    o: ["80 % para los primeros 900 m² y 65 % para el exceso", "75 % y 50 %", "90 % y 70 %", "80 % para todo"],
    e: "75/50 es de escuelas y 90/70 de oficinas (acometida). Hospitales y hoteles comparten 80/65.",
    r: "050-208(2)(b)"
  },
  {
    id: "050-q35",
    k: "op",
    l: "l8",
    q: "¿Dónde buscas los W/m² de una oficina?",
    o: ["En la Tabla 14", "En la Tabla 2", "En la Regla 050-206", "En la Sección 270"],
    e: "La Regla 050-210 remite a la Tabla 14: 50 W/m² para oficinas.",
    r: "050-210"
  },
  {
    id: "050-q36",
    k: "op",
    l: "l9",
    q: "¿Qué demanda consideras para el circuito derivado de una cocina eléctrica de 9 kW en una vivienda?",
    o: ["8 kW", "6 kW", "9 kW", "12 kW"],
    e: "Hasta 12 kW se consideran 8 kW en su circuito derivado. Los 6 kW son para la acometida o el alimentador.",
    r: "050-300(1)(a)"
  },
  {
    id: "050-q37",
    k: "op",
    l: "l9",
    q: "Cocina eléctrica de 9 kW en un restaurante. ¿Qué demanda mínima consideras?",
    o: ["9 kW", "8 kW", "6 kW", "7,2 kW"],
    e: "En establecimientos comerciales la demanda no es menor que la potencia nominal.",
    r: "050-300(3)"
  },
  {
    id: "050-q38",
    k: "op",
    l: "l9",
    q: "Vitrina con 4 m de base. ¿Qué carga mínima de iluminación consideras?",
    o: ["2 600 W", "650 W", "1 300 W", "4 000 W"],
    e: "650 W/m × 4 m = 2 600 W.",
    r: "050-302(1)"
  },
  {
    id: "050-q39",
    k: "vf",
    l: "l9",
    q: "Un interruptor puede proteger tres ramales principales si la carga es baja.",
    v: false,
    e: "Hasta dos, «y sólo dos», ramales principales.",
    r: "050-400"
  },
  {
    id: "050-q40",
    k: "op",
    l: "l9",
    q: "Un circuito necesita conductor de 4 mm². ¿Puede ser ramal principal?",
    o: [
      "No, debe tener su propio interruptor",
      "Sí, si el otro ramal es de 2,5 mm²",
      "Sí, si es de tomacorrientes",
      "Sí, con interruptor diferencial"
    ],
    e: "La sección máxima de los ramales es 2,5 mm². Si requiere más, se instala como circuito derivado independiente.",
    r: "050-404"
  },
  {
    id: "050-q41",
    k: "op",
    l: "l9",
    q: "En una vivienda unifamiliar, ¿cuánto espacio adicional se deja en el tablero para futuras ampliaciones?",
    o: ["Dos dispositivos de protección", "Uno", "Cuatro", "No se exige"],
    e: "Se suman al espacio para al menos cuatro interruptores bipolares.",
    r: "050-108(2)"
  }
];
