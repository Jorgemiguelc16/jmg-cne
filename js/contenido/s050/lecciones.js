/* Lecciones de la Sección 050. Marcas del texto: **negrita** y [[050-104(3)]] = cita que abre la regla.
   Bloques: p (párrafo), lista, tabla, ejemplo (pasos), ojo (aviso), criterio (NO es norma: lectura o práctica). */
const LECCIONES_050 = [
  {
    id: "l1",
    t: "El vocabulario: de la calle al tomacorriente",
    min: "Qué es cada tramo de la instalación y qué resuelve esta sección.",
    b: [
      { figura: "tramos" },
      {
        p: "Imagina que sigues la electricidad desde el poste hasta tu tomacorriente. Pasa por tres tramos, y el Código le pone nombre a cada uno. Casi todas las reglas de la Sección 050 empiezan diciendo a cuál se aplican."
      },
      {
        lista: [
          "**Acometida:** desde la red de distribución (incluye el empalme) hasta la caja de conexión o caja de toma. Es el tramo de la calle a tu medidor.",
          "**Alimentador:** desde la caja de conexión hasta los dispositivos de sobrecorriente de los circuitos derivados. Es el tramo del medidor a tu tablero.",
          "**Circuito derivado:** desde el último dispositivo de sobrecorriente que protege el circuito hasta las salidas. Es el tramo del interruptor del tablero a las luces o tomacorrientes.",
          "**Ramal principal:** cada uno de los **dos** circuitos que salen de un mismo interruptor, que los controla y protege a la vez ([[050-002]])."
        ]
      },
      {
        p: "Las tres primeras definiciones están en la Sección 010 (págs. 10 y 13 del PDF); la del ramal principal es propia de esta sección."
      },
      {
        p: "¿Qué pregunta responde la Sección 050? **«¿Para cuánta corriente debo dimensionar cada tramo?»** También dice cuánto espacio dejar en el tablero de una vivienda y cuántos circuitos debe tener como mínimo ([[050-000]])."
      },
      {
        criterio:
          "Truco para recordarlo: **A-A-C**, en el orden en que viaja la energía: Acometida → Alimentador → Circuito derivado."
      }
    ]
  },
  {
    id: "l2",
    t: "De watts a amperes, y la caída de tensión",
    min: "Con qué tensión se calcula y cuánta tensión puedes perder en el cable.",
    b: [
      { figura: "caida" },
      {
        p: "Los equipos se conocen por su potencia (W), pero los cables se eligen por su corriente (A). Para convertir, el Código manda usar la **tensión nominal**: 220 V o 380 V, según corresponda, u otra nominal de baja tensión de 1 000 V o menos ([[050-100]])."
      },
      {
        lista: ["**Monofásico:** I = P / (V × cos φ)", "**Trifásico:** I = P / (√3 × V × cos φ)"]
      },
      {
        ejemplo: {
          t: "Una carga de 6 600 W a 220 V, monofásica, cos φ = 1",
          pasos: ["I = 6 600 / 220", "**I = 30 A**"]
        }
      },
      {
        p: "Todo cable tiene resistencia, así que en el camino se pierde algo de tensión. El Código pone dos límites a la vez ([[050-102]]):"
      },
      {
        tabla: {
          c: ["Tramo", "Máximo"],
          f: [
            ["Alimentador", "2,5 %"],
            ["Circuito derivado", "2,5 %"],
            ["Alimentador + derivado, hasta la salida más alejada", "**4 %**"]
          ]
        }
      },
      {
        ojo: "2,5 + 2,5 = 5, y eso **no cumple**. No puedes gastar el máximo en los dos tramos: si el alimentador ya cae 2 %, al circuito derivado solo le quedan 2 %."
      },
      {
        p: "¿Con qué carga se calcula la caída? Con la carga conectada al circuito derivado, si se conoce. Si no, con el **80 %** de la menor capacidad nominal de sus dispositivos de protección ([[050-102(3)]])."
      }
    ]
  },
  {
    id: "l3",
    t: "Corriente nominal y carga continua",
    min: "Por qué un circuito de 40 A no siempre admite 40 A.",
    b: [
      { figura: "nominal" },
      {
        p: "Un circuito es tan fuerte como su parte más débil. Su corriente nominal es la **menor** entre la del dispositivo de protección y la capacidad de los conductores ([[050-104(1)]]). La carga calculada no debe pasarla ([[050-104(2)]])."
      },
      {
        ejemplo: {
          t: "Interruptor de 40 A con conductores de 36 A",
          pasos: ["El menor de los dos es 36 A", "**Corriente nominal del circuito: 36 A**"]
        }
      },
      {
        p: "Además importa **cuánto tiempo** dura la carga, porque el calor se acumula. El Código supone que toda carga calculada es **continua**, salvo que demuestres que no dura más de ([[050-104(3)]]):"
      },
      {
        lista: [
          "**1 hora en cada 2 horas**, si la corriente no excede de 225 A.",
          "**3 horas en cada 6 horas**, si la corriente es mayor que 225 A."
        ]
      },
      {
        p: "Si es continua, solo puedes usar una parte de la corriente nominal. Depende de lo que diga la marca del equipo y de la tabla con la que elegiste el conductor ([[050-104(4)]] y [[050-104(5)]]):"
      },
      {
        tabla: {
          c: ["Equipo marcado para", "Tabla 2 (en canalización o cable)", "Tabla 1 (al aire libre)"],
          f: [
            ["Operación continua al 100 %", "100 %", "85 %"],
            ["Operación continua al 80 %", "80 %", "70 %"]
          ]
        }
      },
      {
        p: "¿Y si el equipo no trae marca? El Anexo B (pág. 9 de 49) dice que se considera apropiado para operación continua al **80 %**."
      },
      {
        ojo: "La carga calculada de una vivienda según [[050-200(3)]] o [[050-202(2)]] **no** se considera continua. En cambio, las cargas cíclicas o intermitentes ([[050-302(2)]]) y las de procesamiento de datos ([[050-302(3)]]) **sí**."
      }
    ]
  },
  {
    id: "l4",
    t: "Factores de demanda: no todo se prende a la vez",
    min: "Qué cargas se suman, cuáles no y con qué margen.",
    b: [
      {
        p: "Si sumas la potencia de todo lo que hay en una casa, obtienes la **carga conectada**. Pero nadie enciende todo al mismo tiempo. El **factor de demanda** es el porcentaje que sí cuentas; el resultado es la **demanda**."
      },
      {
        ejemplo: {
          t: "Una carga adicional de 4 000 W con factor de 25 %",
          pasos: ["4 000 × 0,25", "**Demanda: 1 000 W**"]
        }
      },
      { p: "La Regla [[050-106]] dice cómo usarlos. Lo esencial:" },
      {
        lista: [
          "**Solo una a la vez → cuenta la mayor.** Si de dos o más cargas solo puede usarse una, se toma la más grande ([[050-106(3)]]). Lo mismo vale para calefacción y aire acondicionado que no se usan juntos ([[050-106(4)]]).",
          "**Lo calculado es el mínimo.** Hay una tolerancia: puedes usar el tamaño normalizado inmediatamente inferior si su capacidad es hasta 5 % menor que la calculada ([[050-106(1)]]).",
          "**No hace falta superar al que te alimenta.** Un conductor aguas abajo no necesita más capacidad que la acometida o el alimentador que lo abastece ([[050-106(7)]]).",
          "**Ampliaciones:** a la máxima demanda **medida en los últimos 12 meses** se le suman las cargas nuevas con sus factores ([[050-106(8)]])."
        ]
      },
      {
        ejemplo: {
          t: "Calefacción de 3 000 W y aire acondicionado de 2 200 W que nunca se usan juntos",
          pasos: ["No se suman (no son 5 200 W)", "Se toma la mayor: **3 000 W**"]
        }
      }
    ]
  },
  {
    id: "l5",
    t: "Cuando solo conoces el área",
    min: "Cómo medir el área y la previsión de 3, 5 y 8 kW.",
    b: [
      {
        p: "Para viviendas, casi todo parte del **área techada**, medida con las dimensiones **interiores** ([[050-110(1)]]):"
      },
      {
        tabla: {
          c: ["Parte de la vivienda", "Cuánto cuenta"],
          f: [
            ["Primer piso", "100 %"],
            ["Pisos superiores dedicados a vivienda", "100 %"],
            ["Sótano", "**75 %**"]
          ]
        }
      },
      {
        p: "Si no tienes información específica de las cargas, hay un atajo **opcional**: la demanda a prever no será inferior a la de esta tabla ([[050-110(2)]]). Con ella quedan definidos también la corriente mínima ([[050-106(9)]]), el espacio en el tablero ([[050-108(4)]]) y la cantidad de circuitos ([[050-402]])."
      },
      {
        tabla: {
          c: ["Área", "Demanda", "Corriente mínima", "Interruptores en el tablero", "Circuitos derivados"],
          f: [
            ["Hasta 90 m²", "3 000 W", "15 A", "3", "2"],
            ["Más de 90 hasta 150 m²", "5 000 W", "25 A", "5 (uno de 20 A)", "2"],
            [
              "Más de 150 hasta 200 m²",
              "8 000 W",
              "40 A (15 A en trifásico 380/220 V)",
              "7 (dos de 30 A), o 2 tripolares de 15 A en trifásico",
              "3"
            ]
          ]
        }
      },
      {
        ojo: "Estos son mínimos, y la tabla termina en **200 m²**. Aun así, el conductor no puede ser menor de **4 mm²** en la acometida ni de **2,5 mm²** en el alimentador ([[050-106(9)]])."
      }
    ]
  },
  {
    id: "l6",
    t: "Calcular una vivienda unifamiliar",
    min: "El cálculo detallado, paso a paso.",
    b: [
      {
        p: "Cuando sí conoces las cargas, sumas por partes y comparas con 40 A. Te quedas con **el mayor** ([[050-200(1)]])."
      },
      {
        tabla: {
          c: ["Paso", "Qué sumas"],
          f: [
            ["(i) Básica", "2 500 W por los primeros 90 m²"],
            ["(ii) Área adicional", "1 000 W por cada 90 m² **o fracción** en exceso"],
            [
              "(iii) Clima",
              "Calefacción (factores de la Sección 270) y aire acondicionado al 100 %; si no son simultáneos, el mayor"
            ],
            ["(iv) Cocina eléctrica", "6 000 W + 40 % de lo que exceda de 12 kW"],
            ["(v) Agua caliente", "Calentadores para piscinas y baños"],
            [
              "(vi) Otras de más de 1 500 W",
              "Con cocina: 25 %. Sin cocina: 100 % hasta 6 000 W en total, más 25 % del exceso"
            ],
            ["(b) Piso mínimo", "40 A"]
          ]
        }
      },
      {
        ejemplo: {
          t: "Casa de 150 m², cocina eléctrica de 14 kW y secadora de 5 000 W. 220 V monofásico, cos φ = 1",
          pasos: [
            "Básica: 2 500 W",
            "Exceso: 150 − 90 = 60 m² → una fracción → 1 000 W",
            "Cocina: 6 000 + 0,40 × (14 000 − 12 000) = 6 800 W",
            "Secadora, hay cocina: 0,25 × 5 000 = 1 250 W",
            "Total: 11 550 W → 11 550 / 220 = 52,5 A",
            "52,5 A es mayor que 40 A → **se diseña para 52,5 A**"
          ]
        }
      },
      { ojo: "**«O fracción»** significa redondear hacia arriba. 91 m² ya suma 1 000 W completos." },
      {
        criterio:
          "La regla no indica factor para los calentadores del punto (v), y no aclara si incluye la terma doméstica común. Lo conservador es tomarlos al 100 %. Si hay una segunda cocina, el Anexo B la trata como carga adicional del punto (vi)."
      }
    ]
  },
  {
    id: "l7",
    t: "Departamentos y edificios",
    min: "Un departamento, y luego todos juntos: 100-65-40-30-25.",
    b: [
      {
        p: "**Primero, un departamento.** Es parecido a la casa, pero arranca más abajo y su piso mínimo es **25 A** ([[050-202(1)]]):"
      },
      {
        lista: [
          "1 500 W por los primeros **45 m²**",
          "1 000 W por los segundos 45 m² o fracción",
          "1 000 W por cada 90 m² o fracción sobre los primeros 90 m²",
          "Cocina, clima y otras cargas: puntos (iv), (v) y (vi)"
        ]
      },
      {
        p: "**Después, el edificio.** Es muy difícil que todos los vecinos lleguen a su máximo a la vez. Ordena los departamentos **de mayor a menor carga**, sin calefacción ni aire acondicionado, y aplica ([[050-202(3)(a)]]):"
      },
      {
        tabla: {
          c: ["Departamentos, de mayor a menor", "Factor"],
          f: [
            ["El mayor (1)", "100 %"],
            ["Los 2 siguientes", "65 %"],
            ["Los 2 siguientes", "40 %"],
            ["Los 15 siguientes", "30 %"],
            ["Todos los demás", "25 %"]
          ]
        }
      },
      {
        ejemplo: {
          t: "8 departamentos de 8 500 W cada uno",
          pasos: [
            "1 × 8 500 × 1,00 = 8 500 W",
            "2 × 8 500 × 0,65 = 11 050 W",
            "2 × 8 500 × 0,40 = 6 800 W",
            "3 × 8 500 × 0,30 = 7 650 W",
            "**Total: 34 000 W** (la suma simple daría 68 000 W)"
          ]
        }
      },
      {
        p: "Al resultado le agregas la calefacción ([[050-202(3)(b)]]), el aire acondicionado al 100 % ([[050-202(3)(c)]]) y las cargas fuera de los departamentos, como alumbrado de pasillos o bombas, al **75 %** ([[050-202(3)(d)]])."
      },
      {
        criterio:
          "El punto [[050-202(1)(a)(vi)]](B), para departamentos **sin** cocina eléctrica, está redactado distinto al de viviendas: «25 %… más 6 000 W». Admite más de una lectura, así que no lo uso en los ejercicios. Antes de aplicarlo en un proyecto, consúltalo."
      }
    ]
  },
  {
    id: "l8",
    t: "Escuelas, hospitales, hoteles y la Tabla 14",
    min: "Carga por metro cuadrado y el quiebre de los 900 m².",
    b: [
      {
        p: "Aquí se calcula por W/m², y el área se mide con las dimensiones **exteriores**, al revés que en viviendas."
      },
      {
        tabla: {
          c: ["Uso", "Carga básica", "Hasta 900 m²", "Exceso sobre 900 m²"],
          f: [
            ["Escuelas [[050-204]]", "50 W/m² en aulas + 10 W/m² en el resto", "75 %", "50 %"],
            ["Hospitales [[050-206]]", "20 W/m² + 100 W/m² en áreas de alta intensidad", "80 %", "65 %"],
            ["Hoteles y similares [[050-208]]", "20 W/m² + alumbrado especial", "80 %", "65 %"]
          ]
        }
      },
      {
        p: "Se suman además calefacción, aire acondicionado y fuerza por su potencia nominal. La calefacción lleva los factores de la Sección 270, no estos."
      },
      {
        ejemplo: {
          t: "Escuela de 1 500 m², con 800 m² de aulas y sin otras cargas",
          pasos: [
            "Aulas: 800 × 50 = 40 000 W",
            "Resto: 700 × 10 = 7 000 W",
            "Carga por m²: 47 000 / 1 500 = 31,33 W/m²",
            "Primeros 900 m²: 0,75 × 31,33 × 900 = 21 150 W",
            "Exceso de 600 m²: 0,50 × 31,33 × 600 = 9 400 W",
            "**Demanda: 30 550 W**"
          ]
        }
      },
      { p: "Para otros usos, la Regla [[050-210]] remite a la **Tabla 14** (pág. 595 del PDF). Algunos valores:" },
      {
        tabla: {
          c: ["Actividad", "W/m²", "Acometida", "Alimentador"],
          f: [
            ["Oficina, primeros 930 m²", "50", "90 %", "100 %"],
            ["Oficina, sobre 930 m²", "50", "70 %", "90 %"],
            ["Bodegas, restaurantes", "30", "100 %", "100 %"],
            ["Industrial, comercial", "25", "100 %", "100 %"],
            ["Teatros", "30", "75 %", "95 %"],
            ["Edificios de almacenaje", "5", "70 %", "90 %"]
          ]
        }
      },
      { ojo: "No confundas los quiebres: **900 m²** para escuelas, hospitales y hoteles; **930 m²** para oficinas." }
    ]
  },
  {
    id: "l9",
    t: "Circuitos derivados y tablero de la vivienda",
    min: "Cocinas, vitrinas, espacio de reserva y ramales.",
    b: [
      {
        p: "**Cocina eléctrica.** Para su circuito derivado se consideran **8 kW** si su potencia no pasa de 12 kW, y si pasa, 8 kW más el 40 % del exceso ([[050-300(1)]])."
      },
      {
        ojo: "Son dos números para la misma cocina: **8 kW** en su propio circuito ([[050-300(1)]]) y **6 kW** en la acometida o el alimentador ([[050-200(1)(a)(iv)]]). En locales comerciales, industriales e institucionales no hay rebaja: como mínimo, la potencia nominal ([[050-300(3)]])."
      },
      { p: "**Vitrinas.** No menos de **650 W por metro**, medido a lo largo de la base ([[050-302(1)]])." },
      {
        p: "**Tablero de una vivienda unifamiliar.** Espacio para al menos **4** interruptores bipolares ([[050-108(1)]]), más **2** dispositivos adicionales para ampliaciones ([[050-108(2)]]). Si se prevé cocina o equipo trifásico, interruptor tripolar ([[050-108(3)]])."
      },
      {
        p: "**Ramales principales.** En viviendas donde se aplica la previsión de 3, 5 u 8 kW, un interruptor puede proteger hasta **dos, y solo dos**, ramales ([[050-400]]). Sus conductores no deben pasar de **2,5 mm²**; si necesitas más sección, ese circuito lleva su propio interruptor ([[050-404]])."
      },
      {
        lista: [
          "**Hasta 3 kW:** 2 circuitos, uno para alumbrado fijo y otro para tomacorrientes. Pueden ser ramales de un solo interruptor.",
          "**Más de 3 y hasta 5 kW:** 2 circuitos como mínimo.",
          "**Más de 5 y hasta 8 kW:** 3 circuitos como mínimo."
        ]
      },
      { p: "Las cantidades vienen de [[050-402]]." },
      {
        ojo: "Esta sección no lo dice todo. Por ejemplo, la protección con interruptor diferencial está en la Regla 020-132, modificada por la RM 175-2008-MEM/DM. La veremos en la Sección 020."
      }
    ]
  }
];
