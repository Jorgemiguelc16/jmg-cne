/* Dibujos de la portada: diagrama unifilar con enlaces al CNE y siluetas de proyectos */
const UNIFILAR = (() => {
  // Parte tocable: sección del CNE, zona sensible, rótulo y centro del texto
  const parte = (id, t, [x, y, w, h], tx, ty, dib = "") =>
    `<a href="#n/cne/${id}" aria-label="Sección ${id}, ${t}"><rect class="zona" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>${dib}<text class="num" x="${tx}" y="${ty}">${id}</text><text x="${tx}" y="${ty + 23}">${t}</text></a>`;
  // Interruptor vertical en x: contacto abierto a la izquierda
  const llave = x => `<path class="t" d="M${x} 110V140M${x} 178l-17-33M${x} 178V236"/>`;
  return `<svg viewBox="0 0 800 372" role="group" aria-label="Diagrama unifilar de una instalación, con la sección del CNE que trata cada parte">
    <rect class="caja" x="296" y="22" width="496" height="186" rx="10"/>
    ${parte("030", "Conductores", [4, 22, 150, 112], 79, 48, '<path class="t" d="M10 110H178"/>')}
    ${parte("040", "Conexión", [166, 66, 108, 142], 220, 174, '<path class="t" d="M262 110H334"/><circle class="lleno" cx="220" cy="110" r="37"/><text x="220" y="117" style="font-weight:700">kWh</text>')}
    ${parte("080", "Protección", [306, 70, 112, 132], 362, 158, '<path class="t" d="M334 110l38-22M378 110H426"/>')}
    ${parte("050", "Cargas y demanda", [430, 28, 350, 70], 605, 56)}
    <path class="t gruesa" d="M426 110H770"/>
    ${llave(450)}${llave(555)}${llave(660)}<path class="t" d="M752 110V262"/>
    ${parte("170", "Alumbrado", [396, 226, 106, 142], 449, 332, '<circle class="lleno" cx="450" cy="266" r="30"/><path class="t" d="M429 245l42 42M471 245l-42 42"/>')}
    ${parte("150", "Equipos", [508, 226, 94, 142], 555, 332, '<rect class="lleno" x="526" y="237" width="58" height="58" rx="8"/><path class="t" d="M546 257v18M564 257v18"/>')}
    ${parte("160", "Motores", [612, 226, 94, 142], 660, 332, '<circle class="lleno" cx="660" cy="266" r="30"/><text x="660" y="275" style="font-size:26px;font-weight:700">M</text>')}
    ${parte("060", "Tierra", [714, 226, 78, 142], 752, 332, '<path class="t" d="M724 262h56M734 277h36M744 292h16"/>')}
  </svg>`;
})();
const EDIFICIOS = (() => {
  const r = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`,
    [MURO, SOMBRA, APAGADA, LUZ] = ["#dfe3e7", "#aeb6bf", "#46505b", "#ffd200"];
  // Rejilla de ventanas: algunas encendidas, siempre las mismas
  const ventanas = (x, y, cols, filas, w, h, dx, dy) =>
    Array.from({ length: cols * filas }, (_, k) => {
      const i = k % cols,
        j = (k - i) / cols;
      return r(x + i * dx, y + j * dy, w, h, (i * 7 + j * 5 + i * j) % 5 < 2 ? LUZ : APAGADA);
    }).join("");
  const marco = (t, d) =>
    `<svg viewBox="0 0 360 200" role="img" aria-label="${t}">${d}${r(0, 180, 360, 20, "#0e1114")}</svg>`;
  return {
    vivienda: marco(
      "Vivienda de dos pisos",
      r(110, 58, 120, 122, MURO) +
        r(230, 104, 66, 76, SOMBRA) +
        r(100, 48, 140, 12, "#fff") +
        r(224, 96, 82, 10, "#fff") +
        r(126, 76, 40, 28, LUZ) +
        r(182, 76, 32, 28, APAGADA) +
        r(126, 124, 48, 30, LUZ) +
        r(188, 122, 26, 58, APAGADA) +
        r(244, 122, 38, 58, APAGADA)
    ),
    departamentos: marco(
      "Edificio de departamentos",
      r(112, 18, 108, 162, MURO) +
        r(220, 34, 40, 146, SOMBRA) +
        r(106, 12, 120, 8, "#fff") +
        ventanas(124, 30, 4, 6, 15, 14, 23, 22) +
        ventanas(228, 44, 2, 5, 9, 14, 15, 22) +
        r(154, 160, 24, 20, LUZ)
    ),
    oficinas: marco(
      "Edificio de oficinas",
      r(62, 60, 150, 120, SOMBRA) +
        r(196, 24, 104, 156, MURO) +
        r(190, 18, 116, 8, "#fff") +
        ventanas(70, 70, 5, 5, 20, 13, 24, 21) +
        ventanas(204, 36, 4, 6, 19, 15, 23, 22) +
        r(232, 164, 32, 16, LUZ)
    )
  };
})();
