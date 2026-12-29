/* Documentos cortos o escaneados: texto copiado del PDF mirando la página, no sacado por programa.
   Uso: node herramientas/textos-copiados.js (después de extraer-otras.js y extraer-em010.js) */
const fs = require("fs"),
  path = require("path"),
  { escribirTexto, leerTexto } = require("./texto.js"),
  COPIADO = "Copiado del PDF mirando la página.",
  l = (...x) => x.map(t => [3, "", t]),
  p = (...x) => x.map(t => [0, "", t]),
  num = x => Object.entries(x).map(([m, t]) => [2, m, t]);

escribirTexto(
  "seal",
  "REQUISITOS PARA EL OTORGAMIENTO DE NUEVOS SUMINISTROS O MODIFICACIONES.pdf",
  [
    [
      "SEAL-1",
      "Documentación para personas naturales",
      1,
      l(
        "Documento Nacional de Identidad.",
        "Copia del Título de Propiedad o documento válido que acredite propiedad.",
        "Copia Fedateada del Certificado de Posesión emitido por la municipalidad correspondiente. (De ser el caso).",
        "Croquis de la ubicación del predio.",
        "Carta solicitud de nuevo suministro por parte del propietario/interesado (de ser el caso).",
        "Carta legalizada de autorización del propietario (de ser el caso).",
        "Copia de recibo de luz de un vecino y/o N° de suministro de ser el caso.",
        "Para solicitudes de nuevo suministro en Media tensión, el cliente debe adjuntar el certificado de conformidad de Obra emitido por SEAL."
      )
    ],
    [
      "SEAL-2",
      "Documentación adicional para personas jurídicas",
      1,
      l("Copia de Constitución de la Empresa y representación.", "Ficha RUC")
    ],
    [
      "SEAL-3",
      "Documentos que no acreditan propiedad",
      1,
      p(
        "Documentos que no acreditan propiedad: autoevalúo, constancia de posesión por asociación, constatación judicial, certificado domiciliario policial y/o notarial."
      )
    ],
    [
      "SEAL-4",
      "Murete y nicho para la caja",
      2,
      l(
        "Construir el murete para la instalación de la caja porta medidor y del medidor al límite del predio",
        "En caso de medidor monofásico, aperturar el nicho (hueco) para la instalación de la caja porta medidor, cuyas dimensiones son las siguientes: 23 cm ancho x 37 cm de largo x 13 cm de profundidad.",
        "En caso de medidor trifásico: aperturar el nicho (hueco) para la instalación de la caja porta medidor, cuyas dimensiones son las siguientes: 29 cm ancho x 58 cm de largo x 21 cm de profundidad."
      )
    ],
    [
      "SEAL-5",
      "Altura de la caja",
      2,
      p(
        "La altura del piso hacia la base de la caja porta medidor es de: 1.00 m si hay vereda y de 1.20 m si no hay vereda con margen de ±0.03 m."
      )
    ],
    [
      "SEAL-6",
      "Acometida aérea con murete",
      2,
      [
        ...p(
          "Para el caso de no contar con pared al límite de la propiedad, deberá construir el murete y considerar lo siguiente:"
        ),
        ...l(
          "Caso de acometida aérea con murete (cruce de calle): Longitud de mástil mínimo 7.00 m con empotramiento de 1.00m sobre el terreno",
          "Caso de acometida aérea con murete (sin cruce de calle): Longitud de mástil mínimo 5.00 m con empotramiento máximo de 0.50m sobre el terreno"
        )
      ]
    ],
    [
      "SEAL-7",
      "Acometida aérea sin murete",
      3,
      [
        ...p("Para el caso de acometida aérea sin murete (pared al límite de propiedad), considerar lo siguiente:"),
        ...l(
          "Con cruce de calle: si la pared tiene una altura inferior a 6m completar la altura con un mástil adosado a la pared",
          "Sin cruce de calle: si la pared tiene una altura inferior a 4.5m completar la altura con un mástil adosado a la pared",
          "Para todos los casos el espesor del mástil no debe ser inferior a 4” x 3” o equivalente en sección circular"
        )
      ]
    ],
    [
      "SEAL-8",
      "Líneas de carga",
      3,
      p(
        "Tener listas las líneas de carga (instalación interna) en el lugar donde se instalará la caja porta medidor cable AWG 12, desde el medidor hasta el tablero general."
      )
    ]
  ],
  COPIADO
);

