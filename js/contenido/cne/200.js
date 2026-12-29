/* CNE, Sección 200. Formato en js/base/indice.js */
SECCION("200", {
  lecciones: [
    ["l1", "El ascensor en tu proyecto", "Qué va en el pozo, los circuitos del carro y el interruptor.", [
      { s: "El pozo es solo del ascensor" },
      "En el pozo solo van conductores para operar el ascensor, sus señales y los demás usos que nombra la regla ([[200-014(2)]]).",
      { o: "No aproveches el pozo del ascensor como montante para los departamentos." },
      { s: "Circuitos" },
      { l: ["Al menos un circuito solo para el alumbrado y accesorios de **cada carro** ([[200-012(1)]]).", "Aire acondicionado del carro: circuito separado ([[200-012(2)]]).", "Sus protecciones, en el cuarto de máquinas ([[200-012(3)]])."] },
      { s: "Medio de desconexión" },
      { l: ["Se puede **bloquear en abierto** ([[200-034(2)]]).", "Visible desde la entrada del cuarto de máquinas y accesible al personal autorizado ([[200-034(5)]]).", "Si queda a más de **9 m** de la máquina, se agrega otro ([[200-034(6)]])."] },
      { s: "Con grupo electrógeno" },
      "El medio de desconexión corta la fuente normal **y** la de emergencia ([[200-036(2)]]).",
      { s: "Motor" },
      "El conductor se calcula con la Regla 160-106 y la Tabla 27 ([[200-010(3)]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "vf", "Por el pozo del ascensor puede subir el alimentador de los departamentos.", false, "Únicamente se instalan conductores usados para la operación del ascensor y los usos que nombra la regla.", "200-014(2)"],
    ["q2", "l1", "op", "¿Cuántos circuitos como mínimo alimentan el alumbrado de cada carro de pasajeros?", ["Uno, destinado solo a eso", "Ninguno propio", "Dos", "Uno para todos los carros"], "Un circuito derivado como mínimo, destinado únicamente al alumbrado y accesorios de cada carro.", "200-012(1)"],
    ["q3", "l1", "op", "¿Qué debe permitir el medio de desconexión?", ["Bloquearse en la posición abierto", "Cerrarse solo", "Regular la velocidad", "Quedar oculto"], "Debe tener un medio para bloquearlo en la posición abierto.", "200-034(2)"],
    ["q4", "l1", "op", "¿A más de qué distancia de la máquina se exige un interruptor adicional?", ["9 m", "3 m", "15 m", "30 m"], "Si no es visible o está a más de 9 m, se instala un interruptor adicional.", "200-034(6)"],
    ["q5", "l1", "vf", "Con energía de emergencia, el interruptor del ascensor debe cortar también esa fuente.", true, "Debe desconectar tanto la fuente normal como la de emergencia.", "200-036(2)"]
  ],
  mapa: ["Ascensores", "Sección 200: ascensores, montacargas y escaleras.", ["200-000"], [
    ["Pozo", "reserva el", "Solo para el ascensor.", ["200-014(2)"], []],
    ["Circuitos", "pide", "Propios del carro.", ["200-012"], [["Uno por carro", "al menos", "Alumbrado y accesorios.", ["200-012(1)"]]]],
    ["Desconexión", "y una", "En el cuarto de máquinas.", ["200-034"], [["Bloqueable", "que sea", "En posición abierto.", ["200-034(2)"]], ["Máximo 9 m", "a", "O un interruptor adicional.", ["200-034(6)"]]]],
    ["Motor", "calcula el", "Según régimen.", ["200-010"], [["Tabla 27", "con la", "Y la Regla 160-106.", ["200-010(3)"]]]]
  ]]
});
