/* CNE, Sección 420. Formato en js/base/indice.js */
SECCION("420", {
  lecciones: [
    ["l1", "Tomacorrientes que se activan con una señal", "Qué es un sistema en lazo cerrado y cuándo corta la energía.", [
      { s: "La idea" },
      "El tomacorriente recibe energía solo si el equipo conectado envía una **señal normal** al controlador ([[420-006(1)]]).",
      { c: "Es poco común en el Perú. Conviene conocerlo, pero no es prioritario." },
      { s: "Cuándo se corta" },
      { l: ["Deja de llegar la señal del equipo.", "Hay falla a tierra.", "Hay sobrecorriente."] },
      "Regla [[420-006(2)]].",
      { s: "Si falla el controlador" },
      "Se desenergizan todos sus tomacorrientes ([[420-006(3)]]).",
      { s: "Enchufes" },
      "No deben ser intercambiables con los comunes, salvo que el tomacorriente detecte la inserción ([[420-014]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "En lazo cerrado, ¿cuándo recibe energía el tomacorriente?", ["Cuando el equipo muestra una señal normal", "Siempre", "Solo de noche", "Cuando se abre la caja"], "No se conecta a la fuente si el equipo no muestra primero una operación normal de señal.", "420-006(1)"],
    ["q2", "l1", "cla", "¿Debe cortarse la energía?", { "Sí": ["Falla a tierra", "Sobrecorriente", "Se pierde la señal"], "No": ["Señal normal del equipo"] }, "Las tres condiciones de desconexión están en la Subregla (2).", "420-006(2)"],
    ["q3", "l1", "vf", "Si falla el controlador, los tomacorrientes siguen con energía.", false, "Todos los tomacorrientes asociados deben ser desenergizados.", "420-006(3)"]
  ],
  mapa: ["Lazo cerrado", "Sección 420.", ["420-000"], [
    ["Señal", "depende de una", "Del equipo al controlador.", ["420-006"], [["Sin señal, sin energía", "y", "Se desconecta.", ["420-006(2)"]]]],
    ["Enchufes", "usa", "No intercambiables.", ["420-014"], []]
  ]]
});
