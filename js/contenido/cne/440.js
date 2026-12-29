/* CNE, Sección 440. Formato en js/base/indice.js */
SECCION("440", {
  lecciones: [
    ["l1", "Cargador de vehículo eléctrico", "Circuito propio, carga continua y ventilación.", [
      { s: "Circuito derivado" },
      { k: [["20 A", "Desde esta capacidad, el cargador lleva circuito independiente", "440-300"], ["60 A", "Desde esta capacidad, lleva medio de desconexión propio", "440-304(1)"]] },
      { s: "Es carga continua" },
      "Para dimensionar el circuito se considera **continua** ([[440-302]]), según la Regla [[050-104]].",
      { c: "Un auto carga por horas. Es la situación que más calienta un circuito, así que no conviene ajustarlo al límite." },
      { s: "Desconexión" },
      "A la vista del cargador, accesible y con traba en abierto ([[440-304(2)]]).",
      { s: "Ventilación en interiores" },
      "Si el equipo la requiere, la carga se detiene cuando falla la ventilación ([[440-400(2)]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "Un cargador de 32 A, ¿puede compartir circuito con los tomacorrientes del garaje?", ["No, necesita un circuito independiente", "Sí, siempre", "Sí, si es de noche", "Sí, con cable de 2,5 mm²"], "Desde 20 A se alimenta con un circuito que no sirva a otras cargas, salvo su ventilación.", "440-300"],
    ["q2", "l1", "vf", "La carga del vehículo se considera continua.", true, "La carga total del circuito se considera continua para la Regla 050-104.", "440-302"],
    ["q3", "l1", "op", "Si el cargador requiere ventilación y esta falla, ¿qué ocurre?", ["El cargador se desconecta", "Carga más lento", "Suena una alarma y sigue", "Nada"], "El equipo de carga debe desconectarse si se interrumpe la alimentación de la ventilación.", "440-400(2)"],
    ["q4", "l1", "op", "¿Cómo debe ser el medio de desconexión de un cargador de 60 A?", ["A la vista, accesible y con traba en abierto", "Oculto y sin traba", "En otro piso", "Dentro del vehículo"], "Requisitos de la Subregla (2).", "440-304(2)"]
  ],
  mapa: ["Vehículos eléctricos", "Sección 440.", ["440-000"], [
    ["Circuito", "exige un", "Independiente desde 20 A.", ["440-300"], [["Carga continua", "como", "Para la Regla 050-104.", ["440-302"]]]],
    ["Desconexión", "una", "Propia desde 60 A.", ["440-304"], [["A la vista", "ubicada", "Y con traba.", ["440-304(2)"]]]],
    ["Ventilación", "y a veces", "Enlazada al cargador.", ["440-400"], []]
  ]]
});
