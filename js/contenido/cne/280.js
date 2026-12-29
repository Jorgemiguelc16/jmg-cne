/* CNE, Sección 280. Formato en js/base/indice.js */
SECCION("280", {
  lecciones: [
    ["l1", "Ferias y parques de diversiones", "Alturas de cables, enlace a tierra y tableros con llave.", [
      { s: "Altura de los conductores aéreos" },
      { t: [["Cruce sobre", "Altura mínima"], [["Calles y caminos", "5,5 m"], ["Áreas con vehículos", "5,0 m"], ["Áreas de peatones", "4,0 m"]]] },
      "Regla [[280-100(3)]].",
      { s: "Enlace a tierra" },
      "Todo metal expuesto se enlaza: juegos, boleterías, cajas y motores. Si el conductor va separado, es de cobre flexible aislado de **16 mm²** o más ([[280-202(1)]]).",
      { s: "Desconexión y llave" },
      { l: ["Cada juego y cada puesto tiene su interruptor ([[280-304(1)]]).", "Las cubiertas al alcance del público van cerradas con llave ([[280-304(2)]])."] },
      { s: "Cordones" },
      "Del tipo para uso extra pesado, protegidos contra daños ([[280-400]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "rel", "Une el lugar con la altura mínima del cable aéreo.", [["Cruce de calle", "5,5 m"], ["Área con vehículos", "5,0 m"], ["Área de peatones", "4,0 m"]], "Separación vertical del piso acabado.", "280-100(3)"],
    ["q2", "l1", "op", "¿Sección mínima del conductor de enlace separado de un juego mecánico?", ["16 mm²", "4 mm²", "6 mm²", "10 mm²"], "Cobre flexible aislado, con sección no menor de 16 mm².", "280-202(1)"],
    ["q3", "l1", "vf", "Varios juegos mecánicos pueden depender de un único interruptor.", false, "Todos los juegos y concesionarios deben estar provistos con su medio de desconexión.", "280-304(1)"],
    ["q4", "l1", "op", "El tablero está al alcance del público. ¿Qué debe tener?", ["Cierre con llave", "Un cartel de oferta", "Una cortina", "Una luz verde"], "Deben estar permanentemente cerrados con llave cuando sean accesibles a personas no autorizadas.", "280-304(2)"],
    ["q5", "l1", "vf", "Las luces decorativas de un juego se pueden colgar de la estructura de otro.", false, "No deben instalarse sobre la estructura de soporte de otro aparato.", "280-100(2)"]
  ],
  mapa: ["Parques de diversiones", "Sección 280.", ["280-000"], [
    ["Cables aéreos", "regula los", "Con altura mínima.", ["280-100"], [["4,0 m en peatones", "desde", "5,5 m en calles.", ["280-100(3)"]]]],
    ["Enlace a tierra", "exige", "Todo metal expuesto.", ["280-202"], [["16 mm²", "con", "Si es conductor separado.", ["280-202(1)"]]]],
    ["Tableros", "y cierra los", "Con llave.", ["280-304"], [["Uno por juego", "con", "Interruptor propio.", ["280-304(1)"]]]]
  ]]
});
