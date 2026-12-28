/* Uso sin internet: guarda la plataforma en el equipo (sw.js), ofrece instalarla y avisa cuando hay versión nueva */
let copiaLista = false,
  pedirInstalar = null;
const INSTALADA = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true,
  // En la laptop, el servidor local ya funciona sin internet: no se guarda copia, para ver los cambios al momento
  GUARDA_COPIA =
    "serviceWorker" in navigator &&
    (location.protocol === "https:" || new URLSearchParams(location.search).has("copia"));
function pintarLlevar() {
  const c = $("#llevar");
  if (!c) return;
  const iphone = /iPhone|iPad/.test(navigator.userAgent),
    estado = copiaLista
      ? `<span class="listo-sin">${ico("listo")} Listo para usar sin internet</span>`
      : GUARDA_COPIA
        ? "Guardando todo en este equipo. Espera un momento con internet. "
        : "";
  const como = INSTALADA
    ? "Lecciones, mapas, ejercicios y texto de las reglas están guardados en este equipo."
    : pedirInstalar
      ? "Instálala y ábrela como cualquier app, aunque no tengas señal."
      : iphone
        ? "En Safari toca Compartir y luego «Agregar a inicio». Quedará como una app."
        : GUARDA_COPIA
          ? "En el celular, abre el menú de Chrome y toca «Agregar a la pantalla principal». Quedará como una app."
          : "Abre el sitio publicado en tu celular una vez con internet; después funciona sin señal.";
  c.innerHTML = `<div><h2>Estudia sin internet</h2><p>${estado}${como} Es gratis y no pide cuenta.</p></div>${
    pedirInstalar ? '<button type="button" class="btn" id="instalar">' + ico("bajar") + " Instalar</button>" : ""
  }`;
  if (pedirInstalar)
    $("#instalar").onclick = async () => {
      const p = pedirInstalar;
      pedirInstalar = null;
      await p.prompt();
      pintarLlevar();
    };
}
addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  pedirInstalar = e;
  pintarLlevar();
});
addEventListener("appinstalled", () => {
  pedirInstalar = null;
  pintarLlevar();
});
function avisarVersion(nueva) {
  if ($("#nueva")) return;
  document.body.insertAdjacentHTML(
    "beforeend",
    '<div id="nueva" role="status"><span>Hay una versión nueva.</span><button type="button" class="btn">Actualizar</button></div>'
  );
  $("#nueva button").onclick = () => {
    navigator.serviceWorker.addEventListener("controllerchange", () => location.reload(), { once: true });
    nueva.postMessage("actualizar");
  };
}
if (GUARDA_COPIA) {
  navigator.serviceWorker
    .register("sw.js")
    .then(r => {
      const mirar = w =>
        w?.addEventListener("statechange", () => {
          if (w.state === "installed" && navigator.serviceWorker.controller) avisarVersion(w);
        });
      if (r.waiting && navigator.serviceWorker.controller) avisarVersion(r.waiting);
      mirar(r.installing);
      r.addEventListener("updatefound", () => mirar(r.installing));
    })
    .catch(() => {});
  navigator.serviceWorker.ready.then(() => {
    copiaLista = true;
    pintarLlevar();
  });
  // Pide al navegador que no borre el progreso cuando falte espacio
  navigator.storage?.persist?.().catch(() => {});
}
