/* CNE, Sección 290. Formato en js/base/indice.js */
SECCION("290", {
  lecciones: [
    ["l1", "Distancias alrededor del agua", "Tomacorrientes, transformadores, cables aéreos y bombas.", [
      { s: "Tomacorrientes" },
      { t: [["Distancia al borde interior", "Qué se permite"], [["Menos de 1,5 m", "Ninguno"], ["De 1,5 m a 3 m", "Con interruptor de falla a tierra"]]] },
      "Regla [[290-064]].",
      { o: "La distancia se mide por donde pasaría el cordón, sin atravesar paredes ([[290-064(3)]])." },
      { s: "Transformadores" },
      { k: [["3 m", "Distancia mínima a las paredes interiores, salvo separación permanente", "290-062(1)"]] },
      { s: "Cables aéreos" },
      "Ninguno sobre la piscina ni hasta 3 m de sus bordes, con las excepciones de la regla ([[290-054(2)]]).",
      { s: "Bomba de piscina desarmable" },
      "Tomacorriente fijo a no menos de 1,5 m y no más de 7,5 m ([[290-202(1)]])."
    ]],
    ["l2", "Enlace equipotencial y luces bajo el agua", "Que todo el metal esté al mismo potencial.", [
      { s: "Enlazar todo el metal" },
      "Escaleras, tuberías, fierro de refuerzo y cercos a 1,5 m o menos de la piscina ([[290-058(1)]]).",
      { k: [["16 mm²", "Sección mínima del enlace en piscinas permanentes y excavadas", "290-058(3)"], ["4 conexiones", "Mínimo para enlazar el acero de refuerzo, repartidas en el perímetro", "290-058(2)"]] },
      { c: "En el agua, la piel mojada deja pasar más corriente. Si todo está al mismo potencial, no hay diferencia que empuje la corriente por el cuerpo." },
      { s: "Luces sumergidas" },
      "A no más de **600 mm** de profundidad, salvo aprobación para más, y con tensión de hasta 250 V ([[290-066(1)]]).",
      { s: "Bañera de hidromasajes" },
      "Protegida con interruptor de falla a tierra Clase A ([[290-300]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿A qué distancia mínima de la piscina puede ir un tomacorriente?", ["1,5 m", "0,5 m", "1 m", "3 m"], "No se instalan a menos de 1,5 m; entre 1,5 m y 3 m llevan interruptor de falla a tierra.", "290-064(1)"],
    ["q2", "l1", "cla", "Tomacorriente según su distancia a la piscina.", { "No permitido": ["1 m"], "Con interruptor de falla a tierra": ["2 m", "2,8 m"] }, "Menos de 1,5 m: no. De 1,5 m a 3 m: protegido.", "290-064"],
    ["q3", "l1", "op", "¿Distancia mínima de un transformador sin barrera?", ["3 m", "1 m", "1,5 m", "7,5 m"], "No menos de 3 m de las paredes interiores.", "290-062(1)"],
    ["q4", "l2", "op", "¿Sección mínima del enlace en una piscina permanente?", ["16 mm²", "4 mm²", "6 mm²", "10 mm²"], "Igual o mayor que 16 mm² en piscinas permanentes y excavadas.", "290-058(3)"],
    ["q5", "l2", "vf", "La escalera metálica de la piscina no necesita enlace porque no es eléctrica.", false, "Se enlazan las partes metálicas y el equipo no eléctrico asociado, como escaleras y tuberías.", "290-058(1)"],
    ["q6", "l2", "op", "¿Profundidad máxima de una luminaria sumergible sin aprobación especial?", ["600 mm", "300 mm", "1 m", "2 m"], "No más de 600 mm desde el centro de la lente al nivel normal del agua.", "290-066(1)"]
  ],
  mapa: ["Piscinas y fuentes", "Sección 290: agua y electricidad.", ["290-000"], [
    ["Distancias", "guarda", "Desde la pared interior.", ["290-064"], [["1,5 m", "tomacorriente a", "Como mínimo.", ["290-064(1)"]], ["3 m", "transformador a", "Sin barrera.", ["290-062(1)"]]]],
    ["Enlace", "exige", "Todo metal cercano.", ["290-058"], [["16 mm²", "con", "Cobre.", ["290-058(3)"]]]],
    ["Falla a tierra", "protege contra", "Con interruptor.", ["290-068"], [["Clase A", "del tipo", "En hidromasajes.", ["290-300"]]]],
    ["Luces sumergidas", "y limita las", "En casco moldeado.", ["290-066"], [["600 mm", "hasta", "De profundidad.", ["290-066(1)"]]]]
  ]]
});
