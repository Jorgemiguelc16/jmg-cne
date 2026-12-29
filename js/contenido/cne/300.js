/* CNE, Sección 300. Formato en js/base/indice.js */
SECCION("300", {
  lecciones: [
    ["l1", "Casas y módulos prefabricados", "Dos tipos de estructura y cómo se conectan a la red.", [
      { s: "Dos tipos" },
      { t: [["Tipo", "Característica", "Reglas"], [["Reubicable", "Se traslada en su chasis, sin cimentación permanente", "300-100 a 300-170"], ["No reubicable", "Va sobre cimentación permanente", "300-200 a 300-204"]]] },
      "Regla [[300-000]].",
      { s: "Conexión de una casa móvil" },
      "Directa a un suministro aéreo o subterráneo, salvo excepción ([[300-102(2)]]).",
      { s: "Protección principal" },
      { k: [["30 A", "Capacidad mínima de la protección principal de una casa móvil", "300-110(1)"]] },
      "Se calcula con la Sección 050 ([[300-110(1)]]).",
      { s: "Si se alimenta con cordón" },
      "Con neutro y conductor de enlace separados, y largo de al menos **7,5 m** ([[300-108(1)]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "cla", "¿Qué tipo de estructura es?", { "Reubicable": ["Casa móvil sobre su chasis", "Oficina móvil sin cimentación"], "No reubicable": ["Casa prefabricada sobre cimentación permanente"] }, "La diferencia está en la cimentación permanente.", "300-000"],
    ["q2", "l1", "op", "¿Cómo se conecta normalmente una casa móvil?", ["Directo a un suministro aéreo o subterráneo", "Con un enchufe doméstico", "Con batería", "Desde el vecino"], "La conexión con cordón solo se permite como excepción.", "300-102(2)"],
    ["q3", "l1", "op", "¿Capacidad mínima de la protección principal de una casa móvil?", ["30 A", "15 A", "20 A", "60 A"], "Según la Sección 050, y en ningún caso menor que 30 A.", "300-110(1)"],
    ["q4", "l1", "vf", "En el cordón de alimentación, el neutro puede servir también de conductor de enlace.", false, "El conductor identificado debe estar separado del conductor de enlace equipotencial.", "300-108(1)"],
    ["q5", "l1", "op", "¿Longitud mínima del cordón de alimentación?", ["7,5 m", "1,5 m", "3 m", "15 m"], "No menor de 7,5 m.", "300-108(1)"]
  ],
  mapa: ["Prefabricadas", "Sección 300.", ["300-000"], [
    ["Reubicables", "separa las", "Sobre chasis.", ["300-100"], [["Suministro directo", "con", "Aéreo o subterráneo.", ["300-102(2)"]], ["30 A mínimo", "y", "Protección principal.", ["300-110(1)"]]]],
    ["No reubicables", "de las", "Con cimentación.", ["300-000(2)"], []]
  ]]
});
