/* Sesiones de práctica: por lección, mixta, casos con cálculo y repaso de lo que toca hoy */
const itemsDe = s => [...s.preguntas, ...s.casos];
const pendientes = s => (s ? [s] : SECCIONES).flatMap(itemsDe).filter(p => Almacen.pendiente(p.id));
const seccionDe = p => SECCIONES.find(s => itemsDe(s).includes(p));
// Sesión por tiempo: primero lo que toca repasar, luego lo de las lecciones ya leídas y después lo siguiente de la ruta
function sesionPorTiempo(s, n) {
  const leida = l => !!Almacen.d.lecciones[s.id + "-" + l.id],
    orden = [...s.lecciones.filter(leida), ...s.lecciones.filter(l => !leida(l))].map(l => l.id),
    rep = mezclar(pendientes(s)),
    vistos = new Set(rep.map(p => p.id)),
    resto = mezclar(itemsDe(s).filter(p => !vistos.has(p.id)));
  // antes lo que nunca se respondió
  resto.sort((a, b) => !!Almacen.d.items[a.id] - !!Almacen.d.items[b.id] || orden.indexOf(a.l) - orden.indexOf(b.l));
  return [...rep, ...resto].slice(0, n);
}
const TIPOS_EJ = {
  op: "Elige la alternativa",
  vf: "Verdadero o falso",
  rel: "Relaciona",
  ord: "Ordena",
  num: "Caso con cálculo"
};
const EJERCICIOS_POR_MIN = { min10: 10, min20: 20, min30: 30 };
function armarSesion(tipo, s) {
  if (EJERCICIOS_POR_MIN[tipo]) return sesionPorTiempo(s, EJERCICIOS_POR_MIN[tipo]);
  if (tipo === "repaso") return mezclar(pendientes(s)).slice(0, 15);
  if (tipo === "casos") return mezclar(s.casos).slice(0, 6);
  if (tipo === "mixta") return mezclar([...mezclar(s.preguntas).slice(0, 9), ...mezclar(s.casos).slice(0, 3)]);
  return [...mezclar(s.preguntas.filter(p => p.l === tipo)), ...s.casos.filter(p => p.l === tipo)];
}
function verPractica(v, s, tipo) {
  const lista = armarSesion(tipo, s),
    fallas = [];
  let i = 0;
  if (!lista.length) {
    v.innerHTML = `<div class="marco angosto centrada"><span class="sello">${ico("listo")}</span><h1>${s ? esc(s.rotulo) + ": sin repasos hoy" : "No hay repasos para hoy"}</h1><p>Las preguntas que respondas volverán aquí cuando toque: al día siguiente, a los 3 días, a los 7 y así. Las que falles vuelven el mismo día.</p><a class="btn fuerte" href="#p/${(s || actual()).id}/mixta">Hacer una práctica mixta</a></div>`;
    return;
  }
  const fin = () => {
    const bien = lista.length - fallas.length;
    v.innerHTML = `<div class="marco angosto"><div class="nota"><b>${Math.round((100 * bien) / lista.length)} %</b>${barra(bien, lista.length)}<h1>${bien} de ${lista.length} correctas</h1></div>${
      fallas.length
        ? `<p>Repasa estas reglas. Las preguntas falladas ya están en tu repaso de hoy.</p><ul class="partes falladas">${fallas.map(f => `<li><span class="medio">${esc(f.q)}</span>${cita(f.r)}</li>`).join("")}</ul>`
        : "<p>Sin errores. Estas preguntas volverán en unos días para fijarlas.</p>"
    }<div class="fila"><button class="btn fuerte" id="otra">Practicar de nuevo</button><a class="btn" href="#${s ? "s/" + s.id : "repaso"}">${s ? "Volver a " + esc(s.rotulo) : "Volver a repaso"}</a></div></div>`;
    $("#otra").onclick = () => verPractica(v, s, tipo);
    dibujarLateral();
  };
  const paso = () => {
    const it = lista[i],
      p = it.gen ? { ...it, ...it.gen(), k: "num" } : it;
    v.innerHTML = `<div class="marco angosto"><div class="ses-cab"><a class="btn-ico" href="#${s ? "s/" + s.id : "repaso"}" aria-label="Salir de la práctica">${ico("cerrar")}</a><div class="barra"><i style="width:${(i / lista.length) * 100}%"></i></div><span class="suave">${i + 1} de ${lista.length}</span></div>
      <form id="f" class="t-${p.k}"><span class="etiqueta">${esc((s || seccionDe(it)).rotulo)}<span>${TIPOS_EJ[p.k]}</span></span><p class="pregunta">${esc(p.q)}</p><div id="caja"></div><div id="res" aria-live="polite"></div><button class="btn fuerte" id="seguir" disabled>Comprobar</button></form></div>`;
    let hecho = false;
    const b = $("#seguir"),
      // op, vf y rel marcan colores al revisar: el botón se habilita por el estado, sin revisar
      completo = () =>
        p.k === "num"
          ? !Number.isNaN(leerNum($("#caja input").value))
          : $$('#caja .op[aria-pressed="true"]').length >=
            (p.k === "rel" ? 2 * p.o.length : p.k === "ord" ? p.o.length : 1),
      revisar = EJERCICIOS[p.k]($("#caja"), p, () => (b.disabled = !completo()));
    $$("#caja .op").forEach(x => (x.type = "button"));
    $("#f").onsubmit = e => {
      e.preventDefault();
      if (hecho) {
        i++;
        return i < lista.length ? paso() : fin();
      }
      const bien = revisar(true);
      if (bien === null) return;
      hecho = true;
      Almacen.responder(it.id, bien);
      dibujarBarra();
      if (!bien) fallas.push(p);
      $$("#caja .op").forEach(x => (x.disabled = true));
      const sol =
        p.k === "num"
          ? `<p>Respuesta: <strong>${num(p.v, 1)} ${esc(p.u)}</strong></p><ol class="pasos">${p.pasos.map(x => `<li>${esc(x)}</li>`).join("")}</ol>`
          : `${!bien && p.k === "rel" ? `<ul>${p.o.map(([x, y]) => `<li>${esc(x)}: <strong>${esc(y)}</strong></li>`).join("")}</ul>` : ""}${
              !bien && p.k === "ord" ? `<ol>${p.o.map(x => `<li>${esc(x)}</li>`).join("")}</ol>` : ""
            }<p>${esc(p.e)}</p>`;
      $("#res").innerHTML =
        `<div class="resultado ${bien ? "bien" : "mal"}"><h3>${bien ? "Correcto" : "No es correcto"}</h3>${sol}<p>Repasa ${cita(p.r)}</p></div>`;
      b.textContent = i + 1 < lista.length ? "Siguiente" : "Ver resultado";
      b.focus();
      b.scrollIntoView({ block: "nearest" });
    };
    if (p.k === "num") $("#caja input").focus();
  };
  paso();
}
