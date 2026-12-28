# JMG - CNE · notas para Claude

Plataforma personal de Jorge para aprender desde cero el Código Nacional de Electricidad - Utilización y normas afines.
Página estática (HTML/CSS/JS sin framework ni compilación), con el mismo orden que `../jmg-electric`. Responder en español.

## Reglas que no se rompen

- **La norma no se toca ni se inventa.** El texto sale del PDF con `npm run extraer` y se contrasta con la página.
  Toda explicación y pregunta cita su regla; lo que no es norma va en un bloque «criterio».
- `../jmg-electric` es solo de lectura desde aquí (de ahí salen los PDF, en `codigos aplicados/`).
- Los `id` de lecciones, preguntas y casos no se cambian: el progreso guardado depende de ellos.

## Dónde está cada cosa

| Carpeta              | Contenido                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------- |
| `js/base/`           | ayudas, progreso y repaso espaciado (`almacen.js`), lista de secciones (`indice.js`)              |
| `js/calculo/`        | cálculos de la norma, sin pantalla                                                                |
| `js/contenido/sNNN/` | una carpeta por sección: `reglas` (generado), `lecciones`, `mapa`, `preguntas`, `casos`           |
| `js/aprender/`       | pantallas de estudio: lección, mapa, tipos de ejercicio, práctica, buscador                       |
| `fuentes/`           | IBM Plex, las letras de JMG Electric (licencia OFL), guardada aquí para que funcione sin internet |
| `js/interfaz/`       | inicio, dibujos (unifilar y edificios), biblioteca, progreso, menú y navegación                   |
| `herramientas/`      | servidor local (puerto 5190), extractor y pruebas                                                 |

## Orden del contenido

Norma → sección → lecciones, mapa, práctica, casos y texto. `js/contenido/normas.js` es la biblioteca (todas las normas y su
índice con páginas del PDF); `js/base/indice.js`, las secciones que ya se pueden estudiar. Toda cita dice de qué norma es
(`nombreRegla` en `util.js`): `050-104(3)` es CNE y `EM010-7.1` es EM.010.

## Estilo y uso sin internet

- El estilo es el de JMG Electric (tema grafito y oro): torre de noche, logo JMG, IBM Plex Serif/Sans/Mono, cuadrícula, tarjetas
  blancas y línea dorada. Nada de ilustraciones de otro estilo.
- La plataforma se usa sin internet: nada se carga de otros sitios. Antes de publicar, `npm run version` actualiza `sw.js`;
  sin eso, los equipos con la app instalada no reciben los cambios.

## Agregar una sección

1. CNE: agregarla a `SECCIONES` en `herramientas/extraer-reglas.js`, extraer y contrastar con el PDF. Otra norma: un extractor
   propio, como `extraer-em010.js`.
2. Revisar el Anexo B, las tablas citadas y las modificatorias (la RM 175-2008 cambia 010, 020, 060, 120, 380 y el Diagrama 1).
3. Crear su carpeta en `js/contenido/`, cargarla en `index.html` y en `indice.js` con el mismo id que su parte en `normas.js`.
4. La NTP 399.010-1 tiene derechos reservados (INACAL): explicar con palabras propias, no publicar su texto.
5. `npm test`.
