/* Escribe en sw.js la lista de archivos de la plataforma y una versión sacada de su contenido («npm run version»).
   La lista sale de index.html, el manifiesto, los estilos, los textos de las normas y los símbolos. */
const fs = require("fs"),
  path = require("path"),
  crypto = require("crypto"),
  RAIZ = path.join(__dirname, "..");
const lee = f => fs.readFileSync(path.join(RAIZ, f)),
  // Git puede cambiar los finales de línea: no cuentan como cambio
  texto = f => lee(f).toString("utf8").replace(/\r\n/g, "\n"),
  halla = (s, re) => [...s.matchAll(re)].map(m => m[1]);
function calcular() {
  const l = new Set(["index.html"]);
  halla(texto("index.html"), /(?:src|href)="((?!data:|#|https?:)[^"]+)"/g).forEach(f => l.add(f));
  for (const f of [...l]) {
    if (f.endsWith(".css")) halla(texto(f), /url\(\.\.\/([^)]+)\)/g).forEach(x => l.add(x));
    if (f.endsWith(".webmanifest")) JSON.parse(texto(f)).icons.forEach(x => l.add(x.src));
  }
  // Lo que se carga cuando hace falta también se guarda, para que todo funcione sin internet
  for (const d of ["js/contenido/textos", "img/simbolos"])
    fs.readdirSync(path.join(RAIZ, d)).forEach(f => l.add(d + "/" + f));
  const archivos = [...l].sort(),
    h = crypto.createHash("sha256");
  for (const f of archivos) h.update(f).update(/\.(png|jpg|woff2)$/.test(f) ? lee(f) : texto(f));
  return { version: h.digest("hex").slice(0, 10), archivos };
}
function escrito() {
  const s = texto("sw.js");
  return {
    version: halla(s, /const VERSION = "(.*?)"/g)[0],
    archivos: JSON.parse(halla(s, /const ARCHIVOS = (\[[^\]]*\])/g)[0])
  };
}
if (require.main === module) {
  const { version, archivos } = calcular();
  const s = texto("sw.js")
    .replace(/const VERSION = ".*?"/, `const VERSION = "${version}"`)
    .replace(/const ARCHIVOS = \[[^\]]*\]/, () => "const ARCHIVOS = " + JSON.stringify(archivos, null, 2));
  fs.writeFileSync(path.join(RAIZ, "sw.js"), s.replace(/\n/g, "\r\n"));
  console.log(`Versión ${version}, ${archivos.length} archivos`);
}
module.exports = { calcular, escrito };
