/* A.120 del Reglamento Nacional de Edificaciones. Formato en js/base/indice.js */
SECCION("a120", {
  lecciones: [
    ["l1", "Alturas que cambian tu plano", "Interruptores, timbres, tomacorrientes y botoneras al alcance de todos.", [
      { s: "Alcance de una persona en silla de ruedas" },
      { k: [["0,40 a 1,20 m", "Alcance de frente", "A120-10(a)"], ["0,25 a 1,35 m", "Alcance de costado", "A120-10(b)"]] },
      { s: "Lo eléctrico" },
      { t: [["Elemento", "Altura"], [["Interruptores y timbres de llamada, zonas de atención", "Máximo 1,35 m [[A120-11(d)]]"], ["Tomacorrientes e interruptores, habitación accesible de hotel", "0,40 a 1,20 m [[A120-27(d)]]"], ["Botoneras de ascensor", "0,90 a 1,35 m [[A120-8(d)]]"], ["Timbre de vivienda accesible", "Máximo 1,20 m [[A120-30(e)]]"]]] },
      { c: "Un interruptor a 1,20 m cumple todos estos casos. Un tomacorriente a 0,40 m también. Son buenas alturas para tu proyecto." },
      { s: "Alarma" },
      { l: ["En zonas de atención, la alarma del edificio lleva señal **visual luminosa** ([[A120-11(e)]]).", "Las habitaciones accesibles llevan alarma visual y sonora ([[A120-27(c)]])."] },
      "Así también avisa a quien no oye."
    ]],
    ["l2", "Ascensores, baños y señales", "Medidas para no estorbar con tus tableros y equipos.", [
      { s: "Ascensores" },
      { t: [["Edificio", "Cabina mínima"], [["Residencial", "1,00 × 1,25 m"], ["Uso público", "1,20 × 1,40 m"]]] },
      "Artículo [[A120-8]]. Lleva señal audible en el lugar de llamada.",
      { s: "Espacio de giro" },
      "Una silla de ruedas gira en un círculo de **1,50 m** ([[A120-13(a)]]).",
      { s: "Accesorios de baño" },
      "Secador de manos y demás accesorios entre 0,40 y 1,20 m ([[A120-19(a)]]).",
      { s: "Señal de acceso" },
      "En pared, mínimo 0,15 × 0,15 m, con el borde superior a 1,40 m ([[A120-31(b)]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "¿Altura máxima de interruptores y timbres en zonas de atención?", ["1,35 m", "1,10 m", "1,50 m", "1,80 m"], "No mayor a 1,35 m.", "A120-11(d)"],
    ["q2", "l1", "op", "Habitación accesible de hotel. ¿Dónde va el tomacorriente?", ["Entre 0,40 y 1,20 m", "A 0,15 m", "Entre 1,30 y 1,50 m", "Donde convenga"], "Entre 0,40 m y 1,20 m, sin muebles que impidan el acceso.", "A120-27(d)"],
    ["q3", "l1", "vf", "En una zona de atención basta con que la alarma suene.", false, "Se deben incorporar señales visuales luminosas al sistema de alarma.", "A120-11(e)"],
    ["q4", "l1", "rel", "Une cada elemento con su altura.", [["Botonera de ascensor", "0,90 a 1,35 m"], ["Timbre de vivienda accesible", "Máximo 1,20 m"], ["Interruptor en zona de atención", "Máximo 1,35 m"]], "Artículos 8, 11 y 30.", "A120-8(d)"],
    ["q5", "l2", "op", "¿Diámetro de giro de una silla de ruedas?", ["1,50 m", "0,90 m", "1,20 m", "2,00 m"], "Área con diámetro de 1,50 m.", "A120-13(a)"],
    ["q6", "l2", "op", "¿Cabina mínima de ascensor en un edificio residencial?", ["1,00 × 1,25 m", "0,80 × 1,00 m", "1,20 × 1,40 m", "1,50 × 1,40 m"], "1,00 m de ancho y 1,25 m de fondo.", "A120-8(a)"]
  ],
  mapa: ["A.120 Accesibilidad", "Que todos alcancen y se enteren.", ["A120-10"], [
    ["Alcance", "fija el", "Alturas de uso.", ["A120-10"], [["Interruptor hasta 1,35 m", "un", "En zonas de atención.", ["A120-11(d)"]], ["Toma 0,40 a 1,20 m", "y una", "En habitación accesible.", ["A120-27(d)"]]]],
    ["Aviso", "pide un", "Para quien no oye.", ["A120-11(e)"], [["Alarma con luz", "como", "Visual y sonora.", ["A120-27(c)"]]]],
    ["Espacio", "y reserva", "Para moverse.", ["A120-13"], [["Giro de 1,50 m", "de", "Diámetro libre.", ["A120-13(a)"]]]]
  ]]
});
