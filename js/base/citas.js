/* Citas: de qué norma es cada referencia, cómo se escribe y dónde está su texto.
   El texto de las normas (js/contenido/textos/) se carga cuando hace falta: TEXTO[id] = reglas de ese documento. */
const TEXTO = {};
const SEAL_PUNTOS = [
  "",
  "persona natural",
  "persona jurídica",
  "qué no acredita",
  "nicho",
  "altura",
  "con murete",
  "sin murete",
  "líneas de carga"
];
// prefijo → [documento, cómo se escribe]
const FUENTES = [
  [/^\d{3}-/, r => r.slice(0, 3), r => (r === "010-D" ? "CNE 010, definiciones" : "CNE " + r)],
  [/^T-/, () => "Tablas", r => "CNE Tabla " + r.slice(2)],
  [
    /^RM175-/,
    () => "rm175",
    r =>
      "RM 175, " +
      r
        .slice(6)
        .replace(/^D1/, "Diagrama 1")
        .replace(/^(\d)$/, "art. $1")
  ],
  [/^EM010-/, () => "em010", r => (r === "EM010-A" ? "EM.010, anexo" : "EM.010, art. " + r.slice(6))],
  [/^DGE-/, () => "simbolos", r => "DGE " + (r.match(/\((.+)\)/)?.[1] || "subsección " + r.slice(4))],
  [/^(OE|HU)-/, () => "metrados", r => r.replace("-", ".")],
  [/^RD018-/, () => "rd018", r => "RD 018, " + r.slice(6)],
  [/^SEAL-/, () => "seal", r => "SEAL, " + SEAL_PUNTOS[r.slice(5)]],
  [/^MED-/, () => "medidores", r => "Lámina " + r.slice(4)],
  [
    /^DER-/,
    () => "derechos",
    r => {
      const x = r.slice(4),
        n = parseInt(x);
      if (x.startsWith("C64")) return "Consumidor, 64.2";
      if (x.startsWith("C66")) return "Consumidor, " + (x.match(/\((.+)\)/)?.[1] || "art. 66");
      if (n) return (n < 100 ? "Ley LCE, art. " : "Regl. LCE, art. ") + x;
      return {
        NTCSE: "NTCSE",
        RECLAMO: "SEAL, reclamo",
        DEUDA: "SEAL, deudas",
        ALUMBRADO: "SEAL, alumbrado",
        CLIENTE: "SEAL, derechos",
        DEBERES: "SEAL, deberes"
      }[x];
    }
  ],
  [/^RM111-/, () => "rm111", r => "RM 111, art. " + r.slice(6)],
  [/^A130-/, () => "a130", r => "A.130, art. " + r.slice(5)],
  [/^NTP-/, () => "ntp399", r => "NTP 399.010-1, " + r.slice(4)],
  [/^A120-/, () => "a120", r => "A.120, art. " + r.slice(5)],
  [/^DS029-/, () => "ds029", r => "DS 029, art. " + r.slice(6)],
  [/^DS002-/, () => "ds002", r => "DS 002, art. " + r.slice(6)],
  [
    /^ITSE-/,
    () => "itse",
    r =>
      "ITSE, " +
      r
        .slice(5)
        .replace(/^IE/, "eléctricas ")
        .replace(/^OR/, "riesgos ")
        .replace(/^REQ/, "requisito ")
        .replace(/^OBS/, "subsanables")
        .replace(/[()]/g, "")
        .trim()
  ]
];
const fuente = r => FUENTES.find(f => f[0].test(r));
// Nombre de una referencia: siempre dice de qué norma es. «35.1» ya trae el número de su artículo
function nombreRegla(r) {
  const s = r.replace(/^(\w+-)(\d+)\((\2\.[\d.]+)\)/, "$1$3");
  return fuente(r)?.[2](s) || r;
}
const textoDe = r => fuente(r)?.[1](r);
// [id, título, página, [[nivel, marcador, texto, página]], subtítulo] → regla con la ruta de cada párrafo: «(1)(a)(iv)»
function abrirFila([id, t, pag, ps, g]) {
  const num = id.split("-").pop(),
    ruta = [];
  return {
    id,
    t,
    pag,
    g,
    p: ps.map(([n, m, x, pg]) => {
      if (m && n > 0) {
        const k = m.replace(/[).]+$/, "");
        ruta.length = n;
        ruta[n] = k.startsWith(num + ".") && /^EM010/.test(id) ? k.slice(num.length) : `(${k})`;
      } else if (n > 0) ruta.length = Math.min(ruta.length, n);
      return { n, m, x, pag: pg || pag, r: n > 0 ? ruta.join("") : "" };
    })
  };
}
const ABIERTOS = {};
const reglasDe = id => (ABIERTOS[id] ??= (TEXTO[id] || []).map(abrirFila));
// Busca la regla de una referencia en un texto ya cargado; ruta = párrafo dentro de ella
function buscarRegla(ref) {
  const id = textoDe(ref),
    cerca = reglasDe(id).filter(g => ref.startsWith(g.id) && /^($|[(.])/.test(ref.slice(g.id.length)));
  if (!cerca.length) return null;
  const regla = cerca.sort((a, b) => b.id.length - a.id.length)[0];
  return { id, regla, ruta: ref.slice(regla.id.length) };
}
const cargas = {};
// Trae el texto de un documento; con la plataforma guardada en el equipo funciona sin internet
function cargarTexto(id) {
  if (TEXTO[id] || id === "Tablas") return Promise.resolve(reglasDe(id));
  return (cargas[id] ??= new Promise((si, no) => {
    const s = document.createElement("script");
    s.src = `js/contenido/textos/${id}.js`;
    s.onload = () => si(reglasDe(id));
    s.onerror = () => {
      delete cargas[id];
      s.remove();
      no(Error("sin texto"));
    };
    document.head.append(s);
  }));
}
if (typeof module !== "undefined") module.exports = { TEXTO, nombreRegla, textoDe, abrirFila, buscarRegla };
