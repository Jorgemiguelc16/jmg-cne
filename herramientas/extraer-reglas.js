/* Extrae del PDF del CNE el texto literal de todas sus secciones y escribe js/contenido/textos/NNN.js («npm run extraer»).
   No se corrige ni se resume nada: las erratas del documento se conservan. Cada regla: [id, título, página, párrafos, subtítulo],
   y cada párrafo: [nivel, marcador, texto, página si cambia]. Comprueba que no se pierda ninguna palabra. Necesita pdftotext. */
const { execFileSync } = require("child_process"),
  fs = require("fs"),
  path = require("path"),
  { NORMAS } = require("../js/contenido/normas.js"),
  { escribirTexto } = require("./texto.js");
const PDF = path.join(__dirname, "..", "..", "jmg-electric", "codigos aplicados", "CNE - 2006.pdf");
const RUIDO =
  /^(CÓDIGO NACIONAL DE( ELECTRICIDAD.*)?|SECCI[ÓO]N \d+.*|Sección \d+ .*P[áa]g.*|2005|Ministerio de Energía y Minas|http:.*|Dirección General de Electricidad|email:.*|ELECTRICIDAD.*UTILIZACI.N|Pág.*de.*|Y SISTEMAS DE SEGURIDAD PERIMETRAL – CERCOS ELÉCTRICOS|(PIROXILINA Y|INCLUYENDO DEPÓSITOS DE) PELÍCULAS.*)$/;
const LAZO = /( (de|del|la|las|el|los|o|y|e|en|con|para|a|al|por|que|sin|sobre)|,|\()$/;
const ROMANO = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];
const sigue = (n, a, m) => {
  if (n === 1) return +m === (a ? +a + 1 : 1);
  if (n === 3) return ROMANO.indexOf(m) === (a ? ROMANO.indexOf(a) + 1 : 0);
  const base = n === 2 ? "a" : "A";
  return m.length === 1 && m.charCodeAt(0) === (a ? a.charCodeAt(0) + 1 : base.charCodeAt(0));
};
// Nivel del marcador según los que ya están abiertos: «i» sigue a «h», o empieza la lista (i), (ii)…
function nivel(m, abiertos) {
  if (/^\d+$/.test(m)) return 1;
  if (/^[A-Z]$/.test(m)) return 4;
  if (ROMANO.includes(m)) {
    if (abiertos[3] && sigue(3, abiertos[3], m)) return 3;
    if (m.length === 1 && abiertos[2] && sigue(2, abiertos[2], m)) return 2;
    return 3;
  }
  return 2;
}
const partes = NORMAS[0].partes.filter(p => /^\d/.test(p[0])),
  tablas = NORMAS[0].partes.find(p => p[0] === "Tablas")[2];
