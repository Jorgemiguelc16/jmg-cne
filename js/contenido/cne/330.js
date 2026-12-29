/* CNE, Sección 330. Formato en js/base/indice.js */
SECCION("330", {
  lecciones: [
    ["l1", "Muelles y puertos deportivos", "Tomacorrientes para botes y su factor de demanda.", [
      { s: "Tomacorrientes" },
      { l: ["Resistentes a la corrosión y por encima del nivel máximo del agua ([[330-052]]).", "Con interruptor de falla a tierra Clase A en los de 220 V y 15 A ([[330-052(5)]]).", "Cada tomacorriente para bote, con su **propio circuito** ([[330-054]])."] },
      { s: "Demanda" },
      { t: [["Tomacorrientes, de mayor a menor", "Factor"], [["Los 4 primeros", "100 %"], ["Los 4 siguientes", "65 %"], ["Los 5 siguientes", "50 %"], ["Los 16 siguientes", "25 %"]]] },
      "Regla [[330-056(1)]], que continúa con 20, 15 y 10 %.",
      { e: ["Ocho tomacorrientes de 30 A.", ["4 × 30 × 1,00 = 120 A.", "4 × 30 × 0,65 = 78 A.", "Total: 198 A."]] },
      { s: "Grifo en el muelle" },
      "Se aplica la Sección 120, y el nivel del suelo es el nivel más bajo del agua ([[330-064]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "vf", "Dos botes pueden compartir un mismo circuito derivado.", false, "Cada tomacorriente para botes se alimenta con un circuito individual.", "330-054"],
    ["q2", "l1", "op", "¿Qué factor se aplica a los cuatro tomacorrientes mayores?", ["100 %", "50 %", "65 %", "80 %"], "100 % de la suma de los cuatro primeros.", "330-056(1)"],
    ["q3", "l1", "op", "¿Qué protección llevan los tomacorrientes de 220 V, 15 A para botes?", ["Interruptor de falla a tierra Clase A", "Ninguna", "Solo fusible", "Transformador de aislamiento"], "Deben protegerse con interruptores de falla a tierra tipo Clase A.", "330-052(5)"],
    ["q4", "l1", "op", "En un grifo de muelle, ¿qué se toma como nivel del suelo?", ["El nivel más bajo del agua", "El piso del muelle", "El nivel más alto del agua", "La cubierta del bote"], "Corresponde al más bajo de la superficie del agua.", "330-064"]
  ],
  casos: [{ id: "c1", l: "l1", r: "330-056(1)", gen: () => { const n = azar([5, 6, 7, 8]), a = azar([15, 20, 30, 50]), v = 4 * a + (n - 4) * a * 0.65; return { q: `Un muelle tiene ${n} tomacorrientes para botes de ${a} A cada uno. ¿Qué carga se considera para el alimentador?`, v, u: "A", pasos: [`Los 4 primeros al 100 %: 4 × ${a} = ${4 * a} A`, `Los ${n - 4} siguientes al 65 %: ${n - 4} × ${a} × 0,65 = ${num((n - 4) * a * 0.65, 2)} A`, `Total: ${num(v, 2)} A`] }; } }],
  mapa: ["Embarcaderos", "Sección 330.", ["330-000"], [
    ["Tomacorrientes", "cuida los", "Sobre el nivel del agua.", ["330-052"], [["Clase A", "con protección", "Contra falla a tierra.", ["330-052(5)"]], ["Circuito propio", "y", "Uno por bote.", ["330-054"]]]],
    ["Demanda", "calcula la", "Por grupos.", ["330-056"], [["100, 65, 50 %", "con", "De mayor a menor.", ["330-056(1)"]]]]
  ]]
});
