/* CNE, Sección 260. Formato en js/base/indice.js */
SECCION("260", {
  lecciones: [
    ["l1", "Rayos X y tomografía", "Un equipo que pide mucha corriente por muy poco tiempo.", [
      { s: "Dos regímenes" },
      { t: [["Régimen", "Duración"], [["Momentáneo", "Hasta 20 segundos"], ["Tiempo largo", "5 minutos o más"]]] },
      "Regla [[260-002]].",
      { s: "Dimensionar conductores y protección" },
      "Se toma como mínimo ([[260-016(1)]]):",
      { l: ["La corriente del régimen de tiempo largo, o", "El **50 %** de la corriente máxima del régimen momentáneo."] },
      { e: ["Equipo con 80 A momentáneos y 12 A en tiempo largo.", ["50 % de 80 A = 40 A.", "40 A es mayor que 12 A: se usa 40 A, el valor más exigente."]] },
      { c: "La regla nombra ambos valores. Usar el mayor es lo prudente, y es lo que exige para el medio de desconexión." },
      { s: "Desconexión" },
      "Con capacidad para el mayor de los dos valores, y accesible desde el control de radiación ([[260-008]]).",
      { o: "Esta Sección no trata la protección contra la radiación ([[260-000(2)]])." }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Hasta cuánto dura el régimen momentáneo?", ["20 segundos", "5 segundos", "1 minuto", "5 minutos"], "Períodos de operación de no más de 20 segundos.", "260-002"],
    ["q2", "l1", "op", "Para el régimen momentáneo, ¿qué porcentaje de la corriente máxima se considera?", ["50 %", "80 %", "100 %", "125 %"], "El 50 % de la corriente máxima correspondiente al régimen momentáneo.", "260-016(1)"],
    ["q3", "l1", "vf", "Cumplir la Sección 260 garantiza la protección contra la radiación.", false, "Ningún punto debe considerarse como salvaguarda contra la radiación.", "260-000(2)"],
    ["q4", "l1", "op", "¿Dónde debe quedar el medio de desconexión?", ["Accesible desde el control de radiación", "En el sótano", "Dentro del equipo", "En la caja de medidor"], "En una ubicación fácilmente accesible desde el control de radiación.", "260-008(2)"],
    ["q5", "l1", "vf", "Un equipo móvil de rayos X puede conectarse con cordón para uso exigente.", true, "Se permiten conexiones temporales adecuadas con cordón o cable para uso exigente.", "260-006(2)"]
  ],
  casos: [{ id: "c1", l: "l1", r: "260-008(1)", gen: () => { const m = azar([60, 80, 100, 120, 150]), t = azar([8, 10, 15, 20]), v = Math.max(m / 2, t); return { q: `Un equipo de rayos X requiere ${m} kVA en régimen momentáneo y ${t} kVA en tiempo largo. ¿Capacidad mínima del medio de desconexión?`, v, u: "kVA", pasos: [`50 % del momentáneo: ${m / 2} kVA`, `100 % del tiempo largo: ${t} kVA`, `Se toma el mayor: ${num(v, 1)} kVA`] }; } }],
  mapa: ["Diagnóstico por imágenes", "Sección 260: rayos X y tomografía.", ["260-000"], [
    ["Régimen momentáneo", "distingue el", "Hasta 20 segundos.", ["260-002"], [["50 %", "al", "De la corriente máxima.", ["260-016(1)"]]]],
    ["Régimen largo", "del", "5 minutos o más.", ["260-002"], [["100 %", "al", "De su corriente.", ["260-016(1)"]]]],
    ["Desconexión", "con", "Accesible desde el control.", ["260-008"], []]
  ]]
});
