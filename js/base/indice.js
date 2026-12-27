/* Secciones que ya se pueden estudiar, cada una dentro de su norma (js/contenido/normas.js). */
const SECCIONES = [
  {
    id: "050",
    norma: "cne",
    rotulo: "CNE, Sección 050",
    t: "Cargas de circuitos y factores de demanda",
    lecciones: LECCIONES_050,
    mapa: MAPA_050,
    preguntas: PREGUNTAS_050,
    casos: CASOS_050,
    reglas: REGLAS_050
  },
  {
    id: "em010",
    norma: "em010",
    rotulo: "EM.010",
    t: "Instalaciones eléctricas interiores",
    lecciones: LECCIONES_EM010,
    mapa: MAPA_EM010,
    preguntas: PREGUNTAS_EM010,
    casos: CASOS_EM010,
    reglas: REGLAS_EM010
  }
];
const seccion = id => SECCIONES.find(s => s.id === id),
  norma = id => NORMAS.find(n => n.id === id);
