/* Pruebas («npm test»): cálculos contra cuentas hechas a mano, citas que existen en la norma, banco y mapa bien formados. */
const fs = require("fs"),
  path = require("path"),
  assert = require("assert"),
  RAIZ = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8"),
  js = [...html.matchAll(/<script src="(.+?)"/g)].map(m => m[1]),
  // todo lo que no toca la pantalla, en el orden de index.html
  datos = js.filter(f => /base|calculo|contenido/.test(f)).map(f => fs.readFileSync(path.join(RAIZ, f), "utf8"));
const { leerTexto, DIR } = require("./texto.js");
const X = new Function(
  "module",
  datos.join("\n") +
    `\nordenarSecciones();
    return {SECCIONES,NORMAS,GRUPOS_NORMAS,GRUPOS_CNE,TEXTO,SIMBOLOS,TABLAS_CNE,FIGURAS,TABLA_2,SECCIONES_MM2,TABLA_16,TABLA_17,
      Demanda,num,leerNum,avanzar,esProgreso,buscarRegla,nombreRegla,fmt,enTabla};`
)(undefined);
for (const f of fs.readdirSync(DIR)) X.TEXTO[f.slice(0, -3)] = leerTexto(f.slice(0, -3));
let n = 0,
  mal = 0;
const prueba = (t, f) => {
  n++;
  try {
    f();
  } catch (e) {
    mal++;
    console.log("FALLA:", t, "\n  ", e.message);
  }
};
const D = X.Demanda,
  igual = (a, b) => assert.ok(Math.abs(a - b) < 0.01, `${a} en vez de ${b}`);

