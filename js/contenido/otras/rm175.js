/* RM 175-2008-MEM/DM. Formato en js/base/indice.js */
SECCION("rm175", {
  lecciones: [
    ["l1", "Diferenciales y puesta a tierra", "El cambio que más afecta a tus proyectos.", [
      { s: "Diferencial en toda instalación" },
      "**Toda** instalación eléctrica se protege con interruptor diferencial ([[RM175-020-132]]).",
      { k: [["30 mA", "Umbral máximo donde usen equipos personas no calificadas", "RM175-020-132"]] },
      "En viviendas se sigue la Regla [[150-400]].",
      { s: "No reemplaza a la tierra" },
      "En ningún caso el diferencial sustituye al sistema de puesta a tierra ([[RM175-020-132]]). Toda instalación tiene puesta a tierra **y** enlace equipotencial ([[RM175-060-000(2)]]).",
      { c: "Hacen equipo: la tierra da camino a la corriente de falla y el diferencial la detecta y corta." }
    ]],
    ["l2", "Cables y fuego", "No propagador de la llama no es lo mismo que no propagador del incendio.", [
      { s: "Dos tipos de cable" },
      { t: [["Tipo", "Qué garantiza"], [["No propagador de la **llama**", "Un cable solo deja de arder al retirar la llama"], ["No propagador del **incendio**", "Varios cables juntos, en vertical, no propagan el fuego"]]] },
      "Regla [[RM175-1]].",
      { s: "Dónde va cada uno" },
      { t: [["Lugar", "Cable exigido"], [["Cualquiera", "No propagador de la llama, como mínimo"], ["Locales con afluencia de público", "No propagador del incendio, baja emisión de humos, libre de halógenos y ácidos corrosivos"]]] },
      "Regla [[RM175-020-126]]. Los locales son los de la Regla [[010-010(4)]].",
      { s: "Sellar los pasos" },
      "Toda abertura en una pared, piso o techo resistente al fuego se sella para mantener su resistencia ([[RM175-020-124(2)]])."
    ]],
    ["l3", "Tomacorrientes, inspecciones y otros cambios", "El Diagrama 1 y lo que cambió en grifos y túneles.", [
      { s: "Diagrama 1" },
      { t: [["Tomacorriente", "Capacidad"], [["Tres en línea", "250 V, **10 A**"], ["Schuko", "250 V, **16 A**"]]] },
      "Las espigas del enchufe van aisladas desde el cuerpo hasta los puntos de contacto ([[RM175-D1]]).",
      { s: "Inspecciones" },
      "Los establecimientos de la Subregla [[010-010(4)]] se inspeccionan como mínimo **dos veces al año** ([[RM175-010-010(4)]]).",
      { s: "Surtidores de gas, con el sistema de Divisiones" },
      { t: [["Gas natural", "División 1", "División 2"], [["Comprimido", "Interior del surtidor", "Hasta 1,5 m"], ["Licuefactado", "Interior y hasta 1,5 m", "De 1,5 m a 3,0 m"]]] },
      "Regla [[RM175-120-062(4)]].",
      { s: "Una precisión útil" },
      "Donde el Código dice Reglamento Nacional de Construcciones, se lee **Reglamento Nacional de Edificaciones** ([[RM175-3]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Umbral máximo del diferencial donde usan equipos personas no calificadas?", ["30 mA", "10 mA", "100 mA", "300 mA"], "Interruptor diferencial de no más de 30 mA de corriente residual.", "RM175-020-132"],
    ["q2", "l1", "vf", "Con un diferencial de 30 mA ya no hace falta puesta a tierra.", false, "En ningún caso debe usarse como sustituto del sistema de puesta a tierra.", "RM175-020-132"],
    ["q3", "l1", "op", "¿Qué debe tener toda instalación, salvo excepción del Código?", ["Puesta a tierra y enlace equipotencial", "Solo puesta a tierra", "Solo diferencial", "Transformador de aislamiento"], "Todas deben contar con sistema de puesta a tierra y enlace equipotencial.", "RM175-060-000(2)"],
    ["q4", "l2", "cla", "¿Qué cable mínimo corresponde?", { "No propagador de la llama": ["Vivienda", "Oficina privada pequeña"], "No propagador del incendio y libre de halógenos": ["Centro comercial", "Hospital"] }, "En locales con afluencia de público se exige el segundo tipo.", "RM175-020-126(3)"],
    ["q5", "l2", "op", "Un tubo cruza una losa resistente al fuego. ¿Qué haces con el espacio alrededor?", ["Sellarlo con un método cortafuego", "Dejarlo para ventilar", "Taparlo con cartón", "Pintarlo"], "La abertura se sella para mantener la clasificación de resistencia contra el fuego.", "RM175-020-124(2)"],
    ["q6", "l3", "op", "¿Qué capacidad tiene el tomacorriente tipo Schuko del Diagrama 1?", ["250 V, 16 A", "250 V, 10 A", "380 V, 16 A", "250 V, 32 A"], "El de tres en línea es el de 10 A.", "RM175-D1"],
    ["q7", "l3", "op", "¿Cada cuánto se inspeccionan los establecimientos de la Subregla 010-010 (4)?", ["Dos veces al año como mínimo", "Una vez al año", "Cada dos años", "Cada cinco años"], "Como mínimo dos (02) veces al año.", "RM175-010-010(4)"],
    ["q8", "l3", "vf", "Donde el Código menciona el Reglamento Nacional de Construcciones, hoy se lee Reglamento Nacional de Edificaciones.", true, "Es la remisión normativa del Artículo 3.", "RM175-3"]
  ],
  mapa: ["RM 175-2008", "Los cambios al CNE desde abril de 2008.", ["RM175-4"], [
    ["Personas", "protege a las", "Diferencial y tierra.", ["RM175-020-132"], [["30 mA", "con", "Donde hay personas no calificadas.", ["RM175-020-132"]], ["Tierra siempre", "y", "El diferencial no la reemplaza.", ["RM175-060-000(2)"]]]],
    ["Fuego", "limita el", "Cables y pasos sellados.", ["RM175-020-126"], [["Llama: todos", "no propagan", "Cable individual.", ["RM175-020-126(2)"]], ["Incendio: público", "ni", "Cables agrupados.", ["RM175-020-126(3)"]]]],
    ["Tomacorrientes", "define", "Diagrama 1.", ["RM175-D1"], [["10 A y 16 A", "de", "Tres en línea y Schuko.", ["RM175-D1"]]]],
    ["Inspecciones", "y pide", "Dos veces al año.", ["RM175-010-010(4)"], []]
  ]]
});
