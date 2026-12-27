/* Secciones del CNE en la ruta de estudio. Una sección con «lecciones» está lista; las demás se muestran como próximas. */
const SECCIONES = [
  { id: "010", t: "Introducción" },
  { id: "020", t: "Prescripciones generales" },
  { id: "030", t: "Conductores" },
  { id: "040", t: "Conexiones y equipo de conexión" },
  {
    id: "050",
    t: "Cargas de circuitos y factores de demanda",
    lecciones: LECCIONES_050,
    mapa: MAPA_050,
    preguntas: PREGUNTAS_050,
    casos: CASOS_050,
    reglas: REGLAS_050
  },
  { id: "060", t: "Puesta a tierra y enlace equipotencial" },
  { id: "070", t: "Métodos de alambrado" }
];
const seccion = id => SECCIONES.find(s => s.id === id);
