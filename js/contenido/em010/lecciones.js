/* Lecciones de la EM.010 (RM 083-2019-VIVIENDA). Mismo formato que las del CNE. */
const LECCIONES_EM010 = [
  {
    id: "e1",
    t: "Qué es la EM.010 y cómo se une al CNE",
    min: "Cuándo se aplica y qué norma manda en cada caso.",
    b: [
      {
        p: "La EM.010 es la parte eléctrica del **Reglamento Nacional de Edificaciones**. Fija los lineamientos mínimos para **diseñar y construir** instalaciones eléctricas interiores ([[EM010-1]])."
      },
      { p: "Piensa en dos libros que se usan juntos:" },
      {
        tabla: {
          c: ["Pregunta", "Dónde buscar"],
          f: [
            ["¿Qué debe contener mi proyecto?", "EM.010"],
            ["¿Cuántos lux necesita un ambiente?", "EM.010, anexo"],
            ["¿De cuánto es el conductor o la protección?", "CNE - Utilización"]
          ]
        }
      },
      {
        p: "La propia norma lo dice: las instalaciones en edificaciones están reguladas por el CNE - Utilización y van desde la **acometida o punto de entrega** hasta los **puntos de utilización** ([[EM010-3.3]])."
      },
      {
        p: "**¿Cuándo es obligatoria?** En toda instalación eléctrica de los tipos de edificación del reglamento ([[EM010-3.1]]). Vale para obras nuevas, ampliaciones, remodelaciones y refacciones, y también para edificaciones antiguas cuando la Autoridad lo disponga por el riesgo ([[EM010-3.2]])."
      },
      { p: "**¿Y si la EM.010 no dice nada?** Se sigue este orden ([[EM010-3.5]]):" },
      {
        lista: [
          "Primero, una **Norma Técnica Peruana** y los reglamentos técnicos de la autoridad.",
          "Si no existen, normas **IEC o ISO**, en su edición más reciente.",
          "Luego, normas de instituciones reconocidas a nivel internacional."
        ]
      }
    ]
  },
  {
    id: "e2",
    t: "Punto de entrega, punto de diseño y otras palabras clave",
    min: "Las definiciones que más se confunden.",
    b: [
      { p: "La EM.010 usa los términos del CNE y agrega otros ([[EM010-5]]). Estos son los que más vas a encontrar:" },
      {
        lista: [
          "**EDE:** la Empresa de Distribución Eléctrica. Fija el punto de diseño y el punto de entrega ([[EM010-5.5]]).",
          "**Punto de entrega:** punto de empalme autorizado por la EDE. Desde ahí empiezan las instalaciones eléctricas ([[EM010-5.15]]).",
          "**Conexión:** todo lo que hay desde el punto de entrega hasta los bornes de salida del contador de energía ([[EM010-5.3]]).",
          "**Punto de diseño:** lugar que asigna la EDE para iniciar el proyecto del Sistema de Utilización en **media tensión** ([[EM010-5.16]]).",
          "**Sistema de utilización:** instalaciones en media tensión, desde el punto de diseño hasta los bornes de baja tensión del transformador ([[EM010-5.19]])."
        ]
      },
      {
        ojo: "Si tu proyecto es una casa en baja tensión, te interesa el **punto de entrega**. El **punto de diseño** aparece cuando hay media tensión."
      },
      {
        p: "¿Qué partes forman la instalación interior? Acometida o punto de entrega, alimentadores, tableros, circuitos derivados, protección y control, medición y registro, y puesta a tierra, entre otros ([[EM010-4]])."
      }
    ]
  },
  {
    id: "e3",
    t: "Iluminación: qué significan lux, UGR, Uo y Ra",
    min: "Los cuatro números de la tabla de iluminación.",
    b: [
      {
        p: "La EM.010 obliga a hacer **cálculos de iluminación**, a mano o con un programa, para cumplir su anexo ([[EM010-6.1]]). Cada fila del anexo trae estos valores ([[EM010-A]]):"
      },
      {
        tabla: {
          c: ["Símbolo", "Qué mide", "El valor de la tabla es"],
          f: [
            ["**Em** (lux)", "Iluminancia mantenida: luz promedio que llega a la superficie", "Un mínimo"],
            ["**UGR**", "Deslumbramiento: cuánto molesta la luz a la vista", "Un **máximo**"],
            ["**Uo**", "Uniformidad: iluminancia mínima entre la media", "Un mínimo"],
            ["**Ra**", "Reproducción cromática: qué tan reales se ven los colores", "Un mínimo"]
          ]
        }
      },
      {
        ojo: "El UGR va al revés que los demás: cuanto **más bajo**, mejor. Un ambiente con límite 19 es más exigente que uno con límite 25."
      },
      {
        p: "**Factor de mantenimiento (FM).** Las lámparas se gastan y se ensucian. El FM es la relación entre la iluminancia mantenida y la inicial ([[EM010-5.8]]). Quien diseña debe establecerlo y anotar en qué se basó ([[EM010-6.5]])."
      },
      {
        ejemplo: {
          t: "Un ambiente necesita 500 lux mantenidos y el FM es 0,80",
          pasos: ["FM = Em / E inicial", "E inicial = 500 / 0,80", "**E inicial = 625 lux** el día que se estrena"]
        }
      },
      { p: "También debe evitarse el parpadeo y el efecto estroboscópico ([[EM010-6.4]])." }
    ]
  },
  {
    id: "e4",
    t: "Los lux que conviene saber de memoria",
    min: "Valores del anexo para vivienda, oficina, escuela y estacionamiento.",
    b: [
      {
        p: "No hace falta memorizar todo el anexo, pero sí los ambientes de todos los días. Son valores **mínimos** de iluminancia mantenida ([[EM010-A]])."
      },
      {
        tabla: {
          c: ["Vivienda", "Lux"],
          f: [
            ["Dormitorio", "50"],
            ["Baño", "100"],
            ["Baño, zona de espejo", "500"],
            ["Cocina", "300"],
            ["Sala, sala de estar, comedor", "100"],
            ["Estudio, lavandería, planchado", "500"],
            ["Patios y zonas abiertas", "20"],
            ["Estacionamiento bajo techo", "50"]
          ]
        }
      },
      {
        tabla: {
          c: ["Zonas comunes", "Lux", "UGR máx."],
          f: [
            ["Vestíbulo de entrada", "100", "22"],
            ["Circulación y pasillos", "100", "28"],
            ["Escaleras", "150", "25"]
          ]
        }
      },
      {
        tabla: {
          c: ["Otros usos", "Lux", "UGR máx.", "Uo", "Ra"],
          f: [
            ["Oficina: escritura, lectura, datos", "500", "19", "0,60", "80"],
            ["Sala de conferencias y reuniones", "500", "19", "0,60", "80"],
            ["Escuela: zona de pizarra", "500", "19", "0,70", "80"],
            ["Escuela: aula nocturna y de adultos", "500", "19", "0,60", "80"],
            ["Tienda: área de ventas", "500", "22", "0,60", "80"],
            ["Áreas de parqueo", "75", "–", "0,40", "40"]
          ]
        }
      },
      {
        ojo: "Un estacionamiento no tiene un solo valor: **50 lux** si es de vivienda, bajo techo, y **75 lux** en las áreas de parqueo de la tabla de Estacionamientos."
      },
      {
        p: "Si tu ambiente no figura, se usan los valores de una situación similar. Y pueden subirse si el trabajo es crítico, dura mucho o tiene detalles muy pequeños."
      }
    ]
  },
  {
    id: "e5",
    t: "Evaluar la demanda: dos métodos",
    min: "La puerta que conecta la EM.010 con la Sección 050 del CNE.",
    b: [
      {
        p: "Todo proyecto incluye un análisis de la **potencia instalada** y de la **máxima demanda** ([[EM010-7.1]]). Hay dos caminos ([[EM010-7.2]]):"
      },
      {
        tabla: {
          c: ["", "Método 1", "Método 2"],
          f: [
            ["Cargas", "Las que realmente se van a instalar", "Cargas unitarias (por ejemplo, W/m²)"],
            [
              "Factores de demanda",
              "Los que se obtienen durante la operación",
              "Los del CNE - Utilización o las Normas DGE"
            ],
            ["Simultaneidad", "La que se obtiene durante la operación", "La asume y **justifica** quien proyecta"]
          ]
        }
      },
      {
        p: "El Método 2 es el que estudias en la **Sección 050 del CNE**: 2 500 W por los primeros 90 m² de una vivienda ([[050-200(1)]]), los factores para edificios ([[050-202(3)(a)]]) o la Tabla 14 ([[050-210]])."
      },
      {
        ojo: "No confundas: **potencia instalada** es todo lo conectado; **máxima demanda** es lo que se espera usar después de aplicar los factores."
      }
    ]
  },
  {
    id: "e6",
    t: "Qué debe tener un proyecto eléctrico",
    min: "Los documentos, los planos y sus escalas.",
    b: [
      { p: "El artículo 8 es tu lista de verificación. Un proyecto consta de lo siguiente, según la edificación:" },
      {
        tabla: {
          c: ["Documento", "Para qué sirve"],
          f: [
            [
              "1. Factibilidad de servicios [[EM010-8(1)]]",
              "Para obra nueva multifamiliar o distinta de vivienda, si se conecta al servicio público"
            ],
            ["2. Memoria descriptiva [[EM010-8(2)]]", "Cuenta el proyecto: ubicación, áreas, normas y criterios"],
            ["3. Memoria de cálculo [[EM010-8(3)]]", "Sustenta los números"],
            ["4. Especificaciones técnicas [[EM010-8(4)]]", "Define materiales, equipos y sus normas"],
            ["5. Planos [[EM010-8(5)]]", "Muestran dónde va cada cosa, con unifilar y cuadro de cargas"],
            ["6. Pruebas al finalizar [[EM010-8(6)]]", "Comprueban que lo construido funciona y es seguro"]
          ]
        }
      },
      { p: "**Escalas de los planos** ([[EM010-8(5)]]):" },
      {
        tabla: {
          c: ["Plano", "Escala"],
          f: [
            ["General: salidas, unifilares, leyenda", "1:50 o 1:75"],
            ["De conjunto: edificaciones y redes exteriores", "1:100, 1:200 o 1:500"],
            ["De detalle: banco de medidores, puesta a tierra, tableros", "1:20 o 1:25"]
          ]
        }
      },
      {
        ejemplo: { t: "En un plano 1:50, un tramo mide 6 cm", pasos: ["6 cm × 50 = 300 cm", "**Son 3 m en la obra**"] }
      },
      {
        p: "Los planos se doblan a tamaño **A4** con el rótulo a la vista y llevan nombre, número de registro CIP, firma y sello de un ingeniero electricista o mecánico-electricista. Los símbolos son los de la Norma DGE de Símbolos Gráficos, que también tienes en tu biblioteca."
      }
    ]
  },
  {
    id: "e7",
    t: "Etapas, instalaciones provisionales y emergencia",
    min: "Tres situaciones que suelen olvidarse.",
    b: [
      {
        p: "**Construcción por etapas.** Se elabora el proyecto **completo**, con cada etapa clara. Si no conoces las cargas futuras, prevé lo necesario: circuitos de reserva en el tablero, canalizaciones, etc. ([[EM010-9]])."
      },
      {
        p: "**Instalaciones provisionales.** No son una excepción: cumplen la EM.010, el Código Nacional de Electricidad y las normas DGE ([[EM010-10]])."
      },
      { p: "**Emergencia:**" },
      {
        tabla: {
          c: ["Edificación", "Qué exige"],
          f: [
            [
              "No residenciales y edificios multifamiliares",
              "Iluminación de emergencia en las rutas de evacuación [[EM010-11.1]]"
            ],
            [
              "Esenciales e importantes, según la E.030",
              "Suministro de emergencia **automático** para las cargas necesarias, con las excepciones del artículo [[EM010-11.2]]"
            ],
            [
              "Establecimientos de salud",
              "Generador para, como mínimo, el **100 % de la potencia instalada** [[EM010-11.3]]"
            ]
          ]
        }
      },
      {
        ojo: "En salud se habla de potencia **instalada**, no de máxima demanda. No se le aplican los factores de demanda para reducirla."
      }
    ]
  }
];
