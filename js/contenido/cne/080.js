/* CNE, Sección 080. Formato en js/base/indice.js */
SECCION("080", {
  lecciones: [
    ["l1", "Qué debe poder hacer la protección", "Abrir sola ante sobrecorriente, falla a tierra y corriente residual, y abrir a mano.", [
      { s: "Tres trabajos automáticos" },
      "Los equipos y las fases deben tener dispositivos que abran solos ante ([[080-010]]):",
      { l: ["Corrientes que calienten peligrosamente conductores o equipos.", "Cortocircuitos a tierra.", "Corrientes residuales que puedan electrocutar a personas o animales."] },
      { s: "Y uno manual" },
      "Además, un control manual que desconecte **a la vez** todos los conductores no puestos a tierra ([[080-010]]).",
      { t: [["Dispositivo", "Protege sobre todo"], [["Termomagnético", "El cable y la instalación: sobrecarga y cortocircuito"], ["Diferencial", "A las personas: corriente residual a tierra"]]] },
      { s: "Que aguante el cortocircuito" },
      "El equipo que interrumpe fallas debe tener capacidad para la tensión **y** para la corriente de falla que pueda presentarse en sus bornes ([[080-012]]).",
      { o: "Un interruptor de 20 A con 6 kA de poder de corte no sirve donde la falla puede llegar a 10 kA, aunque la carga sea pequeña." }
    ]],
    ["l2", "Cuántos amperios debe tener el interruptor", "La regla que relaciona interruptor y conductor, con la Tabla 13.", [
      { s: "La regla de oro" },
      "La capacidad del dispositivo **no debe exceder** la capacidad de corriente del conductor que protege ([[080-104]]).",
      { c: "El interruptor cuida al cable. Si el interruptor es más grande que el cable, el cable se quema antes de que el interruptor actúe." },
      { s: "Cuando no hay valor comercial exacto" },
      "Se permite usar la Tabla 13, hasta 600 A ([[080-104]]).",
      { t: [["Capacidad del conductor", "Dispositivo según Tabla 13"], [["16 a 20 A", "20 A"], ["21 a 25 A", "25 A"], ["31 a 35 A", "35 A"], ["51 a 60 A", "60 A"]]] },
      { e: ["Conductor con capacidad corregida de 24 A y carga de 18 A.", ["La carga cabe en el conductor: 18 A < 24 A.", "Interruptor de 20 A: no excede los 24 A. Correcto.", "Interruptor de 32 A: excede la capacidad del conductor. No se permite."]] },
      { s: "No se «soluciona» subiendo el fusible" },
      "Si un fusible se abre seguido, **no** se permite cambiarlo por uno mayor, ni como solución temporal ([[080-204(4)]]). Tampoco puentearlo ([[080-210]])."
    ]],
    ["l3", "Dónde se coloca la protección", "Al inicio, en cada reducción de sección, y las excepciones de 3 m y 7,5 m.", [
      { s: "Al inicio y en cada reducción" },
      "Cada fase lleva protección en el **punto de alimentación** y donde **se reduce la sección** del conductor ([[080-100]]).",
      { s: "Las excepciones más usadas" },
      { k: [["3 m", "Largo máximo de la derivación corta que cumple el párrafo (b)", "080-100"], ["7,5 m", "Largo máximo si tiene al menos un tercio de la capacidad y termina en un solo dispositivo", "080-100"]] },
      "Cada excepción tiene más condiciones: lee la regla completa antes de aplicarla ([[080-100]]).",
      { s: "Nunca solo en el neutro" },
      "Los dispositivos no se conectan en el neutro o conductor a tierra, salvo que abran también las fases, antes o al mismo tiempo, y los otros casos de la regla ([[080-016]]).",
      { s: "Accesibles y agrupados" },
      "Van en lugares **fácilmente accesibles** ([[080-106]]). La manija se opera sin abrir tapas que expongan partes vivas ([[080-108(2)]])."
    ]],
    ["l4", "Interruptores: abrir, cerrar y mostrar", "Desconexión de todas las fases, posición visible y varias fuentes.", [
      { s: "Todas las fases a la vez" },
      "El interruptor automático abre **todos** los conductores no puestos a tierra con una sola manija o por sobrecorriente ([[080-302]]).",
      { s: "Que se vea la posición" },
      "Debe indicarse si está abierto o cerrado ([[080-300(2)]], [[080-408]]).",
      { s: "Que nadie lo altere" },
      "Los interruptores de circuitos derivados deben dificultar que el usuario cambie la corriente o el tiempo de disparo ([[080-304]]).",
      { s: "Dos fuentes en un equipo" },
      "Un equipo con varias alimentaciones necesita un único medio de desconexión, o varios **agrupados** y con aviso de que hay que abrirlos todos ([[080-414]]).",
      { c: "En un tablero de transferencia, pon un rótulo visible: «Dos fuentes de energía. Abrir ambas antes de intervenir»." }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "rel", "Une el dispositivo con lo que protege principalmente.", [["Termomagnético", "Conductores: sobrecarga y cortocircuito"], ["Diferencial", "Personas: corriente residual"], ["Control manual", "Desconexión segura a voluntad"]], "La Regla 080-010 pide protección contra sobrecorriente, fallas a tierra y corrientes residuales, y control manual.", "080-010"],
    ["q2", "l1", "op", "Además de la tensión, ¿para qué debe ser suficiente un equipo que interrumpe fallas?", ["La corriente de falla en sus bornes", "La potencia del medidor", "La caída de tensión", "El factor de demanda"], "Debe tener capacidad para la tensión empleada y para la corriente de falla que pueda presentarse en sus bornes.", "080-012"],
    ["q3", "l1", "op", "Al abrir manualmente un circuito, ¿qué conductores se desconectan?", ["Todos los no puestos a tierra, a la vez", "Solo el neutro", "Una sola fase", "El conductor de tierra"], "Los dispositivos de control desconectan de forma segura y simultánea todos los conductores no puestos a tierra.", "080-010"],
    ["q4", "l2", "op", "El conductor soporta 24 A. ¿Qué interruptor cumple directamente la regla general?", ["20 A", "32 A", "40 A", "50 A"], "La capacidad nominal del dispositivo no debe exceder la del conductor que protege.", "080-104"],
    ["q5", "l2", "vf", "Si el interruptor salta seguido, la solución es poner uno de mayor capacidad y dejar el mismo cable.", false, "El dispositivo no debe exceder la capacidad del conductor. En fusibles, la Regla 080-204 (4) prohíbe expresamente cambiarlos por otros mayores.", "080-104"],
    ["q6", "l2", "op", "¿Hasta qué capacidad se permite usar la Tabla 13?", ["600 A", "100 A", "250 A", "1 000 A"], "Se permiten los valores de la Tabla 13 con un límite máximo de 600 A.", "080-104"],
    ["q7", "l2", "vf", "Se permite puentear un fusible mientras llega el repuesto.", false, "No se permite en ningún caso puentear o cortocircuitar sus componentes.", "080-210"],
    ["q8", "l3", "op", "Un alimentador pasa de 16 mm² a 6 mm². ¿Qué exige la regla general?", ["Protección en el punto donde se reduce la sección", "Nada, si es de cobre", "Cambiar el neutro", "Un segundo medidor"], "Cada fase se protege en el punto de alimentación y en cada punto donde se reduce la sección, salvo las excepciones.", "080-100"],
    ["q9", "l3", "op", "Una derivación de menor sección tiene un tercio de la capacidad del conductor principal. ¿Qué largo máximo permite el párrafo (c)?", ["7,5 m", "3 m", "15 m", "10 m"], "Con al menos un tercio de la capacidad, la excepción admite hasta 7,5 m, con las demás condiciones.", "080-100"],
    ["q10", "l3", "vf", "Se puede instalar un interruptor unipolar solo en el neutro de un circuito.", false, "Los dispositivos no se conectan en el neutro, salvo que desconecten las fases previa o simultáneamente y otros casos puntuales.", "080-016"],
    ["q11", "l3", "op", "¿Cómo debe operarse la manija de un interruptor automático?", ["Sin abrir tapas que den acceso a partes vivas", "Retirando el mandil del tablero", "Con una llave especial", "Solo con el tablero sin energía"], "Las manijas deben ser accesibles sin abrir puertas o tapas que den acceso a partes vivas.", "080-108(2)"],
    ["q12", "l4", "op", "¿Qué debe hacer un interruptor automático trifásico cuando una sola fase tiene sobrecorriente?", ["Abrir todas las fases", "Abrir solo esa fase", "Abrir el neutro", "Dar solo una alarma"], "Debe abrir el circuito en todos los conductores no puestos a tierra.", "080-302"],
    ["q13", "l4", "vf", "Un equipo alimentado por dos fuentes necesita un aviso que indique que deben abrirse todos los medios de desconexión.", true, "Si hay varios medios de desconexión, cada uno lleva un aviso de que todos deben abrirse.", "080-414(3)"],
    ["q14", "l4", "com", "Los dispositivos de control manual deben indicar las posiciones «abierto» y «___».", ["cerrado", "neutro", "seguro", "prueba"], "La posición debe ser visible, salvo que la aplicación lo haga innecesario.", "080-408"]
  ],
  casos: [
    { id: "c1", l: "l2", r: "080-104", gen: () => { const m = azar(["A1", "B1"]), k = azar([1, 2, 3, 4]), n = azar([1, 2, 3]), s = SECCIONES_MM2[k], i0 = TABLA_2.PVC[m][0][k], f = TABLA_5C[n], i = i0 * f, C = [10, 16, 20, 25, 32, 40, 50, 63], v = C.filter(x => x <= i).pop() || 10; return { q: `Conductores de ${num(s, 1)} mm² con aislamiento PVC, método ${m}, 2 conductores cargados: la Tabla 2 da ${num(i0, 1)} A. Hay ${n} circuito${n > 1 ? "s" : ""} en el tubo (factor ${num(f, 2)}). ¿Cuál es el mayor interruptor de la serie 10, 16, 20, 25, 32, 40, 50, 63 A que no excede la capacidad del conductor?`, v, u: "A", pasos: [`Capacidad corregida: ${num(i0, 1)} × ${num(f, 2)} = ${num(i, 1)} A`, `El dispositivo no debe exceder ${num(i, 1)} A`, `Mayor valor de la serie que cumple: ${v} A`] }; } }
  ],
  mapa: ["Protección y control", "Sección 080: abrir a tiempo y con seguridad.", ["080-000"], [
    ["Sobrecorriente", "cuida de la", "Sobrecarga y cortocircuito.", ["080-010"], [["No más que el cable", "con capacidad", "El dispositivo no excede al conductor.", ["080-104"]], ["Tabla 13", "o según la", "Hasta 600 A.", ["080-104"]]]],
    ["Corriente residual", "cuida de la", "Riesgo de electrocución.", ["080-010"], [["Diferencial", "con el", "30 mA donde usan equipos personas no calificadas.", ["RM175-020-132"]]]],
    ["Ubicación", "define su", "En la alimentación y en cada reducción.", ["080-100"], [["Excepción 3 m", "admite", "Derivación corta con condiciones.", ["080-100"]], ["No en el neutro", "pero", "Salvo que abra también las fases.", ["080-016"]]]],
    ["Desconexión", "permite la", "Manual y simultánea.", ["080-302"], [["Abierto o cerrado", "indicando", "La posición debe verse.", ["080-408"]], ["Dos fuentes", "ojo con", "Medios agrupados y con aviso.", ["080-414"]]]]
  ]]
});
