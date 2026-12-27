/* Tipos de ejercicio. Cada uno dibuja en «caja» y devuelve revisar(): true/false, o null si falta responder.
   avisar() se llama cuando cambia la respuesta. */
const EJERCICIOS = {
  op(caja, p, avisar) {
    let el = null;
    caja.innerHTML = mezclar(p.o.map((t, i) => [t, i]))
      .map(([t, i]) => `<button class="op" data-i="${i}" aria-pressed="false">${esc(t)}</button>`)
      .join("");
    const bs = $$(".op", caja);
    bs.forEach(
      b =>
        (b.onclick = () => {
          el = b;
          bs.forEach(x => x.setAttribute("aria-pressed", x === b));
          avisar();
        })
    );
    return () => {
      if (!el) return null;
      bs.forEach(b => b.dataset.i === "0" && b.classList.add("bien"));
      if (el.dataset.i !== "0") el.classList.add("mal");
      return el.dataset.i === "0";
    };
  },
  vf(caja, p, avisar) {
    let el = null;
    caja.innerHTML = `<button class="op" data-v="true" aria-pressed="false">Verdadero</button><button class="op" data-v="false" aria-pressed="false">Falso</button>`;
    const bs = $$(".op", caja);
    bs.forEach(
      b =>
        (b.onclick = () => {
          el = b;
          bs.forEach(x => x.setAttribute("aria-pressed", x === b));
          avisar();
        })
    );
    return () => {
      if (!el) return null;
      const bien = el.dataset.v === String(p.v);
      bs.forEach(b => b.dataset.v === String(p.v) && b.classList.add("bien"));
      if (!bien) el.classList.add("mal");
      return bien;
    };
  },
  // Tocar uno de cada columna forma una pareja; tocar una pareja la deshace
  rel(caja, p, avisar) {
    const par = {}; // izquierda -> derecha
    let a = null,
      b = null;
    caja.innerHTML = `<p class="suave">Toca uno de cada columna para unirlos. Toca una pareja para deshacerla.</p><div class="columnas"><div>${mezclar(
      p.o.map((x, i) => [x[0], i])
    )
      .map(([t, i]) => `<button class="op" data-a="${i}">${esc(t)}<small></small></button>`)
      .join("")}</div><div>${mezclar(p.o.map((x, i) => [x[1], i]))
      .map(([t, i]) => `<button class="op" data-b="${i}">${esc(t)}<small></small></button>`)
      .join("")}</div></div>`;
    const A = $$("[data-a]", caja),
      B = $$("[data-b]", caja);
    const pinta = () => {
      const orden = A.map(x => x.dataset.a).filter(i => i in par),
        letra = i => (i in par ? "ABCDEF"[orden.indexOf(i)] : "");
      A.forEach(x => {
        $("small", x).textContent = letra(x.dataset.a);
        x.setAttribute("aria-pressed", x.dataset.a === a || x.dataset.a in par);
      });
      B.forEach(x => {
        const i = Object.keys(par).find(k => par[k] === x.dataset.b);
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
            k = Object.keys(par).find(j => par[j] === i);
          if (k !== undefined) delete par[k];
          else b = b === i ? null : i;
          unir();
        })
    );
    return () => {
      if (Object.keys(par).length < p.o.length) return null;
      // Se compara el texto: dos opciones iguales a la derecha valen lo mismo
      const ok = i => p.o[i][1] === p.o[par[i]][1];
      A.forEach(x => x.classList.add(ok(x.dataset.a) ? "bien" : "mal"));
      B.forEach(x => x.classList.add(ok(Object.keys(par).find(k => par[k] === x.dataset.b)) ? "bien" : "mal"));
      return p.o.every((_, i) => ok(i));
    };
  },
  ord(caja, p, avisar) {
    const puesto = [];
    caja.innerHTML = `<p class="suave">Tócalos en orden, del primero al último. Toca otra vez para quitarlo.</p>${mezclar(
      p.o.map((t, i) => [t, i])
    )
      .map(([t, i]) => `<button class="op" data-i="${i}" aria-pressed="false"><b></b>${esc(t)}</button>`)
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
            $("b", x).textContent = j < 0 ? "" : `${j + 1}. `;
            x.setAttribute("aria-pressed", j >= 0);
          });
          avisar();
        })
    );
    return () => {
      if (puesto.length < p.o.length) return null;
      bs.forEach(b => b.classList.add(puesto[+b.dataset.i] === +b.dataset.i ? "bien" : "mal"));
      return puesto.every((x, i) => x === i);
    };
  },
  num(caja, p, avisar) {
    caja.innerHTML = `<label class="numero">Respuesta <input inputmode="decimal" autocomplete="off"> ${esc(p.u)}</label><p class="suave">Usa coma o punto solo para los decimales. Se acepta un margen de 1 %.</p>`;
    const i = $("input", caja);
    i.oninput = avisar;
    return final => {
      const x = leerNum(i.value);
      if (Number.isNaN(x)) return null;
      if (final) i.disabled = true;
      return Math.abs(x - p.v) <= Math.abs(p.v) * 0.01 + 1e-9;
    };
  }
};