const hojas = execFileSync("pdftotext", ["-raw", "-enc", "UTF-8", "-l", String(tablas - 1), PDF, "-"], {
  encoding: "utf8",
  maxBuffer: 1 << 27,
  stdio: ["ignore", "pipe", "ignore"]
}).split("\f");
let total = 0;
const informe = [];
partes.forEach(([sec, titulo, desde], k) => {
  const hasta = (partes[k + 1]?.[2] || tablas) - 1,
    lineas = [];
  for (let pag = desde; pag <= hasta; pag++)
    for (let l of hojas[pag - 1].split(/\r?\n/)) {
      l = l.trim();
      if (l && !RUIDO.test(l)) lineas.push([l, pag]);
    }
  const reglas = [];
  let r = null,
    p = null,
    abiertos = [],
    previas = [], // líneas antes de la primera regla
    ultimo = -1;
  const nuevo = (n, m, pag) => {
    p = { n, m, l: [], pag };
    r.p.push(p);
  };
  for (let i = 0; i < lineas.length; i++) {
    let [l, pag] = lineas[i];
    // algunas están impresas sin el cero inicial: «20-302.», «40-212»
    const cab = l.match(new RegExp(`^(?:${sec}|${+sec})-(\\d{3,4})\\.? ?((?:\\(Esta|[A-ZÁÉÍÓÚÑ¿]).*)$`));
    if (cab && +cab[1] > ultimo && !(l.startsWith(sec) && /^\S+\./.test(l))) {
      // subtítulo: las líneas sin punto que quedaron justo antes de la regla
      const cola = r ? (p ? p.l : []) : previas,
        g = [];
      const suelto = !r || (p && !p.m && r.p.length > 1); // el subtítulo pudo quedar como párrafo propio
      while (
        cola.length > (suelto ? 0 : 1) &&
        !/[.:;]$|\)$/.test(cola[cola.length - 1]) &&
        g.length < 3 &&
        cola[cola.length - 1].length < 74
      )
        g.unshift(cola.pop());
      if (r && g.length && !/^[A-ZÁÉÍÓÚÑ]/.test(g[0])) cola.push(...g.splice(0));
      if (r && p && !p.l.length && !p.m) r.p.pop();
      while (!r && g.length && g[0] === g[0].toUpperCase()) previas.push(g.shift()); // el título de la sección
      ultimo = +cab[1];
      r = { id: `${sec}-${cab[1]}`, impreso: l.slice(0, l.indexOf(cab[2])), t: cab[2], pag, p: [], g: g.join(" ") };
      reglas.push(r);
      p = null;
      abiertos = [];
      // título de dos o tres líneas
      for (let j = 0; j < 3 && !/[.:]$/.test(r.t); j++) {
        const s = lineas[i + 1]?.[0];
        if (!s || /^\(?[\w]{1,4}\) /.test(s) || /^\d{3}-\d{3}/.test(s)) break;
        const ult = lineas[i][0],
          largas = s
            .split(/[^\wáéíóúñÁÉÍÓÚÑ]+/)
            .filter(w => w.length > 4 && !/^(sobre|entre|desde|hasta|cuando)$/.test(w)),
          prosa = largas.filter(w => /^[a-záéíóú]/.test(w)).length / (largas.length || 1) > 0.34;
        if (/[.:;]$/.test(s) && !(LAZO.test(ult) && s.length < 48)) break;
        if (
          !prosa &&
          s.length < 66 &&
          (LAZO.test(ult) ||
            ult.length + s.split(" ")[0].length > 68 ||
            /^\(ver Anexo/.test(s) ||
            /^[a-záéíóú]/.test(s))
        ) {
          r.t += " " + s;
          i++;
        } else break;
      }
      continue;
    }
    if (!r) {
      previas.push(l);
      continue;
    }
    if (sec === "010" && l === "Definiciones") {
      r = { id: "010-D", impreso: "", t: l, pag, p: [], g: "" };
      reglas.push(r);
      p = null;
      abiertos = [];
      continue;
    }
    let m;
    while ((m = l.match(/^\(?(\d{1,2}|[a-z]|[ivx]+|[A-Z])\) ?(.*)$/)) && m[2]) {
      const n = nivel(m[1], abiertos),
        antes = p ? p.l.join(" ") : ".",
        corte = !antes || /[.:;]$|[;,.:] (y|o|y\/o)$|\)$/.test(antes) || (p && p.m && !p.l.length);
      if (!(sigue(n, abiertos[n], m[1]) || sigue(n, null, m[1])) || !(corte || /^[A-ZÁÉÍÓÚÑ(\d]/.test(m[2]))) break;
      if (!corte && /\b(Reglas?|Subreglas?|párrafos?|y|o|,)$/.test(antes)) break;
      nuevo(n, m[1], pag);
      abiertos.length = n;
      abiertos[n] = m[1];
      l = m[2];
    }
    if (!p || (/^(Nota|NOTA|Notas|Ramal Principal)\b.{0,4}:/.test(l) && p.l.length)) nuevo(0, "", pag);
    // definiciones y párrafos sueltos: empiezan en mayúscula después de un punto, tras una línea corta
    else if (
      p.l.length &&
      ((r.id === "010-D" && /^[A-ZÁÉÍÓÚÑ][^.:;]{1,95}:/.test(l) && /[.)]$/.test(p.l[p.l.length - 1])) ||
        (/^[-•] /.test(l) && /[:;.,]$/.test(p.l[p.l.length - 1])))
    )
      nuevo(p.m ? -1 : 0, "", pag);
    else if (
      p.l.length &&
      !/^Notas?:?$/i.test(p.l[p.l.length - 1]) &&
      /[.:]$/.test(p.l[p.l.length - 1]) &&
      /^[A-ZÁÉÍÓÚÑ“]/.test(l) &&
      p.l[p.l.length - 1].length < 62
    )
      nuevo(p.m ? -1 : 0, "", pag);
    p.l.push(l);
  }
  // comprobación: letra por letra y en orden, lo que entra de las páginas es lo que sale
  const letras = s => s.replace(/[\s()]/g, ""),
    entran = letras(lineas.map(x => x[0]).join("")),
    salen = letras(
      previas.join("") + reglas.map(g => g.g + g.impreso + g.t + g.p.map(q => q.m + q.l.join("")).join("")).join("")
    );
  if (entran !== salen) {
    let c = 0;
    while (entran[c] === salen[c]) c++;
    throw Error(
      `Sección ${sec}: el texto no coincide en «${entran.slice(c - 30, c + 50)}» / «${salen.slice(c - 30, c + 50)}»`
    );
  }
  total += reglas.length;
  informe.push(`${sec} ${titulo}: ${reglas.length} reglas, ${entran.length} letras`);
  escribirTexto(
    sec,
    "CNE - 2006.pdf",
    reglas.map(g => [g.id, g.t, g.pag, g.p.map(q => [q.n, q.m, q.l.join(" "), q.pag]), g.g])
  );
});
console.log(informe.join("\n") + `\n${total} reglas`);
