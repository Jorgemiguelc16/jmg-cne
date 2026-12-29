/* CNE, Sección 380. Formato en js/base/indice.js */
SECCION("380", {
  lecciones: [
    ["l1", "Instalaciones en túneles", "Cables sobre el piso, conexión a tierra cada 300 m y cubiertas adecuadas.", [
      { s: "Alcance" },
      "Equipos de más de 600 V, portátiles o móviles ([[380-000(1)]]).",
      { s: "Cables" },
      "Por encima del piso del túnel y resguardados ([[380-000(3)]]).",
      { o: "La RM 175-2008 cambió esta Subregla: ahora los cables deben ser, además, no propagadores del incendio y con baja emisión de humos ([[RM175-380-000(3)]])." },
      { s: "Conexión a tierra" },
      { k: [["300 m", "Intervalo máximo para enlazar equipos con tuberías metálicas y rieles", "380-006(1)"]] },
      { s: "Ventilación" },
      "El flujo de aire debe poder **invertirse** ([[380-012]]).",
      { s: "Cubiertas" },
      "A prueba de goteo, de intemperie o sumergibles, según el ambiente ([[380-016]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Cada cuánto, como máximo, se enlazan los equipos a las tuberías y rieles del túnel?", ["300 m", "15 m", "50 m", "1 000 m"], "En la entrada y a intervalos no mayores de 300 m.", "380-006(1)"],
    ["q2", "l1", "op", "¿Qué debe poder hacer el control de ventilación?", ["Invertir el flujo de aire", "Apagarse solo de noche", "Enfriar los cables", "Medir la temperatura"], "Los controles se disponen de manera que la circulación pueda invertirse.", "380-012"],
    ["q3", "l1", "vf", "Los cables pueden ir sobre el piso del túnel, sin protección.", false, "Deben situarse por encima del piso y resguardados de daños físicos.", "380-000(3)"],
    ["q4", "l1", "op", "¿Qué agregó la RM 175-2008 a los cables en túneles?", ["Que no propaguen el incendio y emitan poco humo", "Que sean de aluminio", "Que sean de color rojo", "Que vayan enterrados"], "Exige cables no propagadores del incendio, con emisión de humos y opacidad reducida.", "RM175-380-000(3)"]
  ],
  mapa: ["Túneles", "Sección 380.", ["380-000"], [
    ["Cables", "resguarda los", "Sobre el piso.", ["380-000(3)"], [["Poco humo", "con", "Por la RM 175-2008.", ["RM175-380-000(3)"]]]],
    ["Tierra", "enlaza a", "Tuberías y rieles.", ["380-006"], [["Cada 300 m", "a lo más", "Y en la entrada.", ["380-006(1)"]]]],
    ["Ventilación", "y controla la", "Reversible.", ["380-012"], []]
  ]]
});
