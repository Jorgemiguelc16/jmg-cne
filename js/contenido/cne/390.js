/* CNE, Sección 390. Formato en js/base/indice.js */
SECCION("390", {
  lecciones: [
    ["l1", "Fibra óptica junto a la energía", "Tres tipos de cable y con quién puede compartir tubo cada uno.", [
      { s: "Tres tipos" },
      { t: [["Tipo", "Qué tiene"], [["No conductivo", "Ningún elemento metálico"], ["Conductivo", "Metal que no transporta corriente"], ["Híbrido", "Fibra y conductores con corriente"]]] },
      "Regla [[390-102]].",
      { s: "¿Puede ir con los cables de energía?" },
      { l: ["**No conductivo**: no, salvo que esté asociado a esos circuitos, de hasta 750 V, y otros casos ([[390-200(1)]]).", "**Conductivo**: nunca con luz, fuerza o Clase 1 ([[390-202(2)]]). Sí con Clase 2 y comunicaciones ([[390-202(1)]]).", "**Híbrido**: se instala como el cable eléctrico que contiene ([[390-204(2)]])."] },
      { s: "Metal a tierra" },
      "Los elementos metálicos del cable conductivo se conectan a tierra ([[390-202(4)]]).",
      { c: "La fibra no conduce electricidad, pero la armadura del cable sí." }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "rel", "Une cada tipo con su contenido.", [["No conductivo", "Sin metal"], ["Conductivo", "Con refuerzo metálico sin corriente"], ["Híbrido", "Con conductores que llevan corriente"]], "Los tres tipos de cable de fibra óptica.", "390-102"],
    ["q2", "l1", "vf", "Un cable de fibra con armadura metálica puede ir en el tubo de los alimentadores.", false, "Los conductivos no ocupan la misma canalización que iluminación, fuerza o Clase 1.", "390-202(2)"],
    ["q3", "l1", "op", "¿Cómo se instala un cable híbrido?", ["Según las reglas de sus conductores eléctricos", "Como cable de datos", "Siempre al aire", "Solo enterrado"], "Se clasifica como cable eléctrico según el circuito de sus conductores.", "390-204(2)"],
    ["q4", "l1", "op", "¿Qué se hace con la armadura de un cable conductivo?", ["Conectarla a tierra", "Cortarla en cada caja", "Dejarla flotante", "Conectarla al neutro"], "Los elementos que no transportan corriente se conectan a tierra según la Sección 060.", "390-202(4)"]
  ],
  mapa: ["Fibra óptica", "Sección 390.", ["390-000"], [
    ["No conductivo", "puede ser", "Sin metal.", ["390-200"], [["Con energía asociada", "va", "Hasta 750 V.", ["390-200(1)"]]]],
    ["Conductivo", "o", "Con metal.", ["390-202"], [["Nunca con fuerza", "y", "En el mismo tubo.", ["390-202(2)"]], ["A tierra", "su metal va", "Sección 060.", ["390-202(4)"]]]],
    ["Híbrido", "o", "Fibra y conductores.", ["390-204"], []]
  ]]
});
