/* Biblioteca: todas las normas de la carpeta de material, con su índice real y la página del PDF.
   partes: [id, título, página, esencial, primera regla en js/contenido/textos/]. «Esencial» es criterio de estudio para
   instalaciones interiores, no lo dice la norma. En el CNE cada parte es una sección que se estudia por separado; las demás
   normas se estudian enteras y sus partes ordenan el texto. */
const GRUPOS_NORMAS = [
  { id: "diseno", t: "Diseño y cálculo", d: "La base: cómo se diseña y se dimensiona una instalación." },
  { id: "planos", t: "Planos, símbolos y metrados", d: "Cómo se dibuja y se cuantifica un proyecto eléctrico." },
  { id: "suministro", t: "Suministro y conexión", d: "Qué pide la distribuidora y cómo se tramita la energía." },
  { id: "seguridad", t: "Seguridad", d: "Trabajo con electricidad, evacuación, señales y accesibilidad." },
  { id: "tramites", t: "Licencias e inspecciones", d: "Licencia de edificación e inspección técnica de seguridad." }
];
// Orden de estudio del CNE: agrupa sus secciones por uso. Es un criterio de estudio, no el orden del Código
const GRUPOS_CNE = [
  { t: "La base de toda instalación", s: ["010", "020", "030", "040", "050", "060", "070", "080", "Tablas"] },
  { t: "Equipos", s: ["150", "160", "170", "180", "200", "210", "220", "270"] },
  { t: "Emergencia, alarmas y comunicaciones", s: ["240", "370", "090", "340", "360", "390"] },
  { t: "Locales peligrosos o especiales", s: ["100", "110", "120", "130", "140", "190", "230", "250", "260"] },
  { t: "Exteriores y lugares particulares", s: ["280", "290", "300", "310", "320", "330", "380", "400"] },
  { t: "Fuentes propias y casos nuevos", s: ["350", "410", "420", "430", "440"] }
];
const NORMAS = [
  {
    id: "cne",
    g: "diseno",
    corto: "CNE Utilización",
    nombre: "Código Nacional de Electricidad - Utilización",
    doc: "RM 037-2006-MEM/DM",
    pags: 836,
    archivo: "CNE - 2006.pdf",
    para: "Reglas para que la instalación del usuario sea segura: conductores, demanda, protección, puesta a tierra y locales especiales.",
    nota: "Léelo junto con la RM 175-2008, que modifica algunas de sus reglas.",
    partes: [
      ["010", "Introducción", 5, 1],
      ["020", "Prescripciones generales", 24, 1],
      ["030", "Conductores", 36, 1],
      ["040", "Conexiones y equipo de conexión", 47, 1],
      ["050", "Cargas de circuitos y factores de demanda", 58, 1],
      ["060", "Puesta a tierra y enlace equipotencial", 70, 1],
      ["070", "Métodos de alambrado", 102, 1],
      ["080", "Protección y control", 169, 1],
      ["090", "Circuitos Clase 1 y Clase 2", 187],
      ["100", "Equipos e instalaciones especiales", 197],
      ["110", "Lugares peligrosos", 200],
      ["120", "Lugares de manipulación de combustibles", 238],
      ["130", "Lugares con líquidos o vapores corrosivos o muy húmedos", 263],
      ["140", "Hospitales, clínicas y similares", 269],
      ["150", "Instalación de equipo eléctrico", 280, 1],
      ["160", "Motores y generadores", 321, 1],
      ["170", "Instalación de equipos de alumbrado", 345, 1],
      ["180", "Avisos luminosos", 371],
      ["190", "Instalaciones de alta tensión", 379],
      ["200", "Ascensores, escaleras eléctricas y equipos similares", 395],
      ["210", "Grúas y polipastos eléctricos", 405],
      ["220", "Soldadoras eléctricas", 409],
      ["230", "Instalaciones en teatros", 415],
      ["240", "Sistemas de emergencia, equipos individuales, señales de salida", 424, 1],
      ["250", "Estudios de cine y salas de proyección", 431],
      ["260", "Instalaciones de diagnóstico por imágenes", 435],
      ["270", "Sistemas de calefacción", 439],
      ["280", "Parques de diversiones y similares", 453],
      ["290", "Piscinas, bañeras y fuentes", 457],
      ["300", "Instalaciones prefabricadas", 467],
      ["310", "Aeropuertos", 479],
      ["320", "Instalaciones temporales", 482],
      ["330", "Embarcaderos", 485],
      ["340", "Sistemas eléctricos de comunicaciones", 491],
      ["350", "Sistemas solares fotovoltaicos", 505],
      ["360", "Televisión por cable, radio y televisión", 508],
      ["370", "Alarma contra incendio y bombas contra incendio", 520],
      ["380", "Instalaciones en túneles", 525],
      ["390", "Cables de fibra óptica", 528],
      ["400", "Parques para casas móviles y vehículos recreacionales", 532],
      ["410", "Protección catódica", 535],
      ["420", "Distribución de energía en lazo cerrado y lazo pre cerrado", 538],
      ["430", "Interconexión de fuentes de producción de energía", 541],
      ["440", "Sistemas para cargar vehículos eléctricos", 545],
      ["Tablas", "Tablas del Código", 548, 1],
      ["Diagramas", "Diagramas", 630],
      ["Anexos", "Anexos A a J (el B explica las reglas)", 643]
    ]
  },
  {
    id: "rm175",
    g: "diseno",
    corto: "RM 175-2008",
    nombre: "Modificación del CNE - Utilización",
    doc: "RM 175-2008-MEM/DM",
    pags: 3,
    archivo: "4778939-r-m-nro-175-2008-mem-dm.pdf",
    para: "Cambia reglas de las Secciones 010, 020, 060, 120 y 380 y el Diagrama 1. Trata, entre otros, de interruptores diferenciales, cables no propagadores y tomacorrientes.",
    partes: [
      ["Art. 1", "Nuevas definiciones de conductores y cables", 1, 1, "RM175-1"],
      ["020", "Fuego en cables e interruptor diferencial", 1, 1, "RM175-010-010"],
      ["060", "Puesta a tierra: generalidades", 2, 1, "RM175-060-000"],
      ["120 y 380", "Áreas peligrosas y túneles", 2, 0, "RM175-120-062"],
      ["Diagrama 1", "Tomacorrientes y enchufes", 2, 1, "RM175-D1"]
    ]
  },
  {
    id: "em010",
    g: "diseno",
    corto: "EM.010",
    nombre: "Instalaciones eléctricas interiores (RNE)",
    doc: "RM 083-2019-VIVIENDA",
    pags: 20,
    archivo: "EM.010-2019.pdf",
    para: "Qué debe contener un proyecto eléctrico en una edificación, cómo se evalúa la demanda y cuántos lux necesita cada ambiente.",
    partes: [
      ["1 a 5", "Objeto, alcance y definiciones", 4, 0, "EM010-1"],
      ["6", "Requisitos de iluminación", 6, 1, "EM010-6"],
      ["7", "Evaluación de la demanda", 6, 1, "EM010-7"],
      ["8", "Documentación técnica del proyecto", 6, 1, "EM010-8"],
      ["9 a 11", "Etapas, provisionales y emergencia", 8, 0, "EM010-9"],
      ["Anexo", "Lux mínimos por ambiente", 8, 1, "EM010-A"]
    ]
  },
  {
    id: "simbolos",
    g: "planos",
    corto: "Símbolos DGE",
    nombre: "Norma DGE - Símbolos gráficos en electricidad",
    doc: "RM 091-2002-EM/VME",
    pags: 138,
    archivo: "Simbolos Graficos en electricidad (1).pdf",
    para: "Los símbolos que se usan en planos y diagramas unifilares.",
    nota: "Tienes la Sección 9 también en un PDF aparte (S-Seccion9.pdf, 17 páginas).",
    partes: [
      ["2", "Generalidades", 5, 0],
      ["3", "Símbolos distintivos y de aplicación general", 10, 1, "DGE-031"],
      ["4", "Conductores y dispositivos de conexión", 21, 1],
      ["5", "Componentes pasivos básicos", 27, 0],
      ["6", "Generación y transformación de la energía", 31, 0, "DGE-062"],
      ["7", "Dispositivos de maniobra, control y protección", 48, 1, "DGE-072"],
      ["8", "Instrumentos de medición, lámparas y señalización", 66, 0, "DGE-080"],
      ["9", "Subestaciones, redes e instalaciones en edificaciones", 73, 1, "DGE-093"],
      ["10", "Creación de símbolos para uso en equipos", 90, 0],
      ["11", "Clasificación de acuerdo a la función", 92, 0],
      ["12", "Señales y símbolos de seguridad", 110, 0],
      ["13", "Colores y diseño de señales de seguridad", 111, 0],
      ["14", "Señalización", 120, 0]
    ]
  },
  {
    id: "metrados",
    g: "planos",
    corto: "Metrados",
    nombre: "Metrados para obras de edificación y habilitaciones urbanas",
    doc: "RD 073-2010-VIVIENDA-VMCS-DNC",
    pags: 154,
    archivo: "RD-073-2010-VIVIENDA-VMCS-DNC (1).pdf",
    para: "Cómo se ordenan y miden las partidas. Para electricidad interesan OE.5 y HU.4.",
    partes: [
      ["OE.5", "Instalaciones eléctricas y mecánicas", 87, 1, "OE-5"],
      ["OE.6", "Instalaciones de comunicaciones", 96, 0, "OE-6.1"],
      ["HU.4", "Infraestructura eléctrica en habilitaciones urbanas", 142, 0, "HU-4"]
    ]
  },
  {
    id: "rd018",
    g: "suministro",
    corto: "RD 018-2002",
    nombre: "Procedimientos para proyectos y obras en media tensión",
    doc: "RD 018-2002-EM/DGE",
    pags: 26,
    archivo: "RD-018-2002-EM-DGE.pdf",
    para: "Pasos, responsables y plazos para proyectos y obras de Sistemas de Distribución y de Utilización en media tensión.",
    partes: [
      ["1 a 5", "Objetivo, alcances y base legal", 3, 0, "RD018-1"],
      ["6", "Definiciones", 4, 1, "RD018-6"],
      ["7", "Generalidades", 8, 0, "RD018-7"],
      ["8", "Distribución de responsabilidades", 8, 1, "RD018-8"],
      ["9", "Factibilidad de suministro eléctrico", 12, 1, "RD018-9"],
      ["10", "Fijación del punto de diseño", 12, 1, "RD018-10"],
      ["11", "Elaboración de proyectos", 13, 1, "RD018-11"],
      ["12", "Ejecución de obras", 19, 0, "RD018-12"],
      ["13", "Misceláneos: plazos", 25, 0, "RD018-13"]
    ]
  },
  {
    id: "seal",
    g: "suministro",
    corto: "SEAL, nuevos suministros",
    nombre: "Requisitos para nuevos suministros o modificaciones",
    doc: "Documento de SEAL, Arequipa",
    pags: 5,
    archivo: "REQUISITOS PARA EL OTORGAMIENTO DE NUEVOS SUMINISTROS O MODIFICACIONES.pdf",
    para: "Documentos que pide SEAL y cómo dejar listo el nicho, el murete y el mástil. No es una norma nacional: son requisitos de esa distribuidora.",
    partes: [
      ["Documentos", "Qué papeles se presentan", 1, 1, "SEAL-1"],
      ["Predio", "Cómo se deja listo el predio", 2, 1, "SEAL-4"]
    ]
  },
  {
    id: "medidores",
    g: "suministro",
    corto: "Banco de medidores",
    nombre: "Láminas de banco de medidores en 2 filas",
    doc: "2 láminas: normal y en pared lateral",
    pags: 2,
    archivo: "Banco_de_medidores_en_2_filas.pdf",
    para: "Dibujos con medidas para armar el banco de medidores de un edificio.",
    escaneado: 1,
    nota: "La segunda lámina está en otro archivo: Banco_de_medidores_en_2_filas_en_pared_lateral.pdf.",
    partes: [["Láminas", "Banco normal y en pared lateral", 1, 1, "MED-1"]]
  },
  {
    id: "derechos",
    g: "suministro",
    corto: "Derechos del usuario",
    nombre: "Derechos de los usuarios del servicio eléctrico",
    doc: "Documento de SEAL, Arequipa",
    pags: 4,
    archivo: "Derechos de los usuarios del servicio eléctricco.pdf",
    para: "Resumen de SEAL sobre la Ley de Concesiones Eléctricas, calidad del servicio y reclamos.",
    partes: [
      ["Leyes", "Ley de Concesiones y su reglamento", 1, 1, "DER-2"],
      ["Consumidor", "Código del Consumidor y deudas", 2, 0, "DER-C64"],
      ["Calidad", "Calidad del servicio y reclamos", 2, 1, "DER-NTCSE"],
      ["Resumen", "Deberes y derechos del cliente", 3, 0, "DER-DEBERES"]
    ]
  },
  {
    id: "rm111",
    g: "seguridad",
    corto: "RM 111-2013",
    nombre: "Reglamento de Seguridad y Salud en el Trabajo con Electricidad",
    doc: "RM 111-2013-MEM/DM",
    pags: 64,
    archivo: "RM-111-2013-MEM-DM.pdf",
    para: "Cómo trabajar con electricidad sin accidentes: procedimientos, permisos y equipos de protección.",
    partes: [
      ["Título I", "Generalidades", 4, 1, "RM111-1"],
      ["Título II", "Sistema de gestión de la seguridad y salud", 14, 0, "RM111-5"],
      ["Título III", "Derechos y obligaciones", 22, 0, "RM111-25"],
      ["IV, Cap. I", "Disposiciones generales: trabajo sin tensión y con tensión", 25, 1, "RM111-27"],
      ["IV, Cap. II", "Sistema de generación", 38, 0, "RM111-55"],
      ["IV, Cap. III", "Líneas de transmisión", 42, 0, "RM111-67"],
      ["IV, Cap. IV", "Centros de transformación o subestaciones", 44, 0, "RM111-74"],
      ["IV, Cap. V", "Sistemas de distribución", 45, 1, "RM111-80"],
      ["IV, Cap. VI y VII", "Herramientas y almacenamiento", 50, 1, "RM111-94"],
      ["V, Cap. I", "Equipos de protección personal", 52, 1, "RM111-100"],
      ["V, Cap. II a VI", "Condiciones, incendios y emergencias", 56, 0, "RM111-111"],
      ["VI y VII", "Accidentes, denuncias y sanciones", 63, 0, "RM111-138"]
    ]
  },
  {
    id: "a130",
    g: "seguridad",
    corto: "A.130",
    nombre: "Requisitos de seguridad (RNE)",
    doc: "DS 017-2012, según tu archivo",
    pags: 78,
    archivo: "A.130 Requisitos de Seguridad DS N° 017-2012.pdf",
    para: "Evacuación, señalización, detección y alarma de incendios. Se cruza con el alumbrado de emergencia y las alarmas.",
    partes: [
      ["Cap. I", "Sistemas de evacuación", 1, 1, "A130-1"],
      ["Cap. II", "Señalización de seguridad", 7, 1, "A130-37"],
      ["Cap. III", "Barreras contra el fuego", 8, 0, "A130-42"],
      ["Cap. IV", "Detección y alarma de incendios", 11, 1, "A130-52"],
      ["Cap. V", "Vivienda", 13, 1, "A130-66"],
      ["Cap. VI", "Hospedajes", 15, 0, "A130-71"],
      ["Cap. VII", "Salud", 20, 0, "A130-81"],
      ["Cap. VIII", "Comercio", 22, 0, "A130-89"],
      ["Cap. IX", "Oficinas", 26, 0, "A130-99"],
      ["Cap. X", "Equipos para agua contra incendios", 26, 0, "A130-100"],
      ["Cap. XI", "Almacenes", 38, 0, "A130-166"],
      ["Cap. XII", "Centros de diversión", 47, 0, "A130-195"]
    ]
  },
  {
    id: "ntp399",
    g: "seguridad",
    corto: "NTP 399.010-1",
    nombre: "Señales de seguridad: símbolos gráficos y colores",
    doc: "RD 043-2016-INACAL/DN, 3.ª edición",
    pags: 139,
    archivo: "NTP 399.010-1.pdf",
    para: "Colores, formas y tamaños de las señales, como la de riesgo eléctrico.",
    nota: "INACAL reserva los derechos de este documento: aquí hay explicaciones propias, no su texto.",
    partes: [
      ["5", "Colores de seguridad", 13, 1, "NTP-5"],
      ["8", "Formas geométricas y significado", 14, 1, "NTP-8"],
      ["10 y 11", "Diseño y textos", 16, 0, "NTP-10"],
      ["13", "Medidas y distancia de observación", 31, 1, "NTP-13"],
      ["16", "Franjas de seguridad", 32, 0, "NTP-16"]
    ]
  },
  {
    id: "a120",
    g: "seguridad",
    corto: "A.120",
    nombre: "Accesibilidad universal en edificaciones (RNE)",
    doc: "RM 072-2019-VIVIENDA",
    pags: 24,
    archivo: "Norma_A120_V5_web (1).pdf",
    para: "Condiciones de diseño para que las edificaciones sean accesibles para todas las personas.",
    partes: [
      ["Cap. I", "Aspectos generales", 3, 0, "A120-1"],
      ["Cap. II, 1", "Ingresos y circulaciones", 5, 1, "A120-4"],
      ["Cap. II, 2", "Mobiliario", 9, 1, "A120-10"],
      ["Cap. II, 3", "Servicios higiénicos", 9, 0, "A120-13"],
      ["Cap. II, 4", "Estacionamientos", 16, 0, "A120-21"],
      ["Cap. III", "Según el tipo de edificación", 19, 0, "A120-25"],
      ["Cap. IV", "Edificaciones para vivienda", 22, 0, "A120-29"],
      ["Cap. V", "Señalización", 23, 0, "A120-31"]
    ]
  },
  {
    id: "ds029",
    g: "tramites",
    corto: "DS 029-2019",
    nombre: "Reglamento de Licencias de Habilitación Urbana y de Edificación",
    doc: "DS 029-2019-VIVIENDA",
    pags: 81,
    archivo: "DS_029-2019-VIVIENDA.pdf",
    escaneado: 1,
    para: "Procedimientos para obtener licencias. Consta de 5 títulos y 89 artículos.",
    partes: [
      ["Título I", "Disposiciones generales", 4, 1, "DS029-1"],
      ["Título II", "Habilitación urbana", 17, 0, "DS029-16"],
      ["Título III", "Actualización registral de predios semirrústicos", 44, 0, "DS029-50"],
      ["Título IV", "Edificaciones", 47, 1, "DS029-57"],
      ["Título V", "Ministerio de Vivienda", 80, 0, "DS029-86"]
    ]
  },
  {
    id: "ds002",
    g: "tramites",
    corto: "DS 002-2018",
    nombre: "Reglamento de Inspecciones Técnicas de Seguridad en Edificaciones",
    doc: "DS 002-2018-PCM",
    pags: 33,
    archivo: "DS-N_-002-2018-PCM.pdf",
    escaneado: 1,
    para: "Reglas de la ITSE. Consta de 9 títulos y 76 artículos.",
    partes: [
      ["Títulos I y II", "Generalidades y reglas comunes", 5, 1, "DS002-1"],
      ["Título III, 1", "ITSE con licencia de funcionamiento", 11, 1, "DS002-16"],
      ["Título III, 2", "ITSE sin licencia de funcionamiento", 16, 0, "DS002-30"],
      ["Título IV", "Espectáculos públicos (ECSE)", 18, 0, "DS002-39"],
      ["Títulos V y VI", "Orientación e inspectores", 22, 0, "DS002-53"],
      ["Títulos VII a IX", "Supervisión, sanciones y tercerización", 26, 0, "DS002-63"]
    ]
  },
  {
    id: "itse",
    g: "tramites",
    corto: "Manual ITSE",
    nombre: "Manual de Ejecución de Inspección Técnica de Seguridad en Edificaciones",
    doc: "RJ 016-2018-CENEPRED/J",
    pags: 152,
    archivo: "Manual ITSE RJ-016-2018-CENEPRED-J_compressed.pdf.pdf.pdf",
    escaneado: 1,
    para: "Cómo se ejecuta la inspección, con la matriz de riesgos y sus formatos.",
    partes: [
      ["Generalidades", "Quién inspecciona y cómo", 31, 1, "ITSE-1.2.13"],
      ["Observaciones", "Lo que se puede corregir", 35, 1, "ITSE-OBS"],
      ["Requisitos", "Planos y certificado de tierra", 42, 1, "ITSE-REQ"],
      ["Formatos", "Lista de revisión eléctrica", 72, 1, "ITSE-IE"]
    ]
  }
];
if (typeof module !== "undefined") module.exports = { NORMAS, GRUPOS_CNE };
