/* Derechos de los usuarios (documento de SEAL). Formato en js/base/indice.js */
SECCION("derechos", {
  lecciones: [
    ["l1", "Del medidor hacia adentro", "Quién responde por cada parte y qué puede hacer la empresa.", [
      { s: "El punto de entrega" },
      "En baja tensión es la conexión entre la acometida y las instalaciones del concesionario ([[DER-170]]).",
      "Desde ahí, el proyecto, la obra, el mantenimiento y las reparaciones son del **usuario** ([[DER-88]]).",
      { c: "Es la frase que explica por qué te contratan: la empresa no arregla lo de adentro." },
      { s: "Potencia contratada" },
      "El usuario no puede usar más de la contratada ([[DER-89]]).",
      { s: "Corte inmediato, sin aviso" },
      { l: ["Dos o más meses de deuda notificada.", "Consumo sin autorización.", "Peligro para personas o propiedades por desperfecto de las instalaciones."] },
      "Artículo [[DER-90]]."
    ]],
    ["l2", "Cuando algo falla: compensación y reclamo", "Las 4 horas, los 30 días y lo que la empresa no puede hacer.", [
      { s: "Interrupciones" },
      { k: [["4 horas", "Interrupción continua desde la que corresponde compensar", "DER-86"], ["3 minutos", "Las interrupciones más cortas no cuentan para la norma de calidad", "DER-NTCSE"]] },
      { s: "Reclamar" },
      { l: ["Se puede verbal, escrito, por correo o en la web ([[DER-RECLAMO]]).", "No necesita firma de abogado ([[DER-C64]]).", "Si en **30 días hábiles** no hay respuesta, se considera fundado ([[DER-183]])."] },
      { s: "Mientras dura el reclamo" },
      "La empresa no puede exigir el pago del monto reclamado, ni cortar por él ([[DER-C66]]).",
      { s: "Medidor sin acceso" },
      "Se factura por promedios, hasta **seis meses** ([[DER-172]])."
    ]]
  ],
  preguntas: [
    ["q1", "l1", "op", "Se quema el tablero de una casa. ¿Quién lo repara?", ["El usuario, por su cuenta", "La distribuidora", "La municipalidad", "OSINERGMIN"], "Las instalaciones internas, desde el punto de entrega, corren por cuenta del usuario.", "DER-88"],
    ["q2", "l1", "cla", "¿Procede el corte inmediato sin aviso?", { "Sí": ["Dos meses de deuda notificada", "Conexión sin autorización", "Desperfecto que pone en peligro a personas"], "No": ["Un mes de deuda"] }, "Son los casos del Artículo 90.", "DER-90"],
    ["q3", "l1", "vf", "El usuario puede usar más potencia que la contratada si paga su recibo a tiempo.", false, "No podrá utilizar una demanda mayor a la contratada.", "DER-89"],
    ["q4", "l2", "op", "¿Desde cuántas horas seguidas de interrupción corresponde compensación?", ["Más de 4", "Más de 1", "Más de 12", "Más de 24"], "Interrupción por un período consecutivo mayor de cuatro horas.", "DER-86"],
    ["q5", "l2", "op", "¿Qué pasa si no responden tu reclamo en 30 días hábiles?", ["Se considera fundado", "Se archiva", "Se paga una multa", "Se debe repetir"], "Se considerará fundado en todo aquello que legalmente corresponda.", "DER-183"],
    ["q6", "l2", "vf", "La empresa puede cortar el servicio por el monto que estás reclamando.", false, "No puede suspender el servicio por montos objeto de reclamación aún no resuelta.", "DER-C66"],
    ["q7", "l2", "op", "¿Hasta cuánto tiempo pueden facturar por promedios si no acceden al medidor?", ["Seis meses", "Un mes", "Tres meses", "Un año"], "Período máximo de seis meses.", "DER-172"]
  ],
  mapa: ["Derechos del usuario", "Resumen que entrega SEAL.", ["DER-82"], [
    ["Punto de entrega", "divide en el", "Empresa y usuario.", ["DER-170"], [["Adentro: usuario", "de ahí", "Proyecto, obra y mantenimiento.", ["DER-88"]]]],
    ["Corte", "limita el", "Tres casos.", ["DER-90"], [["Dos meses", "desde", "De deuda notificada.", ["DER-90"]]]],
    ["Compensación", "da derecho a", "Por interrupciones.", ["DER-86"], [["Más de 4 horas", "si pasan", "Seguidas.", ["DER-86"]]]],
    ["Reclamo", "y a", "Sin abogado.", ["DER-RECLAMO"], [["30 días hábiles", "en", "O se considera fundado.", ["DER-183"]]]]
  ]]
});
