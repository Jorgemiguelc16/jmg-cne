/* RM 111-2013: seguridad y salud en el trabajo con electricidad. Formato en js/base/indice.js */
SECCION("rm111", {
  lecciones: [
    ["l1", "Las cinco reglas de oro", "El orden que evita que un circuito «apagado» te mate.", [
      { s: "La regla general" },
      "Todo trabajo con riesgo eléctrico se hace **sin tensión**, salvo los casos que indique el reglamento interno ([[RM111-35]]).",
      { s: "Las cinco, en orden" },
      { l: ["**Cortar** de forma efectiva todas las fuentes.", "**Bloquear** los aparatos de corte: candado y tarjeta.", "**Verificar** que no hay tensión.", "**Poner a tierra y en cortocircuito**.", "**Señalizar** la zona de trabajo."] },
      "Artículo [[RM111-35]].",
      { s: "Verificar bien" },
      "El detector se prueba **antes y después** de usarlo. La verificación se hace en el sitio más cercano a la zona de trabajo ([[RM111-35]]).",
      { c: "Un probador malogrado también dice «no hay tensión». Por eso se prueba las dos veces en un punto que sabes que está vivo." },
      { s: "Orden de la tierra temporal" },
      { t: [["Al colocar", "Al retirar"], [["1. Malla o electrodo", "1. Fases"], ["2. Barra o neutro", "2. Barra o neutro"], ["3. Cada fase, desde la más cercana", "3. Malla o electrodo"]]] },
      "Para retirar se procede a la inversa. El neutro se trata como si fuera una fase ([[RM111-35]])."
    ]],
    ["l2", "Todo está vivo hasta demostrar lo contrario", "Distancias, trabajo con tensión y cuándo hacen falta dos personas.", [
      { s: "Cuándo dejar de temerle" },
      "Toda línea o equipo se considera **energizado** mientras no esté conectado a tierra y en cortocircuito ([[RM111-31]]).",
      "Lo mismo vale para las partes metálicas sin puesta a tierra ([[RM111-31]]).",
      { s: "Trabajo con tensión" },
      { k: [["25 V", "Por debajo de esta tensión de seguridad se puede trabajar energizado, si no hay confusión ni riesgo de quemadura", "RM111-36"], ["1 año", "Duración máxima de la habilitación para trabajar con tensión", "RM111-36"]] },
      "También se admite para maniobras, mediciones y ensayos que lo exijan ([[RM111-36]]).",
      { s: "Dos personas" },
      { t: [["Trabajo", "Mínimo"], [["Maniobras en media tensión", "Dos calificados"], ["Distribución en baja tensión", "Dos personas"], ["Partes con tensión en tableros de subestación", "Dos: uno trabaja y otro apoya"]]] },
      "Artículos [[RM111-81]] y [[RM111-84]]. Hay excepciones si el procedimiento de la empresa demuestra que uno solo puede hacerlo sin riesgo.",
      { s: "Antes de empezar" },
      "Se revisa el esquema unifilar y los planos, y se hace una inspección previa ([[RM111-34]])."
    ]],
    ["l3", "Equipo de protección y herramientas", "Qué se usa, contra qué y sus límites.", [
      { s: "Protección personal" },
      { t: [["Riesgo", "Equipo"], [["Golpe o descarga en la cabeza", "Casco dieléctrico con barbiquejo [[RM111-102]]"], ["Electrocución por las manos", "Guantes dieléctricos con su tensión marcada [[RM111-109]]"], ["Choque por los pies", "Calzado dieléctrico, sin metal en la planta [[RM111-108]]"], ["Relámpago de arco", "Traje y careta con nivel de protección al arco [[RM111-110]]"], ["Caída", "Arnés, revisado antes de cada uso [[RM111-107]]"]]] },
      { s: "Lo que no se usa" },
      { l: ["Cadenas, anillos, collares y corbatas ([[RM111-101]]).", "Correa de posicionamiento de puro cuero ([[RM111-107]]).", "Arnés con cortes o grietas: se destruye ([[RM111-107]])."] },
      { s: "Herramientas eléctricas" },
      { k: [["24 V", "Tensión máxima de herramientas portátiles en lugares muy conductores, si no hay transformador de separación", "RM111-94"], ["80 dB", "Ruido desde el que la protección auditiva es obligatoria", "RM111-103"]] },
      "Sin conexión a tierra, la herramienta debe tener doble aislamiento ([[RM111-94]])."
    ]],
    ["l4", "Subestaciones, cámaras e incendios", "Medidas de recintos y qué hacer si algo se quema.", [
      { s: "Medidas" },
      { k: [["2,20 m", "Altura mínima del cerco de media y alta tensión", "RM111-90"], ["1,20 m", "Profundidad desde la que se exige escalera en una cámara", "RM111-92"]] },
      { s: "Señales" },
      "Se advierte el riesgo eléctrico en subestaciones, circuitos de distribución primaria y **tableros de baja tensión** ([[RM111-88]]).",
      { s: "Incendio eléctrico" },
      "Solo manipula los equipos el personal a cargo y entrenado. Ni los bomberos ni la brigada ([[RM111-126]]).",
      { s: "Simulacros" },
      "Por lo menos **uno al año**, con todo el personal ([[RM111-125]]).",
      { s: "Pruebas" },
      "Los equipos y redes nuevas se prueban y el resultado queda en un protocolo ([[RM111-91]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "ord", "Ordena las cinco reglas de oro.", ["Cortar todas las fuentes", "Bloquear los aparatos de corte", "Verificar ausencia de tensión", "Poner a tierra y en cortocircuito", "Señalizar la zona"], "Es el orden del numeral 35.3.", "RM111-35"],
    ["q2", "l1", "op", "¿Cuándo se prueba el detector de tensión?", ["Antes y después de usarlo", "Solo antes", "Solo después", "Una vez al mes"], "Debe probarse antes y después de su uso.", "RM111-35"],
    ["q3", "l1", "ord", "Ordena la colocación de la tierra temporal.", ["Malla o electrodo de tierra", "Barra, silleta o neutro", "Fase más cercana", "Demás fases"], "Primero la tierra; las fases al final, desde la más cercana.", "RM111-35"],
    ["q4", "l1", "vf", "Al retirar la tierra temporal se quita primero la conexión a la malla.", false, "Se procede a la inversa: la malla es lo último que se retira.", "RM111-35"],
    ["q5", "l2", "op", "¿Cuándo se deja de considerar energizada una línea?", ["Cuando está a tierra y en cortocircuito", "Cuando abres el interruptor", "Cuando se apaga la luz", "Cuando avisa el operador"], "Se considera energizada mientras no esté conectada a tierra y en cortocircuito.", "RM111-31"],
    ["q6", "l2", "op", "¿Tiempo máximo de la habilitación para trabajos con tensión?", ["Un año", "Seis meses", "Dos años", "Es permanente"], "Un período definido, no superior a un año.", "RM111-36"],
    ["q7", "l2", "op", "Trabajo en baja tensión de distribución. ¿Cuántas personas como mínimo?", ["Dos", "Una", "Tres", "Cuatro"], "Como mínimo dos, salvo procedimiento que demuestre que se puede hacer sin riesgo con una.", "RM111-81"],
    ["q8", "l3", "rel", "Une cada riesgo con su protección.", [["Relámpago de arco", "Traje y careta con nivel de arco"], ["Electrocución por las manos", "Guantes dieléctricos"], ["Caída de altura", "Arnés"], ["Soldadura", "Guantes de cuero al cromo"]], "Cada equipo se elige según el riesgo.", "RM111-109"],
    ["q9", "l3", "vf", "Puedes trabajar en un tablero con anillo de metal si usas guantes.", false, "En toda actividad con riesgo se prohíben cadenas, anillos y collares.", "RM111-101"],
    ["q10", "l3", "op", "Herramienta portátil en un lugar muy conductor, sin transformador de separación. ¿Tensión máxima?", ["24 V", "50 V", "110 V", "220 V"], "No superior a 24 V.", "RM111-94"],
    ["q11", "l4", "op", "¿Altura mínima del cerco de un recinto de media tensión?", ["2,20 m", "1,50 m", "1,80 m", "3,00 m"], "Altura mínima de 2,20 m desde el suelo.", "RM111-90"],
    ["q12", "l4", "op", "Se incendia un tablero. ¿Quién puede manipularlo?", ["El personal a cargo y entrenado", "Cualquier brigadista", "El primer bombero que llega", "Quien esté más cerca"], "Está prohibido al personal no experto, incluidos bomberos y brigada.", "RM111-126"]
  ],
  mapa: ["RM 111-2013", "Seguridad en el trabajo con electricidad.", ["RM111-2"], [
    ["Sin tensión", "la regla es trabajar", "Lo normal.", ["RM111-35"], [["Cortar y bloquear", "primero", "Con candado y tarjeta.", ["RM111-35"]], ["Verificar y aterrar", "luego", "Detector probado dos veces.", ["RM111-35"]], ["Señalizar", "y", "Delimitar la zona.", ["RM111-35"]]]],
    ["Con tensión", "la excepción es", "Solo en casos definidos.", ["RM111-36"], [["Habilitación", "exige", "Máximo un año.", ["RM111-36"]], ["Dos personas", "y", "Como mínimo.", ["RM111-81"]]]],
    ["Protección", "siempre con", "Según el riesgo.", ["RM111-54"], [["Guantes y casco", "como", "Dieléctricos.", ["RM111-109"]], ["Ropa contra arco", "y", "Con su nivel.", ["RM111-110"]]]],
    ["Emergencia", "y preparado para", "Incendio y accidentes.", ["RM111-124"], [["Solo personal a cargo", "actúa", "En equipos eléctricos.", ["RM111-126"]]]]
  ]]
});
