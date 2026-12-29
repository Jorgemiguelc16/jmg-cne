/* Tarjetas de memoria: se piensa la respuesta, se voltea y uno mismo dice si la sabía */
function mazo(a) {
  const todas = seccionesActivas(a).flatMap(tarjetasDe),
    vencen = mezclar(tarjetasHoy(a.ss)),
    nuevas = todas.filter(t => !tarjetaVista(t)),
    l = [...vencen, ...nuevas].slice(0, 12);
  return l.length ? l : mezclar(todas).slice(0, 12);
}
function verTarjetas(v, a) {
  const cola = mazo(a),
    total = cola.length;
  let i = 0,
    sabidas = 0;
  if (!total) {
    v.innerHTML = `<div class="marco angosto centrada"><h1>Esta parte no tiene tarjetas</h1><a class="btn fuerte" href="#${a.volver}">Volver</a></div>`;
    return;
  }
  const fin = () => {
    v.innerHTML = `<div class="marco angosto"><div class="nota"><b>${sabidas}<small> de ${total}</small></b>${barra(sabidas, total)}<h1>Tarjetas terminadas</h1></div><p>Las que no sabías vuelven hoy; las demás, en unos días.</p><div class="fila"><button class="btn fuerte" id="otra">Más tarjetas</button><a class="btn" href="#${a.volver}">Volver a ${esc(a.rotulo)}</a></div></div>`;
    $("#otra").onclick = () => verTarjetas(v, a);
    dibujarLateral();
  };
  const paso = () => {
    const t = cola[i],
      segunda = i >= total;
    v.innerHTML = `<div class="marco angosto">${cabSesion(a, i, cola.length)}<button type="button" class="tarjeta" id="tarjeta"><span class="etiqueta">${t.dato ? "¿Cuánto es?" : "Responde en voz alta"}</span><span class="frente">${fmt(t.f)}</span><span class="toca">Toca para ver la respuesta</span></button><div id="res" aria-live="polite"></div></div>`;
    v.scrollTop = 0;
    $("#tarjeta").focus({ preventScroll: true });
    $("#tarjeta").onclick = () => {
      $("#tarjeta").outerHTML =
        `<div class="tarjeta vuelta"><span class="frente">${fmt(t.f)}</span><span class="dorso${t.dato ? " cifra" : ""}">${fmt(t.d)}</span>${t.e ? `<span class="suave">${fmt(t.e)}</span>` : ""}${cita(t.r)}</div>`;
      $("#res").innerHTML =
        `<div class="dos-botones"><button type="button" class="btn" data-s="0">No la sabía</button><button type="button" class="btn fuerte" data-s="1">La sabía</button></div>`;
      $("[data-s='1']").focus({ preventScroll: true });
      $$("[data-s]").forEach(
        b =>
          (b.onclick = () => {
            const bien = b.dataset.s === "1";
            if (!segunda) {
              Almacen.tarjeta(t.id, bien);
              if (bien) sabidas++;
              else cola.push(t);
              dibujarBarra();
            }
            ++i < cola.length ? paso() : fin();
          })
      );
    };
  };
  paso();
}
