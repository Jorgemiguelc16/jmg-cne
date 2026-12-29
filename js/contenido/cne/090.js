/* CNE, Sección 090. Formato en js/base/indice.js */
SECCION("090", {
  lecciones: [
    ["l1", "Control y señal: Clase 1 y Clase 2", "Los dos grupos de circuitos de baja energía y cómo se distinguen.", [
      { s: "De qué trata" },
      "Circuitos de control remoto, de señalización, de extra baja tensión y de baja energía ([[090-000(1)]]). La diferencia está en la **fuente** que los alimenta ([[090-002]]).",
      { s: "Clase 1" },
      { k: [["30 V y 1 000 VA", "Fuente máxima de un circuito de potencia de extra baja tensión", "090-100(1)"], ["600 V", "Tensión máxima en control remoto y señalización", "090-100(2)"]] },
      { s: "Clase 2" },
      "La corriente está limitada según la tensión. Hasta 20 V, protección de no más de **5 A**. Por encima de 20 V, el límite es **100/V** ([[090-200(1)]]).",
      { e: ["Fuente de 24 V para sensores.", ["Está entre 20 V y 30 V: se usa 100/V.", "100 ÷ 24 = 4,17 A como máximo."]] },
      { s: "Cuando la vida depende del circuito" },
      "Si su falla afecta un control de seguridad y crea peligro directo de vida o incendio, se trata como **Clase 1** ([[090-010]])."
    ]],
    ["l2", "Conductores y convivencia", "Secciones mínimas y con qué otros circuitos pueden compartir tubo.", [
      { s: "Secciones mínimas en Clase 1" },
      { t: [["Caso", "Mínimo"], [["Conductor tendido con tracción en canalización", "1,5 mm²"], ["Conductor tendido sin tracción", "1,0 mm²"], ["Cable de 2 o más conductores", "1,0 mm²"]]] },
      "Regla [[090-110(2)]].",
      { s: "Control junto con fuerza" },
      "Un circuito Clase 1 y uno de potencia no comparten canalización, salvo que vayan al **mismo equipo** y todos estén aislados para la mayor tensión ([[090-114(2)]]).",
      { o: "Un circuito Clase 1 tampoco va en el mismo cable que uno de comunicaciones ([[090-012(1)]])." }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Qué determina si un circuito es Clase 1 o Clase 2?", ["Las limitaciones de la fuente que lo alimenta", "El color del cable", "La longitud del circuito", "El tipo de tubería"], "La Clase 1 la limita la Regla 090-100 y la Clase 2, la 090-200.", "090-002"],
    ["q2", "l1", "op", "¿Límite de la fuente en un circuito de potencia de extra baja tensión Clase 1?", ["30 V y 1 000 VA", "12 V y 100 VA", "60 V y 5 000 VA", "220 V y 1 000 VA"], "Fuentes de no más de 30 V y 1 000 VA.", "090-100(1)"],
    ["q3", "l1", "vf", "Un control cuya falla puede causar un incendio se trata como Clase 1, aunque sea de baja energía.", true, "Si introduce un peligro directo contra la vida o de incendio, debe considerarse Clase 1.", "090-010"],
    ["q4", "l2", "op", "¿Cuándo pueden ir juntos en un tubo un circuito de potencia y uno Clase 1?", ["Si van al mismo equipo y todos están aislados para la mayor tensión", "Siempre", "Solo si son de la misma sección", "Solo si el tubo es de PVC"], "Se exigen ambas condiciones: mismo equipo y aislamiento para la máxima tensión presente.", "090-114(2)"],
    ["q5", "l2", "op", "¿Sección mínima de un conductor Clase 1 que se jala por una canalización?", ["1,5 mm²", "0,5 mm²", "1,0 mm²", "2,5 mm²"], "1,5 mm² para conductores individuales sometidos a tracción durante el tendido.", "090-110(2)"]
  ],
  casos: [{ id: "c1", l: "l1", r: "090-200(1)", gen: () => { const v = azar([24, 25, 30, 48, 50]); return { q: `Un circuito Clase 2 tiene ${v} V a circuito abierto. ¿Cuál es la capacidad máxima de su protección contra sobrecorriente?`, v: 100 / v, u: "A", pasos: ["Por encima de 20 V, el límite es 100/V", `100 ÷ ${v} = ${num(100 / v, 2)} A`] }; } }],
  mapa: ["Clase 1 y Clase 2", "Sección 090: circuitos de control, señal y baja energía.", ["090-000"], [
    ["Clase 1", "distingue la", "Fuente limitada por 090-100.", ["090-100"], [["30 V y 1 000 VA", "hasta", "En extra baja tensión.", ["090-100(1)"]], ["Control de seguridad", "incluye el", "Si su falla es peligrosa.", ["090-010"]]]],
    ["Clase 2", "de la", "Corriente limitada.", ["090-200"], [["5 A o 100/V", "a", "Según la tensión.", ["090-200(1)"]]]],
    ["Separación", "y exige", "No mezclar con potencia.", ["090-114(2)"], [["Mismo equipo", "salvo", "Y aislados para la mayor tensión.", ["090-114(2)"]]]]
  ]]
});
