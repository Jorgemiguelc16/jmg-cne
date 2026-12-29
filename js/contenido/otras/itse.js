/* Manual de Ejecución de ITSE (RJ 016-2018-CENEPRED/J). Formato en js/base/indice.js */
SECCION("itse", {
  lecciones: [
    ["l1", "Revisa el tablero como el inspector", "La lista real de la declaración jurada, regla por regla.", [
      { s: "Tablero por fuera" },
      { l: ["Gabinete metálico o de resina termoplástica, en buen estado ([[ITSE-IE(1)]]).", "Con identificación ([[ITSE-OR(19)]]).", "Directorio de circuitos visible y claro ([[ITSE-OR(20)]]).", "Si es metálico, conectado a tierra ([[ITSE-OR(1)]])."] },
      { s: "Tablero por dentro" },
      { l: ["Un interruptor termomagnético por circuito, y uno general ([[ITSE-IE(3)]]).", "Cada interruptor corresponde a su conductor. Nada de llaves de cuchilla ([[ITSE-IE(2)]]).", "Todos los circuitos con **diferencial** ([[ITSE-OR(4)]]).", "Con mandil ([[ITSE-OR(2)]]).", "Espacios de reserva tapados ([[ITSE-OR(3)]])."] },
      { s: "Alrededor" },
      { k: [["1 m", "Espacio libre frente al tablero", "ITSE-OR(21)"]] },
      "Con iluminación general y de emergencia en la zona ([[ITSE-OR(22)]]).",
      { c: "Usa esta lección como lista antes de entregar una obra. Son los motivos típicos de observación." }
    ]],
    ["l2", "Tierra, cables y cajas", "El certificado de 25 ohmios y lo que se revisa en el local.", [
      { s: "Certificado de puesta a tierra" },
      { k: [["25 Ω", "Valor máximo de la medición", "ITSE-OR(5)"], ["1 año", "Vigencia del certificado", "ITSE-OR(5)"]] },
      "Lo firma un ingeniero electricista o mecánico electricista, colegiado y habilitado ([[ITSE-OR(5)]]).",
      { s: "Qué va a tierra" },
      { l: ["Enchufes con espiga de tierra y tomacorrientes conectados ([[ITSE-OR(6)]]).", "Carcasas de motores, grupos y aire acondicionado ([[ITSE-OR(7)]]).", "Techos y anuncios metálicos con equipo eléctrico, si están al alcance ([[ITSE-OR(8)]])."] },
      { s: "Cables y cajas" },
      { l: ["En tubo o canaleta de PVC ([[ITSE-OR(9)]]).", "Cajas de paso con tapa ([[ITSE-OR(10)]]).", "Sin cable mellizo en instalaciones fijas ([[ITSE-IE(4)]]).", "Sin tomacorrientes sobrecargados con extensiones ([[ITSE-IE(5)]])."] }
    ]],
    ["l3", "El día de la inspección", "Quién va, qué debes tener listo y qué se corrige rápido.", [
      { s: "Tú puedes ser parte" },
      "En riesgo alto y muy alto, el local debe tener un **técnico electricista calificado** que abra tableros y apoye ([[ITSE-1.2.14]]).",
      { s: "Quién inspecciona lo eléctrico" },
      "En riesgo alto y muy alto, un ingeniero electricista, mecánico electricista o electrónico ([[ITSE-1.2.13]]).",
      { s: "Pruebas" },
      "La verificación es ocular. Se pueden pedir pruebas en el sitio, como las luces de emergencia ([[ITSE-1.2.15]]).",
      { s: "Plano de tableros" },
      "Ubicación de tableros y pozos, unifilares y cuadro de cargas, firmado por ingeniero ([[ITSE-REQ(c)]]).",
      { s: "Fallas que se consideran leves" },
      { l: ["Empalmes fuera de caja de pase.", "Equipos que faltan conectar a tierra.", "Tablero sin identificar o directorio desactualizado.", "Alguna luz de emergencia apagada, si hay otras operativas."] },
      "Son ejemplos de observaciones subsanables ([[ITSE-OBS]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Cuántos circuitos van en cada interruptor termomagnético?", ["Uno", "Dos", "Los que alcance", "Hasta tres"], "Un circuito eléctrico por cada interruptor termomagnético.", "ITSE-IE(3)"],
    ["q2", "l1", "op", "¿Espacio libre mínimo frente al tablero?", ["1 m", "0,50 m", "0,80 m", "2 m"], "No menor a un metro.", "ITSE-OR(21)"],
    ["q3", "l1", "cla", "¿Pasa la inspección?", { "Pasa": ["Tablero con mandil", "Reservas tapadas", "Directorio visible"], "Observado": ["Llave de cuchilla", "Circuito sin diferencial", "Tablero metálico sin tierra"] }, "Es la lista del formato de declaración jurada.", "ITSE-OR"],
    ["q4", "l1", "vf", "Basta con un diferencial para los tomacorrientes; el alumbrado puede ir sin él.", false, "Todos los circuitos eléctricos tienen protección diferencial.", "ITSE-OR(4)"],
    ["q5", "l2", "op", "¿Valor máximo del pozo a tierra en el certificado?", ["25 Ω", "5 Ω", "50 Ω", "100 Ω"], "Medida menor o igual a 25 ohmios.", "ITSE-OR(5)"],
    ["q6", "l2", "op", "¿Cada cuánto se renueva el certificado de medición de tierra?", ["Cada año", "Cada seis meses", "Cada dos años", "Cada cinco años"], "Período de vigencia anual.", "ITSE-OR(5)"],
    ["q7", "l2", "vf", "Se puede usar cable mellizo en una instalación fija de tomacorrientes.", false, "No se utilizan conductores flexibles tipo mellizo en instalaciones permanentes.", "ITSE-IE(4)"],
    ["q8", "l3", "op", "En riesgo alto, ¿quién abre el tablero durante la inspección?", ["El técnico electricista del local", "El inspector solo", "La distribuidora", "Nadie"], "El administrado dispone de personal técnico electricista calificado.", "ITSE-1.2.14"],
    ["q9", "l3", "op", "¿Quién firma el plano de tableros y unifilares?", ["Ingeniero electricista o mecánico electricista habilitado", "El dueño", "El arquitecto", "Cualquier técnico"], "Firmado por ingeniero electricista o mecánico electricista, colegiado y habilitado.", "ITSE-REQ(c)"]
  ],
  mapa: ["Manual ITSE", "Lo que mira el inspector.", ["ITSE-OR"], [
    ["Tablero", "revisa el", "Por fuera y por dentro.", ["ITSE-IE"], [["Un interruptor por circuito", "con", "Y uno general.", ["ITSE-IE(3)"]], ["Diferencial en todos", "con", "RM 175-2008.", ["ITSE-OR(4)"]], ["Directorio y mandil", "y con", "Identificado y cubierto.", ["ITSE-OR(2)"]]]],
    ["Puesta a tierra", "comprueba la", "Con certificado.", ["ITSE-OR(5)"], [["25 Ω y anual", "de", "Firmado por ingeniero.", ["ITSE-OR(5)"]]]],
    ["Cables", "y mira los", "Protegidos.", ["ITSE-OR(9)"], [["En tubo, sin mellizo", "van", "Con cajas tapadas.", ["ITSE-IE(4)"]]]]
  ]]
});
