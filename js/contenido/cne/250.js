/* CNE, Sección 250. Formato en js/base/indice.js */
SECCION("250", {
  lecciones: [
    ["l1", "Estudios de cine y salas de proyección", "Una sección para películas antiguas, muy inflamables.", [
      { s: "Cuándo se aplica" },
      "A estudios, laboratorios y salas donde se trabaja con películas ([[250-000(1)]]). **No** se aplica si solo se usa película de combustión lenta ([[250-000(2)]]).",
      { c: "La película antigua de nitrato arde con mucha facilidad. Una sala digital de hoy no la usa, pero la regla sirve si encuentras un archivo histórico." },
      { s: "Depósito de películas" },
      { l: ["Solo el alumbrado fijo necesario ([[250-020]]).", "Artefactos a prueba de explosión, cerca del cielo raso ([[250-024]]).", "Interruptor de dos polos y luz piloto roja, **fuera** del depósito ([[250-026]])."] },
      { s: "Sala de proyección" },
      "Los motogeneradores, transformadores y rectificadores de las lámparas de arco van separados del local ([[250-032]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Cuándo no se aplica la Sección 250?", ["Si solo se usa película de combustión lenta", "Si la sala es pequeña", "Si hay extintores", "Si la función es gratuita"], "No es aplicable donde solo se utilice película de combustión lenta.", "250-000(2)"],
    ["q2", "l1", "op", "¿Dónde va el interruptor de la luz de un depósito de películas?", ["Fuera del depósito", "Dentro, junto a la puerta", "En cada luminaria", "En el techo"], "Un interruptor de dos polos ubicado fuera, con luz piloto roja.", "250-026(1)"],
    ["q3", "l1", "vf", "En un depósito de películas se puede dejar un tomacorriente para la aspiradora.", false, "No se instala ningún equipo eléctrico que no sea necesario para el alumbrado fijo.", "250-020"],
    ["q4", "l1", "op", "¿De qué color es la luz piloto del depósito?", ["Rojo", "Verde", "Amarillo", "Azul"], "Debe proveerse una luz piloto de color rojo, fuera del depósito.", "250-026(2)"],
    ["q5", "l1", "vf", "El rectificador de las lámparas de arco va separado de la sala de proyección.", true, "Los equipos que alimentan o controlan las lámparas de arco deben estar separados del local.", "250-032"]
  ],
  mapa: ["Cine y proyección", "Sección 250.", ["250-000"], [
    ["Depósito de películas", "protege el", "Riesgo de incendio.", ["250-020"], [["Solo alumbrado fijo", "con", "A prueba de explosión.", ["250-024"]], ["Mando afuera", "y", "Con luz piloto roja.", ["250-026"]]]],
    ["Sala de proyección", "y la", "Equipos separados.", ["250-032"], []],
    ["Combustión lenta", "no aplica con", "Película de acetato.", ["250-000(2)"], []]
  ]]
});