escribirTexto(
  "medidores",
  "Banco_de_medidores_en_2_filas.pdf y la lámina en pared lateral",
  [
    [
      "MED-1",
      "Lámina 1: banco de medidores en 2 filas",
      1,
      [
        ...p("Es un dibujo, no un texto. Estas son las medidas y notas que se leen en él:"),
        ...l(
          "Altura máxima del banco: 1,80 m desde el suelo.",
          "Base de la caja toma F1 a 0,50 m del suelo.",
          "Caja toma F1: 0,34 m de ancho por 0,69 m de alto.",
          "Profundidad de la cajuela: 0,21 m, con fondo de material noble.",
          "Caja monofásica (LRM): 0,20 m por 0,40 m. Caja trifásica (LTR): 0,26 m por 0,47 m.",
          "Separación de 0,20 m entre la caja toma y los medidores, y de 0,20 m entre las dos filas.",
          "Largo D de la fila: número de conexiones por el ancho de la caja.",
          "Rotular cada salida con el número de departamento u oficina y dejar 1,00 m de cable.",
          "Distancia de 1 m a instalaciones de gas, agua y desagüe.",
          "Cuadro de calibre de la instalación interna: monofásica hasta 3 kW, 2,5 mm²; hasta 6 kW, 6 mm²; hasta 10 kW, 16 mm². Trifásica hasta 10 kW, 6 mm²; hasta 20 kW, 16 o 25 mm². Tipo THW."
        )
      ]
    ],
    [
      "MED-2",
      "Lámina 2: banco en pared lateral",
      1,
      [
        ...p("Mismas medidas que la lámina 1, con este cambio en la canalización:"),
        ...l(
          "Tubo de 3 pulgadas de diámetro, centrado en la caja toma, a 0,60 m bajo el suelo, en lugar del canal de 10 × 10 cm."
        )
      ]
    ]
  ],
  "Medidas leídas del dibujo."
);

