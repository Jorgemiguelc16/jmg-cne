/* Servidor local de JMG - CNE: sirve esta carpeta en http://localhost:5190 y, en /normas/, los PDF de JMG Electric
   (solo lectura, no se copian). Siempre la misma dirección: el navegador guarda el progreso por dirección. */
const http = require("http"),
  fs = require("fs"),
  path = require("path");
const RAIZ = path.join(__dirname, ".."),
  PUERTO = 5190;
const { NORMAS: LISTA } = require("../js/contenido/normas.js");
const NORMAS = Object.fromEntries(
  LISTA.map(n => [`/normas/${n.id}.pdf`, path.join(RAIZ, "..", "jmg-electric", "codigos aplicados", n.archivo)])
);
const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webmanifest": "application/manifest+json",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf"
};
http
  .createServer((q, s) => {
    let u;
    try {
      u = decodeURIComponent(q.url.split("?")[0]);
    } catch (e) {
      s.writeHead(400);
      return s.end();
    }
    const f = NORMAS[u] || path.join(RAIZ, u === "/" ? "index.html" : u);
    if (!NORMAS[u] && !f.startsWith(path.normalize(RAIZ + path.sep))) {
      s.writeHead(403);
      return s.end();
    }
    fs.readFile(f, (e, d) => {
      s.writeHead(e ? 404 : 200, {
        "Content-Type": e
          ? "text/plain; charset=utf-8"
          : TIPOS[path.extname(f).toLowerCase()] || "application/octet-stream",
        "Cache-Control": "no-store"
      });
      s.end(e ? "No encontrado" : d);
    });
  })
  .listen(PUERTO, "127.0.0.1", () => console.log(`JMG - CNE en http://localhost:${PUERTO} (Ctrl+C para detener)`))
  .on("error", e =>
    console.log(e.code === "EADDRINUSE" ? `Ya está abierto: http://localhost:${PUERTO}` : "Error: " + e.message)
  );
