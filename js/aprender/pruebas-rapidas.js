/* Examen (nota sobre 20, corrección al final) y reto contra el reloj (90 segundos) */
const EXAMEN = 20,
  RETO = 90;
async function verExamen(v, a) {
  v.innerHTML = `<div class="marco angosto"><p class="suave">Preparando…</p></div>`;
  const aqui = location.hash,
    ss = a.id === "cne" ? a.ss.filter(s => s.esencial) : a.id === "todo" ? seccionesActivas(a) : a.ss,
    casos = mezclar(ss.flatMap(s => s.casos)).slice(0, 4),
    lista = [...casos, ...mezclar(ss.flatMap(s => s.preguntas)).slice(0, EXAMEN - casos.length)];
  // Las secciones cortas llegan a 10 preguntas con cifras de su propio texto
  if (lista.length < 10) lista.push(...mezclar(await traerCifras(ss)).slice(0, 10 - lista.length));
  if (location.hash !== aqui) return;
  const l = mezclar(lista),
    marcaId = a.id + "-examen",
    mejor = Almacen.marca(marcaId);
  v.innerHTML = `<div class="marco angosto">${cabSesion(a, 0, l.length, " ")}<div class="portada-prueba"><span class="etiqueta">${esc(a.rotulo)}</span><h1>Examen</h1><p>${l.length} preguntas${a.id === "cne" ? " de las secciones esenciales" : ""}. No verás si acertaste hasta el final. La nota es sobre 20.</p>${mejor !== undefined ? `<p class="suave">Tu mejor nota: <b>${num(mejor, 1)}</b></p>` : ""}<button class="btn fuerte" id="ya">Empezar el examen</button></div></div>`;
  $("#ya").onclick = () => {
    const inicio = Date.now(),
      res = [];
    let i = 0;
    const paso = () => {
      const it = l[i],
        p = preparar(it);
      v.innerHTML = `<div class="marco angosto">${cabSesion(a, i, l.length)}<div id="ej"></div></div>`;
      v.scrollTop = 0;
      const ej = pintarEjercicio($("#ej"), p, "Pregunta " + (i + 1), i + 1 < l.length ? "Siguiente" : "Terminar");
      $("#f").onsubmit = e => {
        e.preventDefault();
        if (!ej.listo()) return;
        res.push({ it, p, bien: ej.revisar(false) });
        if (++i < l.length) return paso();
        fin();
      };
    };
    const fin = () => {
      const bien = res.filter(r => r.bien).length,
        nota = Math.round((200 * bien) / l.length) / 10,
        min = Math.max(1, Math.round((Date.now() - inicio) / 60000)),
        malas = res.filter(r => !r.bien).map(r => r.p),
        record = Almacen.marcar(marcaId, nota);
      res.forEach(r => (r.it.id ? Almacen.responder(r.it.id, r.bien) : Almacen.contar()));
      v.innerHTML = `<div class="marco angosto"><div class="nota"><b>${num(nota, 1)}<small> / 20</small></b>${barra(bien, l.length)}<h1>${nota >= 17 ? "Lo dominas" : nota >= 14 ? "Buen examen" : nota >= 11 ? "Vas bien, falta afinar" : "Toca repasar"}</h1></div><p>${bien} de ${l.length} correctas en ${min} min.${record && mejor !== undefined ? " Es tu mejor nota." : ""}</p>${
        malas.length
          ? `<h2>Lo que hay que corregir</h2>${malas.some(p => p.id) ? '<p class="suave">Las preguntas ya están en tu repaso de hoy.</p>' : ""}${listaFalladas(malas)}`
          : ""
      }<div class="fila"><button class="btn fuerte" id="otra">Otro examen</button><a class="btn" href="#${a.volver}">Volver a ${esc(a.rotulo)}</a></div></div>`;
      $("#otra").onclick = () => verExamen(v, a);
      dibujarLateral();
      v.scrollTop = 0;
    };
    paso();
  };
}
async function verReto(v, a) {
  v.innerHTML = `<div class="marco angosto"><p class="suave">Preparando…</p></div>`;
  const aqui = location.hash,
    ss = seccionesActivas(a),
    banco = ss.flatMap(s => s.preguntas).filter(p => /op|vf|com/.test(p.k));
  if (banco.length < 25) banco.push(...mezclar(await traerCifras(ss)).slice(0, 25 - banco.length));
  if (location.hash !== aqui) return;
  const id = a.id + "-reto",
    antes = Almacen.marca(id);
  v.innerHTML = `<div class="marco angosto">${cabSesion(a, 0, 1, " ")}<div class="portada-prueba"><span class="etiqueta">${esc(a.rotulo)}</span><h1>Reto de ${RETO} segundos</h1><p>Responde de un toque todas las que puedas. Cada acierto suma 1; un error cuesta el tiempo de ver la respuesta.</p>${antes !== undefined ? `<p class="suave">Tu récord: <b>${antes}</b></p>` : ""}<button class="btn fuerte" id="ya">Empezar</button></div></div>`;
  $("#ya").onclick = () => {
    let cola = [],
      puntos = 0,
      total = 0,
      espera = 0;
    const fallas = new Map(),
      hasta = Date.now() + RETO * 1000;
    v.innerHTML = `<div class="marco angosto"><div class="ses-cab"><a class="btn-ico" href="#${a.volver}" aria-label="Salir">${ico("cerrar")}</a><div class="barra reloj"><i></i></div><b class="puntos" id="pts">0</b></div><div id="ej" class="reto"></div></div>`;
    const reloj = setInterval(() => {
      // Al salir de la pantalla el reloj se detiene solo
      if (!$(".reloj")) return clearInterval(reloj);
      const q = hasta - Date.now();
      $(".reloj i").style.width = Math.max(0, q / (RETO * 10)) + "%";
      if (q <= 0) {
        clearInterval(reloj);
        clearTimeout(espera);
        fin();
      }
    }, 100);
    const paso = () => {
      if (!$(".reloj")) return;
      if (!cola.length) cola = mezclar(banco);
      const p = preparar(cola.pop()),
        ej = pintarEjercicio($("#ej"), p, TIPOS_EJ[p.k], "");
      $("#seguir").hidden = true;
      $("#f").onsubmit = e => e.preventDefault();
      $$("#caja .op").forEach(b =>
        b.addEventListener("click", () => {
          const bien = ej.revisar(true);
          congelar();
          total++;
          if (bien) $("#pts").textContent = ++puntos;
          else fallas.set(p.q, p);
          espera = setTimeout(paso, bien ? 280 : 1700);
        })
      );
    };
    const fin = () => {
      const record = Almacen.marcar(id, puntos),
        l = [...fallas.values()];
      Almacen.contar(total);
      v.innerHTML = `<div class="marco angosto"><div class="nota"><b>${puntos}<small> aciertos</small></b><h1>${record && puntos ? "Nuevo récord" : `Tu récord es ${Almacen.marca(id)}`}</h1></div><p>${total} respuestas en ${RETO} segundos.</p>${l.length ? `<h2>Míralas con calma</h2>${listaFalladas(l)}` : ""}<div class="fila"><button class="btn fuerte" id="otra">Otra vez</button><a class="btn" href="#${a.volver}">Volver a ${esc(a.rotulo)}</a></div></div>`;
      $("#otra").onclick = () => verReto(v, a);
      dibujarLateral();
      v.scrollTop = 0;
    };
    paso();
  };
}