escribirTexto(
  "itse",
  "Manual ITSE RJ-016-2018-CENEPRED-J_compressed.pdf.pdf.pdf",
  [
    [
      "ITSE-1.2.13",
      "Quién forma el grupo inspector",
      31,
      [
        ...p(
          "El Órgano Ejecutante convoca y programa al inspector o grupo inspector, para la ejecución de la ITSE, ECSE o VISE teniendo en consideración lo siguiente:"
        ),
        ...num({
          a: "Para la realización de la ITSE posterior al otorgamiento de la licencia de funcionamiento o la ITSE posterior al inicio de actividades para los Establecimientos Objeto de Inspección que no requieren licencia de funcionamiento y sus correspondientes VISE, clasificados con nivel de Riesgo Bajo o Riesgo Medio según la Matriz de Riesgos, convoca a un Inspector Básico o Especializado.",
          b: "Para la realización de la ITSE previa al otorgamiento de la licencia de funcionamiento o la ITSE previa al inicio de actividades para los Establecimientos Objeto de Inspección que no requieren licencia de funcionamiento y sus correspondientes VISE, clasificados con nivel de Riesgo Alto según la Matriz de Riesgos, convoca a dos inspectores especializados, uno de los cuales debe ser ingeniero electricista, mecánico electricista o electrónico. Designada una de estas especialidades, las dos (2) restantes no podrán formar parte del grupo inspector. En la conformación del grupo inspector no deben coincidir dos profesiones iguales."
        }),
        [
          2,
          "c",
          "Para la realización de la ITSE previa al otorgamiento de la licencia de funcionamiento o la ITSE previa al inicio de actividades para los Establecimientos Objeto de Inspección que no requieren licencia de funcionamiento y sus correspondientes VISE, clasificados con nivel de Riesgo Muy Alto según la Matriz de Riesgos, convoca a tres inspectores especializados de la siguiente manera:"
        ],
        [
          3,
          "c.1",
          "Ingeniero electricista, mecánico electricista o electrónico. Designada una de estas especialidades, las dos (2) restantes no podrán formar parte del grupo inspector.",
          32
        ],
        [3, "c.2", "Ingeniero civil o arquitecto.", 32],
        [
          3,
          "c.3",
          "Ingeniero mecánico, ingeniero industrial, ingeniero de seguridad e higiene industrial, ingeniero sanitario, ingeniero químico e ingeniero de minas y profesiones afines que determine el MVCS […].",
          32
        ]
      ]
    ],
    [
      "ITSE-1.2.14",
      "Técnico electricista de apoyo",
      32,
      p(
        "Para la realización de la diligencia de ITSE de riesgo alto y riesgo muy alto, el administrado deberá disponer de un personal técnico electricista calificado para las labores de apoyo al inspector o grupo inspector durante la diligencia de inspección, tales como: manipulación y/o apertura de tableros eléctricos, grupos electrógenos, sub estaciones, motores eléctricos, pozos a tierra, entre otros."
      )
    ],
    [
      "ITSE-1.2.15",
      "Verificación ocular y pruebas",
      32,
      p(
        "Para todos los casos, en la ITSE, ECSE y VISE, el inspector o grupo inspector realiza una verificación ocular del cumplimiento o incumplimiento de las condiciones de seguridad en el Establecimiento Objeto de Inspección, pudiendo en coordinación con el conductor del establecimiento realizar y/o solicitar pruebas in situ de las instalaciones y/o equipos de seguridad tales como: sistema centralizado de detección de incendios, luces de emergencia, mangueras contra incendio, otros."
      )
    ],
    [
      "ITSE-OBS",
      "Observaciones subsanables",
      35,
      [
        ...p(
          "Las observaciones subsanables en cuanto al cumplimiento de condiciones de seguridad no relevantes en términos de riesgo se encuentran referidas a:"
        ),
        ...l(
          "Retirar obstáculos de los medios de evacuación.",
          "Acondicionar las puertas que se utilizan como medios de evacuación para que se mantengan abiertas en horario de atención, sin obstruir la libre circulación y evacuación.",
          "Completar señalización de seguridad faltante.",
          "Completar y/o poner en operatividad las luces de emergencia inoperativas, siempre que en el establecimiento cuente con luces de emergencia operativas.",
          "Recargar extintores con fecha de recarga vencida, y/o ubicarlos a una altura adecuada, siempre que en el establecimiento cuente con extintores operativos.",
          "Ejecutar los empalmes de los cables eléctricos en cajas de pase.",
          "Conectar al sistema de puesta a tierra el o los equipos que falten conectar al sistema."
        ),
        [3, "", "Identificar el tablero eléctrico y actualizar el directorio de circuitos.", 36],
        [3, "", "Otras señaladas en el formato de Acta de Diligencia de ITSE e Informe de ITSE Posterior.", 36]
      ]
    ],
    [
      "ITSE-REQ",
      "Documentos técnicos eléctricos",
      42,
      num({
        c: "Plano de distribución de tableros eléctricos, diagramas unifilares y cuadro de cargas. El plano debe consignar la ubicación de los tableros eléctricos, de los pozos a tierra identificándose cada uno de ellos, los diagramas unifilares de los tableros eléctricos y el cuadro de cargas. Debe estar firmado por ingeniero electricista o mecánico electricista, colegiado y habilitado.",
        d: "Certificado vigente de medición de resistencia del sistema de puesta a tierra. De conformidad con el Código Nacional de Electricidad, el valor de la medición de resistencia del sistema de puesta a tierra no debe exceder los 25 ohmios. El certificado de dicha medición debe encontrarse vigente (la medición de la resistencia del pozo a tierra debe realizarse anualmente) y estar firmado por un ingeniero electricista o mecánico electricista, colegiado y habilitado."
      })
    ],
    [
      "ITSE-IE",
      "Declaración jurada: instalaciones eléctricas",
      72,
      num({
        1: "El gabinete es de material metálico o de resina termoplástica y se encuentran en buen estado de conservación. CNE-U 020.024, 020.026 b",
        2: "Cuenta con interruptores termomagnéticos y corresponden a la capacidad de corriente de los conductores eléctricos que protege. No utiliza llaves tipo cuchilla. CNE-U 080.010, 080.100, 080.400",
        3: "Cuenta con un circuito eléctrico por cada interruptor termomagnético. El tablero tiene un interruptor general en su interior o adyacente al mismo. CNE-U 080.010, 080.100, 080.400",
        4: "No utiliza conductores flexibles (tipo mellizo) en instalaciones permanentes de alumbrado y/o tomacorriente. CNE-U 030.010.3",
        5: "Los circuitos de tomacorrientes no están sobrecargados con extensiones o adaptadores. CNE-U 080.100 a"
      })
    ],
    [
      "ITSE-OR",
      "Declaración jurada: otros riesgos (electrocución)",
      74,
      num({
        1: "El tablero eléctrico de material metálico está conectado a tierra. CNE-U 060.402.1 h",
        2: "El tablero cuenta con placa de protección (mandil). CNE-U 020.202.1",
        3: "Las aberturas no usadas en los tableros eléctricos (espacios de reserva) se encuentran cerradas con tapas. CNE-U 070.3026",
        4: "Todos los circuitos eléctricos tienen protección de interruptores diferenciales. CNE-U 020.132 (RM No.175-2008-MEM)",
        5: "Cuenta con certificado de medición de resistencia del pozo de tierra, firmado por un ingeniero electricista o mecánico electricista colegiado y habilitado, siendo la medida menor o igual a 25 ohmios. Dicho certificado debe tener un periodo de vigencia anual. CNE-U 060.712",
        6: "Si cuenta con equipos y/o artefactos eléctricos, (hornos microondas, congeladoras, refrigeradoras, lavadoras, calentadores y similares) los enchufes tienen espiga de puesta a tierra y los tomacorrientes cuentan con conexión al sistema de puesta a tierra. CNE-U 060 512.c",
        7: "Las carcasas de los motores eléctricos estacionarios, grupos electrógenos y equipos de aire acondicionado están conectados al sistema de puesta a tierra. CNE-U 060.400, 060.402",
        8: "Las estructuras metálicas de techos, anuncios publicitarios, canaletas y otros, que tienen instalado equipamiento eléctrico y se encuentran al alcance de una persona parada sobre el piso, deben estar conectados al sistema de puesta a tierra. CNE-U 060.002, 060.400",
        9: "Los conductores eléctricos utilizados se encuentran protegidos con tubos o canaletas de PVC. CNE-U 070.212",
        10: "Las cajas de paso de conductores eléctricos deben tener tapa. CNE-U 070.3002, 070.3004",
        19: "El(los) tablero(s) eléctrico(s) cuenta(n) con identificación. CNE-U 020.100.1, 020.100.3.1",
        20: "Tiene directorio de los circuitos, indicando de manera visible y clara la instalación que controla. CNE-U 020.100.1, 020.100.3.1",
        21: "Existe espacio libre no menor a un metro frente a los tableros eléctricos. CNE-U 020.308",
        22: "Existe iluminación general y de emergencia en la zona de ubicación de los tableros eléctricos. CNE-U 020.314"
      })
    ]
  ],
  COPIADO + " Solo están los puntos que tocan a un electricista."
);

