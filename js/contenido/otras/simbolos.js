/* Norma DGE: símbolos gráficos en electricidad (RM 091-2002). Formato en js/base/indice.js */
SECCION("simbolos", {
  lecciones: [
    ["l1", "Planos de luz y tomacorrientes", "Los símbolos que más vas a dibujar.", [
      { s: "Salidas de luz" },
      { g: ["09-93-51", "09-93-52", "09-93-53", "09-93-55", "09-93-56", "09-93-59"] },
      { c: "Truco: círculo **vacío**, el artefacto se ve colgado o adosado. Círculo **lleno**, está empotrado. La barrita al costado es la pared." },
      { s: "Interruptores" },
      { g: ["09-93-30", "09-93-31", "09-93-32", "09-93-33"] },
      "El de tres vías se usa para mandar una luz desde dos lugares. El de cuatro vías se agrega si son tres o más lugares.",
      { s: "Tomacorrientes" },
      { g: ["09-93-13", "09-93-17", "09-93-14", "09-93-19", "09-93-15", "09-93-18"] },
      "Dos rayas: monofásico. Tres rayas: trifásico. T: con tierra. PA: a prueba de agua. Subsección [[DGE-093]]."
    ]],
    ["l2", "Diagrama unifilar", "Leer un tablero en el papel.", [
      { s: "Protección y maniobra" },
      { g: ["07-72-21", "07-72-17", "07-72-22", "07-72-24", "07-75-01", "07-72-18"] },
      { c: "Mira la marca del contacto: una **X** corta fallas, una **raya** solo secciona, raya con círculo secciona y maniobra con carga." },
      "Subsecciones [[DGE-072]] y [[DGE-075]].",
      { s: "Medición, transformación y tierra" },
      { g: ["08-80-22", "06-62-01", "03-31-44", "03-31-46", "03-31-47"] },
      "Subsecciones [[DGE-080]], [[DGE-062]] y [[DGE-031]]."
    ]],
    ["l3", "Conductores y canalizaciones", "Rayitas, puntos y flechas sobre la línea.", [
      { s: "Qué conductor es" },
      { g: ["09-93-01", "09-93-02", "09-93-03"] },
      "Bolita: neutro. Raya en T: protección, el cable de tierra. Las dos juntas: neutro y protección combinados ([[DGE-093]]).",
      { s: "Subidas y bajadas" },
      { g: ["09-93-05", "09-93-06"] },
      { s: "Cajas" },
      { g: ["09-93-08", "09-93-09", "09-93-11"] },
      { s: "En la leyenda" },
      "Si usas letras o números junto a un tomacorriente, detállalos en la leyenda del plano ([[DGE-093]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Qué representa este símbolo? {{09-93-51}}", ["Salida de luz adosada o colgada en techo", "Salida de luz empotrada en techo", "Tomacorriente monofásico", "Caja de derivación"], "Círculo vacío con cuatro trazos: techo, adosada o colgada.", "DGE-093(09-93-51)"],
    ["q2", "l1", "op", "¿Qué representa este símbolo? {{09-93-52}}", ["Salida de luz en pared", "Salida de luz en techo", "Interruptor unipolar", "Conductor neutro"], "La barra lateral indica la pared.", "DGE-093(09-93-52)"],
    ["q3", "l1", "op", "¿Cuál es el tomacorriente con puesta a tierra?", ["{{09-93-17}}", "{{09-93-13}}", "{{09-93-19}}", "{{09-93-14}}"], "Lleva la letra T.", "DGE-093(09-93-17)"],
    ["q4", "l1", "op", "Quieres prender una luz desde dos lugares. ¿Qué símbolo usas en cada uno?", ["{{09-93-32}}", "{{09-93-30}}", "{{09-93-31}}", "{{09-93-33}}"], "Interruptor de tres vías, el de tu conmutación de escalera.", "DGE-093(09-93-32)"],
    ["q5", "l1", "rel", "Une cada símbolo con su nombre.", [["{{09-93-14}}", "Tomacorriente en el piso"], ["{{09-93-19}}", "Tomacorriente a prueba de agua"], ["{{09-93-18}}", "Salida trifásica para cocina"], ["{{09-93-17}}", "Tomacorriente con tierra"]], "Tomacorrientes de la subsección 093.", "DGE-093"],
    ["q6", "l2", "op", "En un unifilar, ¿qué es esto? {{07-72-17}}", ["Interruptor diferencial", "Contactor", "Seccionador", "Fusible"], "Interruptor diferencial o de corriente residual.", "DGE-072(07-72-17)"],
    ["q7", "l2", "op", "¿Cuál es el símbolo del interruptor con función automática?", ["{{07-72-21}}", "{{07-72-22}}", "{{07-72-24}}", "{{07-75-01}}"], "La X es la función de interruptor automático.", "DGE-072(07-72-21)"],
    ["q8", "l2", "rel", "Une cada símbolo con su nombre.", [["{{07-72-22}}", "Seccionador"], ["{{07-72-18}}", "Contactor"], ["{{07-75-01}}", "Fusible"], ["{{08-80-22}}", "Contador de energía"]], "Secciones 7 y 8 de la norma.", "DGE-072"],
    ["q9", "l2", "op", "¿Qué representa este símbolo? {{06-62-01}}", ["Transformador de dos devanados", "Dos lámparas en serie", "Motor trifásico", "Contador de energía"], "Forma 1: un círculo por devanado.", "DGE-062(06-62-01)"],
    ["q10", "l2", "op", "¿Cuál es el símbolo de protección a tierra?", ["{{03-31-46}}", "{{03-31-47}}", "{{03-31-44}}", "{{09-93-01}}"], "La tierra dentro de un círculo indica función de protección.", "DGE-031(03-31-46)"],
    ["q11", "l3", "op", "¿Cuál es el conductor de protección?", ["{{09-93-02}}", "{{09-93-01}}", "{{09-93-03}}", "{{09-93-05}}"], "Raya en T sobre la línea. La bolita es el neutro.", "DGE-093(09-93-02)"],
    ["q12", "l3", "op", "¿Qué indica esta flecha en el plano? {{09-93-05}}", ["La canalización va hacia arriba", "La canalización baja", "Fin del circuito", "Sentido de la corriente"], "La flecha apunta al borde superior de la hoja: sube.", "DGE-093(09-93-05)"]
  ],
  mapa: ["Símbolos DGE", "RM 091-2002-EM/VME.", ["DGE-093"], [
    ["Planos de planta", "dibuja", "Sección 9.", ["DGE-093"], [["Salidas de luz", "las", "Vacío: adosada; lleno: empotrada.", ["DGE-093"]], ["Tomacorrientes", "los", "Dos o tres rayas.", ["DGE-093"]], ["Interruptores S", "y los", "S, S2, S3, S4.", ["DGE-093"]]]],
    ["Unifilares", "y también", "Secciones 6, 7 y 8.", ["DGE-072"], [["X: interrumpe", "con", "Función automática.", ["DGE-072"]], ["Raya: secciona", "o", "Sin carga.", ["DGE-072"]]]],
    ["Líneas", "además de", "Conductores.", ["DGE-093"], [["Bolita: neutro", "donde", "Sobre la línea.", ["DGE-093"]], ["T: protección", "y", "Cable de tierra.", ["DGE-093"]]]]
  ]]
});
