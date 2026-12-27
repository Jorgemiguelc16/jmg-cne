/* Mapa conceptual de la EM.010 */
const MAPA_EM010 = {
  grupos: { carga: "Norma y demanda", circuito: "Iluminación", tramo: "Proyecto y suministro" },
  nodos: [
    {
      id: "em",
      g: "carga",
      x: 535,
      y: 60,
      t: "EM.010",
      d: "Norma del RNE con los lineamientos mínimos para diseñar y construir instalaciones eléctricas interiores.",
      r: ["EM010-1", "EM010-3.1"]
    },
    {
      id: "cn",
      g: "carga",
      x: 110,
      y: 60,
      t: "CNE - Utilización",
      d: "Regula las instalaciones en edificaciones: conductores, protección, demanda y puesta a tierra.",
      r: ["EM010-3.3"]
    },
    {
      id: "de",
      g: "carga",
      x: 110,
      y: 220,
      t: "Máxima demanda",
      d: "Todo proyecto la analiza junto con la potencia instalada.",
      r: ["EM010-7.1"]
    },
    {
      id: "m1",
      g: "carga",
      x: 110,
      y: 380,
      t: "Método 1",
      d: "Cargas que realmente se instalarán y factores obtenidos durante la operación.",
      r: ["EM010-7.2"]
    },
    {
      id: "m2",
      g: "carga",
      x: 310,
      y: 380,
      t: "Método 2",
      d: "Cargas unitarias y factores del CNE o de las Normas DGE.",
      r: ["EM010-7.2", "050-200(1)"]
    },
    {
      id: "il",
      g: "circuito",
      x: 960,
      y: 60,
      t: "Iluminación",
      d: "Se calcula para cumplir los valores del anexo.",
      r: ["EM010-6.1"]
    },
    {
      id: "lx",
      g: "circuito",
      x: 960,
      y: 200,
      t: "Em (lux)",
      d: "Iluminancia mantenida: el promedio no debe bajar de este valor.",
      r: ["EM010-5.7", "EM010-6.6"]
    },
    {
      id: "ug",
      g: "circuito",
      x: 960,
      y: 420,
      t: "UGR",
      d: "Índice de deslumbramiento. El anexo da un máximo.",
      r: ["EM010-5.22"]
    },
    {
      id: "fm",
      g: "circuito",
      x: 760,
      y: 310,
      t: "Factor mantenim.",
      d: "Relación entre la iluminancia mantenida y la inicial.",
      r: ["EM010-5.8", "EM010-6.5"]
    },
    {
      id: "py",
      g: "tramo",
      x: 535,
      y: 220,
      t: "Proyecto",
      d: "Conjunto de documentos necesarios para ejecutar la obra.",
      r: ["EM010-5.12", "EM010-8"]
    },
    {
      id: "me",
      g: "tramo",
      x: 330,
      y: 600,
      t: "Memoria de cálculo",
      d: "Describe los parámetros y sustenta los cálculos.",
      r: ["EM010-8(3)"]
    },
    {
      id: "pl",
      g: "tramo",
      x: 535,
      y: 530,
      t: "Planos",
      d: "Generales 1:50 o 1:75, de conjunto 1:100 a 1:500 y de detalle 1:20 o 1:25.",
      r: ["EM010-8(5)"]
    },
    {
      id: "pr",
      g: "tramo",
      x: 730,
      y: 530,
      t: "Pruebas finales",
      d: "Aseguran operatividad, funcionalidad, calidad y seguridad.",
      r: ["EM010-8(6)"]
    },
    {
      id: "eg",
      g: "tramo",
      x: 960,
      y: 600,
      t: "Emergencia",
      d: "Iluminación en rutas de evacuación y suministro automático en edificaciones esenciales e importantes.",
      r: ["EM010-11.1", "EM010-11.2"]
    }
  ],
  lazos: [
    ["em", "cn", "se aplica junto con"],
    ["em", "il", "fija mínimos de"],
    ["em", "py", "define qué contiene"],
    ["py", "de", "analiza la"],
    ["m1", "de", "evalúa la"],
    ["m2", "de", "evalúa la"],
    ["il", "lx", "se mide en"],
    ["fm", "lx", "mantiene el valor de"],
    ["py", "me", "incluye"],
    ["py", "pl", "incluye"],
    ["py", "pr", "termina con"],
    ["py", "eg", "prevé la"],
    ["lx", "ug", "se revisa junto a"]
  ]
};
