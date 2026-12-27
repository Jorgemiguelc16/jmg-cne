/* Extrae del PDF del CNE el texto literal de una sección y escribe js/contenido/sNNN/reglas.js («npm run extraer»).
   No se corrige ni se resume nada: las erratas del documento se conservan. Para otra sección, agregarla a SECCIONES
   y contrastar el resultado con el PDF antes de escribir lecciones. Necesita pdftotext. */
const { execFileSync } = require("child_process"),
  fs = require("fs"),
  path = require("path");
const RAIZ = path.join(__dirname, ".."),
  PDF = path.join(RAIZ, "..", "jmg-electric", "codigos aplicados", "CNE - 2006.pdf");
const SECCIONES = {
  "050": {
    desde: 58,
    hasta: 69,
    titulos: [
      "Generalidades",
      "Acometidas y Alimentadores",
      "Circuitos Derivados",
      "Ramales Principales y Circuitos Derivados en Unidades de Vivienda"
    ],
    // reglas cuyo título ocupa dos líneas en el PDF
    tituloDoble: ["050-110"]
  }
};
const RUIDO =
  /^(CÓDIGO NACIONAL DE|SECCIÓN \d|Sección \d+ .*Pág|2005$|Ministerio de Energía y Minas$|http:|Dirección General de Electricidad$|email:)/;
const nivel = m => (/^\d$/.test(m) ? 1 : /^[ivx]+$/.test(m) ? 3 : /^[a-h]$/.test(m) ? 2 : 4);

for (const [sec, c] of Object.entries(SECCIONES)) {
  const bruto = execFileSync(
    "pdftotext",
    ["-raw", "-enc", "UTF-8", "-f", c.desde, "-l", c.hasta, PDF, "-"].map(String),
    {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }
  );
  const reglas = [];
  let r = null,
    p = null,
    faltaTitulo = false;
  bruto.split("\f").forEach((hoja, i) => {
    const pag = c.desde + i;
    for (let l of hoja.split(/\r?\n/)) {
      l = l.trim();
      if (!l || RUIDO.test(l) || c.titulos.includes(l)) continue;
      const cab = l.match(new RegExp(`^(${sec}-\\d{3}) (\\D.*)$`));
      if (cab) {
        r = { id: cab[1], t: cab[2], pag, p: [] };
        reglas.push(r);
        p = null;
        faltaTitulo = c.tituloDoble.includes(r.id);
        continue;
      }
      if (!r) continue;
      if (faltaTitulo) {
        r.t += " " + l;
        faltaTitulo = false;
        continue;
      }
      let m,
        hubo = false;
      // marcador al inicio: (1), (a), (iv), (A) o a), seguido de mayúscula, cifra u otro marcador
      while ((m = l.match(/^\(?(\d|[a-h]|[ivx]+|[A-H])\) (?=[A-ZÁÉÍÓÚ0-9(])(.*)$/))) {
        p = { n: nivel(m[1]), m: m[1], x: "", pag };
        r.p.push(p);
        l = m[2];
        hubo = true;
      }
      if (!p || /^(Nota:|Ramal Principal:)/.test(l)) {
        p = { n: 0, m: "", x: "", pag };
        r.p.push(p);
      }
      p.x += (p.x && !hubo ? " " : "") + l;
    }
  });
  // ruta completa de cada párrafo: (1)(a)(iv)
  for (const g of reglas) {
    const pila = [];
    for (const q of g.p) {
      pila.length = Math.max(q.n, 0);
      if (q.n) pila[q.n] = `(${q.m})`;
      q.r = pila.filter(Boolean).join("");
    }
  }
  const dir = path.join(RAIZ, "js", "contenido", "s" + sec);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, "reglas.js"),
    `/* Generado por herramientas/extraer-reglas.js desde «CNE - 2006.pdf». Texto literal de la norma: no editar a mano. */\nconst REGLAS_${sec} = ${JSON.stringify(reglas, null, 1)};\n`
  );
  console.log(`Sección ${sec}: ${reglas.length} reglas, ${reglas.reduce((s, g) => s + g.p.length, 0)} párrafos`);
}
