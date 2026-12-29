/* CNE, Sección 400. Formato en js/base/indice.js */
SECCION("400", {
  lecciones: [
    ["l1", "Parques para casas móviles", "Factores de demanda y protección por lote.", [
      { s: "Demanda en vehículos recreacionales" },
      { t: [["Tomacorrientes, de mayor a menor", "Factor"], [["Los 5 primeros", "100 %"], ["Los 10 siguientes", "75 %"], ["Los 10 siguientes", "50 %"], ["El resto", "25 %"]]] },
      "Regla [[400-102(2)]].",
      { e: ["12 lotes con tomacorriente de 30 A.", ["5 × 30 × 1,00 = 150 A.", "7 × 30 × 0,75 = 157,5 A.", "Total: 307,5 A."]] },
      { s: "Demanda en casas móviles" },
      "Con las Reglas de vivienda [[050-200]] y [[050-202]] ([[400-102(1)]]).",
      { s: "Protección por lote" },
      "Cada tomacorriente de vehículo tiene su protección, que no supera la capacidad del tomacorriente, y su desconexión ([[400-106(1)]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Qué factor se aplica a los cinco tomacorrientes mayores?", ["100 %", "25 %", "50 %", "75 %"], "100 % de los primeros cinco.", "400-102(2)"],
    ["q2", "l1", "vf", "Un tomacorriente de 30 A puede protegerse con un interruptor de 50 A.", false, "La protección no debe exceder la capacidad nominal del tomacorriente.", "400-106(1)"],
    ["q3", "l1", "op", "¿Con qué reglas se calcula la demanda de un parque de casas móviles?", ["050-200 y 050-202", "160-106 y 160-108", "150-702 y 150-704", "070-012 y 070-014"], "Se basa en los requerimientos de vivienda de la Sección 050.", "400-102(1)"],
    ["q4", "l1", "op", "La protección de una casa móvil va en el exterior. ¿Qué cubierta necesita?", ["A prueba de intemperie", "De madera", "De malla metálica", "Ninguna"], "Deben estar dentro de una cubierta a prueba de intemperie.", "400-108(2)"]
  ],
  casos: [{ id: "c1", l: "l1", r: "400-102(2)", gen: () => { const n = azar([7, 8, 10, 12, 14, 15]), a = azar([15, 30, 50]), v = 5 * a + (n - 5) * a * 0.75; return { q: `Un parque para vehículos recreacionales tiene ${n} tomacorrientes de ${a} A. ¿Qué carga se considera para el alimentador?`, v, u: "A", pasos: [`Los 5 primeros al 100 %: ${5 * a} A`, `Los ${n - 5} siguientes al 75 %: ${num((n - 5) * a * 0.75, 2)} A`, `Total: ${num(v, 2)} A`] }; } }],
  mapa: ["Casas móviles", "Sección 400: parques y lotes.", ["400-000"], [
    ["Demanda", "calcula la", "Por grupos de tomacorrientes.", ["400-102"], [["100, 75, 50, 25 %", "con", "De mayor a menor.", ["400-102(2)"]]]],
    ["Lote", "y protege cada", "Con su dispositivo.", ["400-106"], [["Desconexión accesible", "con", "En cada lote.", ["400-106(2)"]]]]
  ]]
});
