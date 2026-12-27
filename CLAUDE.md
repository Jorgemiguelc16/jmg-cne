# JMG - CNE · notas para Claude

Plataforma personal de Jorge para aprender desde cero el Código Nacional de Electricidad - Utilización y normas afines.
Página estática (HTML/CSS/JS sin framework ni compilación), con el mismo orden que `../jmg-electric`. Responder en español.

## Reglas que no se rompen

- **La norma no se toca ni se inventa.** El texto sale del PDF con `npm run extraer` y se contrasta con la página.
  Toda explicación y pregunta cita su regla; lo que no es norma va en un bloque «criterio».
- `../jmg-electric` es solo de lectura desde aquí (de ahí salen los PDF, en `codigos aplicados/`).
- Los `id` de lecciones, preguntas y casos no se cambian: el progreso guardado depende de ellos.

## Dónde está cada cosa

| Carpeta           | Contenido                                                                                       |
| ----------------- | ----------------------------------------------------------------------------------------------- |
| `js/base/`        | ayudas, progreso y repaso espaciado (`almacen.js`), lista de secciones (`indice.js`)              |
| `js/calculo/`     | cálculos de la norma, sin pantalla                                                              |
| `js/contenido/sNNN/` | una carpeta por sección: `reglas` (generado), `lecciones`, `mapa`, `preguntas`, `casos`      |
| `js/aprender/`    | pantallas de estudio: lección, mapa, tipos de ejercicio, práctica, buscador                     |
| `js/interfaz/`    | inicio, progreso, menú y navegación                                                              |
| `herramientas/`   | servidor local (puerto 5190), extractor y pruebas                                               |

## Agregar una sección

1. Agregarla a `SECCIONES` en `herramientas/extraer-reglas.js`, extraer y contrastar con el PDF.
2. Revisar el Anexo B, las tablas citadas y las modificatorias (la RM 175-2008 cambia 010, 020, 060, 120, 380 y el Diagrama 1).
3. Crear `js/contenido/sNNN/`, cargarla en `index.html` e `indice.js`. Hoy la barra lateral y el inicio apuntan a la 050:
   generalizarlos con la segunda sección.
4. `npm test`.
