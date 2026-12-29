/* CNE, Sección 210. Formato en js/base/indice.js */
SECCION("210", {
  lecciones: [
    ["l1", "Grúas y polipastos", "Cómo se alimentan los contactos y desde dónde se desconectan.", [
      { s: "Desconexión desde el piso" },
      "El medio de desconexión abre todas las fases a la vez, se **ve** desde los contactos y se opera desde tierra ([[210-008]]).",
      { s: "Conductores de contacto" },
      { t: [["Longitud", "Sección mínima, conductor sólido"], [["Hasta 18 m", "25 mm²"], ["Más de 18 m", "35 mm², salvo con soporte intermedio"]]] },
      "Regla [[210-010(1)]].",
      { s: "Que nadie los toque" },
      { k: [["6 m", "Altura desde la que los contactos no necesitan protección mecánica", "210-020(2)"]] },
      { s: "Exclusivos" },
      "Los contactos no alimentan equipos ajenos a la grúa ([[210-022]]).",
      { s: "Tierra" },
      "Se enlazan las partes metálicas y los rieles ([[210-024]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Desde dónde debe poder operarse el medio de desconexión de una grúa?", ["Desde tierra o el piso donde opera", "Solo desde la cabina", "Desde el techo", "Desde el medidor"], "Debe ser accesible y operable desde tierra o desde el piso sobre el cual operan los equipos.", "210-008"],
    ["q2", "l1", "op", "Contacto sólido de 15 m. ¿Sección mínima?", ["25 mm²", "10 mm²", "16 mm²", "35 mm²"], "25 mm² si la longitud no excede de 18 m.", "210-010(1)"],
    ["q3", "l1", "op", "¿A qué altura mínima pueden quedar los contactos sin protección mecánica?", ["6 m", "2,5 m", "3 m", "4,5 m"], "No es necesaria si se mantiene una distancia mínima de 6 m al piso o superficie de trabajo.", "210-020(2)"],
    ["q4", "l1", "vf", "De los contactos de la grúa se puede tomar energía para un taladro.", false, "No deben alimentar otros equipos que no sean los esenciales para la operación de la grúa.", "210-022"],
    ["q5", "l1", "vf", "Los rieles de la grúa se enlazan a tierra.", true, "Los rieles deben ser enlazados equipotencialmente a tierra.", "210-024(2)"]
  ],
  mapa: ["Grúas y polipastos", "Sección 210.", ["210-000"], [
    ["Desconexión", "exige una", "Visible y desde el piso.", ["210-008"], []],
    ["Contactos", "define los", "Desnudos y protegidos.", ["210-010"], [["25 o 35 mm²", "de", "Según la longitud.", ["210-010(1)"]], ["6 m", "libres a", "Sin protección mecánica.", ["210-020(2)"]]]],
    ["Enlace a tierra", "y el", "Partes metálicas y rieles.", ["210-024"], []]
  ]]
});
