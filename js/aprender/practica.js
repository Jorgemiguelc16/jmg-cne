/* Práctica con corrección al momento: por lección, mixta, casos, cifras del texto, por tiempo y repaso de hoy.
   Lo que se falla vuelve una vez más al final de la misma sesión. */
const EJERCICIOS_POR_MIN = { min10: 10, min20: 20, min30: 30 };
// Sesión por tiempo: primero lo que toca repasar, luego lo de las lecciones ya leídas y después lo siguiente de la ruta
function sesionPorTiempo(ss, n) {
  const orden = ss.flatMap(s => [...s.lecciones].sort((a, b) => leida(s, b) - leida(s, a)).map(l => s.id + l.id)),
    puesto = p => orden.indexOf(seccionDe(p).id + p.l),
    rep = mezclar(pendientes(ss)),
    vistos = new Set(rep.map(p => p.id)),
    resto = mezclar(ss.flatMap(itemsDe).filter(p => !vistos.has(p.id))).map(p => [
      !!Almacen.d.items[p.id],
      puesto(p),
      p
    ]);
  // antes lo que nunca se respondió
  resto.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  return [...rep, ...resto.map(x => x[2])].slice(0, n);
}
async function armarSesion(tipo, a) {
  const ss = seccionesActivas(a);
  if (EJERCICIOS_POR_MIN[tipo]) return sesionPorTiempo(ss, EJERCICIOS_POR_MIN[tipo]);
  if (tipo === "repaso") return mezclar(pendientes(a.ss)).slice(0, 15);
  if (tipo === "casos") return mezclar(ss.flatMap(s => s.casos)).slice(0, 6);
  if (tipo === "cifras") return mezclar(await traerCifras(ss)).slice(0, 10);
  if (tipo === "mixta") {
    const l = [...mezclar(ss.flatMap(s => s.preguntas)).slice(0, 9), ...mezclar(ss.flatMap(s => s.casos)).slice(0, 3)];
    // Una sección con pocas preguntas se completa con cifras de su texto
    if (l.length < 10) l.push(...mezclar(await traerCifras(ss)).slice(0, 10 - l.length));
    return mezclar(l);
  }
  const s = a.ss[0];
  return [...mezclar(s.preguntas.filter(p => p.l === tipo)), ...s.casos.filter(p => p.l === tipo)];
}
const NOMBRE_SESION = {
  mixta: "Práctica mixta",
  casos: "Casos con cálculo",
  cifras: "Cifras del texto",
  repaso: "Repaso de hoy",
  min10: "10 minutos",
  min20: "20 minutos",
  min30: "30 minutos"
};
const cabSesion = (a, hecho, total, extra = "") =>
  `<div class="ses-cab"><a class="btn-ico" href="#${a.volver}" aria-label="Salir">${ico("cerrar")}</a><div class="barra"><i style="width:${total ? (hecho / total) * 100 : 0}%"></i></div>${extra || `<span class="suave">${Math.min(hecho + 1, total)} de ${total}</span>`}</div>`;
// Tarjeta con un ejercicio: devuelve el ejercicio y su formulario
function pintarEjercicio(caja, p, rotulo, boton) {
  caja.innerHTML = `<form id="f" class="ejercicio t-${p.k}"><span class="etiqueta">${esc(rotulo)}<span>${p.cifra ? "Cifras del texto" : TIPOS_EJ[p.k]}</span></span><p class="pregunta">${enunciado(p)}</p><div id="caja"></div><div id="res" aria-live="polite"></div><button class="btn fuerte" id="seguir" disabled>${boton}</button></form>`;
  const ej = EJERCICIOS[p.k]($("#caja"), p, () => ($("#seguir").disabled = !ej.listo()));
  if (p.k === "num" && matchMedia("(hover: hover)").matches) $("#caja input").focus();
  return ej;
}
const congelar = () => $$("#caja button").forEach(x => (x.disabled = true));
const listaFalladas = l =>
  `<ul class="partes falladas">${l.map(f => `<li><span class="medio"><span>${enunciado(f)}</span>${solucion(f)}</span>${cita(f.r)}</li>`).join("")}</ul>`;

