/* NTP 399.010-1, explicada con palabras propias (derechos de INACAL). Formato en js/base/indice.js */
SECCION("ntp399", {
  lecciones: [
    ["l1", "Colores y formas", "Con el color y la forma entiendes una señal sin leerla.", [
      { figura: "senales" },
      { s: "Qué dice cada color" },
      { t: [["Color", "Significa"], [["Rojo", "Prohibido, o equipo contra incendios"], ["Azul", "Obligación"], ["Amarillo", "Peligro"], ["Verde", "Emergencia: salida, zona segura"]]] },
      "Capítulo [[NTP-5]].",
      { s: "Qué dice cada forma" },
      { t: [["Forma", "Tipo de señal"], [["Círculo rojo con diagonal", "Prohibición"], ["Círculo azul", "Obligación"], ["Triángulo amarillo", "Advertencia"], ["Cuadrado o rectángulo verde", "Evacuación y emergencia"], ["Cuadrado o rectángulo rojo", "Equipo contra incendios"]]] },
      "Capítulo [[NTP-8]].",
      { c: "La de riesgo eléctrico de tus tableros es de advertencia: triángulo amarillo con borde y símbolo negros." }
    ]],
    ["l2", "Tamaño y ubicación", "Cuánto debe medir según desde dónde se lea.", [
      { s: "La fórmula" },
      "El área de la señal, en m², es al menos la distancia al cuadrado entre **2 000**. Vale de 5 a 50 m ([[NTP-13]]).",
      { e: ["Una señal que debe leerse a 10 m.", ["A = 10² / 2 000 = 0,05 m².", "Son 500 cm².", "Un cuadrado de unos 22,4 cm de lado."]] },
      { k: [["125 cm²", "Área mínima para menos de 5 m", "NTP-13"], ["50 lux", "Iluminación mínima sobre la señal", "NTP-10"]] },
      { s: "Si no hay luz suficiente" },
      "Se agrega alumbrado y se usan señales fotoluminiscentes ([[NTP-10]]).",
      { s: "Texto" },
      "El texto no va dentro del símbolo: lo acompaña debajo o al costado ([[NTP-11]]).",
      { s: "Franjas" },
      "Amarillo con negro marca peligro. Rojo con blanco, prohibición o equipo contra incendios ([[NTP-16]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "rel", "Une cada color con su significado.", [["Azul", "Obligación"], ["Amarillo", "Peligro"], ["Verde", "Emergencia"], ["Rojo", "Prohibición"]], "Significado general de los colores de seguridad.", "NTP-5"],
    ["q2", "l1", "op", "¿Cómo es la señal de riesgo eléctrico?", ["Triángulo amarillo con símbolo negro", "Círculo azul", "Cuadrado verde", "Círculo rojo con diagonal"], "Es una señal de advertencia.", "NTP-8"],
    ["q3", "l1", "cla", "Clasifica cada señal.", { "Obligación (azul)": ["Use guantes", "Use casco"], "Prohibición (rojo)": ["No fumar", "No pasar"], "Emergencia (verde)": ["Salida", "Zona segura"] }, "La forma y el color indican el tipo.", "NTP-8"],
    ["q4", "l2", "op", "¿Iluminación mínima en la superficie de la señal?", ["50 lux", "10 lux", "5 lux", "200 lux"], "Como mínimo 50 lux.", "NTP-10"],
    ["q5", "l2", "vf", "El texto de la señal se escribe dentro del símbolo.", false, "Dentro de los símbolos no debe colocarse texto.", "NTP-10"],
    ["q6", "l2", "op", "¿Qué colores lleva la franja que marca una zona de peligro?", ["Amarillo y negro", "Rojo y blanco", "Azul y blanco", "Verde y blanco"], "Amarillo de seguridad y negro de contraste.", "NTP-16"]
  ],
  casos: [
    { id: "c1", l: "l2", r: "NTP-13", gen: () => { const L = azar([6, 8, 10, 12, 15, 20, 25, 30]), v = (L * L) / 2000 * 10000; return { q: `Una señal debe entenderse a ${L} m. ¿Área mínima, en cm²?`, v, u: "cm²", pasos: [`A = ${L}² / 2 000 = ${num((L * L) / 2000, 4)} m²`, `× 10 000 = ${num(v, 0)} cm²`] }; } }
  ],
  mapa: ["Señales de seguridad", "NTP 399.010-1.", ["NTP-5"], [
    ["Color", "se entienden por el", "Dice la intención.", ["NTP-5"], [["Amarillo: peligro", "así,", "Riesgo eléctrico.", ["NTP-5"]], ["Azul: obligación", "y", "Uso de protección.", ["NTP-5"]]]],
    ["Forma", "y por la", "Dice el tipo.", ["NTP-8"], [["Triángulo: advierte", "el", "Con borde negro.", ["NTP-8"]]]],
    ["Tamaño", "tienen un", "Según la distancia.", ["NTP-13"], [["A = L² / 2 000", "con", "De 5 a 50 m.", ["NTP-13"]]]]
  ]]
});