// Derechos: la lista de reclamos va en dos columnas y las páginas 3 y 4 son una lámina
{
  const R = leerTexto("derechos").filter(r => !["DER-CLIENTE", "DER-DEBERES"].includes(r[0])),
    rec = R.find(r => r[0] === "DER-RECLAMO"),
    i = rec[3].findIndex(q => q[1] === "1"),
    j = rec[3].findIndex(q => q[1] === "2");
  rec[3].splice(
    i + 1,
    j - i - 1,
    ...l(
      "Obtención de suministro.",
      "Corte del suministro.",
      "Instalación.",
      "Aplicación De Tarifas.",
      "Facturación.",
      "Devolución de contribuciones reembolsables.",
      "Cobro.",
      "Calidad de Servicio.",
      "Otras cuestiones vinculadas a la prestación del servicio público de electricidad."
    )
  );
  R.push(
    [
      "DER-DEBERES",
      "Deberes de los clientes",
      3,
      [
        ...p("Como usuario del servicio eléctrico tienes deberes que cumplir:"),
        ...l(
          "Mantén tus instalaciones internas en buenas condiciones.",
          "Utiliza la electricidad solo si cuentas con la autorización de la empresa eléctrica.",
          "No revendas la energía eléctrica.",
          "No permitas la manipulación del medidor ni de las conexiones exteriores por personas ajenas a la empresa eléctrica.",
          "Paga puntualmente tu recibo de luz.",
          "Utiliza la electricidad de manera segura para evitar accidentes.",
          "Respeta las distancias mínimas de seguridad que deben existir entre las redes eléctricas y las edificaciones."
        )
      ]
    ],
    [
      "DER-CLIENTE",
      "Derechos de los clientes",
      4,
      [
        ...p("Como usuario del servicio eléctrico tienes derecho a:"),
        ...l(
          "Recibir un servicio de calidad: sin cortes injustificados, ni subidas o bajones de tensión.",
          "Ser informado cuando la empresa eléctrica requiera revisar el medidor.",
          "Recibir una compensación en tu factura cuando, sin previo aviso, se va la luz por más de cuatro horas consecutivas.",
          "Si tu predio estará deshabitado, puedes solicitar a la empresa eléctrica la suspensión temporal del servicio.",
          "Contar con buena iluminación en las calles.",
          "Recibir mensualmente y a tiempo el recibo de luz, y que te cobren según la tarifa por kilowatt/hora (kWh) establecida por Osinergmin.",
          "Reclamar y ser atendido si no estás conforme con el servicio.",
          "Que no te corten el servicio si solamente tienes un mes de deuda.",
          "Ser informado con anticipación sobre los cortes programados."
        )
      ]
    ]
  );
  escribirTexto("derechos", "Derechos de los usuarios del servicio eléctricco.pdf", R);
}