async function verPractica(v, a, tipo) {
  v.innerHTML = `<div class="marco angosto"><p class="suave">Preparando…</p></div>`;
  const aqui = location.hash,
    lista = await armarSesion(tipo, a);
  if (location.hash !== aqui) return; // cambió de pantalla mientras cargaba
  const total = lista.length,
    fallas = [],
    cola = [...lista];
  let i = 0;
  if (!total) {
    v.innerHTML = `<div class="marco angosto centrada"><span class="sello">${ico("listo")}</span><h1>${tipo === "repaso" ? "Sin repasos por hoy" : "Aquí no hay ejercicios de este tipo"}</h1><p>${tipo === "repaso" ? "Lo que respondas volverá cuando toque: al día siguiente, a los 3 días, a los 7 y así. Lo que falles vuelve el mismo día." : "Prueba con la práctica mixta."}</p><a class="btn fuerte" href="#p/${a.id}/mixta">Práctica mixta</a></div>`;
    return;
  }
  const lec = a.ss.length === 1 ? a.ss[0].lecciones.findIndex(l => l.id === tipo) : -1,
    sig = lec >= 0 ? a.ss[0].lecciones[lec + 1] : null;
  const fin = () => {
    const bien = total - fallas.length;
    v.innerHTML = `<div class="marco angosto"><div class="nota"><b>${bien}<small> de ${total}</small></b>${barra(bien, total)}<h1>${bien === total ? "Todo correcto" : "Sesión terminada"}</h1></div>${
      fallas.length
        ? `<p>${fallas.some(p => p.id) ? "Las preguntas que fallaste ya están en tu repaso de hoy." : "Estas son las cifras que fallaste."}</p>${listaFalladas(fallas)}`
        : "<p>Estas preguntas volverán en unos días para que no se te olviden.</p>"
    }<div class="fila">${sig ? `<a class="btn fuerte" href="#s/${a.id}/${sig.id}">Siguiente lección: ${esc(sig.t)} ${ico("flecha")}</a>` : ""}<button class="btn${sig ? "" : " fuerte"}" id="otra">Practicar de nuevo</button><a class="btn" href="#${a.volver}">Volver a ${esc(a.rotulo)}</a></div></div>`;
    $("#otra").onclick = () => verPractica(v, a, tipo);
    dibujarLateral();
    v.scrollTop = 0;
  };
  const paso = () => {
    const it = cola[i],
      segunda = i >= total,
      p = preparar(it);
    v.innerHTML = `<div class="marco angosto">${cabSesion(a, i, cola.length)}${segunda && i === total ? '<p class="aviso-vuelta">Segunda vuelta: otra vez lo que fallaste.</p>' : ""}<div id="ej"></div></div>`;
    v.scrollTop = 0;
    const ej = pintarEjercicio(
        $("#ej"),
        p,
        lec >= 0 ? `Lección ${lec + 1}` : a.ss.length > 1 && !it.cifra ? seccionDe(it).rotulo : a.rotulo,
        "Comprobar"
      ),
      b = $("#seguir");
    let hecho = false;
    $("#f").onsubmit = e => {
      e.preventDefault();
      if (hecho) return ++i < cola.length ? paso() : fin();
      if (!ej.listo()) return;
      const bien = ej.revisar(true);
      hecho = true;
      // La segunda vuelta sirve para fijar: no cuenta en el repaso espaciado
      if (!segunda) {
        if (it.id) Almacen.responder(it.id, bien);
        else Almacen.contar();
        if (!bien) {
          fallas.push(p);
          cola.push(it);
        }
      }
      dibujarBarra();
      congelar();
      const muestra = p.k === "num" || (!bien && /rel|ord|cla/.test(p.k)) ? solucion(p) : "";
      $("#res").innerHTML =
        `<div class="resultado ${bien ? "bien" : "mal"}"><h3>${bien ? "Correcto" : "No es correcto"}</h3>${muestra}<p>${fmt(p.e || "")}</p><p>Léelo en ${cita(p.r)}</p></div>`;
      b.textContent = i + 1 < cola.length ? "Siguiente" : "Ver resultado";
      b.focus({ preventScroll: true });
      b.scrollIntoView({ block: "nearest" });
    };
  };
  paso();
}
// Teclado: 1 a 6 eligen una alternativa y Enter sigue
document.addEventListener("keydown", e => {
  if (e.target.matches?.("input,select") || e.ctrlKey || e.altKey || e.metaKey) return;
  const f = $("#f.t-op,#f.t-vf,#f.t-com");
  if (f && /^[1-6]$/.test(e.key)) {
    const b = $$("#caja .op", f)[e.key - 1];
    if (b && !b.disabled) {
      b.click();
      $("#seguir")?.focus({ preventScroll: true });
    }
  }
});
