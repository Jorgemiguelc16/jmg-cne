/* CNE, Sección 310. Formato en js/base/indice.js */
SECCION("310", {
  lecciones: [
    ["l1", "Cables de pista en aeropuertos", "Profundidad, separación y contrapeso de tierra.", [
      { s: "Profundidad" },
      { t: [["Lugar", "Mínimo"], [["Zanja en área sin público", "450 mm"], ["Bajo pistas y vías, con protección", "600 mm"]]] },
      "Regla [[310-004(2)]].",
      { s: "Separaciones en circuitos serie de 6,6 A" },
      { l: ["75 mm entre circuitos serie distintos.", "300 mm a cables de baja tensión y control."] },
      "Regla [[310-004(3)]].",
      { s: "Contrapeso de tierra" },
      "Conductor de cobre blando de **10 mm²** o más, tendido **encima** de los cables para protegerlos del rayo y unir los electrodos ([[310-002]], [[310-010]]).",
      { k: [["75 mm", "Altura del contrapeso sobre los cables de la zanja", "310-010(2)"]] }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Para qué sirve el contrapeso de tierra?", ["Interconectar electrodos y proteger los cables del rayo", "Equilibrar las torres", "Sostener las luminarias", "Reducir el consumo"], "Se instala encima del cable de iluminación con esos dos propósitos.", "310-002"],
    ["q2", "l1", "op", "¿Sección mínima del contrapeso?", ["10 mm²", "2,5 mm²", "6 mm²", "25 mm²"], "Cobre blando no menor de 10 mm².", "310-010(1)"],
    ["q3", "l1", "op", "¿Profundidad mínima bajo una pista de aterrizaje, con protección mecánica?", ["600 mm", "200 mm", "300 mm", "450 mm"], "En tubería pesada o canalización en concreto, a 600 mm como mínimo.", "310-004(2)"],
    ["q4", "l1", "vf", "El contrapeso se coloca debajo de los cables.", false, "Se ubica a 75 mm sobre todos los cables de la zanja.", "310-010(2)"]
  ],
  mapa: ["Aeropuertos", "Sección 310: luces de pista.", ["310-000"], [
    ["Cables enterrados", "regula los", "En zanja o canalización.", ["310-004"], [["450 mm", "a", "En zanja.", ["310-004(2)"]], ["600 mm", "o a", "Bajo pistas.", ["310-004(2)"]]]],
    ["Contrapeso de tierra", "con un", "Encima de los cables.", ["310-010"], [["10 mm²", "de", "Cobre blando.", ["310-010(1)"]]]]
  ]]
});
