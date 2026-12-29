/* Secciones que se estudian. Cada archivo de js/contenido/ se registra con SECCION(id, datos). Formato corto:
   lecciones: [["l1", "Título", "bajada", [bloques]]]. Bloques: "párrafo", {s} subtítulo (abre un paso), {l} lista,
     {t: [cabeceras, filas]}, {o} ojo, {c} criterio (no es norma), {e: ["texto", [pasos]]} ejemplo,
     {k: [["dato", "qué es", "cita"]]} datos clave, {g: [códigos]} símbolos, {figura}
   preguntas: [["q1", "l1", tipo, pregunta, respuesta, explicación, cita]]. Tipos: op (la primera es la correcta), vf,
     rel (parejas), ord, cla ({grupo: [elementos]}), com (frase con ___)
   casos: [{id, l, r, gen() → {q, v, u, pasos}}]
   mapa: ["Raíz", "descripción", [citas], [["Concepto", "relación", "descripción", [citas], [[hijo, relación, descripción, [citas]]]]]]
   El progreso guardado depende de los id: no se cambian. */
const SECCIONES = [];
const seccion = id => SECCIONES.find(s => s.id === id),
  norma = id => NORMAS.find(n => n.id === id);
const BLOQUE_LARGO = {
  s: x => ({ h: x }),
  l: x => ({ lista: x }),
  t: ([c, f]) => ({ tabla: { c, f } }),
  o: x => ({ ojo: x }),
  c: x => ({ criterio: x }),
  e: ([t, pasos]) => ({ ejemplo: { t, pasos } }),
  k: x => ({ datos: x }),
  g: x => ({ galeria: x }),
  figura: x => ({ figura: x })
};
const bloque = b => {
  if (typeof b === "string") return { p: b };
  const k = Object.keys(b)[0];
  return BLOQUE_LARGO[k](b[k]);
};
// Mapa en árbol → nodos y lazos, como los mapas dibujados a mano, con el árbol para ordenarlo en pantalla
function mapaArbol([t, d, r, ramas]) {
  const nodos = [{ id: "n", t, d, r, g: "raiz" }],
    lazos = [];
  ramas.forEach(([t1, rel1, d1, r1, hijos = []], i) => {
    const id = "n" + i;
    nodos.push({ id, t: t1, d: d1, r: r1, g: "rama" });
    lazos.push(["n", id, rel1]);
    hijos.forEach(([t2, rel2, d2, r2], j) => {
      nodos.push({ id: id + "-" + j, t: t2, d: d2, r: r2, g: "hoja" });
      lazos.push([id, id + "-" + j, rel2]);
    });
  });
  return { arbol: true, nodos, lazos };
}
function SECCION(id, d) {
  const corto = Array.isArray(d.lecciones[0]),
    n = NORMAS.find(x => x.id === id) || norma("cne"),
    parte = n.id === "cne" ? n.partes.find(p => p[0] === id) : null;
  const s = {
    id,
    norma: n.id,
    rotulo: parte ? (id === "Tablas" ? "CNE, Tablas" : "CNE, Sección " + id) : n.corto,
    t: parte ? parte[1] : n.nombre,
    esencial: parte ? !!parte[3] : false,
    lecciones: d.lecciones,
    mapa: d.mapa,
    preguntas: d.preguntas,
    casos: d.casos || [],
    // Datos clave que no salen de una lección en formato corto
    datos: d.datos || []
  };
  if (corto) {
    s.lecciones = d.lecciones.map(([i, t, min, b]) => ({ id: i, t, min, b: b.map(bloque) }));
    s.preguntas = d.preguntas.map(([i, l, k, q, x, e, r]) => ({
      id: `${id}-${i}`,
      l,
      k,
      q,
      [k === "vf" ? "v" : "o"]: x,
      e,
      r
    }));
    s.casos = s.casos.map(c => ({ ...c, id: `${id}-${c.id}`, gen: () => ({ r: c.r, ...c.gen() }) }));
    s.mapa = mapaArbol(d.mapa);
    s.datos = s.lecciones.flatMap(l => l.b.flatMap(b => b.datos || []));
  }
  SECCIONES.push(s);
}
// Pone las secciones en el orden de la biblioteca y del plan de estudio del CNE
function ordenarSecciones() {
  const orden = NORMAS.flatMap(n => (n.id === "cne" ? GRUPOS_CNE.flatMap(g => g.s) : [n.id]));
  SECCIONES.sort((a, b) => orden.indexOf(a.id) - orden.indexOf(b.id));
}
