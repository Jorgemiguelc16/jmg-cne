/* CNE, Sección 010. Formato en js/base/indice.js */
SECCION("010", {
  lecciones: [
    ["l1", "Para qué existe el Código", "Qué protege, qué no es y qué necesitas para que una instalación sea segura.", [
      { s: "Qué protege" },
      "El Código fija **reglas preventivas** para cuidar a las personas, los animales, las plantas y la propiedad frente a los peligros del uso de la electricidad. También cuida el ambiente y el Patrimonio Cultural ([[010-000]]).",
      "Los dos peligros que más vas a ver en todo el libro son el **choque eléctrico** y el **incendio**. Casi todas las reglas existen por uno de esos dos motivos.",
      { s: "Qué no es" },
      "El Código dice de sí mismo que **no** es un compendio de especificaciones para proyectos ni un manual de instrucciones ([[010-000]]). Te dice el mínimo que debe cumplirse, no cómo diseñar paso a paso.",
      { c: "Por eso, un proyecto que cumple el Código puede seguir siendo incómodo o caro de ampliar. El Código es el piso, no el techo." },
      { s: "La receta de una instalación segura" },
      "La misma regla dice qué debe juntarse para lograr una instalación esencialmente segura ([[010-000]]):",
      { l: ["Cumplir las reglas del Código.", "Usar materiales y equipos **aprobados o certificados**.", "Instalar, operar y mantener bien.", "Trabajar con personal **calificado y autorizado**."] },
      { o: "La numeración salta a propósito (de 010-000 pasa a 010-002). Así queda espacio para reglas futuras ([[010-002(1)]])." }
    ]],
    ["l2", "Dónde se aplica y dónde no", "Tensiones, tipos de edificación, exclusiones e instalaciones antiguas.", [
      { s: "A quién obliga" },
      "Obliga a **toda persona natural o jurídica** que trabaje con instalaciones eléctricas de utilización, sean definitivas, de emergencia o temporales ([[010-004(1)]]). También a la industria, sin importar la potencia ([[010-004(3)]]).",
      { s: "Hasta qué tensión" },
      { k: [["1 000 V", "Límite superior de baja tensión dentro del alcance del Código", "010-004(4)"], ["36 000 V", "Límite superior de alta tensión dentro del alcance del Código", "010-004(4)"]] },
      "Si pasas de 36 000 V, se complementa con el **CNE-Suministro** ([[010-004(5)]]).",
      { s: "Qué queda fuera" },
      "El Código excluye aeronaves, ferrocarriles eléctricos, embarcaciones acuáticas y vehículos en general ([[010-004(8)]]).",
      { o: "La embarcación está excluida, pero la instalación **en tierra** que le da energía sí está incluida ([[010-004(6)]])." },
      { s: "¿Y una instalación antigua?" },
      "Si cumple el código con el que se hizo, **no** hay que modificarla, salvo que la Autoridad lo exija por seguridad y con sustento técnico ([[010-004(9)]]). En cambio, una ampliación o renovación nueva sí debe cumplir este Código ([[010-004(2)]])."
    ]],
    ["l3", "Quién firma, quién aprueba y cada cuánto se inspecciona", "Responsables, esquema unifilar y plazos de inspección, con el cambio de la RM 175-2008.", [
      { s: "Quién firma" },
      "Los documentos y planos eléctricos los elabora y firma un **ingeniero electricista o mecánico electricista colegiado** ([[010-002(4)]]).",
      { k: [["3 kW", "Potencia instalada máxima de la vivienda rural cuyo plano puede visar un técnico electricista certificado, si no hay ingeniero", "010-002(4)"]] },
      { s: "Quién manda" },
      { t: [["Quién", "Qué hace"], [["Ministerio de Energía y Minas, por la DGE", "Es la autoridad normativa a nivel nacional [[010-006(2)]]"], ["Municipalidades", "Fiscalizan que se cumpla el Código en su ámbito [[010-006(4)]]"], ["Autoridad competente", "Puede ordenar cambiar equipos no aprobados o inseguros [[010-006(1)]]"]]] },
      { s: "El unifilar es obligatorio" },
      "Toda instalación debe tener un **esquema unifilar actualizado** y un plano de emplazamiento y trazado. Si amplías o modificas, los actualizas ([[010-008]]).",
      { s: "Cada cuánto se inspecciona" },
      { t: [["Instalación", "Frecuencia mínima"], [["Locales con público, industrias, hoteles, hospitales, colegios y similares", "2 veces al año [[RM175-010-010(4)]]"], ["Oficinas y comercios que no son de pública concurrencia", "Cada 2 años [[010-010(5)]]"], ["Viviendas y sus servicios generales", "Cada 5 años [[010-010(6)]]"]]] },
      { o: "El PDF del CNE dice «una vez al año» para el primer grupo ([[010-010(4)]]). La RM 175-2008 lo cambió a **dos veces**. Vale lo último." }
    ]],
    ["l4", "Las palabras que se repiten en todo el Código", "Acometida, alimentador, circuito derivado, tierra, enlace y tipos de tensión.", [
      { s: "El camino de la energía" },
      "Imagina que sigues el cable desde la calle hasta un tomacorriente. Cada tramo tiene nombre propio ([[010-D]]):",
      { t: [["Tramo", "De dónde a dónde"], [["Acometida", "De la red de distribución a la caja de conexión o de toma"], ["Alimentador", "De la caja de conexión a los dispositivos de sobrecorriente de los circuitos derivados (tu tablero)"], ["Circuito derivado", "Del último dispositivo de sobrecorriente a las salidas"], ["Salida", "Punto de donde se toma energía para el equipo"]]] },
      { s: "Niveles de tensión" },
      { k: [["Más de 1 000 V", "Alta tensión", "010-D"], ["De 31 V a 1 000 V", "Baja tensión", "010-D"], ["Menos de 31 V", "Extra-baja tensión", "010-D"]] },
      { s: "Sobrecarga no es lo mismo que sobrecorriente" },
      "Un **dispositivo de sobrecorriente** interrumpe con sobrecarga **y** con cortocircuito. Un **dispositivo de sobrecarga** protege contra corrientes excesivas, pero no necesariamente contra cortocircuitos ([[010-D]]).",
      { s: "Tierra y enlace" },
      { l: ["**Conductor de puesta a tierra**: une el equipo de conexión o el sistema con el **electrodo** enterrado.", "**Conductor de enlace equipotencial**: une las partes metálicas de equipos, canalizaciones y cajas con el conductor de tierra del sistema.", "**Electrodo**: el elemento metálico enterrado que hace contacto con la tierra."] },
      { c: "Para recordarlo: el enlace junta los metales entre sí; la puesta a tierra los lleva al suelo." }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Qué dice el Código que él mismo NO es?", ["Un manual de instrucciones", "Un conjunto de reglas preventivas", "Una norma obligatoria", "Una medida contra incendios"], "El Código no está destinado a ser un compendio de especificaciones para proyectos ni un manual de instrucciones.", "010-000"],
    ["q2", "l1", "cla", "Clasifica: ¿el Código lo protege, o queda fuera de su aplicación?", { "Lo protege": ["Personas", "Propiedad", "Vida animal y vegetal"], "Queda fuera": ["Aeronaves", "Ferrocarriles eléctricos"] }, "Las personas, la vida animal y vegetal y la propiedad son su objetivo (010-000). Aeronaves y ferrocarriles eléctricos están excluidos.", "010-004(8)"],
    ["q3", "l1", "vf", "La numeración de las reglas salta porque al documento le faltan páginas.", false, "Los saltos son deliberados: permiten incorporar reglas futuras.", "010-002(1)"],
    ["q4", "l2", "op", "¿Hasta qué tensión llega el alcance del Código en alta tensión?", ["36 000 V", "10 000 V", "22 900 V", "60 000 V"], "Comprende baja tensión hasta 1 000 V, y alta tensión desde más de 1 000 V hasta 36 000 V.", "010-004(4)"],
    ["q5", "l2", "vf", "Una instalación existente que cumplió el código anterior debe rehacerse para cumplir este.", false, "No necesita modificarse, excepto cuando la Autoridad lo exija por razones de seguridad y con sustento técnico.", "010-004(9)"],
    ["q6", "l2", "op", "¿Cuál de estas instalaciones SÍ está dentro del alcance?", ["El suministro en tierra para una embarcación", "La instalación interna de un barco", "Un vehículo eléctrico por dentro", "Una aeronave"], "Se incluyen las instalaciones para suministro en tierra a embarcaciones; la embarcación en sí está excluida.", "010-004(6)"],
    ["q7", "l3", "op", "¿Quién elabora y firma los planos de un proyecto eléctrico?", ["Un ingeniero electricista o mecánico electricista colegiado", "Cualquier técnico con experiencia", "El propietario del predio", "La empresa distribuidora"], "Los documentos y planos deben ser elaborados y firmados por un ingeniero electricista o mecánico electricista colegiado.", "010-002(4)"],
    ["q8", "l3", "op", "Según la RM 175-2008, ¿cada cuánto se inspecciona como mínimo un hotel?", ["Dos veces al año", "Una vez al año", "Cada dos años", "Cada cinco años"], "La RM 175-2008 cambió la Regla 010-010 (4): como mínimo dos (02) veces al año.", "RM175-010-010(4)"],
    ["q9", "l3", "rel", "Une cada instalación con su frecuencia de inspección.", [["Vivienda multifamiliar", "Cada 5 años"], ["Oficina sin pública concurrencia", "Cada 2 años"], ["Hospital", "2 veces al año"]], "Viviendas: cinco años; oficinas y similares: dos años; hospitales: dos veces al año según la RM 175-2008.", "010-010"],
    ["q10", "l3", "vf", "Después de ampliar una instalación hay que actualizar el esquema unifilar.", true, "El esquema unifilar y el plano deben actualizarse con las modificaciones o ampliaciones que se efectúen.", "010-008"],
    ["q11", "l4", "ord", "Ordena el camino de la energía, desde la calle hasta el equipo.", ["Acometida", "Alimentador", "Circuito derivado", "Salida"], "Acometida: de la red a la caja. Alimentador: de la caja al tablero. Circuito derivado: del último dispositivo a las salidas.", "010-D"],
    ["q12", "l4", "op", "Un circuito de 24 V es, según el Código, de:", ["Extra-baja tensión", "Baja tensión", "Media tensión", "Alta tensión"], "Extra-baja tensión es cualquier valor inferior a 31 V.", "010-D"],
    ["q13", "l4", "op", "¿Qué dispositivo NO necesariamente protege contra cortocircuitos?", ["El de sobrecarga", "El de sobrecorriente", "El fusible de sobrecorriente", "El interruptor automático"], "El dispositivo de sobrecarga protege contra corrientes excesivas, pero no necesariamente contra cortocircuitos.", "010-D"],
    ["q14", "l4", "rel", "Une cada término con lo que conecta.", [["Conductor de puesta a tierra", "El sistema con el electrodo"], ["Conductor de enlace equipotencial", "Partes metálicas con el conductor de tierra"], ["Electrodo", "El metal con la tierra misma"]], "El enlace junta los metales; el conductor de puesta a tierra los lleva al electrodo.", "010-D"]
  ],
  mapa: ["Sección 010", "Introducción: qué es el Código, a quién obliga y sus definiciones.", ["010-000"], [
    ["Objetivo", "tiene como", "Reglas preventivas para salvaguardar la seguridad.", ["010-000"], [["Personas y propiedad", "protege", "Frente a los peligros del uso de la electricidad.", ["010-000"]], ["Choque e incendio", "previene", "Contempla medidas contra choques eléctricos e incendios.", ["010-000"]]]],
    ["Alcance", "define su", "Instalaciones de utilización, de baja y alta tensión.", ["010-004"], [["Hasta 36 000 V", "llega", "Baja tensión hasta 1 000 V y alta tensión hasta 36 000 V.", ["010-004(4)"]], ["Vehículos y barcos", "excluye", "También aeronaves y ferrocarriles eléctricos.", ["010-004(8)"]]]],
    ["Autoridad", "se hace cumplir por", "Aprueba, fiscaliza y sanciona.", ["010-006"], [["DGE del MINEM", "norma a través de", "Autoridad normativa con competencia nacional.", ["010-006(2)"]], ["Municipalidades", "fiscaliza con", "Fiscalizan la observancia del Código en su ámbito.", ["010-006(4)"]]]],
    ["Inspecciones", "exige", "Iniciales y periódicas, por personal calificado.", ["010-010"], [["Público: 2 al año", "en locales con", "Cambio de la RM 175-2008.", ["RM175-010-010(4)"]], ["Vivienda: 5 años", "en", "Incluye los servicios generales del edificio.", ["010-010(6)"]]]],
    ["Definiciones", "fija las", "El vocabulario de todo el Código.", ["010-D"], [["Unifilar al día", "obliga a tener", "Esquema unifilar y plano siempre actualizados.", ["010-008"]]]]
  ]]
});
