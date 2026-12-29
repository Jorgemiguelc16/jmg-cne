/* CNE, Sección 220. Formato en js/base/indice.js */
SECCION("220", {
  lecciones: [
    ["l1", "Conectar soldadoras", "Demanda de un grupo de soldadoras, protección y desconexión.", [
      { s: "Una sola soldadora de arco" },
      "El conductor se dimensiona con la corriente primaria nominal por un factor según su **ciclo de carga** ([[220-006(1)]]).",
      { c: "Ciclo de carga es la parte del tiempo que suelda. Al 60 %, suelda 6 minutos de cada 10." },
      { s: "Un grupo de soldadoras de arco" },
      { t: [["Soldadora", "Factor de demanda"], [["Las dos mayores", "100 %"], ["La tercera", "85 %"], ["La cuarta", "70 %"], ["Las demás", "60 %"]]] },
      "Regla [[220-006(2)]]. Se aplica a las corrientes ya corregidas por ciclo de carga.",
      { s: "Protección máxima" },
      { t: [["Tipo", "Respecto a la corriente primaria nominal"], [["De arco, con transformador", "200 %"], ["Por resistencia", "300 %"]]] },
      "Reglas [[220-008(1)]] y [[220-016(1)]].",
      { s: "Desconexión" },
      "Cada soldadora de arco sin desconexión propia lleva una en su alimentación ([[220-010(1)]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "En un grupo de soldadoras de arco, ¿qué factor se aplica a la tercera más grande?", ["85 %", "60 %", "70 %", "100 %"], "100 % a las dos mayores, 85 % a la tercera, 70 % a la cuarta y 60 % al resto.", "220-006(2)"],
    ["q2", "l1", "op", "¿Protección máxima de una soldadora de arco con transformador?", ["200 % de su corriente primaria nominal", "100 % de su corriente primaria nominal", "125 % de su corriente primaria nominal", "400 % de su corriente primaria nominal"], "Valor nominal o ajustado a no más que el 200 %.", "220-008(1)"],
    ["q3", "l1", "op", "¿Y la de una soldadora por resistencia?", ["300 %", "125 %", "200 %", "600 %"], "No más de 300 % de la corriente nominal primaria.", "220-016(1)"],
    ["q4", "l1", "vf", "Toda soldadora de arco necesita un medio de desconexión, propio o en su alimentación.", true, "Se provee en la conexión de cada soldadora que no lo tenga integrado.", "220-010(1)"],
    ["q5", "l1", "op", "¿Qué es el ciclo de carga?", ["La relación entre el tiempo soldando y el tiempo total", "La potencia de la máquina", "La vida útil del electrodo", "La tensión secundaria"], "Relación del tiempo en que la soldadora está cargada al tiempo total de una operación completa.", "220-002"]
  ],
  casos: [{ id: "c1", l: "l1", r: "220-006(2)", gen: () => { const m = mezclar([20, 24, 30, 36, 40, 48, 50]).slice(0, 4).sort((a, b) => b - a), v = m[0] + m[1] + 0.85 * m[2] + 0.7 * m[3]; return { q: `Cuatro soldadoras de arco tienen corrientes, ya corregidas por ciclo de carga, de ${m[2]} A, ${m[0]} A, ${m[3]} A y ${m[1]} A. ¿Capacidad mínima del conductor que las alimenta?`, v, u: "A", pasos: [`Las dos mayores al 100 %: ${m[0]} + ${m[1]} = ${m[0] + m[1]} A`, `Tercera al 85 %: ${num(0.85 * m[2], 2)} A. Cuarta al 70 %: ${num(0.7 * m[3], 2)} A`, `Total: ${num(v, 2)} A`] }; } }],
  mapa: ["Soldadoras", "Sección 220.", ["220-000"], [
    ["De arco", "trata las", "Con transformador o motogenerador.", ["220-006"], [["100, 85, 70, 60 %", "en grupo:", "Factores de demanda.", ["220-006(2)"]], ["200 %", "protegidas al", "Como máximo.", ["220-008(1)"]]]],
    ["Por resistencia", "y las", "De punto o costura.", ["220-014"], [["300 %", "protegidas al", "Como máximo.", ["220-016(1)"]]]],
    ["Ciclo de carga", "depende del", "Tiempo soldando.", ["220-002"], []]
  ]]
});
