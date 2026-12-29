/* CNE, Sección 130. Formato en js/base/indice.js */
SECCION("130", {
  lecciones: [
    ["l1", "Humedad y corrosión", "Las dos categorías, qué equipo va en cada una y cómo se evita el agua en el tubo.", [
      { s: "Dos categorías" },
      { t: [["Categoría", "Qué hay", "Ejemplo"], [["1", "Humedad que afecta a los equipos", "Lavandería industrial"], ["2", "Líquidos o vapores corrosivos", "Planta con ácidos"]]] },
      "Regla [[130-002]]. Los ejemplos son orientativos.",
      { s: "Solo lo esencial" },
      "Se instalan únicamente los equipos esenciales. Tableros y motores, fuera en lo posible ([[130-100]]).",
      { s: "El equipo según el agua que recibe" },
      { t: [["Si está expuesto a", "Construcción"], [["Inmersión", "Sumergible"], ["Chorro a presión", "Hermética al agua"], ["Vapor corrosivo", "Resistente a la corrosión"], ["Salpicaduras", "A prueba de intemperie o hermética"]]] },
      "Regla [[130-102]].",
      { s: "Que el agua salga del tubo" },
      "La canalización debe drenar, y sellarse si el vapor corrosivo puede migrar ([[130-302(1)]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "cla", "¿De qué categoría es el lugar?", { "Categoría 1": ["Condensación permanente", "Salpicaduras de agua"], "Categoría 2": ["Vapores de ácido", "Líquidos corrosivos"] }, "La Categoría 1 es por humedad; la 2, por líquidos o vapores corrosivos.", "130-002"],
    ["q2", "l1", "rel", "Une la exposición con la construcción del equipo.", [["Sumergido", "Sumergible"], ["Chorro a presión", "Hermética al agua"], ["Vapores corrosivos", "Resistente a la corrosión"]], "Tipo de construcción según la exposición.", "130-102"],
    ["q3", "l1", "op", "¿Qué debe tener todo tomacorriente para equipo portátil en estos lugares?", ["A prueba de intemperie y con conexión a tierra", "Solo tapa metálica", "Interruptor incorporado", "Tensión de 12 V"], "A prueba de intemperie y con terminales para conexión a tierra.", "130-108(1)"],
    ["q4", "l1", "vf", "El tablero general puede ir sin problema en una sala Categoría 2, aunque haya otro lugar.", false, "En cuanto sea posible se instala fuera de los locales Categoría 1 o 2.", "130-100(2)"],
    ["q5", "l1", "op", "¿Por qué se sella un conducto en un lugar Categoría 2?", ["Para evitar que migre el vapor corrosivo", "Para que no entre luz", "Para fijar los cables", "Para ahorrar soportes"], "Se sella para prevenir la migración del vapor corrosivo.", "130-302(1)"]
  ],
  mapa: ["Humedad y corrosión", "Sección 130.", ["130-000"], [
    ["Categoría 1", "clasifica en", "Humedad.", ["130-002"], [["A prueba de goteo", "con equipo", "O de intemperie, según la exposición.", ["130-102"]]]],
    ["Categoría 2", "y en", "Corrosión.", ["130-002"], [["Resistente a corrosión", "con equipo", "Cubierto y con empaquetadura.", ["130-102(3)"]]]],
    ["Canalización", "cuida la", "Que drene.", ["130-302"], [["Sello", "con", "Contra la migración de vapor.", ["130-302(1)"]]]]
  ]]
});
