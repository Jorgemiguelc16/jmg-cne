/* Qué se está estudiando: una sección, el CNE completo o todas las normas. Las sesiones, el examen, el reto y las tarjetas
   reciben un «ámbito» {id, rotulo, t, ss, volver}. */
ordenarSecciones();
const itemsDe = s => [...s.preguntas, ...s.casos],
  seccionesDe = n => SECCIONES.filter(s => s.norma === n.id),
  seccionDe = p => SECCIONES.find(s => itemsDe(s).includes(p));
function ambito(id) {
  if (id === "todo") return { id, rotulo: "Todas las normas", ss: SECCIONES, volver: "repaso" };
  if (id === "cne") return { id, rotulo: "CNE Utilización", ss: seccionesDe(norma("cne")), volver: "n/cne" };
  const s = seccion(id);
  return s && { id, rotulo: s.rotulo, ss: [s], volver: "s/" + id };
}
// En un ámbito grande se pregunta de lo ya empezado; si todavía no hay nada, de lo esencial
function seccionesActivas(a) {
  if (a.ss.length === 1) return a.ss;
  const vistas = a.ss.filter(s => s.lecciones.some(l => leida(s, l)));
  return vistas.length ? vistas : a.ss.filter(s => s.esencial);
}
const leida = (s, l) => !!Almacen.d.lecciones[s.id + "-" + l.id],
  leidas = s => s.lecciones.filter(l => leida(s, l)).length,
  suma = (l, f) => l.reduce((n, x) => n + f(x), 0),
  // [dominados, total] de una sección o de una lección
  dominio = (s, l) => {
    const it = itemsDe(s).filter(p => !l || p.l === l);
    return [it.filter(p => Almacen.dominada(p.id)).length, it.length];
  },
  acertados = s => itemsDe(s).filter(p => Almacen.d.items[p.id]?.ok).length,
  pendientes = (ss = SECCIONES) => ss.flatMap(itemsDe).filter(p => Almacen.pendiente(p.id));

/* Tarjetas de memoria: los datos clave de las lecciones y las preguntas de alternativas que se entienden sin ver las opciones.
   Tienen su propio repaso espaciado, aparte del de los ejercicios. */
const clave = t =>
  sinTildes(t)
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 60);
const SIN_OPCIONES = /\b(cuál(es)? de (estos|estas|los siguientes|las siguientes)|SÍ |NO |excepto)\b/;
const tarjetasDe = s => [
  ...s.datos.map(([dato, que, r]) => ({ id: `${s.id}-d-${clave(que)}`, f: que, d: dato, r, dato: true })),
  ...s.preguntas
    .filter(p => p.k === "op" && !SIN_OPCIONES.test(p.q))
    .map(p => ({ id: "t-" + p.id, f: p.q, d: String(p.o[0]), e: p.e, r: p.r }))
];
const tarjetaVista = t => !!Almacen.d.tarjetas?.[t.id],
  tarjetaVence = t => tarjetaVista(t) && Almacen.d.tarjetas[t.id].vence <= hoy(),
  tarjetasHoy = (ss = SECCIONES) => ss.flatMap(tarjetasDe).filter(tarjetaVence);

/* Cifras: preguntas que salen solas del texto literal, ocultando una cantidad con su unidad */
const SIN_CIFRAS = ["ntp399", "medidores", "simbolos", "Tablas"],
  UNIDAD =
    "mm²|mm2|mm|cm²|cm2|cm|m²|m2|km|m|kVA|VA|kV|V|kW|W|mA|A|%|°C|lux|Hz|Ω|kg|horas?|minutos?|segundos?|días hábiles|días calendario|días|años?|meses|pulgadas",
  CANTIDAD = new RegExp(
    `(?<![\\d.,\\w-])(\\d{1,3}(?:[ \\u00a0]\\d{3})+|\\d+(?:[.,]\\d+)?)[ \\u00a0]?(${UNIDAD})(?![\\wáéíóúñ²³/])`,
    "g"
  );
const valorDe = t => +t.replace(/[^\d.,]/g, "").replace(",", ".");
function cantidadesDe(x) {
  return [...x.matchAll(CANTIDAD)].map(m => {
    const u = m[2].replace(/m2$/, "m²"), // el PDF escribe a veces «mm2»
      n = m[1].replace(/\s/g, "");
    // «1000 V» y «1 000 V» son la misma cifra: se escriben igual
    return { t: `${/^\d{4,}$/.test(n) ? num(+n) : m[1].replace(/\s/g, "\u00a0")}\u00a0${u}`, u, m: m[0] };
  });
}
function cifrasDe(s, reglas) {
  if (SIN_CIFRAS.includes(s.id)) return [];
  const todas = {},
    sal = [],
    vistos = new Set();
  for (const g of reglas) for (const p of g.p) for (const c of cantidadesDe(p.x)) (todas[c.u] ??= new Set()).add(c.t);
  for (const g of reglas)
    g.p.forEach((p, i) => {
      // Un inciso no se entiende sin la frase que lo abre
      const abre = p.n > 1 ? g.p.slice(0, i).findLast(a => a.n < p.n)?.x : "";
      // La oración que lleva la cifra; una muy corta no se entiende sola y una muy larga cansa
      for (const o of p.x.split(/(?<=[.;:])\s+(?=[A-ZÁÉÍÓÚ(])/)) {
        if (o.length < 45 || o.length > 420) continue;
        const suyas = cantidadesDe(o);
        if (suyas.length > 4) continue; // es una tabla escrita de corrido
        for (const c of suyas) {
          const otras = [...todas[c.u]].filter(t => !suyas.some(x => x.t === t) && valorDe(t) !== valorDe(c.t)),
            q = o
              .split(c.m)
              .join(" ____ ")
              .replace(/ {2,}/g, " ")
              .replace(/____ \.(?= [a-záéíóú])/g, "____") // «1.20 m. de ancho»
              .replace(/____ ([.,;:)])/g, "____$1")
              .trim(),
            k = g.id + p.r + q;
          if (vistos.has(k) || q.length < 40 || q.startsWith("____")) continue;
          vistos.add(k);
          sal.push({ k: "op", cifra: true, titulo: g.t, abre, q, buena: c.t, otras, r: g.id + p.r });
        }
      }
    });
  // Hacen falta tres cifras distintas con la misma unidad para que las opciones sean creíbles
  return sal.filter(p => p.otras.length >= 3);
}
// Las otras opciones son cifras del mismo texto, de tamaño parecido
function conOpciones(p) {
  const valores = new Set(),
    unicas = p.otras.filter(t => !valores.has(valorDe(t)) && valores.add(valorDe(t))),
    lejos = t => Math.abs(Math.log(valorDe(t) || 1) - Math.log(valorDe(p.buena) || 1)),
    cerca = unicas.sort((a, b) => lejos(a) - lejos(b)).slice(0, 6);
  return { ...p, o: [p.buena, ...mezclar(cerca).slice(0, 3)], e: `El texto dice **${p.buena}**.` };
}
async function traerCifras(ss) {
  const l = await Promise.all(
    ss.map(s =>
      SIN_CIFRAS.includes(s.id)
        ? []
        : cargarTexto(s.id).then(
            r => cifrasDe(s, r),
            () => []
          )
    )
  );
  return l.flat();
}
