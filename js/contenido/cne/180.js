/* CNE, Sección 180. Formato en js/base/indice.js */
SECCION("180", {
  lecciones: [
    ["l1", "Letreros luminosos", "Altura, desconexión, carga del circuito y enlace a tierra.", [
      { s: "Ubicación en exteriores" },
      { k: [["2,2 m", "Altura mínima del letrero sobre el suelo, sin protección mecánica", "180-020(1)"]] },
      "Si va más bajo, necesita protección mecánica para que nadie toque sus partes eléctricas ([[180-020(2)]]).",
      { o: "Tampoco debe quedar cerca de líneas aéreas ni estorbar los trabajos en ellas ([[180-020(1)]])." },
      { s: "Carga del circuito" },
      { k: [["80 %", "Carga máxima respecto a la protección del circuito", "180-018"]] },
      { e: ["Circuito de 20 A.", ["80 % de 20 A = 16 A.", "Lámparas y transformadores juntos no deben pasar de 16 A."]] },
      { s: "Desconexión y control" },
      "Todo letrero fijo lleva un medio de desconexión propio ([[180-010]]). El interruptor que controla transformadores debe ser aprobado para eso, o tener al menos **el doble** de su corriente ([[180-014]]).",
      { s: "Tierra" },
      "Las partes metálicas se enlazan a tierra ([[180-024]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿A qué altura mínima va un letrero exterior sin protección mecánica?", ["2,2 m", "1,8 m", "3 m", "5 m"], "Ninguna parte, salvo su soporte, puede estar a menos de 2,2 m sobre el suelo.", "180-020(1)"],
    ["q2", "l1", "op", "Circuito de 15 A para un letrero. ¿Carga máxima?", ["12 A", "7,5 A", "10 A", "15 A"], "80 % de 15 A son 12 A.", "180-018"],
    ["q3", "l1", "op", "El transformador toma 4 A y el interruptor no está aprobado específicamente. ¿Corriente nominal mínima del interruptor?", ["8 A", "4 A", "5 A", "6 A"], "No menor que dos veces la corriente nominal del transformador.", "180-014"],
    ["q4", "l1", "vf", "Un letrero puede ir pegado a una línea aérea si está bien aislado.", false, "Ninguna parte debe estar cerca de líneas aéreas que puedan constituir un peligro.", "180-020(1)"],
    ["q5", "l1", "vf", "Las partes metálicas del letrero se enlazan a tierra.", true, "Se enlazan de acuerdo con la Sección 060, con la excepción de la propia regla.", "180-024"]
  ],
  mapa: ["Avisos luminosos", "Sección 180: letreros y alumbrado de realce.", ["180-000"], [
    ["Ubicación", "cuida la", "Lejos de líneas y personas.", ["180-020"], [["2,2 m", "a más de", "O con protección mecánica.", ["180-020(1)"]]]],
    ["Circuito", "limita el", "Carga del circuito derivado.", ["180-018"], [["80 %", "al", "De la protección.", ["180-018"]]]],
    ["Seguridad", "y da", "Desconexión y tierra.", ["180-024"], [["Doble de corriente", "interruptor con el", "Si no es específico.", ["180-014"]]]]
  ]]
});
