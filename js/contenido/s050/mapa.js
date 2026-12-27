/* Mapa conceptual de la Sección 050: nodos (centro x, y en un lienzo de 1080 × 660) y relaciones. g = grupo de color. */
const MAPA_050 = {
  grupos: { carga: "Cargas y demanda", circuito: "Corriente del circuito", tramo: "Tramos de la instalación" },
  nodos: [
    {
      id: "cc",
      g: "carga",
      x: 110,
      y: 60,
      t: "Carga conectada",
      d: "Suma de la potencia de todos los equipos, sin pensar si se usan juntos.",
      r: ["050-302"]
    },
    {
      id: "fd",
      g: "carga",
      x: 430,
      y: 60,
      t: "Factor de demanda",
      d: "Porcentaje de la carga que se cuenta, porque no todo funciona a la vez.",
      r: ["050-106", "050-202(3)(a)"]
    },
    {
      id: "dm",
      g: "carga",
      x: 750,
      y: 60,
      t: "Demanda máxima",
      d: "Potencia para la que se diseña el tramo, después de aplicar los factores.",
      r: ["050-200", "050-202"]
    },
    {
      id: "nc",
      g: "carga",
      x: 965,
      y: 160,
      t: "Cargas no simultáneas",
      d: "Si solo una puede usarse a la vez, se considera la mayor. Ejemplo: calefacción y aire acondicionado.",
      r: ["050-106(3)", "050-106(4)"]
    },
    {
      id: "ar",
      g: "carga",
      x: 110,
      y: 200,
      t: "Área de vivienda",
      d: "Dimensiones interiores: 100 % de los pisos y 75 % del sótano.",
      r: ["050-110(1)"]
    },
    {
      id: "ca",
      g: "carga",
      x: 430,
      y: 160,
      t: "Carga básica",
      d: "Vivienda: 2 500 W por los primeros 90 m². Departamento: 1 500 W por los primeros 45 m².",
      r: ["050-200(1)(a)(i)", "050-202(1)(a)(i)"]
    },
    {
      id: "pm",
      g: "carga",
      x: 430,
      y: 255,
      t: "Previsión 3 / 5 / 8 kW",
      d: "Opción para viviendas de hasta 200 m² cuando no hay información de las cargas.",
      r: ["050-110(2)"]
    },
    {
      id: "ci",
      g: "circuito",
      x: 750,
      y: 255,
      t: "Corriente calculada",
      d: "La demanda convertida a amperes con la tensión nominal.",
      r: ["050-100"]
    },
    {
      id: "te",
      g: "circuito",
      x: 965,
      y: 330,
      t: "Tensión nominal",
      d: "220 V o 380 V, según corresponda, u otra nominal de baja tensión.",
      r: ["050-100"]
    },
    {
      id: "cn",
      g: "circuito",
      x: 750,
      y: 410,
      t: "Corriente nominal",
      d: "La menor entre la protección y la capacidad de los conductores.",
      r: ["050-104(1)", "050-104(2)"]
    },
    {
      id: "ct",
      g: "circuito",
      x: 965,
      y: 480,
      t: "Carga continua",
      d: "Según el equipo y la tabla del conductor, solo se usa el 100, 85, 80 o 70 % de la corriente nominal.",
      r: ["050-104(3)", "050-104(4)", "050-104(5)"]
    },
    {
      id: "pr",
      g: "circuito",
      x: 850,
      y: 600,
      t: "Protección",
      d: "Dispositivo contra sobrecorriente: interruptor automático o fusible.",
      r: ["050-104(1)", "050-108"]
    },
    {
      id: "co",
      g: "circuito",
      x: 560,
      y: 600,
      t: "Conductor",
      d: "Su capacidad sale de la Tabla 1 (al aire libre) o de la Tabla 2 (en canalización o cable).",
      r: ["050-104(4)", "050-106(9)"]
    },
    {
      id: "cv",
      g: "tramo",
      x: 430,
      y: 410,
      t: "Caída de tensión",
      d: "2,5 % por tramo y 4 % en total hasta la salida más alejada.",
      r: ["050-102"]
    },
    {
      id: "ac",
      g: "tramo",
      x: 110,
      y: 330,
      t: "Acometida",
      d: "De la red de distribución a la caja de conexión o de toma.",
      r: ["050-200", "050-202"]
    },
    {
      id: "al",
      g: "tramo",
      x: 110,
      y: 430,
      t: "Alimentador",
      d: "De la caja de conexión a los dispositivos de sobrecorriente de los circuitos derivados.",
      r: ["050-102(1)", "050-200"]
    },
    {
      id: "cd",
      g: "tramo",
      x: 110,
      y: 530,
      t: "Circuito derivado",
      d: "Del último dispositivo de sobrecorriente a las salidas.",
      r: ["050-102(2)", "050-300", "050-402"]
    },
    {
      id: "rp",
      g: "tramo",
      x: 110,
      y: 620,
      t: "Ramal principal",
      d: "Cada uno de los dos circuitos que comparten un interruptor. Máximo 2,5 mm².",
      r: ["050-002", "050-400", "050-404"]
    }
  ],
  lazos: [
    ["cc", "fd", "se multiplica por"],
    ["fd", "dm", "da como resultado"],
    ["ar", "ca", "determina"],
    ["ar", "pm", "sin más datos, fija"],
    ["ca", "dm", "se suma en"],
    ["pm", "dm", "es el mínimo de"],
    ["nc", "dm", "aporta la mayor a"],
    ["dm", "ci", "se convierte en"],
    ["te", "ci", "se usa para hallar"],
    ["ci", "cn", "no debe exceder"],
    ["ct", "cn", "limita el uso de"],
    ["pr", "cn", "limita"],
    ["co", "cn", "limita"],
    ["ac", "al", "alimenta a"],
    ["al", "cd", "alimenta a"],
    ["cd", "rp", "puede ser"],
    ["cv", "al", "máx. 2,5 % en"],
    ["cv", "cd", "máx. 2,5 % en"],
    ["cv", "co", "ayuda a definir"]
  ]
};
