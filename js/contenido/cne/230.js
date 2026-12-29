/* CNE, Sección 230. Formato en js/base/indice.js */
SECCION("230", {
  lecciones: [
    ["l1", "Escenarios y salas de espectáculo", "Tableros de frente muerto, lámpara piloto y circuitos del escenario.", [
      { s: "Tablero del escenario" },
      "De **frente muerto** y con guarda superior contra la caída de objetos ([[230-200]]).",
      { c: "Frente muerto: al operarlo no hay partes con tensión al alcance de la mano." },
      { s: "Lámpara piloto" },
      "Cada tablero tiene una, y sigue encendida aunque se abra el interruptor general ([[230-206]]).",
      { s: "Alambrado" },
      "En escenario, foso y cabinas: conducto metálico y los demás métodos de la regla ([[230-102(1)]]).",
      { s: "Luces de pasillo" },
      { k: [["30 salidas", "Bajo las butacas en un solo circuito, si cada lámpara se limita a 25 W", "230-106"]] },
      { s: "Espectáculos itinerantes" },
      "Sus equipos no se usan en la primera función hasta tener el permiso o la inspección ([[230-100]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿De qué tipo debe ser el tablero sobre el escenario?", ["De frente muerto", "De madera", "Abierto por delante", "Portátil siempre"], "Los tableros instalados sobre el escenario deben ser del tipo frente muerto.", "230-200"],
    ["q2", "l1", "vf", "Al abrir el interruptor general, la lámpara piloto del tablero debe apagarse.", false, "Se conecta de manera que no se interrumpa su alimentación.", "230-206(2)"],
    ["q3", "l1", "op", "¿Cuántas salidas de luz de pasillo de hasta 25 W admite un circuito?", ["30", "10", "12", "50"], "30 salidas bajo las butacas, si la potencia de cada una está limitada a 25 W o menos.", "230-106"],
    ["q4", "l1", "op", "Un circo llega a la ciudad. ¿Qué necesita antes de su primera función?", ["Permiso o inspección de su equipo eléctrico", "Solo un extintor", "Un transformador nuevo", "Nada especial"], "El equipo itinerante no se usa en la función inicial sin permiso o inspección.", "230-100"],
    ["q5", "l1", "op", "¿Contra qué protege la guarda superior del tablero?", ["La caída de objetos", "La luz solar", "El ruido", "La humedad"], "Protege al tablero de la caída de objetos.", "230-200"]
  ],
  mapa: ["Teatros", "Sección 230: escenarios y espectáculos.", ["230-000"], [
    ["Tableros", "protege los", "Fijos y portátiles.", ["230-200"], [["Frente muerto", "de", "Con guarda superior.", ["230-200"]], ["Lámpara piloto", "con", "Siempre encendida.", ["230-206"]]]],
    ["Alambrado", "define el", "Conducto metálico y similares.", ["230-102"], [["30 salidas de 25 W", "admite", "En pasillos.", ["230-106"]]]],
    ["Itinerantes", "y controla los", "Con permiso previo.", ["230-100"], []]
  ]]
});
