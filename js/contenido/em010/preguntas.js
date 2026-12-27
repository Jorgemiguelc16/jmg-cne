/* Banco de la EM.010. Mismo formato que el del CNE: en «op» la primera alternativa es la correcta. */
const PREGUNTAS_EM010 = [
  {
    id: "em010-q01",
    k: "op",
    l: "e1",
    q: "¿Qué norma regula las instalaciones eléctricas de las edificaciones, según la propia EM.010?",
    o: ["El CNE - Utilización", "El CNE - Suministro", "La NTP 399.010-1", "La Norma A.130"],
    e: "La EM.010 remite al CNE - Utilización: se usan juntas.",
    r: "EM010-3.3"
  },
  {
    id: "em010-q02",
    k: "ord",
    l: "e1",
    q: "La EM.010 no dice nada sobre tu caso. Ordena dónde buscas.",
    o: [
      "Norma Técnica Peruana y reglamentos técnicos",
      "Normas IEC o ISO",
      "Normas de instituciones reconocidas internacionalmente"
    ],
    e: "Primero lo peruano; si no existe, IEC o ISO, y luego otras instituciones.",
    r: "EM010-3.5"
  },
  {
    id: "em010-q03",
    k: "vf",
    l: "e1",
    q: "La EM.010 solo se aplica a edificaciones nuevas.",
    v: false,
    e: "También a ampliaciones, remodelaciones, refacciones y otros proyectos que modifiquen la instalación.",
    r: "EM010-3.2"
  },
  {
    id: "em010-q04",
    k: "op",
    l: "e2",
    q: "¿Quién fija el punto de diseño y el punto de entrega?",
    o: ["La empresa de distribución eléctrica (EDE)", "Quien proyecta", "La municipalidad", "El propietario"],
    e: "Es responsabilidad de la EDE, titular de la concesión.",
    r: "EM010-5.5"
  },
  {
    id: "em010-q05",
    k: "rel",
    l: "e2",
    q: "Relaciona cada término con su descripción.",
    o: [
      ["Punto de entrega", "Empalme desde donde inicia la instalación"],
      ["Punto de diseño", "Inicio del proyecto en media tensión"],
      ["Conexión", "Del punto de entrega al contador"],
      ["Sistema de utilización", "Media tensión hasta los bornes de baja del transformador"]
    ],
    e: "«Diseño» y «sistema de utilización» van con media tensión.",
    r: "EM010-5"
  },
  {
    id: "em010-q06",
    k: "vf",
    l: "e2",
    q: "El punto de diseño se usa para iniciar un proyecto en media tensión.",
    v: true,
    e: "A partir de él se inicia el proyecto del Sistema de Utilización en media tensión.",
    r: "EM010-5.16"
  },
  {
    id: "em010-q07",
    k: "rel",
    l: "e3",
    q: "Relaciona cada símbolo con lo que mide.",
    o: [
      ["Em", "Iluminancia mantenida"],
      ["UGR", "Deslumbramiento"],
      ["Uo", "Uniformidad"],
      ["Ra", "Reproducción cromática"]
    ],
    e: "Son los cuatro valores principales de cada fila del anexo.",
    r: "EM010-A"
  },
  {
    id: "em010-q08",
    k: "op",
    l: "e3",
    q: "¿Cuál de estos valores del anexo es un máximo y no un mínimo?",
    o: ["UGR", "Em", "Uo", "Ra"],
    e: "El UGR limita el deslumbramiento: no debe superarse.",
    r: "EM010-A"
  },
  {
    id: "em010-q09",
    k: "op",
    l: "e3",
    q: "¿Qué relaciona el factor de mantenimiento?",
    o: [
      "Iluminancia mantenida e iluminancia inicial",
      "Potencia instalada y máxima demanda",
      "Iluminancia mínima e iluminancia media",
      "Lúmenes y watts"
    ],
    e: "Mínima entre media es la uniformidad, Uo.",
    r: "EM010-5.8"
  },
  {
    id: "em010-q10",
    k: "vf",
    l: "e3",
    q: "Los lux del anexo son los que debe haber solo el día en que se estrena la instalación.",
    v: false,
    e: "Son iluminancias mantenidas: el promedio no debe bajar de ese valor con el tiempo.",
    r: "EM010-6.6"
  },
  {
    id: "em010-q11",
    k: "rel",
    l: "e4",
    q: "Relaciona cada ambiente de vivienda con sus lux.",
    o: [
      ["Dormitorio", "50"],
      ["Sala", "100"],
      ["Cocina", "300"],
      ["Baño, zona de espejo", "500"]
    ],
    e: "A más detalle visual, más lux.",
    r: "EM010-A"
  },
  {
    id: "em010-q12",
    k: "op",
    l: "e4",
    q: "¿Cuántos lux necesita una estación de trabajo de oficina?",
    o: ["500", "300", "200", "750"],
    e: "Oficinas, escritura, lectura y procesamiento de datos: 500 lux, UGR 19, Uo 0,60 y Ra 80.",
    r: "EM010-A"
  },
  {
    id: "em010-q13",
    k: "op",
    l: "e4",
    q: "¿Cuántos lux necesita la escalera de la zona común de un edificio?",
    o: ["150", "100", "50", "300"],
    e: "Los pasillos llevan 100; las escaleras, 150.",
    r: "EM010-A"
  },
  {
    id: "em010-q14",
    k: "op",
    l: "e4",
    q: "Tu ambiente no figura en el anexo. ¿Qué haces?",
    o: [
      "Uso los valores de una situación similar y comparable",
      "Uso 500 lux siempre",
      "No calculo iluminación",
      "Uso el valor más bajo de la tabla"
    ],
    e: "Lo indica la explicación de la columna 2 del anexo.",
    r: "EM010-A"
  },
  {
    id: "em010-q15",
    k: "op",
    l: "e5",
    q: "Usas cargas unitarias y factores de demanda del CNE. ¿Qué método es?",
    o: ["Método 2", "Método 1", "Ninguno de los dos", "Los dos a la vez"],
    e: "El Método 1 parte de las cargas que realmente se van a instalar.",
    r: "EM010-7.2"
  },
  {
    id: "em010-q16",
    k: "vf",
    l: "e5",
    q: "En el Método 2, el factor de simultaneidad lo asume y justifica quien proyecta.",
    v: true,
    e: "La norma permite asumirlo, pero exige justificarlo.",
    r: "EM010-7.2"
  },
  {
    id: "em010-q17",
    k: "rel",
    l: "e6",
    q: "Relaciona cada plano con su escala.",
    o: [
      ["Plano general", "1:50 o 1:75"],
      ["Plano de conjunto", "1:100, 1:200 o 1:500"],
      ["Plano de detalle", "1:20 o 1:25"]
    ],
    e: "Más detalle, menor número en la escala.",
    r: "EM010-8(5)"
  },
  {
    id: "em010-q18",
    k: "op",
    l: "e6",
    q: "¿En qué documento sustentas la sección de un alimentador?",
    o: ["Memoria de cálculo", "Memoria descriptiva", "Especificaciones técnicas", "Certificado de factibilidad"],
    e: "La descriptiva cuenta el proyecto; la de cálculo sustenta los números.",
    r: "EM010-8(3)"
  },
  {
    id: "em010-q19",
    k: "op",
    l: "e6",
    q: "¿A qué tamaño se doblan los planos?",
    o: ["A4", "A3", "Carta", "A1"],
    e: "Doblados a A4, con el rótulo a la vista.",
    r: "EM010-8(5)"
  },
  {
    id: "em010-q20",
    k: "vf",
    l: "e6",
    q: "Terminada la obra, se hacen pruebas técnicas a las instalaciones.",
    v: true,
    e: "Sus resultados se adjuntan al certificado de finalización de obra, según corresponda.",
    r: "EM010-8(6)"
  },
  {
    id: "em010-q21",
    k: "op",
    l: "e7",
    q: "Una obra se construirá en tres etapas. ¿Qué proyecto elaboras?",
    o: [
      "El completo, con cada etapa definida",
      "Solo el de la primera etapa",
      "Tres proyectos sin relación",
      "Ninguno hasta conocer todas las cargas"
    ],
    e: "Y si no se conocen las cargas futuras, se prevén reservas y canalizaciones.",
    r: "EM010-9"
  },
  {
    id: "em010-q22",
    k: "vf",
    l: "e7",
    q: "Una instalación provisional de obra no necesita cumplir el Código.",
    v: false,
    e: "Debe cumplir la EM.010, el Código y las normas DGE.",
    r: "EM010-10"
  },
  {
    id: "em010-q23",
    k: "op",
    l: "e7",
    q: "¿Dónde es obligatoria la iluminación de emergencia en un edificio multifamiliar?",
    o: ["En las rutas de evacuación", "En todos los dormitorios", "Solo en el estacionamiento", "En la fachada"],
    e: "Se exige a edificaciones no residenciales y edificios multifamiliares.",
    r: "EM010-11.1"
  },
  {
    id: "em010-q24",
    k: "op",
    l: "e7",
    q: "Generador de emergencia de una clínica: ¿qué potencia mínima debe cubrir?",
    o: [
      "El 100 % de la potencia instalada",
      "El 100 % de la máxima demanda",
      "El 50 % de la potencia instalada",
      "Solo el alumbrado"
    ],
    e: "En establecimientos de salud se calcula sobre la potencia instalada.",
    r: "EM010-11.3"
  }
];