prueba("sw.js al día (si falla: npm run version)", () => {
  const v = require("./version.js");
  assert.deepStrictEqual(v.escrito(), v.calcular());
  v.calcular().archivos.forEach(f => assert.ok(fs.existsSync(path.join(RAIZ, f)), f));
});
prueba("ejemplos de las lecciones", () => {
  igual(D.corriente(6600, 220), 30);
  igual(D.basicaVivienda(150) + D.cocina(14000) + D.adicionalesVivienda([5000], true), 11550);
  igual(D.corriente(11550, 220), 52.5);
  igual(D.edificio(Array(8).fill(8500)), 34000);
  igual(D.porArea(47000, 1500, 0.75, 0.5), 30550);
});
prueba("límites de área y fracciones", () => {
  igual(D.basicaVivienda(90), 2500);
  igual(D.basicaVivienda(91), 3500);
  igual(D.basicaVivienda(181), 4500);
  igual(D.basicaDepartamento(45), 1500);
  igual(D.basicaDepartamento(46), 2500);
  igual(D.basicaDepartamento(91), 3500);
  assert.deepStrictEqual([90, 91, 150, 151, 200, 201].map(D.prevision), [3000, 5000, 5000, 8000, 8000, null]);
});
prueba("cocinas, caída, carga continua y adicionales", () => {
  igual(D.cocina(0), 0);
  igual(D.cocina(12000), 6000);
  igual(D.cocinaDerivado(17000), 10000);
  igual(D.caidaDerivado(1), 2.5);
  igual(D.caidaDerivado(2.5), 1.5);
  igual(D.factorContinua(100, 1), 0.85);
  igual(D.factorContinua(80, 1), 0.7);
  igual(D.adicionalesVivienda([5000, 5000], false), 7000);
  igual(D.adicionalesVivienda([1500], false), 0);
});
prueba("edificio: 1-2-2-15-resto y orden por carga", () => {
  igual(D.edificio(Array(21).fill(1000)), 1000 + 1300 + 800 + 4500 + 250);
  igual(D.edificio([1000, 3000, 2000]), 3000 + 0.65 * 3000);
});
prueba("números", () => {
  assert.strictEqual(X.leerNum("11 550"), 11550);
  assert.strictEqual(X.leerNum("52,5"), 52.5);
  assert.ok(Number.isNaN(X.leerNum("")) && Number.isNaN(X.leerNum("12a")));
  assert.strictEqual(X.num(11550), "11\u00a0550");
  assert.strictEqual(X.num(1234.5, 1), "1\u00a0234,5");
});
prueba("repaso espaciado", () => {
  const f = d => (d ? "2026-01-" + String(10 + d).padStart(2, "0") : "2026-01-10");
  let a = X.avanzar(null, true, f);
  assert.deepStrictEqual([a.caja, a.vence], [1, "2026-01-11"]);
  a = X.avanzar(a, true, f); // el mismo día no avanza
  assert.deepStrictEqual([a.caja, a.vence], [1, "2026-01-11"]);
  a = X.avanzar(a, false, f);
  assert.deepStrictEqual([a.caja, a.vence, a.mal], [0, "2026-01-10", 1]);
});
prueba("copias de progreso antiguas y nuevas", () => {
  const v = { lecciones: {}, items: {}, dias: {} };
  assert.ok(X.esProgreso(v) && X.esProgreso({ ...v, marcas: {}, tarjetas: {} }));
  assert.ok(!X.esProgreso(null) && !X.esProgreso({ ...v, items: [] }) && !X.esProgreso({ ...v, marcas: 3 }));
});
prueba("tablas", () => {
  for (const a of ["PVC", "XLPE"])
    for (const [m, c] of Object.entries(X.TABLA_2[a]))
      c.forEach(l => assert.strictEqual(l.length, X.SECCIONES_MM2.length, a + m));
  assert.deepStrictEqual(
    [20, 21, 60, 100].map(x => X.enTabla(X.TABLA_16, x)),
    [2.5, 4, 6, 10]
  );
  assert.deepStrictEqual(
    [100, 101, 500].map(x => X.enTabla(X.TABLA_17, x)),
    [10, 16, 95]
  );
});
const todos = X.SECCIONES.flatMap(s => [...s.preguntas, ...s.casos]);
prueba("identificadores únicos", () => {
  assert.strictEqual(new Set(todos.map(p => p.id)).size, todos.length);
  assert.strictEqual(new Set(X.SECCIONES.map(s => s.id)).size, X.SECCIONES.length);
});
// Los que ya tienen progreso guardado no pueden desaparecer ni cambiar de nombre
prueba("identificadores publicados", () => {
  const pub = require("./ids-publicados.json"),
    hay = new Set([...todos.map(p => p.id), ...X.SECCIONES.flatMap(s => s.lecciones.map(l => s.id + "-" + l.id))]);
  assert.deepStrictEqual(
    pub.filter(i => !hay.has(i)),
    []
  );
});
// Un error de escritura en un bloque de lección dejaría «undefined» en pantalla
const TIPOS = ["h", "p", "lista", "tabla", "ojo", "criterio", "ejemplo", "datos", "galeria", "figura"];
for (const s of X.SECCIONES) {
  const lec = new Set(s.lecciones.map(l => l.id)),
    citas = [...JSON.stringify([s.lecciones, s.preguntas]).matchAll(/\[\[([^\[\]"]+)\]\]/g)].map(m => m[1]);
  s.mapa.nodos.forEach(x => citas.push(...x.r));
  s.preguntas.forEach(p => citas.push(p.r));
  s.datos.forEach(d => citas.push(d[2]));
  prueba("lecciones de " + s.id, () => {
    assert.ok(s.rotulo && s.t && s.lecciones.length);
    for (const l of s.lecciones) {
      assert.ok(l.id && l.t && l.min && l.b.length, l.id);
      for (const b of l.b)
        for (const [k, x] of Object.entries(b)) {
          assert.ok(TIPOS.includes(k) && x, `${l.id}: bloque ${k}`);
          if (k === "tabla") x.f.forEach(f => assert.strictEqual(f.length, x.c.length, `${l.id}: ${f}`));
          if (k === "figura") assert.ok(X.FIGURAS[x], x);
          if (k === "galeria") x.forEach(c => assert.ok(X.SIMBOLOS[c], c));
          if (k === "datos") x.forEach(d => assert.strictEqual(d.length, 3, l.id));
        }
    }
  });
  prueba("símbolos de " + s.id, () => {
    for (const [, c] of JSON.stringify([s.lecciones, s.preguntas]).matchAll(/\{\{([\d-]+)\}\}/g))
      assert.ok(fs.existsSync(path.join(RAIZ, "img/simbolos", c + ".png")), c);
  });
  for (const p of [...s.preguntas, ...s.casos]) prueba("lección de " + p.id, () => assert.ok(lec.has(p.l)));
  for (const p of s.preguntas)
    prueba("forma de " + p.id, () => {
      assert.ok(p.q && p.e && p.r);
      if (p.k === "vf") return assert.strictEqual(typeof p.v, "boolean");
      if (p.k === "cla") {
        const el = Object.values(p.o).flat();
        assert.ok(Object.keys(p.o).length > 1 && el.length > 2 && new Set(el).size === el.length);
        return;
      }
      assert.ok(["op", "com", "rel", "ord"].includes(p.k), p.k);
      if (p.k === "com") assert.ok(/_{3,}/.test(p.q));
      assert.ok(p.o.length > 2 && new Set(p.o.map(String)).size === p.o.length);
      if (p.k === "rel") assert.strictEqual(new Set(p.o.map(x => x[0])).size, p.o.length);
    });
  for (const c of s.casos)
    prueba("caso " + c.id, () => {
      for (let i = 0; i < 300; i++) {
        const g = c.gen();
        assert.ok(g.v > 0 && Number.isFinite(g.v), "respuesta " + g.v);
        assert.ok(g.q && g.u && g.r && !/NaN|undefined|null/.test(g.q + g.pasos), g.q);
        // el último paso muestra la misma respuesta, y la pantalla no la redondea más de lo que se acepta
        assert.ok(
          [0, 1, 2, 3].some(d => g.pasos.at(-1).includes(X.num(g.v, d))),
          `${g.pasos.at(-1)} / ${g.v}`
        );
        assert.ok(
          Math.abs(X.leerNum(X.num(g.v, g.v < 10 ? 2 : 1)) - g.v) <= g.v * 0.01 + 1e-9,
          "se redondea demasiado: " + g.v
        );
        citas.push(g.r);
      }
    });
  for (const c of new Set(citas))
    prueba(`cita ${c} en ${s.id}`, () => {
      assert.notStrictEqual(X.nombreRegla(c), "");
      if (c.startsWith("T-")) return assert.ok(X.TABLAS_CNE[c.slice(2)], "no existe la tabla");
      const b = X.buscarRegla(c);
      assert.ok(b, "no existe la regla");
      assert.ok(!b.ruta || b.regla.p.some(p => p.r === b.ruta || p.r.startsWith(b.ruta)), "no existe la subregla");
    });
  prueba("mapa de " + s.id, () => {
    const ids = new Set(s.mapa.nodos.map(x => x.id));
    s.mapa.lazos.forEach(([a, b]) => assert.ok(ids.has(a) && ids.has(b), a + b));
  });
}
prueba("biblioteca", () => {
  const g = new Set(X.GRUPOS_NORMAS.map(x => x.id)),
    dir = path.join(RAIZ, "..", "jmg-electric", "codigos aplicados");
  assert.strictEqual(new Set(X.NORMAS.map(x => x.id)).size, X.NORMAS.length);
  for (const x of X.NORMAS) {
    assert.ok(g.has(x.g) && x.partes.length, x.id);
    x.partes.forEach(([id, t, pag]) => assert.ok(id && t && pag >= 0 && pag <= x.pags, `${x.id} ${id}: página ${pag}`));
    if (fs.existsSync(dir)) assert.ok(fs.existsSync(path.join(dir, x.archivo)), "no está " + x.archivo);
  }
  // Todas las normas se pueden estudiar, y ninguna sección del CNE queda fuera del orden de estudio
  X.NORMAS.forEach(x =>
    assert.ok(
      X.SECCIONES.some(s => s.norma === x.id),
      x.id + " sin lecciones"
    )
  );
  const cne = X.SECCIONES.filter(s => s.norma === "cne").map(s => s.id),
    orden = X.GRUPOS_CNE.flatMap(g => g.s);
  assert.deepStrictEqual([...cne].sort(), [...orden].sort());
  for (const x of X.NORMAS.filter(x => x.id !== "cne"))
    x.partes.forEach(
      p =>
        p[4] &&
        assert.ok(
          X.TEXTO[x.id].some(r => r[0] === p[4]),
          `${x.id}: ${p[4]}`
        )
    );
});
js.forEach(f => prueba("existe " + f, () => assert.ok(fs.existsSync(path.join(RAIZ, f)))));
console.log(mal ? `${mal} de ${n} pruebas fallaron` : `${n} pruebas correctas`);
process.exit(mal ? 1 : 0);
