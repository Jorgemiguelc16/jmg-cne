/* CNE, Sección 160. Formato en js/base/indice.js */
SECCION("160", {
  lecciones: [
    ["l1", "El cable del motor: 125 %", "Cómo se dimensiona el conductor de uno o de varios motores.", [
      { s: "Un solo motor" },
      { k: [["125 %", "De la corriente a plena carga, para un motor de servicio continuo", "160-106(1)"]] },
      { e: ["Bomba con corriente a plena carga de 16 A, servicio continuo.", ["1,25 × 16 = 20 A.", "El conductor debe tener una capacidad corregida de 20 A o más."]] },
      { c: "Usa la corriente de **placa**. Las Tablas 44 y 45 sirven como guía cuando todavía no tienes el motor." },
      { s: "Varios motores" },
      "Todos de servicio continuo: 125 % del **mayor**, más el 100 % de los demás ([[160-108(1)]]).",
      { e: ["Motores de 28 A, 10 A y 6 A que trabajan a la vez.", ["1,25 × 28 = 35 A.", "35 + 10 + 6 = 51 A."]] },
      { s: "Servicio no continuo" },
      "Se usa el porcentaje de la Tabla 27, según el régimen ([[160-106(2)]]).",
      { s: "Si no funcionan todos a la vez" },
      "Con enclavamiento, se calcula con los que sí funcionan al mismo tiempo ([[160-108(2)]])."
    ]],
    ["l2", "Dos protecciones distintas", "Cortocircuito y sobrecarga no son lo mismo: cada una tiene su dispositivo y su porcentaje.", [
      { s: "Por qué dos" },
      { c: "Al arrancar, el motor toma varias veces su corriente nominal por unos segundos. El interruptor debe dejar pasar ese arranque; el relé térmico cuida al motor el resto del tiempo." },
      { t: [["Protección", "Contra qué", "Dispositivo típico"], [["Sobrecorriente", "Cortocircuito", "Interruptor o fusible"], ["Sobrecarga", "Trabajar forzado", "Relé térmico"]]] },
      { s: "Interruptor: Tabla 29" },
      { t: [["Motor", "Interruptor de tiempo límite", "Fusible con retardo"], [["Monofásico", "250 %", "175 %"], ["Jaula de ardilla, a plena tensión", "250 %", "175 %"], ["Estrella-delta o autotransformador", "200 %", "175 %"], ["Rotor bobinado", "150 %", "150 %"]]] },
      "Es un **máximo**, no un valor obligatorio ([[160-200]]). Siempre se permite un mínimo de 15 A.",
      { s: "Relé térmico" },
      { k: [["125 %", "Disparo máximo si la placa marca factor de servicio 1,15 o más", "160-306(1)"], ["115 %", "Disparo máximo en los demás casos", "160-306(1)"]] },
      { o: "El interruptor de un motor puede ser mayor que la capacidad del cable: aquí el cable lo cuida el relé térmico." }
    ]],
    ["l3", "Control y desconexión", "Arrancador, medio de desconexión y qué pasa cuando vuelve la luz.", [
      { s: "Arrancador" },
      "Cada motor tiene un arrancador o controlador, con capacidad no menor que la potencia del motor ([[160-500(1)]]). La Subregla (3) trae las excepciones.",
      { s: "Medio de desconexión" },
      "Se exige para el circuito derivado, para el arrancador y para el motor. Uno solo puede cumplir varias funciones ([[160-600]]).",
      { k: [["115 %", "Corriente nominal mínima del interruptor automático usado como desconexión", "160-602(1)"]] },
      { s: "Que no arranque solo" },
      "Si el rearranque automático puede ser peligroso, el control debe proteger contra **tensión baja** ([[160-400]]). Lo mismo tras una sobrecarga ([[160-312]]).",
      { c: "Con un contactor y pulsadores de marcha y parada, al volver la tensión el motor se queda parado hasta que alguien lo ponga en marcha." },
      { s: "Partes vivas y ventilación" },
      { l: ["Partes vivas de 50 V o más: protegidas del contacto ([[160-012]]).", "Motores de más de 1 HP: ambiente de hasta 40 °C ([[160-016(1)]])."] }
    ]],
    ["l4", "Generadores", "Desconexión y protección básica.", [
      { s: "Desconexión" },
      "El generador lleva un interruptor que lo separe por completo del circuito. Se exceptúa si su motor primo se detiene fácilmente **y** no opera en paralelo con otra fuente ([[160-900]]).",
      { s: "Protección" },
      "Los generadores de tensión constante se protegen contra sobrecorriente ([[160-902(1)]]).",
      { o: "Un grupo de reserva debe impedir el retorno de tensión a la red pública ([[240-200]])." }
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "Un motor de servicio continuo toma 20 A a plena carga. ¿Capacidad mínima del conductor?", ["25 A", "20 A", "23 A", "50 A"], "El conductor debe tener una capacidad no menor que el 125 % de la corriente nominal: 1,25 × 20 = 25 A.", "160-106(1)"],
    ["q2", "l1", "ord", "Ordena el cálculo del conductor para varios motores de servicio continuo.", ["Identificar el motor de mayor corriente", "Multiplicar su corriente por 1,25", "Sumar la corriente de los demás motores", "Elegir un conductor con esa capacidad o más"], "125 % del motor mayor más la corriente a plena carga de todos los otros.", "160-108(1)"],
    ["q3", "l1", "vf", "Para tres motores continuos se aplica el 125 % a cada uno.", false, "El 125 % se aplica solo al mayor; los demás se suman al 100 %.", "160-108(1)"],
    ["q4", "l2", "rel", "Une cada caso con su límite.", [["Conductor de motor continuo", "125 % como mínimo"], ["Interruptor de tiempo límite, jaula de ardilla a plena tensión", "250 % como máximo"], ["Relé térmico sin factor de servicio marcado", "115 % como máximo"], ["Fusible con retardo, motor monofásico", "175 % como máximo"]], "Conductor: 160-106. Dispositivo de sobrecorriente: Tabla 29. Sobrecarga: 160-306.", "160-200"],
    ["q5", "l2", "op", "La placa marca factor de servicio 1,15. ¿Disparo máximo del relé térmico?", ["125 %", "100 %", "115 %", "250 %"], "125 % si el factor de servicio marcado es de 1,15 o mayor.", "160-306(1)"],
    ["q6", "l2", "cla", "¿Quién protege de qué?", { "Protección contra sobrecarga": ["Relé térmico", "Motor forzado por un rodamiento trabado"], "Protección contra sobrecorriente": ["Fusible del circuito derivado", "Cortocircuito en el cable del motor"] }, "El Código las trata por separado: 160-200 para sobrecorriente y 160-300 para sobrecarga.", "160-300"],
    ["q7", "l2", "vf", "Aunque la Tabla 29 dé un valor menor, se permite un dispositivo de 15 A.", true, "Se permite una capacidad nominal o ajuste mínimo de 15 A, aun si excede la Tabla 29.", "160-200"],
    ["q8", "l3", "op", "Una sierra se queda sin energía. ¿Qué evita que arranque sola al volver la luz?", ["La protección contra tensión baja", "El relé térmico", "El fusible", "El conductor de protección"], "Se exige protección contra tensión baja cuando el rearranque automático pueda crear un peligro.", "160-400"],
    ["q9", "l3", "op", "¿Corriente nominal mínima de un interruptor automático usado como medio de desconexión de un motor?", ["115 % de la corriente a plena carga", "100 % de la corriente a plena carga", "175 % de la corriente a plena carga", "300 % de la corriente a plena carga"], "Debe tener una corriente nominal no menor que el 115 % de la corriente a plena carga.", "160-602(1)"],
    ["q10", "l3", "vf", "Un solo medio de desconexión puede servir para el circuito derivado y para el arrancador.", true, "Se permite un medio de desconexión único para más de una de las funciones.", "160-600(2)"],
    ["q11", "l4", "op", "Un generador trabaja en paralelo con otra fuente. ¿Puede omitirse su interruptor?", ["No", "Sí, siempre", "Sí, si es de menos de 10 kW", "Sí, si es diésel"], "La excepción exige que no opere en paralelo y que su motor primo se pueda parar fácilmente.", "160-900"]
  ],
  casos: [
    { id: "c1", l: "l1", r: "160-106(1)", gen: () => { const i = azar([5.8, 9.3, 13.4, 17, 26, 33, 42]); return { q: `Un motor trifásico de servicio continuo toma ${num(i, 1)} A a plena carga. ¿Capacidad mínima del conductor?`, v: i * 1.25, u: "A", pasos: ["Servicio continuo: 125 % de la corriente a plena carga", `1,25 × ${num(i, 1)} = ${num(i * 1.25, 2)} A`] }; } },
    { id: "c2", l: "l1", r: "160-108(1)", gen: () => { const m = mezclar([4, 6, 8, 12, 16, 20, 28, 36]).slice(0, 3).sort((a, b) => b - a); const v = m[0] * 1.25 + m[1] + m[2]; return { q: `Tres motores de servicio continuo toman ${m[1]} A, ${m[0]} A y ${m[2]} A y funcionan a la vez. ¿Capacidad mínima del conductor que los alimenta?`, v, u: "A", pasos: [`El mayor es ${m[0]} A: 1,25 × ${m[0]} = ${num(m[0] * 1.25, 2)} A`, `Se suman los demás: ${num(m[0] * 1.25, 2)} + ${m[1]} + ${m[2]} = ${num(v, 2)} A`] }; } },
    { id: "c3", l: "l2", r: "160-306(1)", gen: () => { const i = azar([5, 8, 10, 12, 16, 20, 24]), fs = azar([1, 1.15]), p = fs >= 1.15 ? 1.25 : 1.15; return { q: `Un motor de ${i} A tiene marcado un factor de servicio de ${num(fs, 2)}. ¿Cuál es el ajuste máximo del relé térmico?`, v: i * p, u: "A", pasos: [`Factor de servicio ${num(fs, 2)}: corresponde ${num(p * 100, 0)} %`, `${num(p, 2)} × ${i} = ${num(i * p, 2)} A`] }; } }
  ],
  mapa: ["Motores y generadores", "Sección 160: conductor, protección, control y desconexión.", ["160-000"], [
    ["Conductor", "dimensiona el", "Según la corriente a plena carga.", ["160-106"], [["125 %", "al", "Servicio continuo.", ["160-106(1)"]], ["Mayor + los demás", "en grupo:", "125 % del mayor más el resto.", ["160-108(1)"]]]],
    ["Sobrecorriente", "protege contra", "Cortocircuito.", ["160-200"], [["Tabla 29", "con la", "Porcentajes máximos.", ["160-200"]]]],
    ["Sobrecarga", "protege contra", "Motor forzado.", ["160-300"], [["115 % o 125 %", "a", "Según el factor de servicio.", ["160-306(1)"]]]],
    ["Control", "exige", "Arrancador para cada motor.", ["160-500"], [["Tensión baja", "con", "Para que no arranque solo.", ["160-400"]]]],
    ["Desconexión", "y una", "Para circuito, arrancador y motor.", ["160-600"], [["115 %", "de", "Si es interruptor automático.", ["160-602(1)"]]]]
  ]]
});
