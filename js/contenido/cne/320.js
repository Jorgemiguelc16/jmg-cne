/* CNE, Sección 320. Formato en js/base/indice.js */
SECCION("320", {
  lecciones: [
    ["l1", "La instalación provisional de obra", "Lo que debe cumplir el tablero y el cableado mientras se construye.", [
      { s: "También es una instalación" },
      "Cubre obra nueva, demolición y usos temporales ([[320-000(1)]]). Puede inspeccionarse **en cualquier momento** ([[320-002]]).",
      { s: "Tablero de obra" },
      { l: ["A prueba de intemperie, o dentro de una construcción que lo sea ([[320-010(2)]]).", "Vertical y sobre una estructura de soporte ([[320-010(3)]]).", "La acometida sobre poste: con llave, solo para autorizados y hasta **100 A** ([[320-008]])."] },
      { s: "Circuitos derivados" },
      { k: [["4 mm²", "Sección mínima de cobre en cables con chaqueta no metálica", "320-014(1)"], ["80 %", "Carga máxima de cada circuito de iluminación", "320-014(4)"]] },
      "Iluminación y fuerza van **separadas** ([[320-014(2)]]).",
      { s: "Tierra" },
      "Se hace igual que en una instalación permanente, con la Sección 060 ([[320-006]]).",
      { o: "La provisional no se interconecta con la definitiva sin autorización especial ([[320-016]])." }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Sección mínima de un circuito derivado de obra con cable de chaqueta no metálica?", ["4 mm²", "1,5 mm²", "2,5 mm²", "6 mm²"], "Conductores de cobre de 4 mm² como mínimo.", "320-014(1)"],
    ["q2", "l1", "vf", "Por ser provisional, la instalación de obra no necesita puesta a tierra.", false, "Todas las conexiones a tierra se realizan conforme a la Sección 060.", "320-006"],
    ["q3", "l1", "cla", "Tablero de obra: ¿cumple?", { "Cumple": ["Vertical, sobre su estructura", "A prueba de intemperie"], "No cumple": ["Tirado sobre el piso", "Luz y fuerza en el mismo circuito"] }, "Reglas 320-010 y 320-014.", "320-010"],
    ["q4", "l1", "op", "La acometida de obra va sobre un poste. ¿Capacidad máxima?", ["100 A", "30 A", "60 A", "200 A"], "No mayor de 100 A, con llave y protegida de la intemperie.", "320-008"],
    ["q5", "l1", "vf", "El circuito provisional puede alimentar el tablero definitivo sin pedir autorización.", false, "No deben interconectarse, salvo autorización especial del ente inspector y del suministrador.", "320-016"],
    ["q6", "l1", "op", "Circuito de iluminación de obra de 15 A. ¿Carga máxima?", ["12 A", "7,5 A", "10 A", "15 A"], "La carga no debe exceder del 80 % de la capacidad del interruptor: 12 A.", "320-014(4)"]
  ],
  mapa: ["Instalación temporal", "Sección 320: obras y eventos.", ["320-000"], [
    ["Tablero de obra", "exige un", "A prueba de intemperie.", ["320-010"], [["Vertical y soportado", "que esté", "Nunca en el piso.", ["320-010(3)"]]]],
    ["Circuitos", "separa los", "Luz y fuerza.", ["320-014"], [["4 mm² mínimo", "de", "Cobre.", ["320-014(1)"]], ["80 %", "cargados al", "En iluminación.", ["320-014(4)"]]]],
    ["Tierra", "mantiene la", "Con la Sección 060.", ["320-006"], []],
    ["Red definitiva", "y no se une a la", "Sin autorización.", ["320-016"], []]
  ]]
});
