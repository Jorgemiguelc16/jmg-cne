# JMG - CNE · notas para Claude

Plataforma personal de Jorge para aprender desde cero el Código Nacional de Electricidad - Utilización y normas afines.
Página estática (HTML/CSS/JS sin framework ni compilación), con el mismo orden que `../jmg-electric`. Responder en español.

## Reglas que no se rompen

- **La norma no se toca ni se inventa.** El texto sale del PDF con `npm run extraer` y se contrasta con la página.
  Toda explicación y pregunta cita su regla; lo que no es norma va en un bloque «criterio».
- `../jmg-electric` es solo de lectura desde aquí (de ahí salen los PDF, en `codigos aplicados/`).
- Los `id` de lecciones, preguntas y casos no se cambian: el progreso guardado depende de ellos.

## Dónde está cada cosa

| Carpeta                     | Contenido                                                                                                            |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `js/base/`                  | ayudas, progreso y repaso espaciado (`almacen.js`), citas y textos (`citas.js`), registro de secciones (`indice.js`) |
| `js/calculo/`               | cálculos de la norma y tablas del CNE, sin pantalla                                                                  |
| `js/contenido/cne/NNN.js`   | una sección del CNE: lecciones, preguntas, casos y mapa en formato corto (explicado en `indice.js`)                  |
| `js/contenido/otras/`       | las otras normas, con el mismo formato. `s050/` y `em010/` son las primeras y usan el formato largo                  |
| `js/contenido/textos/`      | texto literal de cada norma, generado; se carga solo cuando se abre                                                  |
| `js/aprender/`              | qué se estudia (`ambito.js`), lección por pasos, mapa, ejercicios, práctica, examen y reto, tarjetas, buscador       |
| `js/interfaz/`              | inicio (elegir la norma), ruta de una sección y página del CNE (`normas.js`), progreso, menú y navegación            |
| `fuentes/`, `img/simbolos/` | IBM Plex (licencia OFL) y símbolos recortados de la Norma DGE                                                        |
| `herramientas/`             | servidor local (puerto 5190), extractores y pruebas                                                                  |

## Orden

Inicio → norma → (en el CNE, sección) → ruta fija: Aprende, Conecta, Practica, Memoriza, Reto y Examen. `js/contenido/normas.js` es la
biblioteca: todas las normas por tema, su índice con páginas y `GRUPOS_CNE`, el orden de estudio de las secciones.
Toda cita dice de qué norma es (`nombreRegla` en `citas.js`): `050-104(3)` es CNE, `EM010-7.1` es EM.010, `T-17` es una tabla.

## Textos

- `npm run extraer` los regenera desde los PDF. DS 002, DS 029 e ITSE son imágenes: se leyeron con reconocimiento de letra y se
  corrigieron a mano en `arreglos.json` y `textos-copiados.js`; los artículos sin corregir solo muestran título y página.
- La NTP 399.010-1 tiene derechos reservados (INACAL): se explica con palabras propias, no se publica su texto.
- En la Tabla 2, XLPE A2 con 3 conductores y 25 mm², el PDF trae 69 A: parece errata. Se deja tal cual y avisado.

## Estilo y uso sin internet

- El estilo es el de JMG Electric (tema grafito y oro): torre de noche, logo JMG, IBM Plex Serif/Sans/Mono, cuadrícula, tarjetas
  blancas y línea dorada. Nada de ilustraciones de otro estilo.
- La plataforma se usa sin internet: nada se carga de otros sitios. Antes de publicar, `npm run version` actualiza `sw.js`;
  sin eso, los equipos con la app instalada no reciben los cambios.

## Agregar o cambiar contenido

1. Leer la regla en `js/contenido/textos/` y, si hay duda, en la página del PDF. Revisar el Anexo B y las modificatorias (la RM
   175-2008 cambia 010, 020, 060, 120, 380 y el Diagrama 1).
2. Escribir en el formato corto. Una norma nueva va además en `normas.js`, `citas.js` (cómo se cita), un extractor e `index.html`.
3. `npm run version` y `npm test`: revisa citas, casos, tablas, símbolos y que no desaparezcan identificadores publicados
   (`herramientas/ids-publicados.json`; al publicar preguntas nuevas, agregarlas ahí).
