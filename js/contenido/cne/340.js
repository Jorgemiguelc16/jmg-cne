/* CNE, Sección 340. Formato en js/base/indice.js */
SECCION("340", {
  lecciones: [
    ["l1", "Teléfono y datos junto a la energía", "La separación mínima y por qué no comparten caja.", [
      { s: "Separación dentro del edificio" },
      { t: [["Respecto a conductores aislados de", "Distancia mínima"], [["Hasta 300 V", "50 mm"], ["Más de 300 V", "600 mm"]]] },
      "Regla [[340-308(1)]], con excepciones cuando un sistema va en canalización metálica puesta a tierra o equivalente.",
      { s: "Cajas y tubos aparte" },
      "Los conductores de comunicaciones no van en la misma caja ni canalización que los de luz y fuerza, salvo compartimentos separados o los otros casos ([[340-308(3)]]).",
      { c: "Un cable de red en la caja del tomacorriente es un error frecuente: arriesga el equipo y a quien lo conecta." },
      { s: "Protector primario" },
      "Se instala lo más cerca posible de la entrada del edificio ([[340-200(2)]]). No se exige si el circuito no está expuesto a rayos ni a líneas de energía ([[340-200(4)]]).",
      { s: "Tabiques cortafuego" },
      "El paso se sella para limitar la propagación ([[340-310]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Separación mínima entre un cable de datos y uno aislado de 220 V, sin canalización metálica?", ["50 mm", "10 mm", "300 mm", "600 mm"], "Por lo menos 50 mm de conductores aislados que operen a 300 V o menos.", "340-308(1)"],
    ["q2", "l1", "vf", "El cable de red puede terminar en la misma caja del tomacorriente, sin separación.", false, "No comparten caja, salvo con un compartimento apropiado u otro caso de la regla.", "340-308(3)"],
    ["q3", "l1", "op", "¿Dónde va el protector primario?", ["Lo más cerca posible de la entrada de los conductores", "En el último piso", "En el tablero de la cocina", "Junto al router"], "En la estructura o adyacente, cerca al punto de entrada.", "340-200(2)"],
    ["q4", "l1", "op", "Un cable de comunicaciones cruza un tabique cortafuego. ¿Qué se cuida?", ["Limitar la propagación del fuego", "El color del cable", "La velocidad de datos", "La altura del cruce"], "Se instala de modo que limite la propagación, según la Regla 020-124.", "340-310"]
  ],
  mapa: ["Comunicaciones", "Sección 340: telefonía y datos.", ["340-000"], [
    ["Separación", "exige", "De los cables de energía.", ["340-308"], [["50 mm", "de", "Hasta 300 V.", ["340-308(1)"]], ["Cajas aparte", "y", "Sin mezclar.", ["340-308(3)"]]]],
    ["Protector primario", "un", "En la entrada.", ["340-200"], []],
    ["Cortafuego", "y respeta el", "Paso sellado.", ["340-310"], [["020-124", "según", "Propagación del fuego.", ["020-124"]]]]
  ]]
});
