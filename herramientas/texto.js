/* Guarda el texto de una norma en js/contenido/textos/<id>.js, el formato que lee js/aprender/normas.js.
   reglas: [id, título, página, [[nivel, marcador, texto, página]], subtítulo] */
const fs = require("fs"),
  path = require("path"),
  DIR = path.join(__dirname, "..", "js", "contenido", "textos");
function escribirTexto(id, fuente, reglas, aviso = "Texto literal de la norma: no editar a mano.") {
  const l = reglas.map(([rid, t, pag, p, g]) => {
    const q = p.map(([n, m, x, pg]) => (pg && pg !== pag ? [n, m, x, pg] : [n, m, x]));
    return JSON.stringify(g ? [rid, t, pag, q, g] : [rid, t, pag, q]);
  });
  fs.mkdirSync(DIR, { recursive: true });
  fs.writeFileSync(
    path.join(DIR, id + ".js"),
    `/* Generado por herramientas/ desde «${fuente}». ${aviso} */\nTEXTO[${JSON.stringify(id)}] = [\n${l.join(",\n")}\n];\n`
  );
}
// Lee un texto ya generado (para pruebas y herramientas)
function leerTexto(id) {
  const TEXTO = {};
  new Function("TEXTO", fs.readFileSync(path.join(DIR, id + ".js"), "utf8"))(TEXTO);
  return TEXTO[id];
}
module.exports = { escribirTexto, leerTexto, DIR };
