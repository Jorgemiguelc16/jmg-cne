/* Extrae del PDF el texto literal de los artículos de la EM.010 (2019) y escribe js/contenido/em010/reglas.js.
   Las tablas de iluminación del anexo no se copian: se abre el PDF en su página. Solo se rehacen las ligaduras (ﬁ, ﬂ). */
const { execFileSync } = require("child_process"),
  fs = require("fs"),
  path = require("path");
const RAIZ = path.join(__dirname, ".."),
  PDF = path.join(RAIZ, "..", "jmg-electric", "codigos aplicados", "EM.010-2019.pdf");
const hojas = execFileSync("pdftotext", ["-raw", "-enc", "UTF-8", "-f", "4", "-l", "9", PDF, "-"], {
  encoding: "utf8",
  stdio: ["ignore", "pipe", "ignore"]
})
  .replace(/\r/g, "")
  .replace(/ﬁ ?/g, "fi")
  .replace(/ﬂ ?/g, "fl")
  // subíndices que el PDF pone en otra línea
  .replace(/\(T\nCP\n?\)/g, "(Tcp)")
  .replace(/T\nCP\n\./g, "Tcp.")
  .replace(/R\na\n\./g, "Ra.")
  .replace(/U\no\n\./g, "Uo.")
  .replace(/UGR\nL\n?/g, "UGRL ")
  .split("\f");
const RUIDO =
  /^(El Peruano \/|Martes 12 de|\d+ ?NORMAS LEGALES|NORMAS LEGALES|Cap[ií]tulo I|DISPOSICIONES GENERALES|LINEAMIENTOS|ELECTRICAS INTERIORES|\d+$)/;
const reglas = [];
let r = null,
  p = null,
  indice = 0,
  fin = false;
hojas.forEach((h, i) => {
  for (let l of h.split("\n")) {
    l = l.trim();
    if (/^Artículo 1\. ?-/.test(l)) indice++;
    if (indice < 3 && !(indice === 2 && /^Artículo 1\.- Objeto/.test(l)) && !reglas.length) {
      if (!(indice >= 2 && /^Artículo 1\.- Objeto$/.test(l))) continue;
    }
    if (fin || !l || RUIDO.test(l)) continue;
    if (l === "REQUISITOS MÍNIMOS DE ILUMINACIÓN" && r.id === "EM010-A" && r.p.length) {
      fin = true;
      continue;
    }
    const a = l.match(/^Artículo (\d+)\.- (.+)$/);
    if (a || l === "ANEXO") {
      r = a
        ? { id: "EM010-" + a[1], t: a[2], pag: 4 + i, p: [] }
        : { id: "EM010-A", t: "Requisitos mínimos de iluminación", pag: 4 + i, p: [] };
      reglas.push(r);
      p = null;
      continue;
    }
    if (l === "REQUISITOS MÍNIMOS DE ILUMINACIÓN") continue;
    const art = r.id.slice(6);
    let m, n, marca, ruta;
    if ((m = l.match(new RegExp(`^${art}\\.(\\d+)\\.? (.*)$`)))) [n, marca, ruta] = [1, `${art}.${m[1]}`, "." + m[1]];
    else if (art === "8" && (m = l.match(/^([1-6])\. ([A-Z].*)$/))) [n, marca, ruta] = [1, m[1], `(${m[1]})`];
    else if ((m = l.match(/^(i|ii|iii|iv|v|vi|vii)\) (.*)$/))) [n, marca, ruta] = [3, m[1] + ")", null];
    else if ((m = l.match(/^([a-g])\) (.*)$/))) [n, marca, ruta] = [2, m[1] + ")", null];
    else if (
      (m = l.match(
        /^()(- Planos .*|Método [12]:.*|Columna \d:.*|Los planos son.*|De acuerdo a la naturaleza.*|En la elaboración de planos.*|El factor de mantenimiento depende.*|El proyectista debe establecer.*|Las definiciones especificadas.*)$/
      ))
    )
      [n, marca, ruta] = [2, "", null];
    if (m) {
      p = { n, m: marca, x: m[2], pag: 4 + i, r: ruta || "" };
      r.p.push(p);
    } else if (!p) {
      p = { n: 0, m: "", x: l, pag: 4 + i, r: "" };
      r.p.push(p);
    } else p.x += " " + l;
  }
});
// a) y b) heredan la ruta del numeral que los contiene
for (const g of reglas) {
  let base = "";
  for (const q of g.p) {
    if (q.n === 1) base = q.r;
    else if (q.n > 1) q.r = base;
  }
}
fs.writeFileSync(
  path.join(RAIZ, "js", "contenido", "em010", "reglas.js"),
  `/* Generado por herramientas/extraer-em010.js desde «EM.010-2019.pdf». Texto literal de la norma: no editar a mano. */\nconst REGLAS_EM010 = ${JSON.stringify(reglas, null, 1)};\n`
);
console.log(`EM.010: ${reglas.length} artículos, ${reglas.reduce((s, g) => s + g.p.length, 0)} párrafos`);
