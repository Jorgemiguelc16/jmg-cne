/* CNE, Sección 360. Formato en js/base/indice.js */
SECCION("360", {
  lecciones: [
    ["l1", "Cable coaxial y antenas", "Separación, tensión máxima y puesta a tierra de la pantalla.", [
      { s: "Cable coaxial" },
      "Conductor central y pantalla externa ([[360-100(1)]]). Puede llevar energía a sus equipos hasta **60 V** ([[360-102]]).",
      { s: "Pantalla a tierra" },
      "Si el cable está expuesto a rayos o a líneas de más de 300 V, su pantalla se pone a tierra en la edificación ([[360-200(1)]]).",
      { k: [["2,5 mm²", "Sección mínima del conductor de puesta a tierra, de cobre", "360-300(3)"]] },
      { s: "Separación" },
      "Al menos **50 mm** de conductores aislados de luz y fuerza de hasta 300 V, salvo canalización metálica u otra excepción ([[360-400(1)]]).",
      "No comparte tubo ni caja con ellos, salvo barrera u otro caso permitido ([[360-400(3)]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Tensión máxima que un coaxial puede llevar a los equipos de televisión por cable?", ["60 V", "12 V", "110 V", "220 V"], "Se permiten bajos niveles de energía mientras la tensión no supere los 60 V.", "360-102"],
    ["q2", "l1", "op", "¿Sección mínima del conductor de tierra de la pantalla?", ["2,5 mm²", "0,5 mm²", "1,5 mm²", "10 mm²"], "De cobre y no menor que 2,5 mm².", "360-300(3)"],
    ["q3", "l1", "op", "¿Separación mínima entre el coaxial y un cable de luz de 220 V?", ["50 mm", "10 mm", "300 mm", "600 mm"], "Por lo menos 50 mm si opera a 300 V o menos a tierra.", "360-400(1)"],
    ["q4", "l1", "vf", "El coaxial puede ir en el mismo tubo que los tomacorrientes, sin barrera.", false, "No se coloca en la misma canalización, salvo barreras u otro caso de la regla.", "360-400(3)"]
  ],
  mapa: ["Televisión y radio", "Sección 360.", ["360-000"], [
    ["Coaxial", "usa cable", "Con pantalla externa.", ["360-100"], [["Hasta 60 V", "con", "Para sus equipos.", ["360-102"]]]],
    ["Puesta a tierra", "exige", "De la pantalla.", ["360-200"], [["2,5 mm²", "con", "Cobre.", ["360-300(3)"]]]],
    ["Separación", "y", "De la energía.", ["360-400"], [["50 mm", "de", "Hasta 300 V.", ["360-400(1)"]]]]
  ]]
});
