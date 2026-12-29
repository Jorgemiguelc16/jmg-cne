/* CNE, Sección 240. Formato en js/base/indice.js */
SECCION("240", {
  lecciones: [
    ["l1", "Sistema de emergencia centralizado", "Batería o grupo electrógeno, transferencia automática y circuitos separados.", [
      { s: "Dos fuentes posibles" },
      { t: [["Fuente", "Condición"], [["Batería recargable con cargador", "Mantiene al menos el 91 % de la tensión, mínimo **30 minutos**"], ["Grupo generador", "Capacidad suficiente y arranque automático"]]] },
      "Regla [[240-202]]. Las baterías de automóvil no se consideran adecuadas ([[240-202(2)]]).",
      { s: "Transferencia" },
      "Un sistema **automático** pasa la carga a emergencia al fallar la red. Solo lo opera personal autorizado ([[240-204(1)]]).",
      { o: "El grupo de reserva debe tener un dispositivo que impida enviar tensión a la red pública ([[240-200]]). Si no, puede electrocutar a quien repara la línea." },
      { s: "Conductores aparte" },
      "Los de emergencia no comparten tubos, cajas ni gabinetes con otros conductores, salvo en la transferencia y en artefactos de dos fuentes ([[240-108(3)]])."
    ]],
    ["l2", "Luces de emergencia y señales de salida", "Dónde se montan los equipos y cuándo se prueban.", [
      { s: "Montaje" },
      { k: [["2 m", "Altura mínima de la parte inferior del equipo, en cuanto sea posible", "240-302"], ["2,5 m", "Altura mínima del tomacorriente que lo alimenta, en cuanto sea posible", "240-304(1)"], ["1,5 m", "Distancia máxima entre el tomacorriente y el equipo", "240-304(1)"]] },
      { s: "Que no quede a oscuras" },
      "La falla de una lámpara no debe dejar en total oscuridad el área ([[240-106(1)]]).",
      { s: "Prueba" },
      { k: [["1 vez al mes", "Frecuencia mínima de prueba, que se indica en las instrucciones", "240-102(1)"]] },
      { s: "Señales de salida" },
      "Su circuito es **exclusivo**, aunque pueden ir en el de la iluminación de emergencia ([[240-400]]).",
      { s: "Caída de tensión" },
      "Hasta las lámparas remotas: máximo **5 %** ([[240-210]])."
    ]],
    ["l3", "Cercos eléctricos", "Alturas, distancias a líneas, puesta a tierra y cartel.", [
      { s: "Primero, otra opción" },
      "El cerco se usa cuando no son viables sistemas que no dan choques, como las barreras infrarrojas ([[240-500]]).",
      { s: "Montaje" },
      { k: [["3 m", "Altura mínima del alambre inferior", "240-504(9)"], ["2,5 m", "Altura mínima si hay una barrera que impida el contacto", "240-504(10)"]] },
      { l: ["El alambre de púas **no** se energiza ([[240-504(2)]]).", "Todo energizador tiene puesta a tierra ([[240-504(3)]]).", "2,5 m entre cercos de fuentes distintas ([[240-504(7)]])."] },
      { s: "Cerca de líneas eléctricas" },
      { t: [["Tensión de la línea", "Distancia horizontal mínima"], [["Hasta 1 000 V", "2 m"], ["Más de 1 000 V", "15 m"]]] },
      "Regla [[240-504(8)]].",
      { s: "Cartel" },
      "Junto a la vía pública: placa de 100 × 200 mm, «CUIDADO – CERCO ELÉCTRICO», letras negras de 2,5 cm sobre amarillo ([[240-506]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Cuánto tiempo mínimo debe sostener la carga la batería de un sistema de emergencia?", ["30 minutos", "10 minutos", "15 minutos", "4 horas"], "El período requerido, pero en ningún caso menos de 30 minutos.", "240-202(1)"],
    ["q2", "l1", "vf", "Una batería de automóvil es adecuada para el sistema de emergencia.", false, "No se considera adecuada, y solo se usa como excepción permitida.", "240-202(2)"],
    ["q3", "l1", "op", "¿Qué debe impedir un grupo generador de reserva?", ["El retorno de tensión a la red pública", "El arranque automático", "El uso de luminarias LED", "La caída de tensión de 1 %"], "Todos deben tener un dispositivo que impida el retorno de tensión a la red de servicio público.", "240-200"],
    ["q4", "l1", "vf", "Los conductores de emergencia pueden ir en el mismo tubo que los tomacorrientes.", false, "Deben mantenerse completamente independientes de los otros conductores.", "240-108(3)"],
    ["q5", "l2", "rel", "Une cada dato con su significado.", [["2 m", "Altura mínima del equipo de emergencia"], ["2,5 m", "Altura mínima de su tomacorriente"], ["1,5 m", "Distancia máxima del tomacorriente al equipo"], ["5 %", "Caída de tensión máxima a lámparas remotas"]], "Reglas 240-302, 240-304 y 240-306.", "240-304"],
    ["q6", "l2", "op", "¿Con qué frecuencia mínima se prueba el sistema de emergencia?", ["Una vez al mes", "Una vez al año", "Cada dos años", "Solo al instalarlo"], "Las instrucciones deben incluir que se pruebe por lo menos una vez al mes.", "240-102(1)"],
    ["q7", "l2", "op", "¿A qué circuito puede conectarse una señal de salida?", ["Al de iluminación de emergencia del área", "Al de tomacorrientes", "Al del aire acondicionado", "Al de cualquier luminaria"], "Su circuito no se usa para otro propósito, pero se permite el de iluminación de emergencia.", "240-400(2)"],
    ["q8", "l3", "op", "¿Altura mínima del alambre inferior de un cerco eléctrico, sin barrera?", ["3 m", "1,8 m", "2 m", "2,5 m"], "Como mínimo 3 m sobre el nivel del piso; 2,5 m si hay una barrera que impida el contacto.", "240-504(9)"],
    ["q9", "l3", "cla", "Cerco eléctrico: ¿cumple o no cumple?", { "Cumple": ["Energizador con puesta a tierra", "Alambre sobre aisladores", "Cartel amarillo con letras negras"], "No cumple": ["Alambre de púas energizado", "Dos energizadores en el mismo cerco"] }, "No se energizan alambres de púas ni se alimenta el cerco desde dos controladores.", "240-504"],
    ["q10", "l3", "op", "Pasa una línea de 10 000 V. ¿Distancia horizontal mínima del cerco?", ["15 m", "2 m", "4 m", "8 m"], "15 m de la proyección en tierra del conductor exterior si la línea tiene más de 1 000 V.", "240-504(8)"]
  ],
  mapa: ["Emergencia y cercos", "Sección 240: que haya luz y salida cuando falla la red.", ["240-000"], [
    ["Fuente de reserva", "necesita una", "Batería o generador.", ["240-202"], [["30 minutos", "por al menos", "Con batería.", ["240-202(1)"]], ["Sin retorno a la red", "y", "Obligatorio en generadores.", ["240-200"]]]],
    ["Transferencia", "con", "Automática.", ["240-204"], [["Personal autorizado", "solo para", "Acceso restringido.", ["240-204(1)"]]]],
    ["Equipos y señales", "alimenta", "Luces y letreros de salida.", ["240-300"], [["Circuito exclusivo", "con", "Para señales de salida.", ["240-400"]], ["Prueba mensual", "y", "Como mínimo.", ["240-102(1)"]]]],
    ["Cerco eléctrico", "y regula el", "Seguridad perimetral.", ["240-500"], [["3 m", "desde", "Altura del alambre inferior.", ["240-504(9)"]], ["Cartel amarillo", "con", "100 × 200 mm.", ["240-506"]]]]
  ]]
});
