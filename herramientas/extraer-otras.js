/* Saca el texto de las demás normas, por artículos o numerales, y lo guarda en js/contenido/textos/.
   Uso: node herramientas/extraer-otras.js [carpeta con el texto de los escaneados: ds002.txt y ds029.txt]
   - Con texto en el PDF: se copia tal cual. Solo se unen las palabras cortadas al final de una línea.
   - Escaneadas (DS 002, DS 029): lectura automática (OCR) con correcciones evidentes; la pantalla lo avisa.
   - NTP 399.010-1: derechos reservados; aquí no se copia, se explica con palabras propias. */
const { execFileSync } = require("child_process"),
  fs = require("fs"),
  path = require("path"),
  { escribirTexto } = require("./texto.js");
const RAIZ = path.join(__dirname, ".."),
  DIR = path.join(RAIZ, "..", "jmg-electric", "codigos aplicados"),
  // Hace falta el pdftotext de Poppler, que da la posición de cada línea
  POPPLER = process.env.POPPLER || "C:/Program Files/MiKTeX/miktex/bin/x64/pdftotext.exe";
const quitar = s =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/ﬁ/g, "fi")
    .replace(/ﬂ/g, "fl");
// Líneas del PDF en orden de lectura. cortes: dónde empieza cada columna
function lineas(archivo, { ini = 1, fin = 999, cortes = [0], y0 = 0, y1 = 9999, hueco = 1, letra } = {}) {
  const xml = execFileSync(
    POPPLER,
    ["-f", ini, "-l", fin, "-bbox-layout", "-enc", "UTF-8", path.join(DIR, archivo), "-"],
    {
      encoding: "utf8",
      maxBuffer: 1 << 28,
      stdio: ["ignore", "pipe", "ignore"]
    }
  );
  const sal = [];
  xml
    .split("<page ")
    .slice(1)
    .forEach((h, i) => {
      const L = [];
      for (const m of h.matchAll(/<line xMin="([\d.]+)" yMin="([\d.]+)"[^>]*>([\s\S]*?)<\/line>/g)) {
        // Un hueco de menos de un punto entre dos palabras es una palabra partida al justificar el renglón
        let t = "",
          fin0;
        for (const w of m[3].matchAll(/<word xMin="([\d.]+)"[^>]*xMax="([\d.]+)"[^>]*>([\s\S]*?)<\/word>/g)) {
          t += (t && +w[1] - fin0 > hueco ? " " : "") + quitar(w[3]);
          fin0 = +w[2];
        }
        const x = +m[1],
          y = +m[2];
        if (y < y0 || y > y1) continue;
        // letra: [mínimo, máximo] de altura del texto corrido; lo demás son rótulos de dibujos
        const h = m[3].match(/yMin="([\d.]+)"[^>]*yMax="([\d.]+)"/);
        if (letra && !/^[ͳ•]/.test(t) && (h[2] - h[1] < letra[0] || h[2] - h[1] > letra[1])) continue;
        L.push({ p: ini + i, c: cortes.filter(c => x >= c).length, x, y, t });
      }
      L.sort((a, b) => a.c - b.c || a.y - b.y);
      // Lo que está a la misma altura es un solo renglón, aunque su altura varíe unas décimas
      let base;
      for (const l of L) {
        if (base && base.c === l.c && l.y - base.y < 4) l.y = base.y;
        else base = l;
      }
      L.sort((a, b) => a.c - b.c || a.y - b.y || a.x - b.x);
      // Trozos de una misma línea (el marcador «a)» y su texto) se juntan
      for (const l of L) {
        const u = sal[sal.length - 1];
        if (u && u.p === l.p && u.c === l.c && Math.abs(u.y - l.y) < 4) u.t += " " + l.t;
        else sal.push(l);
      }
    });
  return sal;
}
const ROMANO = /^(x{0,3}(?:ix|iv|v?i{0,3}))$/;
function marca(t, previa, num, soloParen) {
  let m;
  // «35.1» solo es un numeral dentro del artículo 35; si no, es una medida: «0.90 m.»
  if ((m = t.match(/^(\d+\.\d+(?:\.\d+)?)\.?[-–]?\s+(\S.*)$/)) && (!num || m[1].startsWith(num + ".")))
    return [1, m[1], m[2]];
  if ((m = t.match(soloParen ? /^([a-z]{1,4})\s?\)\s*(\S.*)$/ : /^([a-z]{1,4})\s?[).]\s*(\S.*)$/))) {
    const letra = m[1];
    if (ROMANO.test(letra) && letra && !(letra.length === 1 && previa === String.fromCharCode(letra.charCodeAt(0) - 1)))
      return [3, letra, m[2]];
    if (letra.length === 1 || letra === "bb" || letra === "aa") return [2, letra, m[2]];
  }
  if ((m = t.match(/^(\d{1,2})[).]\s+(\S.*)$/))) return [2, m[1], m[2]];
  if ((m = t.match(/^[•\uf0b7\-–*ͳ][\s•ͳ]*(\S.*)$/))) return [3, "", m[1]];
  return null;
}
const unir = (a, b) => (/[a-záéíóúñ]-$/.test(a) && /^[a-záéíóúñ]/.test(b) ? a.slice(0, -1) + b : a + " " + b);
// Títulos de capítulo: mayúsculas, sin cifras
const MAYUS = /^[^a-záéíóúñ\d]*[A-ZÁÉÍÓÚÑ]{3}[^a-záéíóúñ\d]*$/;
/* cabeza(línea) → [id, título] si ahí empieza un artículo. tabla: desde esa línea no se copia y se remite al PDF */
function articular(L, { cabeza, ruido, tabla, ultimaTitulo, soloParen, numeral, mayus = MAYUS }) {
  const R = [];
  let r,
    q,
    enTitulo = false,
    saltando = false,
    letra = "";
  for (const { p, t: cruda } of L) {
    const t = cruda.replace(/\s+/g, " ").trim();
    if (!t || (ruido && ruido.test(t))) continue;
    const c = cabeza(t, r);
    if (c) {
      if (c === "fin") break;
      r = [c[0], c[1] || "", p, []];
      R.push(r);
      q = null;
      letra = "";
      saltando = false;
      enTitulo = !!c[1] && !!ultimaTitulo && !c[3];
      if (c[2]) r[3].push((q = [0, "", c[2], p]));
      continue;
    }
    if (!r || saltando) continue;
    if (tabla && tabla.test(t)) {
      saltando = true;
      r[3].push([0, "", `Aquí la norma tiene una tabla o un cuadro: míralo en el PDF, página ${p}.`, p]);
      continue;
    }
    if (
      /^((T[ÍI]TULO|(SUB-? ?)?CAP[ÍI]TULO)\b|(T[íi]tulo|(Sub-? ?)?[Cc]ap[íi]tulo) [IVX\d]+$)/.test(t) ||
      (mayus.test(t) && !(q && t.length < 40 && !/[.:;,]$/.test(q[2])))
    )
      continue;
    if (enTitulo && ultimaTitulo(t, r)) {
      r[1] = unir(r[1], t);
      continue;
    }
    enTitulo = false;
    const m = marca(t, letra, numeral === false ? "" : r[0].split("-")[1].replace(/^\D+/, ""), soloParen);
    if (m) {
      if (m[0] === 2) letra = m[1];
      if (m[0] === 1) letra = "";
      r[3].push((q = [m[0], m[1], m[2], p]));
    } else if (!q || (/[.:;]$/.test(q[2]) && /^[A-ZÁÉÍÓÚÑ¿“"]/.test(t))) r[3].push((q = [0, "", t, p]));
    else q[2] = unir(q[2], t);
  }
  return R;
}
/* Restos de dibujos y sellos que quedaron dentro de una frase: [artículo, lo leído, lo que dice el PDF] */
const ARREGLOS = JSON.parse(fs.readFileSync(path.join(__dirname, "arreglos.json"), "utf8"));
const listo = (id, archivo, R, aviso) => {
  for (const [art, mal, bien] of ARREGLOS[id] || []) {
    const r = R.find(r => r[0] === art);
    let hecho = false;
    if (r)
      r[3] = r[3].flatMap((q, i) => {
        if (hecho || !q[2].includes(mal)) return [q];
        hecho = true;
        // «←»: el párrafo es la continuación del anterior
        if (bien && bien[0] === "←") {
          r[3][i - 1][2] += " " + q[2].replace(mal, bien.slice(1)).trim();
          return [];
        }
        if (bien === null) return [];
        // «¶2|b|» parte el párrafo en dos: nivel y marcador del nuevo
        const [a, ...resto] = q[2].replace(mal, bien).split("¶");
        const nuevos = resto.map(x => {
          const [n, m, ...tx] = x.split("|");
          return [+n, m, tx.join("|").trim(), q[3]];
        });
        return a.trim() ? [[q[0], q[1], a.trim(), q[3]], ...nuevos] : nuevos;
      });
    if (!hecho) console.log("  arreglo sin aplicar:", art, mal.slice(0, 50));
  }
  R = R.filter(r => r[3].length);
  escribirTexto(id, archivo, R, aviso);
  console.log(
    id.padEnd(10),
    R.length,
    "artículos,",
    R.reduce((s, r) => s + r[3].length, 0),
    "párrafos"
  );
};

// RM 111-2013
{
  const f = "RM-111-2013-MEM-DM.pdf";
  let inicio = false;
  listo(
    "rm111",
    f,
    articular(lineas(f), {
      cabeza: t => {
        if (/^GENERALIDADES$/.test(t)) inicio = true;
        const m = t.match(/^Artículo (\d+)\s?\.?-\s*(.*)$/);
        return inicio && m ? ["RM111-" + m[1], m[2]] : null;
      },
      ruido:
        /^(REGLAMENTO DE SEGURIDAD Y SALUD EN EL TRABAJO CON ELECTRICIDAD.*|\d+|Sistema Peruano de Información.*|\d+\/\d+\/\d+.*|Página \d+.*)$/,
      // el título sigue en la línea de abajo si no terminó y lo que viene no es un inciso
      ultimaTitulo: (t, r) =>
        !marca(t) && /(\b(de|del|y|la|las|los|en|sin|a|partes|con|para|o)|,|diagnóstico,)$/.test(r[1]) && t.length < 90
    })
  );
}
// A.130
{
  const f = "A.130 Requisitos de Seguridad DS N° 017-2012.pdf";
  listo(
    "a130",
    f,
    articular(lineas(f), {
      cabeza: t => {
        const m = t.match(/^Artículo (\d+)\s?[.-]+\s*(.*)$/);
        return m ? ["A130-" + m[1], "", m[2]] : null;
      },
      ruido: /^\d+$/,
      tabla:
        /^(TABLA|Tabla \d+:|INFRAESTRUCTURA M|REQUISITOS M|TIPO DE\b|Planta\b|[ÁA]REA\s?\(1\)|Señalización( Sistema.*)?$|Sistema Sistema|Estructuras (no )?clasificadas por su|N[úu]mero de ocupantes)/
    })
  );
}
// A.120: dos hojas por página y dos columnas por hoja
{
  const f = "Norma_A120_V5_web (1).pdf";
  const L = lineas(f, { cortes: [0, 221, 440, 618], y0: 60, y1: 548, letra: [12.5, 13.4] });
  listo(
    "a120",
    f,
    articular(L, {
      cabeza: t => {
        const m = t.match(/^Artículo (\d+)\s?\.-\s*(.*)$/);
        return m ? ["A120-" + m[1], m[2]] : null;
      },
      soloParen: true,
      tabla: /^(DOTACI[ÓO]N TOTAL|N[ÚU]MERO TOTAL|De \d+ a \d+ |02 por cada)/i,
      ruido:
        /^(Altura de m[áa]ximo alcance|Altura de m[íi]nimo alcance|(Gr[áa]fico \w+\s*)+|[\d.,\s]+(a|m[íi]n\.?|m[áa]x\.?|%)?[\d.,\s]*(m[íi]n\.?|m[áa]x\.?)?|Ø.*|ͳ|PROBADORES.*|DE ROPA)$/,
      ultimaTitulo: (t, r) =>
        !marca(t) &&
        (/-$/.test(r[1]) ||
          /\b(de|del|y|en|señali)$/.test(r[1]) ||
          /^(atención|ciones|zación|mientos|accesibles|en rampas y escaleras|común|Vivienda|de Transporte)$/.test(t))
    })
  );
}
// RD 018-2002: un artículo por numeral
{
  const f = "RD-018-2002-EM-DGE.pdf";
  let vueltas = 0;
  const TIT = /^(\d{1,2}(?:\.\d{1,2}){0,2})\.? (.+)$/;
  listo(
    "rd018",
    f,
    articular(lineas(f), {
      cabeza: (t, r) => {
        const m = t.match(TIT);
        if (!m) return null;
        if (/^1\.? OBJETIVO/.test(t)) vueltas++;
        if (vueltas < 2) return null;
        if (/^14\. ANEXOS/.test(t)) return "fin";
        const a = m[1].split(".").map(Number),
          ant = r ? r[0].slice(6).split(".").map(Number) : [0];
        // el numeral tiene que seguir al anterior: así una cifra suelta no abre un artículo
        const sigue =
          a.length === 1
            ? a[0] === ant[0] + 1
            : a[0] === ant[0] &&
              (a.length > ant.length
                ? a[a.length - 1] === 1
                : a[a.length - 1] - ant[a.length - 1] >= 1 && a[a.length - 1] - ant[a.length - 1] <= 2);
        if (!sigue) return null;
        const titulo =
          a.length === 1 ||
          (a.length === 2 && a[0] !== 7 && a[0] !== 13) ||
          (a[0] === 6 && a.length === 3) ||
          /^(Requisitos|Procedimiento)$/.test(m[2]);
        return titulo ? ["RD018-" + m[1], m[2]] : ["RD018-" + m[1], "", m[2]];
      },
      ruido: /^\d+$/,
      tabla: /^(Tipo de|TIPO DE)/
    }).map(r => (r[3].length ? r : [...r.slice(0, 3), [[0, "", r[1] + ".", r[2]]]]))
  );
}
// Derechos del usuario: dos columnas
{
  const f = "Derechos de los usuarios del servicio eléctricco.pdf";
  const CAB = [
    [/^SOBRE EL COBRO DE DEUDA/, "DER-DEUDA", "Deuda por consumo de otra persona"],
    [
      /^NORMA TÉCNICA DE CALIDAD DE LOS SERVICIOS ELÉCTRICOS$/,
      "DER-NTCSE",
      "Norma Técnica de Calidad de los Servicios Eléctricos"
    ],
    [/^PROCEDIMIENTO DE RECLAMO/, "DER-RECLAMO", "Procedimiento de reclamo"],
    [/^PROCEDIMIENTO PARA ATENCIÓN DE DEFICIENCIAS/, "DER-ALUMBRADO", "Deficiencias del alumbrado público"],
    [/^(DERECHOS DEL CLIENTE|DERECHOS$)/, "DER-CLIENTE", "Derechos del cliente"],
    [/^(DEBERES|OBLIGACIONES)/, "DER-DEBERES", "Deberes del cliente"]
  ];
  // Aquí las palabras del renglón justificado van muy juntas: solo se unen si se tocan
  listo(
    "derechos",
    f,
    articular(lineas(f, { cortes: [0, 300], hueco: 0.2 }), {
      numeral: false,
      cabeza: (t, r) => {
        const m = t.match(/^Artículo (\d+)[°º]\s?\.?-\s*(.*)$/);
        if (m)
          return m[1] === "66"
            ? ["DER-C66", "Código del Consumidor, art. 66"]
            : [
                "DER-" + m[1],
                (+m[1] < 100 ? "Ley" : "Reglamento de la Ley") + " de Concesiones Eléctricas, art. " + m[1],
                m[2]
              ];
        if (/^64\.2 /.test(t)) return ["DER-C64", "Código del Consumidor, art. 64.2", t.slice(5)];
        const c = r && CAB.find(c => c[0].test(t));
        return c ? [c[1], c[2]] : null;
      },
      ruido: /^(www\.seal.*|Calle Sucre.*|\(054\).*|WhatsApp.*)$/
    })
  );
}
// Metrados: lo eléctrico y lo de comunicaciones. El PDF separa los números de sus títulos: se busca por el título
{
  const f = "RD-073-2010-VIVIENDA-VMCS-DNC (1).pdf";
  const T = [
    ["OE-5", /^INSTALACIONES ELÉCTRICAS Y MECÁNICAS\.?$/, "Instalaciones eléctricas y mecánicas"],
    ["OE-5.1", /^CONEXIÓN A LA RED EXTERNA DE MEDIDORES/, "Conexión a la red externa de medidores"],
    [
      "OE-5.2",
      /^SALIDAS PARA ALUMBRADO, TOMACORRIENTES, FUERZA/,
      "Salidas para alumbrado, tomacorrientes, fuerza y señales débiles"
    ],
    ["OE-5.2.1", /^SALIDA$/, "Salida"],
    ["OE-5.2.2", /^CANALIZACIONES, CONDUCTOS O TUBERÍAS$/, "Canalizaciones, conductos o tuberías"],
    ["OE-5.2.3", /^CONDUCTORES Y CABLES DE ENERGÍA EN TUBERÍAS$/, "Conductores y cables de energía en tuberías"],
    ["OE-5.2.4", /^SISTEMAS DE CONDUCTOS$/, "Sistemas de conductos"],
    ["OE-5.2.5", /^INSTALACIONES EXPUESTAS$/, "Instalaciones expuestas"],
    ["OE-5.2.6", /^TABLEROS PRINCIPALES$/, "Tableros principales"],
    ["OE-5.2.7", /^TABLERO DE DISTRIBUCIÓN$/, "Tablero de distribución"],
    ["OE-5.2.8", /^DISPOSITIVOS DE MANIOBRA Y PROTECCIÓN$/, "Dispositivos de maniobra y protección"],
    ["OE-5.3", /^INSTALACI[OÓ]N DE PARARRAYOS$/, "Instalación de pararrayos"],
    ["OE-5.4", /^INSTALACIÓN DEL SISTEMA DE PUESTA A TIERRA$/, "Instalación del sistema de puesta a tierra"],
    ["OE-5.5", /^ARTEFACTOS$/, "Artefactos"],
    ["OE-5.6", /^EQUIPOS EL[EÉ]CTRICOS Y MEC[AÁ]NICOS$/, "Equipos eléctricos y mecánicos"],
    ["OE-6", /^INSTALACIONES DE COMUNICACIONES$/, "Instalaciones de comunicaciones"],
    [
      "OE-6.1",
      /^CABLEADO ESTRUCTURADO EN INTERIORES DE EDIFICIOS$/,
      "Cableado estructurado en interiores de edificios"
    ],
    ["OE-6.1.1", /^CABLES EN TUBERÍAS$/, "Cables en tuberías"],
    ["OE-6.2", /^CANALETAS, CONDUCTOS Y\/O TUBERÍAS$/, "Canaletas, conductos y tuberías"],
    ["OE-6.3", /^SALIDA DE COMUNICACIONES$/, "Salida de comunicaciones"],
    ["OE-6.4", /^CONDUCTORES DE COMUNICACIONES$/, "Conductores de comunicaciones"],
    ["OE-6.5", /^PATCH PANEL$/, "Patch panel"],
    ["OE-6.6", /^RACK DE COMUNICACIONES$/, "Rack de comunicaciones"],
    ["OE-6.7", /^CAJA DE PASE PARA TRANSFORMADOR$/, "Caja de pase para transformador"],
    ["fin", /^INSTALACIONES DE GAS$/],
    ["HU-4", /^INFRAESTRUCTURA ELECTRICA$/, "Infraestructura eléctrica"],
    ["HU-4.1", /^OBRAS PRELIMINARES$/, "Obras preliminares"],
    ["HU-4.2", /^REDES SUBTERRÁNEAS$/, "Redes subterráneas"],
    ["HU-4.3", /^REDES AÉREAS$/, "Redes aéreas"],
    ["HU-4.3.1", /^CABLES DE ENERGÍA$/, "Cables de energía"],
    ["HU-4.3.2", /^ESTRUCTURA DE SOPORTE$/, "Estructura de soporte"],
    ["HU-4.4", /^SUBESTACIÓN DE DISTRIBUCIÓN$/, "Subestación de distribución"],
    ["HU-4.5", /^INSTALACIONES DE ALUMBRADO P[UÚ]BLICO$/, "Instalaciones de alumbrado público"],
    ["fin", /^INFRAESTRUCTURA DE COMUNICACIONES$/]
  ];
  const NUM = /^((OE|HU)\.\d+(\.\d+)*\s*)+/;
  const pasada = (ini, fin, desde, hasta) => {
    let k = desde;
    return articular(
      lineas(f, { ini, fin }).map(l => ({ ...l, t: l.t.replace(NUM, "") })),
      {
        cabeza: t => {
          if (k < hasta && T[k][1].test(t)) {
            const c = T[k++];
            return c[0] === "fin" ? "fin" : [c[0], c[2]];
          }
          return null;
        },
        ruido: /^(\d+|Norma Técnica.*|.*Metrados para Obras de Edificación.*)$/i
      }
    );
  };
  const g = T.findIndex(c => c[0] === "fin");
  listo("metrados", f, [...pasada(87, 100, 0, g + 1), ...pasada(142, 154, g + 1, T.length)]);
}
// Escaneadas, desde el texto del OCR («## página» y sus líneas)
const ocr = process.argv[2];
if (ocr)
  for (const [id, pre, f] of [
    ["ds002", "DS002-", "DS-N_-002-2018-PCM.pdf"],
    ["ds029", "DS029-", "DS_029-2019-VIVIENDA.pdf"]
  ]) {
    let p = 0,
      ult = 0;
    const L = [];
    for (let t of fs.readFileSync(path.join(ocr, id + ".txt"), "utf8").split("\n")) {
      const m = t.match(/^## (\d+)/);
      if (m) {
        p = +m[1];
        continue;
      }
      t = t
        .replace(/\bEI\b/g, "El")
        .replace(/\beI\b|\bei\b/g, "el")
        .replace(/(^|\W)(?:I ?TSE|1 ?TSE|\[TSE|\(TSE|'TSE|iTSE|tTSE|t TSE)\b/g, "$1ITSE")
        .replace(/\bNO (?=\d)/g, "N° ")
        .replace(/\b(a|A|por|Por|en|con|de|según|conforme a) 10\b(?= [a-záéíóú])/g, "$1 lo")
        .replace(/\bArticulo\b/g, "Artículo")
        .replace(/\barticulo\b/g, "artículo")
        .replace(/\b[Ee]l(?:l|f|í)la\b/g, "el/la")
        .replace(/\basi\b/g, "así")
        .replace(/ {2,}/g, " ")
        .replace(/^(?:[A-Za-z.:,;•*\- ]{1,14}) (?=(?:\d+\.\d+\.?|[a-z]\)) )/, "");
      L.push({ p, t });
    }
    const R = articular(L, {
      cabeza: t => {
        const m =
          t.match(/^Artículo (\d+)\s?[.:]?\s?[-–]*\s*(.*)$/) || t.match(/^.{0,12} Artículo (\d+)\s?\.\s?[-–]+\s*(.*)$/);
        if (!m) return null;
        const n = +m[1];
        // en el reglamento los artículos van en orden; una cita a otro artículo no abre uno nuevo
        if (
          id === "ds002"
            ? n !== ult + 1 && !(ult && n > ult && n <= ult + 3) && n !== 1
            : !(n > ult && n <= ult + 6) && n !== 1
        )
          return null;
        if (/^(del|de la|y|al|precedente|anterior)\b/.test(m[2])) return null;
        ult = n;
        return [pre + n, m[2]];
      },
      ruido: /^.{0,3}$/,
      ultimaTitulo: (t, r) =>
        !marca(t) &&
        t.length < 75 &&
        !/^(El|La|Los|Las|En|Es|Son|Para|Se|Conforme|Están|EI|Procede|Resultado|Constituye)\b/.test(t) &&
        !/[.:]$/.test(t)
    });
    // el decreto que aprueba también tiene artículos 1, 2…: valen los del reglamento, que son los últimos
    const d = R.map(r => r[0]).lastIndexOf(pre + "1");
    // Solo se publica el texto de los artículos revisados uno por uno; del resto, título y página
    const REVISADOS = ARREGLOS.revisados[id];
    const titulo = t =>
      t
        .replace(/^[.\s]+/, "")
        .replace(/^órgano|\bórgano/g, "Órgano")
        .replace(/\bI ?Jrbana/g, "Urbana")
        .replace(/eVla/g, "el/la")
        .replace(/[Ii]nspector(?:['l]a|\/a)/g, "Inspector/a")
        .replace("Desiénación", "Designación")
        .replace(/\bdet\b/g, "del")
        .replace(/ \d+\.\d+$/, "")
        .replace(/\s+N\.?c\.?s.*$/i, "");
    listo(
      id,
      f,
      R.slice(d).map(r =>
        REVISADOS.includes(+r[0].split("-")[1])
          ? [r[0], titulo(r[1]), ...r.slice(2)]
          : [
              r[0],
              titulo(r[1]),
              r[2],
              [
                [
                  0,
                  "",
                  `El documento está escaneado y este artículo no se ha transcrito. Léelo en el PDF, página ${r[2]}.`,
                  r[2]
                ]
              ]
            ]
      ),
      "Leído de un documento escaneado y corregido: ante cualquier duda vale el PDF."
    );
  }
