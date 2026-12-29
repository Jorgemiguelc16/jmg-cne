/* CNE, Sección 110. Formato en js/base/indice.js */
SECCION("110", {
  lecciones: [
    ["l1", "Reconocer un lugar peligroso", "Gases, polvos y fibras: las tres clases y sus zonas o divisiones.", [
      { s: "Tres clases" },
      { t: [["Clase", "Qué hay", "Ejemplo"], [["I", "Gases inflamables", "Grifo, planta de gas"], ["II", "Polvos combustibles o conductivos", "Molino de harina"], ["III", "Fibras o pelusa inflamables", "Textil de algodón"]]] },
      "Regla [[110-004]]. Los ejemplos son orientativos.",
      { s: "Clase I: tres zonas" },
      { l: ["**Zona 0**: la atmósfera explosiva está siempre o por largos periodos.", "**Zona 1**: es probable en operación normal.", "**Zona 2**: es improbable, y si ocurre dura poco."] },
      "Regla [[110-006]].",
      { s: "Clases II y III: dos divisiones" },
      "En la División 1 el peligro es parte del trabajo normal; en la 2, es ocasional o de almacenamiento ([[110-008]], [[110-010]])."
    ]],
    ["l2", "Qué se puede instalar", "Primero sacar el equipo; si no se puede, usar equipo aprobado y sellos.", [
      { s: "La mejor protección es no estar" },
      "No se usa equipo eléctrico en un lugar peligroso si no es **esencial** ([[110-056(1)]]). Los tableros van fuera, en lo posible ([[110-056(2)]]).",
      { s: "Equipo aprobado para ese gas" },
      "Debe estar aprobado para la clase de lugar y para el gas o polvo presente ([[110-050(1)]]). Se marca con **Ex**, el método, el grupo y la temperatura ([[110-052(1)]]).",
      { s: "Temperatura" },
      "La superficie del equipo no debe superar la temperatura de ignición del gas ([[110-054]]).",
      { s: "Sellos" },
      "En Zona 1, las tuberías que entran a cubiertas con aparatos que producen arcos llevan sello a no más de **450 mm** ([[110-108(1)]]).",
      { c: "El sello evita que una explosión dentro de una caja viaje por el tubo hasta la siguiente." }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "rel", "Une cada clase con lo que contiene.", [["Clase I", "Gases inflamables"], ["Clase II", "Polvos combustibles"], ["Clase III", "Fibras o pelusa inflamables"]], "Clasificación según la naturaleza del peligro.", "110-004"],
    ["q2", "l1", "ord", "Ordena las zonas de la más a la menos peligrosa.", ["Zona 0", "Zona 1", "Zona 2", "Lugar no peligroso"], "Se dividen según la frecuencia y duración de la atmósfera explosiva.", "110-006"],
    ["q3", "l1", "op", "Es improbable que se forme atmósfera explosiva y, si ocurre, dura poco. ¿Qué zona es?", ["Zona 2", "Zona 0", "Zona 1", "División 1"], "Así se define la Zona 2 de la Clase I.", "110-006"],
    ["q4", "l2", "op", "¿Qué se hace primero con un tablero que estaría en un lugar peligroso?", ["Ubicarlo fuera, en lo posible", "Pintarlo de rojo", "Conectarlo dos veces a tierra", "Cambiarlo por uno de PVC"], "En lo posible, los tableros se ubican donde no existan condiciones peligrosas.", "110-056(2)"],
    ["q5", "l2", "vf", "Basta con que el equipo sea «antiexplosivo»; no importa el gas presente.", false, "También debe ser aprobado para el gas, vapor, neblina o polvo que esté presente.", "110-050(1)"],
    ["q6", "l2", "op", "En Zona 1, ¿a qué distancia máxima va el sello de una cubierta que puede producir arcos?", ["450 mm", "100 mm", "1 m", "3 m"], "Tan cerca como sea posible y a no más de 450 mm de la cubierta.", "110-108(1)"]
  ],
  mapa: ["Lugares peligrosos", "Sección 110: donde una chispa puede causar una explosión.", ["110-000"], [
    ["Clase I: gases", "son de", "Tres zonas.", ["110-006"], [["Zona 0", "siempre:", "Permanente.", ["110-006"]], ["Zona 1", "probable:", "En operación normal.", ["110-006"]], ["Zona 2", "improbable:", "Por poco tiempo.", ["110-006"]]]],
    ["Clase II: polvos", "de", "Dos divisiones.", ["110-008"], []],
    ["Clase III: fibras", "o de", "Dos divisiones.", ["110-010"], []],
    ["Equipo", "y limitan el", "Solo el esencial.", ["110-056"], [["Aprobado para el gas", "que esté", "Y con marcado Ex.", ["110-050(1)"]], ["Sellos", "con", "En tuberías y cables.", ["110-108"]]]]
  ]]
});
