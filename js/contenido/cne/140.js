/* CNE, Sección 140. Formato en js/base/indice.js */
SECCION("140", {
  lecciones: [
    ["l1", "Áreas del hospital y tomacorrientes", "Cuidado básico, intermedio e intensivo, y por qué hay tomacorrientes rojos.", [
      { s: "Según el contacto con el paciente" },
      { t: [["Área", "Contacto con equipo eléctrico"], [["Cuidado básico", "No es frecuente"], ["Cuidados intermedios", "Frecuente o normal"], ["Cuidados intensivos", "Contacto **cardíaco** frecuente, o sala de anestesia"]]] },
      "Regla [[140-002]].",
      { s: "Circuitos en cuidado básico" },
      { k: [["4 mm²", "Sección mínima de los circuitos derivados, de cobre", "140-102(2)"], ["300 mm", "Altura mínima del tomacorriente donde la limpieza salpica las paredes", "140-106(2)"]] },
      { s: "Tomacorrientes" },
      { l: ["De 15 A y 20 A: tipo aprobado para hospitales ([[140-106(6)]]).", "**Rojos**: solo los del sistema eléctrico esencial ([[140-106(7)]]).", "Junto a un lavatorio: con interruptor de falla a tierra Clase A ([[140-106(4)]])."] }
    ]],
    ["l2", "Sistema esencial y sistema aislado", "Qué debe volver en 10 segundos y qué es un sistema sin tierra directa.", [
      { s: "Derivaciones" },
      { t: [["Derivación", "Energía restaurada en"], [["Vital", "10 segundos"], ["Vital retardada", "2 minutos"]]] },
      "Regla [[140-002]]. Ambas van con transferencia **automática** ([[140-304(4)]]).",
      { k: [["24 horas", "Combustible almacenado para operar a plena carga", "140-306(3)"]] },
      { s: "Alambrado aparte" },
      "El sistema esencial no comparte canalizaciones ni cajas con otros circuitos, salvo en la conmutación y en lámparas de dos fuentes ([[140-302(3)]]).",
      { s: "Sistema aislado" },
      "No se conecta directamente a tierra y un monitor vigila su aislamiento ([[140-204]]).",
      { c: "Así, una primera falla a tierra no apaga el equipo en plena cirugía: suena una alarma y se corrige después." }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Qué indica un tomacorriente rojo en un hospital?", ["Que es del sistema eléctrico esencial", "Que es de 380 V", "Que está fuera de servicio", "Que es solo para limpieza"], "Todos los del sistema esencial son rojos y ningún otro debe tener ese color.", "140-106(7)"],
    ["q2", "l1", "op", "¿Sección mínima de los circuitos derivados en cuidado básico?", ["4 mm²", "1,5 mm²", "2,5 mm²", "6 mm²"], "Conductores de cobre con sección mínima de 4 mm².", "140-102(2)"],
    ["q3", "l1", "op", "¿Qué distingue a un área de cuidados intensivos?", ["El contacto cardíaco frecuente con equipo eléctrico", "El número de camas", "La altura del techo", "Tener aire acondicionado"], "Es una sala de anestesia o un área donde es frecuente el contacto cardíaco.", "140-002"],
    ["q4", "l2", "rel", "Une cada dato con su significado.", [["10 segundos", "Restauración de la derivación vital"], ["2 minutos", "Restauración de la derivación vital retardada"], ["24 horas", "Combustible a plena carga"]], "Definiciones de 140-002 y Regla 140-306.", "140-306"],
    ["q5", "l2", "vf", "La derivación vital puede conectarse solo con transferencia manual.", false, "Las derivaciones vital y vital retardada se conectan con interruptores de transferencia automática.", "140-304(4)"],
    ["q6", "l2", "op", "¿Qué vigila el monitor de un sistema aislado?", ["El aislamiento respecto a tierra", "La temperatura del paciente", "El consumo mensual", "La iluminación"], "Supervisa la impedancia a tierra del sistema y de las cargas conectadas.", "140-204(5)"]
  ],
  mapa: ["Hospitales", "Sección 140: electricidad junto al paciente.", ["140-000"], [
    ["Áreas de atención", "clasifica las", "Según el contacto.", ["140-002"], [["4 mm² mínimo", "con", "Circuitos de cobre.", ["140-102(2)"]], ["Tomacorriente rojo", "y", "Sistema esencial.", ["140-106(7)"]]]],
    ["Sistema esencial", "exige un", "Cargas que no pueden parar.", ["140-302"], [["Vital: 10 s", "con derivación", "Transferencia automática.", ["140-304(4)"]], ["24 h de combustible", "y", "A plena carga.", ["140-306(3)"]]]],
    ["Sistema aislado", "permite un", "Sin tierra directa.", ["140-204"], [["Monitor", "con", "Vigila el aislamiento.", ["140-204(5)"]]]]
  ]]
});
