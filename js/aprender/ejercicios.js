/* Tipos de ejercicio. Cada uno dibuja en «caja» y devuelve {listo(), revisar(pintar)}: listo dice si ya respondió;
   revisar dice si está bien y, con pintar, marca los aciertos y errores. avisar() se llama al cambiar la respuesta. */
const TIPOS_EJ = {
  op: "Elige la alternativa",
  vf: "Verdadero o falso",
  com: "Completa la frase",
  rel: "Relaciona",
  ord: "Ordena",
  cla: "Clasifica",
  num: "Caso con cálculo"
};
// Una sola respuesta entre varias: lista de [texto, ¿es la correcta?]
function unaDe(caja, ops, avisar) {
  let el = null;
  caja.innerHTML = ops
    .map(([t]) => `<button type="button" class="op" aria-pressed="false">${fmt(t)}</button>`)
    .join("");
  const bs = $$(".op", caja);
  bs.forEach(
    (b, i) =>
      (b.onclick = () => {
        el = i;
        bs.forEach(x => x.setAttribute("aria-pressed", x === b));
        avisar();
      })
  );
  return {
    listo: () => el !== null,
    revisar(pintar) {
      if (pintar) {
        bs.forEach((b, i) => ops[i][1] && b.classList.add("bien"));
        if (!ops[el][1]) bs[el].classList.add("mal");
      }
      return ops[el][1];
    }
  };
}
const EJERCICIOS = {
  op: (caja, p, avisar) => unaDe(caja, mezclar(p.o.map((t, i) => [t, i === 0])), avisar),
  com: (caja, p, avisar) => unaDe(caja, mezclar(p.o.map((t, i) => [t, i === 0])), avisar),
  vf: (caja, p, avisar) =>
    unaDe(
      caja,
      [
        ["Verdadero", p.v],
        ["Falso", !p.v]
      ],
      avisar
    ),
  // Tocar uno de cada columna forma una pareja; tocar una pareja la deshace
  rel(caja, p, avisar) {
    const par = {}; // izquierda -> derecha
    let a = null,
      b = null;
    const lado = (k, n) =>
      `<div>${mezclar(p.o.map((x, i) => [x[n], i]))
        .map(([t, i]) => `<button type="button" class="op" data-${k}="${i}">${fmt(t)}<small></small></button>`)
        .join("")}</div>`;
    caja.innerHTML = `<p class="suave">Toca uno de cada columna para unirlos. Toca una pareja para deshacerla.</p><div class="columnas">${lado("a", 0)}${lado("b", 1)}</div>`;
    const A = $$("[data-a]", caja),
      B = $$("[data-b]", caja),
      deB = i => Object.keys(par).find(k => par[k] === i);
    const pinta = () => {
      const orden = A.map(x => x.dataset.a).filter(i => i in par),
        letra = i => (i in par ? "ABCDEFGH"[orden.indexOf(i)] : "");
      A.forEach(x => {
        $("small", x).textContent = letra(x.dataset.a);
        x.setAttribute("aria-pressed", x.dataset.a === a || x.dataset.a in par);
      });
      B.forEach(x => {
        const i = deB(x.dataset.b);
        $("small", x).textContent = i === undefined ? "" : letra(i);
        x.setAttribute("aria-pressed", x.dataset.b === b || i !== undefined);
      });
      avisar();
    };
    const unir = () => {
      if (a !== null && b !== null) {
        par[a] = b;
        a = b = null;
      }
      pinta();
    };
    A.forEach(
      x =>
        (x.onclick = () => {
          const i = x.dataset.a;
          if (i in par) delete par[i];
          else a = a === i ? null : i;
          unir();
        })
    );
    B.forEach(
      x =>
        (x.onclick = () => {
          const i = x.dataset.b,
            k = deB(i);
          if (k !== undefined) delete par[k];
          else b = b === i ? null : i;
          unir();
        })
    );
    // Se compara el texto: dos opciones iguales a la derecha valen lo mismo
    const ok = i => p.o[i][1] === p.o[par[i]][1];
    return {
      listo: () => Object.keys(par).length === p.o.length,
      revisar(pintar) {
        if (pintar) {
          A.forEach(x => x.classList.add(ok(x.dataset.a) ? "bien" : "mal"));
          B.forEach(x => x.classList.add(ok(deB(x.dataset.b)) ? "bien" : "mal"));
        }
        return p.o.every((_, i) => ok(i));
      }
    };
  },
  ord(caja, p, avisar) {
    const puesto = [];
    caja.innerHTML = `<p class="suave">Tócalos en orden, del primero al último. Toca otra vez para quitarlo.</p>${mezclar(
      p.o.map((t, i) => [t, i])
    )
      .map(
        ([t, i]) =>
          `<button type="button" class="op" data-i="${i}" aria-pressed="false"><b></b><span>${fmt(t)}</span></button>`
      )
      .join("")}`;
    const bs = $$(".op", caja);
    bs.forEach(
      b =>
        (b.onclick = () => {
          const i = +b.dataset.i,
            k = puesto.indexOf(i);
          if (k < 0) puesto.push(i);
          else puesto.splice(k, 1);
          bs.forEach(x => {
            const j = puesto.indexOf(+x.dataset.i);
            $("b", x).textContent = j < 0 ? "" : j + 1;
            x.setAttribute("aria-pressed", j >= 0);
          });
          avisar();
        })
    );
    return {
      listo: () => puesto.length === p.o.length,
      revisar(pintar) {
        if (pintar) bs.forEach(b => b.classList.add(puesto[+b.dataset.i] === +b.dataset.i ? "bien" : "mal"));
        return puesto.every((x, i) => x === i);
      }
    };
  },
  // Cada elemento lleva los grupos como botones
  cla(caja, p, avisar) {
    const grupos = Object.keys(p.o),
      el = mezclar(grupos.flatMap(g => p.o[g].map(t => ({ t, g }))));
    caja.innerHTML = `<p class="suave">Elige el grupo de cada uno.</p><ul class="clasifica">${el
      .map(
        (x, i) =>
          `<li data-i="${i}"><span>${fmt(x.t)}</span><div role="group">${grupos.map(g => `<button type="button" aria-pressed="false">${fmt(g)}</button>`).join("")}</div></li>`
      )
      .join("")}</ul>`;
    $$("li", caja).forEach((li, i) =>
      $$("button", li).forEach(
        (b, k) =>
          (b.onclick = () => {
            el[i].puse = grupos[k];
            $$("button", li).forEach(x => x.setAttribute("aria-pressed", x === b));
            avisar();
          })
      )
    );
    return {
      listo: () => el.every(x => x.puse),
      revisar(pintar) {
        if (pintar)
          $$("li", caja).forEach((li, i) => {
            li.classList.add(el[i].puse === el[i].g ? "bien" : "mal");
            $$("button", li)[grupos.indexOf(el[i].g)].classList.add("era");
          });
        return el.every(x => x.puse === x.g);
      }
    };
  },
  num(caja, p, avisar) {
    caja.innerHTML = `<label class="numero">Respuesta <input inputmode="decimal" autocomplete="off"> ${esc(p.u)}</label><p class="suave">Usa coma o punto solo para los decimales. Se acepta un margen de 1 %.</p>`;
    const i = $("input", caja);
    i.oninput = avisar;
    return {
      listo: () => !Number.isNaN(leerNum(i.value)),
      revisar(pintar) {
        if (pintar) i.disabled = true;
        return Math.abs(leerNum(i.value) - p.v) <= Math.abs(p.v) * 0.01 + 1e-9;
      }
    };
  }
};
// Un caso crea sus números cada vez; una pregunta de cifras elige sus otras opciones
const preparar = it => (it.gen ? { ...it, ...it.gen(), k: "num" } : it.cifra ? conOpciones(it) : it);
// Enunciado: el hueco de las frases por completar se ve como un espacio en blanco
const enunciado = p =>
  (p.cifra
    ? `<small class="de-regla">${esc(nombreRegla(p.r))}${p.titulo ? ". " + esc(p.titulo) : ""}</small>${p.abre ? `<small class="de-regla">${esc(p.abre.length > 220 ? "…" + p.abre.slice(-220).replace(/^\S*\s/, "") : p.abre)}</small>` : ""}`
    : "") + fmt(p.q).replace(/_{3,}/g, '<span class="blanco" role="img" aria-label="espacio en blanco"></span>');
// La respuesta correcta, escrita
function solucion(p) {
  if (p.k === "num")
    return `<p>Respuesta: <strong>${num(p.v, p.v < 10 ? 2 : 1)} ${esc(p.u)}</strong></p><ol class="pasos">${p.pasos.map(x => `<li>${fmt(x)}</li>`).join("")}</ol>`;
  if (p.k === "rel")
    return `<ul>${p.o.map(([x, y]) => `<li>${fmt(x)}: <strong>${fmt(y)}</strong></li>`).join("")}</ul>`;
  if (p.k === "ord") return `<ol>${p.o.map(x => `<li>${fmt(x)}</li>`).join("")}</ol>`;
  if (p.k === "cla")
    return `<ul>${Object.entries(p.o)
      .map(([g, l]) => `<li><strong>${fmt(g)}</strong>: ${l.map(fmt).join("; ")}</li>`)
      .join("")}</ul>`;
  return `<p>Respuesta: <strong>${p.k === "vf" ? (p.v ? "Verdadero" : "Falso") : fmt(p.o[0])}</strong></p>`;
}
