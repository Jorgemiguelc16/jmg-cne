/* Modo sin internet: guarda la plataforma completa en el equipo y la abre siempre desde esa copia (no espera a la red).
   VERSION y ARCHIVOS los escribe «npm run version»; al cambiar, el navegador baja la copia nueva completa y avisa. */
const VERSION = "2a0fb6728b";
const ARCHIVOS = [
  "css/aprender.css",
  "css/base.css",
  "css/portada.css",
  "css/temas.css",
  "fuentes/ibm-plex-mono-500.woff2",
  "fuentes/ibm-plex-sans-400.woff2",
  "fuentes/ibm-plex-sans-500.woff2",
  "fuentes/ibm-plex-sans-600.woff2",
  "fuentes/ibm-plex-serif-600.woff2",
  "img/icono-192.png",
  "img/icono-512.png",
  "img/icono-adaptable.png",
  "img/proy-edificio.jpg",
  "img/proy-oficinas.jpg",
  "img/proy-vivienda.jpg",
  "img/torres-noche.jpg",
  "index.html",
  "js/aprender/ejercicios.js",
  "js/aprender/lecciones.js",
  "js/aprender/mapa.js",
  "js/aprender/normas.js",
  "js/aprender/practica.js",
  "js/base/almacen.js",
  "js/base/iconos.js",
  "js/base/indice.js",
  "js/base/util.js",
  "js/calculo/demanda.js",
  "js/contenido/em010/casos.js",
  "js/contenido/em010/lecciones.js",
  "js/contenido/em010/mapa.js",
  "js/contenido/em010/preguntas.js",
  "js/contenido/em010/reglas.js",
  "js/contenido/normas.js",
  "js/contenido/s050/casos.js",
  "js/contenido/s050/figuras.js",
  "js/contenido/s050/lecciones.js",
  "js/contenido/s050/mapa.js",
  "js/contenido/s050/preguntas.js",
  "js/contenido/s050/reglas.js",
  "js/interfaz/app.js",
  "js/interfaz/dibujos.js",
  "js/interfaz/inicio.js",
  "js/interfaz/instalar.js",
  "js/interfaz/normas.js",
  "js/interfaz/progreso.js",
  "manifest.webmanifest"
];
const COPIA = "jmg-cne-" + VERSION;
self.addEventListener("install", e =>
  e.waitUntil(caches.open(COPIA).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: "reload" })))))
);
self.addEventListener("activate", e =>
  e.waitUntil(
    caches
      .keys()
      .then(l => Promise.all(l.filter(n => n.startsWith("jmg-cne-") && n !== COPIA).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  )
);
// La página pide cambiar a la versión nueva cuando la persona toca «Actualizar»
self.addEventListener("message", e => e.data === "actualizar" && self.skipWaiting());
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    caches.open(COPIA).then(async c => {
      const r = await c.match(e.request.mode === "navigate" ? "./index.html" : e.request, { ignoreSearch: true });
      return r || fetch(e.request);
    })
  );
});
