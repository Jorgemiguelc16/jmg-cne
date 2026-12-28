/* Pruebas («npm test»): cálculos contra cuentas hechas a mano, citas que existen en la norma, banco y mapa bien formados. */
const fs = require("fs"),
  path = require("path"),
  assert = require("assert"),
  RAIZ = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8"),
  js = [...html.matchAll(/<script src="(.+?)"/g)].map(m => m[1]),
  // todo lo que no toca la pantalla, en el orden de index.html
  datos = js.filter(f => /base|calculo|contenido/.test(f)).map(f => fs.readFileSync(path.join(RAIZ, f), "utf8"));
const X = new Function(
  "module",
  datos.join("\n") + "\nreturn {SECCIONES,NORMAS,GRUPOS_NORMAS,Demanda:Demanda,num,leerNum,avanzar};"
)(undefined);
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
for (const s of X.SECCIONES.filter(s => s.lecciones)) {
  const lec = new Set(s.lecciones.map(l => l.id)),
    citas = [...JSON.stringify(s.lecciones).matchAll(/\[\[((?:\d{3}|EM010)-[^\[\]"]+)\]\]/g)].map(m => m[1]),
    items = [...s.preguntas, ...s.casos];
  s.mapa.nodos.forEach(x => citas.push(...x.r));
  s.preguntas.forEach(p => citas.push(p.r));
  prueba("identificadores únicos", () => assert.strictEqual(new Set(items.map(p => p.id)).size, items.length));
  for (const p of items) prueba("lección de " + p.id, () => assert.ok(lec.has(p.l)));
  for (const p of s.preguntas)
    prueba("forma de " + p.id, () => {
      assert.ok(p.q && p.e && p.r);
      if (p.k === "vf") assert.strictEqual(typeof p.v, "boolean");
      else assert.ok(p.o.length > 2 && new Set(p.o.map(String)).size === p.o.length);
    });
  for (const c of s.casos)
    prueba("caso " + c.id, () => {
      for (let i = 0; i < 300; i++) {
        const g = c.gen();
        assert.ok(g.v > 0 && Number.isFinite(g.v), "respuesta " + g.v);
        assert.ok(!/NaN|undefined/.test(g.q + g.pasos), g.q);
        // el último paso muestra la misma respuesta
        const dec = g.u === "W" ? 0 : 1;
        assert.ok(g.pasos.at(-1).includes(X.num(g.v, dec)), `${g.pasos.at(-1)} / ${g.v}`);
        if (!i) citas.push(g.r);
      }
    });
  for (const c of new Set(citas))
    prueba("cita " + c, () => {
      const r = X.SECCIONES.flatMap(q => q.reglas).find(
        r => c.startsWith(r.id) && /^($|[(.])/.test(c.slice(r.id.length))
      );
      assert.ok(r, "no existe la regla");
      const ruta = c.slice(r.id.length);
      assert.ok(!ruta || r.p.some(p => p.r === ruta), "no existe la subregla");
    });
  prueba("mapa", () => {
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
  for (const s of X.SECCIONES)
    assert.ok(
      X.NORMAS.find(x => x.id === s.norma).partes.some(p => p[0] === s.id),
      s.id + " no está en su norma"
    );
});
js.forEach(f => prueba("existe " + f, () => assert.ok(fs.existsSync(path.join(RAIZ, f)))));
console.log(mal ? `${mal} de ${n} pruebas fallaron` : `${n} pruebas correctas`);
process.exit(mal ? 1 : 0);