// Símbolos: nombre y página de cada símbolo recortado
{
  const S = JSON.parse(fs.readFileSync(path.join(__dirname, "simbolos.json"), "utf8")),
    SUB = {
      "031": "Puesta a tierra y equipotencialidad",
      "062": "Transformadores",
      "072": "Dispositivos de maniobra y protección",
      "075": "Fusibles",
      "080": "Instrumentos de medición",
      "093": "Instalaciones en edificaciones"
    },
    R = Object.entries(SUB).map(([k, t]) => {
      const f = S.filter(s => "0" + s[0].split("-")[1] === k);
      return ["DGE-" + k, t, f[0][1], f.map(([c, pag, , n]) => [2, c, n, pag])];
    });
  escribirTexto(
    "simbolos",
    "Simbolos Graficos en electricidad (1).pdf",
    R,
    "Código y nombre de los símbolos recortados."
  );
  fs.writeFileSync(
    path.join(__dirname, "..", "js", "contenido", "simbolos.js"),
    `/* Generado por herramientas/textos-copiados.js: nombre de cada símbolo de img/simbolos/ */\nconst SIMBOLOS = ${JSON.stringify(Object.fromEntries(S.map(([c, , , n]) => [c, n])), null, 1)};\nif (typeof module !== "undefined") module.exports = { SIMBOLOS };\n`
  );
}

// NTP 399.010-1: derechos reservados. Resumen propio de cada capítulo y su página
escribirTexto(
  "ntp399",
  "NTP 399.010-1.pdf",
  [
    [
      "NTP-5",
      "Colores de seguridad",
      13,
      "Asigna un significado general a cada color: rojo, prohibición y material contra incendios; amarillo, peligro; azul, obligación; verde, emergencia."
    ],
    [
      "NTP-8",
      "Formas geométricas",
      14,
      "Relaciona cada forma con un tipo de señal: el triángulo advierte, el círculo prohíbe u obliga, el cuadrado o rectángulo informa."
    ],
    [
      "NTP-10",
      "Requisitos para el diseño",
      16,
      "Pide un mínimo de 50 lux sobre la señal, y material fotoluminiscente o alumbrado donde esa luz no exista. Los símbolos no llevan texto dentro."
    ],
    [
      "NTP-11",
      "Textos que acompañan a la señal",
      24,
      "Explica cómo y dónde se agrega un texto a la señal sin ponerlo dentro del símbolo."
    ],
    [
      "NTP-13",
      "Medidas y distancia de observación",
      31,
      "Da el área mínima de la señal según la distancia desde la que debe entenderse: la distancia al cuadrado entre 2 000, de 5 a 50 metros; por debajo de 5 m, 125 cm²."
    ],
    [
      "NTP-16",
      "Franjas de seguridad",
      32,
      "Indica los colores de las franjas: amarillo con negro para zonas de peligro y rojo con blanco para prohibición o equipo contra incendios."
    ]
  ].map(([id, t, pag, x]) => [
    id,
    t,
    pag,
    p("Resumen con palabras propias (INACAL reserva los derechos del texto): " + x)
  ]),
  "Resumen propio: el texto de la NTP tiene derechos reservados."
);

// EM.010: mismo texto que ya sacaba extraer-em010.js, en el formato común
{
  const REGLAS_EM010 = new Function(
    fs.readFileSync(path.join(__dirname, "..", "js", "contenido", "em010", "reglas.js"), "utf8") +
      ";return REGLAS_EM010"
  )();
  escribirTexto(
    "em010",
    "EM.010-2019.pdf",
    REGLAS_EM010.map(r => [r.id, r.t, r.pag, r.p.map(q => [q.n, q.m.replace(/\)$/, ""), q.x, q.pag])])
  );
}
console.log("Copiados: seal, medidores, itse, derechos, simbolos, ntp399, em010");
