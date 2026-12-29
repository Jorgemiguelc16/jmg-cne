/* CNE, Sección 070. Formato en js/base/indice.js */
SECCION("070", {
  lecciones: [
    ["l1", "Reglas para cualquier conductor", "Tipo correcto, empalmes accesibles y conductores en paralelo.", [
      { s: "El conductor correcto para el lugar" },
      "Se elige con la Tabla 19 según humedad, corrosión, temperatura, disipación y protección mecánica ([[070-100]]).",
      { s: "Empalmes" },
      { l: ["Mecánica y eléctricamente seguros ([[070-112(1)]]).", "Cubiertos con aislamiento **equivalente** al del conductor ([[070-112(2)]]).", "Siempre **accesibles** ([[070-112(3)]]).", "Las puntas sin uso también se aíslan ([[070-114]])."] },
      { s: "Terminales" },
      "Que no queden hilos sueltos. Por encima de 6 mm² se usan terminales ([[070-116(2)]]).",
      { s: "Conductores en paralelo" },
      { k: [["50 mm²", "Sección mínima para poner conductores de fuerza en paralelo", "070-108(1)"]] },
      "Deben ser iguales: misma sección, aislamiento, longitud y terminales, y sin empalmes ([[070-108(1)]]).",
      { c: "Si uno es más corto, toma más corriente que el otro y se calienta. Por eso se exige que sean gemelos." }
    ]],
    ["l2", "Tuberías: lo que vale para todas", "Circuito completo, sin empalmes, máximo cuatro curvas y tubería antes que cable.", [
      { s: "Todo el circuito junto" },
      "En tubería metálica, **todos** los conductores del circuito van en la misma canalización ([[070-904(1)]]).",
      { c: "Si separas fase y neutro en tubos de acero distintos, el campo magnético calienta el tubo." },
      { s: "Dentro del tubo no se empalma" },
      "No hay uniones ni empalmes dentro de las canalizaciones, salvo bandejas y los otros casos de la regla ([[070-910]]). Los empalmes van en cajas.",
      { s: "Curvas" },
      { k: [["4", "Máximo de curvas de 90° entre cajas", "070-942"], ["6 veces", "Radio de curvatura mínimo respecto al diámetro interno", "070-922"]] },
      { e: ["Un tramo con dos curvas en losa, una para bajar al tablero y dos para rodear una viga.", ["2 + 1 + 2 = 5 curvas de 90°.", "Supera 4: agrega una caja de paso intermedia."]] },
      { s: "Orden de trabajo" },
      { l: ["Primero se instala la canalización **completa**; después se pasan los conductores ([[070-938(1)]]).", "Se quitan filos y rebabas ([[070-920]]).", "Se tapan las tuberías de reserva ([[070-940]])."] }
    ]],
    ["l3", "PVC rígido y tubería corrugada", "Dónde se permiten, sus límites de temperatura y la separación de soportes.", [
      { s: "PVC rígido" },
      "Se permite visible o empotrado, sobre o bajo piso ([[070-1100(1)]]). **No** en lugares peligrosos de la Sección 110 ([[070-1102(1)]]).",
      { s: "Tubería no metálica corrugada" },
      "Se permite empotrada en paredes, en concreto o enterrada ([[070-1502(1)]]). **No** en lugares expuestos, peligrosos ni cerrados con aislamiento térmico ([[070-1502(2)]]).",
      { o: "Corrugado a la vista no cumple. Si va expuesto, cambia a un método permitido." },
      { s: "Temperatura" },
      { k: [["75 °C", "Temperatura que no debe superar el PVC rígido", "070-1104(1)"], ["1 m", "Separación máxima entre soportes del corrugado", "070-1504"]] },
      { s: "Soportes del PVC rígido" },
      { t: [["Diámetro nominal", "Separación máxima"], [["15, 20 y 25 mm", "750 mm"], ["35 y 40 mm", "1,2 m"], ["50 mm", "1,5 m"], ["65 y 80 mm", "1,8 m"]]] },
      "Regla [[070-1114(1)]].",
      { s: "La tierra va aparte" },
      "Como el PVC no conduce, se pasa un conductor de enlace separado ([[070-1516]])."
    ]],
    ["l4", "Cajas de salida y cantidad de puntos por circuito", "La regla de las 12 salidas, el 80 % y los 150 mm de reserva.", [
      { s: "Una caja en cada punto" },
      "En cada salida, interruptor, tomacorriente o unión de tuberías va una caja ([[070-3002(1)]]), con tapa ([[070-3002(3)]]).",
      { s: "Cuántas salidas por circuito" },
      { k: [["12", "Salidas como máximo en un circuito derivado de 2 conductores", "070-3000(1)"], ["1 A", "Consumo mínimo que se considera por salida", "070-3000(2)"], ["80 %", "Carga máxima respecto al interruptor si conoces la carga y pasas de 12 salidas", "070-3000(3)"]] },
      { e: ["Alumbrado LED con 18 luminarias de 0,1 A y un interruptor de 16 A.", ["La carga es conocida: 18 × 0,1 = 1,8 A.", "80 % de 16 A = 12,8 A.", "1,8 A es menor que 12,8 A: se permite pasar de 12 salidas."]] },
      { s: "Reserva de conductor" },
      "En cada caja quedan por lo menos **150 mm** de conductor libre ([[070-3002(4)]]).",
      { s: "Que se puedan abrir" },
      "Las uniones en cajas deben ser accesibles, con 900 mm de espacio vertical ([[070-3016]]). Las aberturas sin uso se cierran ([[070-3026]]).",
      { o: "No uses la caja del interruptor o del tablero como caja de paso ([[070-3034(1)]])." }
    ]],
    ["l5", "Enterrado y en bandeja", "Profundidad, protección y distancias entre bandejas.", [
      { s: "Bajo tierra" },
      "La profundidad mínima sale de la Tabla 53 ([[070-012(1)]]). Con protección mecánica en la zanja puede bajar **150 mm** ([[070-012(2)]]).",
      { l: ["Cables paralelos, sin cruzarse, con 75 mm de tierra o arena cernida arriba y abajo ([[070-012(4)]]).", "Marcado visible que indique ruta y profundidad ([[070-012(11)]]).", "Sin rocas grandes ni desmonte en el relleno ([[070-012(10)]])."] },
      { s: "Bandejas" },
      { t: [["Distancia", "Mínimo"], [["Vertical entre bandejas", "150 mm (300 mm con cables de 50 mm o más de diámetro)"], ["Hacia el techo", "300 mm"], ["Horizontal entre bandejas o a la pared", "600 mm"]]] },
      "Regla [[070-2202(7)]].",
      { s: "Bandeja a tierra" },
      "Una bandeja metálica se enlaza cada 15 m como máximo, si no está empernada a la estructura metálica del edificio ([[070-2210]]).",
      { s: "Cerca de pararrayos" },
      "El alambrado se mantiene a **2 m** de los conductores del pararrayos, en lo posible ([[070-016]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "Un empalme quedó dentro de una pared tarrajeada, sin caja. ¿Qué incumple?", ["Debe ser accesible", "Debe ser de aluminio", "Debe medir 1 m", "Nada, si tiene cinta"], "Todas las uniones o empalmes de conductores y cables deben ser accesibles.", "070-112(3)"],
    ["q2", "l1", "op", "¿Desde qué sección se permite poner en paralelo conductores de fuerza?", ["50 mm²", "10 mm²", "25 mm²", "120 mm²"], "Se permite con secciones iguales o mayores de 50 mm², si son iguales entre sí.", "070-108(1)"],
    ["q3", "l1", "cla", "Dos conductores en paralelo: ¿qué se exige y qué no?", { "Se exige": ["Misma longitud", "Misma sección", "Mismo tipo de aislamiento", "Sin empalmes"], "No se exige": ["Que sean flexibles", "Que sean del mismo color que el neutro"] }, "Deben tener la misma sección, aislamiento, longitud y terminales, y estar libres de empalmes.", "070-108(1)"],
    ["q4", "l1", "op", "¿Desde qué sección se necesita un terminal en el extremo del conductor?", ["Mayor de 6 mm²", "Mayor de 1,5 mm²", "Mayor de 16 mm²", "Mayor de 50 mm²"], "Los extremos de conductores con secciones mayores de 6 mm² deben contar con terminales.", "070-116(2)"],
    ["q5", "l2", "op", "¿Cuántas curvas de 90° se permiten como máximo entre dos cajas?", ["Cuatro", "Dos", "Tres", "Seis"], "No se permite más de cuatro curvas de 90° entre cajas o puntos de derivación.", "070-942"],
    ["q6", "l2", "vf", "Si el cable no alcanza, se puede empalmar dentro del tubo con buena cinta aislante.", false, "No deben existir uniones o empalmes al interior de las canalizaciones, salvo excepciones como las bandejas.", "070-910"],
    ["q7", "l2", "ord", "Ordena el trabajo con tuberías.", ["Instalar la canalización completa", "Retirar filos y rebabas", "Pasar los conductores", "Empalmar en las cajas"], "La canalización se instala completa antes de introducir los conductores.", "070-938(1)"],
    ["q8", "l2", "vf", "La fase y el neutro de un circuito pueden ir en tubos metálicos separados.", false, "Todos los conductores de un circuito deben ir en la misma canalización metálica.", "070-904(1)"],
    ["q9", "l3", "cla", "Tubería no metálica corrugada: ¿dónde se permite?", { "Permitido": ["Empotrada en pared", "Empotrada en concreto", "Directamente enterrada"], "No permitido": ["A la vista en un pasadizo", "En un lugar peligroso"] }, "Se permite empotrada o enterrada. No en lugares expuestos ni peligrosos.", "070-1502"],
    ["q10", "l3", "op", "PVC rígido de 20 mm: ¿separación máxima entre soportes?", ["750 mm", "1,2 m", "1,5 m", "2 m"], "Para conductos de 15, 20 y 25 mm la separación máxima es de 750 mm.", "070-1114(1)"],
    ["q11", "l3", "op", "¿Por qué se pasa un conductor de enlace dentro del tubo de PVC?", ["Porque el tubo no da continuidad a tierra", "Para darle rigidez", "Para guiar los cables", "Para reducir la caída de tensión"], "En tubería no metálica debe instalarse un conductor separado para cumplir con el enlace equipotencial.", "070-1516"],
    ["q12", "l4", "op", "¿Cuántas salidas admite como máximo un circuito derivado de 2 conductores, si no conoces la carga?", ["12", "8", "10", "20"], "No debe haber más de 12 salidas, salvo lo que permitan otras reglas.", "070-3000(1)"],
    ["q13", "l4", "op", "Con carga conocida puedes pasar de 12 salidas. ¿Con qué límite?", ["80 % de la capacidad del interruptor", "100 % de la capacidad del interruptor", "50 % de la capacidad del cable", "Sin límite"], "La corriente total no debe exceder el 80 % de la capacidad nominal del dispositivo de sobrecorriente.", "070-3000(3)"],
    ["q14", "l4", "op", "¿Cuánto conductor libre se deja en cada caja?", ["150 mm", "50 mm", "300 mm", "500 mm"], "Se deja por lo menos 150 mm para empalmes o conexiones.", "070-3002(4)"],
    ["q15", "l5", "op", "La zanja lleva una losa de protección. ¿Cuánto puede reducirse la profundidad mínima?", ["150 mm", "50 mm", "300 mm", "La mitad"], "Puede reducirse en 150 mm si se provee protección mecánica adecuada.", "070-012(2)"],
    ["q16", "l5", "op", "¿Qué distancia mínima se deja desde la bandeja hasta el techo?", ["300 mm", "100 mm", "150 mm", "600 mm"], "300 mm en sentido vertical desde la parte superior de la bandeja hacia los techos.", "070-2202(7)"],
    ["q17", "l5", "op", "¿Cada cuánto se enlaza a tierra una bandeja metálica que no está empernada a la estructura metálica?", ["Cada 15 m como máximo", "Cada 30 m", "Solo en un extremo", "Cada 50 m"], "Debe enlazarse a intervalos que no excedan los 15 m.", "070-2210(2)"]
  ],
  casos: [
    { id: "c1", l: "l4", r: "070-3000(3)", gen: () => { const a = azar([10, 16, 20, 25, 32]); return { q: `Un circuito con más de 12 salidas de carga conocida tiene un interruptor de ${a} A. ¿Cuál es la corriente máxima permitida para el circuito?`, v: a * 0.8, u: "A", pasos: ["Se permite pasar de 12 salidas si no excede el 80 % del dispositivo", `${a} × 0,80 = ${num(a * 0.8, 1)} A`] }; } },
    { id: "c2", l: "l2", r: "070-922(1)", gen: () => { const d = azar([15, 20, 25, 35, 40]); return { q: `Una tubería tiene ${d} mm de diámetro interno. ¿Cuál es su radio de curvatura interior mínimo, sin conductores con cubierta de plomo?`, v: 6 * d, u: "mm", pasos: ["Radio interior mínimo = 6 × diámetro interno", `6 × ${d} = ${6 * d} mm`] }; } }
  ],
  mapa: ["Alambrado", "Sección 070: cómo se instalan los conductores hasta 1 000 V.", ["070-000"], [
    ["Conductores", "empieza por los", "Adecuados al lugar.", ["070-100"], [["Empalme accesible", "con", "Y aislado como el conductor.", ["070-112"]], ["Paralelo: 50 mm²", "en", "Iguales en todo.", ["070-108(1)"]]]],
    ["Canalización", "los protege con", "Completa antes de cablear.", ["070-938"], [["4 curvas máximo", "con", "De 90°, entre cajas.", ["070-942"]], ["Sin empalmes", "y", "Dentro del tubo no.", ["070-910"]]]],
    ["PVC", "puede ser de", "Rígido o corrugado.", ["070-1100"], [["Hasta 75 °C", "soporta", "En condiciones normales.", ["070-1104(1)"]], ["Con cable de tierra", "siempre", "El PVC no da continuidad.", ["070-1516"]]]],
    ["Cajas", "llega a", "Una por salida o unión.", ["070-3002"], [["12 salidas", "hasta", "O más si la carga es conocida.", ["070-3000"]], ["150 mm libres", "con", "Para empalmar.", ["070-3002(4)"]]]],
    ["Bandeja y zanja", "o va por", "Con distancias propias.", ["070-2202"], [["Tabla 53", "enterrado según", "Profundidad mínima.", ["070-012(1)"]]]]
  ]]
});
