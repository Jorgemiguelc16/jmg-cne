/* CNE, Sección 100. Formato en js/base/indice.js */
SECCION("100", {
  lecciones: [
    ["l1", "Grado IP: leer las dos cifras", "Qué significa IP44, IP55 o IP65 en un tablero o una luminaria.", [
      { s: "Dos cifras, dos amenazas" },
      "La primera cifra habla de **sólidos** y la segunda, de **líquidos** ([[100-100]]).",
      { t: [["1.ª cifra", "Protege de"], [["0", "Sin protección"], ["2", "Objetos mayores de 12 mm"], ["4", "Objetos mayores de 1 mm"], ["5", "Polvo (protegido)"], ["6", "Polvo (hermético)"]]] },
      { t: [["2.ª cifra", "Protege de"], [["0", "Sin protección"], ["1", "Goteo vertical"], ["4", "Salpicaduras en cualquier dirección"], ["5", "Chorros a baja presión"], ["6", "Chorros fuertes"], ["7", "Inmersión a 1 m"]]] },
      "Regla [[100-100]].",
      { e: ["Tablero marcado IP65.", ["6: hermético al polvo.", "5: soporta chorros de agua a baja presión.", "No está pensado para inmersión: haría falta un 7."]] }
    ]],
    ["l2", "Protección en atmósferas explosivas", "Las letras que verás en equipos para grifos, gas o polvo.", [
      { s: "La idea" },
      "Cada método evita que el equipo encienda la atmósfera que lo rodea ([[100-050]]).",
      { t: [["Letra", "Método", "Cómo protege"], [["i", "Intrínsecamente seguro", "Limita la energía"], ["d", "A prueba de llama", "La cubierta soporta la explosión interna"], ["e", "Seguridad incrementada", "Evita calor, arcos y chispas"], ["o", "Sumergido en aceite", "Aísla con aceite"], ["p", "Presurizado", "Un gas a presión impide el ingreso"], ["q", "Lleno de arena", "El relleno apaga el arco"], ["m", "Encapsulado", "Cubre las partes que chispean"]]] },
      { s: "ia y ib" },
      "El tipo **ia** protege después de dos fallas; el **ib**, después de una ([[100-050(2)]], [[100-050(3)]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "En IP65, ¿qué indica el 6?", ["Hermético al polvo", "Soporta inmersión", "Seis años de garantía", "Resiste 6 kA"], "La primera cifra se refiere a sólidos: 6 es hermético al polvo.", "100-100"],
    ["q2", "l1", "rel", "Une la segunda cifra con su protección.", [["1", "Goteo vertical"], ["4", "Salpicaduras en cualquier dirección"], ["5", "Chorros a baja presión"], ["7", "Inmersión a 1 m"]], "La segunda cifra se refiere a líquidos.", "100-100"],
    ["q3", "l1", "vf", "Un equipo IP40 está protegido contra salpicaduras.", false, "La segunda cifra es 0: sin protección contra líquidos.", "100-100"],
    ["q4", "l2", "rel", "Une la letra con el método.", [["d", "A prueba de llama"], ["e", "Seguridad incrementada"], ["p", "Presurizado"], ["m", "Encapsulado"]], "Son las letras de los métodos de protección en atmósferas peligrosas.", "100-050"],
    ["q5", "l2", "op", "¿Cuántas fallas soporta un equipo intrínsecamente seguro tipo ia sin perder su protección?", ["Dos", "Ninguna", "Una", "Cinco"], "El tipo ia debe proteger después de aplicarle dos fallas; el ib, una sola.", "100-050(2)"]
  ],
  mapa: ["Protección de equipos", "Sección 100: atmósferas peligrosas y grado IP.", ["100-000"], [
    ["Grado IP", "clasifica con el", "Contra agentes externos.", ["100-100"], [["1.ª cifra: sólidos", "tiene una", "De 0 a 6.", ["100-100"]], ["2.ª cifra: líquidos", "y una", "De 0 a 8.", ["100-100"]]]],
    ["Métodos Ex", "y define los", "Para atmósferas peligrosas.", ["100-050"], [["d: a prueba de llama", "como", "Soporta la explosión interna.", ["100-050(4)"]], ["i: energía limitada", "o", "Intrínsecamente seguro.", ["100-050(1)"]], ["e: sin arcos", "o", "Seguridad incrementada.", ["100-050(5)"]]]]
  ]]
});
