/* Dibujos con el estilo de JMG Electric: logo y diagrama unifilar con enlaces al CNE */
const LOGO =
  '<svg class="logo" viewBox="140 265 1640 625" role="img" aria-label="JMG"><path d="M159 623H307V733H445V285H594V872H159Z"/><path d="M650 285H824L903 438L826 575L798 521V872H650Z"/><path d="M1020 287L826 631H920L860 870L1054 551H955Z"/><path d="M1048 285H1223V872H1075V521H993Z"/><path d="M1280 285H1761V423H1429V733H1611V656H1508V519H1761V872H1280Z"/></svg>';
const UNIFILAR = (() => {
  // Parte tocable: sección del CNE, zona sensible y rótulo (al costado, o en dos líneas centradas en x)
  const enlace = (id, t, [x, y, w, h], dentro) =>
      `<a href="#n/cne/${id}" aria-label="Sección ${id}, ${t}"><rect class="zona" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>${dentro}</a>`,
    lado = (id, t, zona, x, y, dib) =>
      enlace(id, t, zona, `${dib}<text x="${x}" y="${y}"><tspan class="num">${id}</tspan> ${t}</text>`),
    salida = (id, t, x, dib) =>
      enlace(
        id,
        t,
        [x - 54, 292, 108, 104],
        `${dib}<text class="num centro" x="${x}" y="365">${id}</text><text class="centro" x="${x}" y="388">${t}</text>`
      ),
    // Interruptor: aspa y contacto abierto
    llave = (x, y) =>
      `<path class="t" d="M${x - 5} ${y - 5}l10 10M${x + 5} ${y - 5}l-10 10M${x - 14} ${y + 5}L${x} ${y + 30}"/>`,
    circuito = x => `<path class="t" d="M${x} 224V240M${x} 270V306"/>${llave(x, 240)}`;
  return `<svg viewBox="0 0 560 404" role="group" aria-label="Diagrama unifilar de una instalación, con la sección del CNE que trata cada parte">
    <path class="t" d="M160 20V62M160 102V146M160 176V224"/><path class="t" stroke-width="4" d="M138 20h44" style="stroke-width:4"/>
    ${lado("030", "Conductores", [186, 22, 190, 30], 194, 43, "")}
    ${lado("040", "Conexión y medición", [132, 58, 330, 48], 194, 88, '<circle class="t" cx="160" cy="82" r="20"/><text class="centro" x="160" y="87" style="font-size:14px;font-weight:600">kWh</text>')}
    ${lado("080", "Protección y control", [132, 126, 330, 54], 194, 162, llave(160, 146))}
    ${enlace("050", "Cargas y demanda", [330, 188, 216, 44], '<text x="544" y="211" text-anchor="end"><tspan class="num">050</tspan> Cargas y demanda</text>')}
    <path class="t cobre" d="M34 224H544"/>
    <path class="t tierra punteada" d="M66 224V322"/>${circuito(196)}${circuito(330)}${circuito(464)}
    ${salida("060", "Tierra", 66, '<path class="t tierra" d="M48 322h36M54 330h24M60 338h12"/>')}
    ${salida("170", "Alumbrado", 196, '<circle class="t" cx="196" cy="323" r="17"/><path class="t" d="M184 311l24 24M208 311l-24 24"/>')}
    ${salida("150", "Equipos", 330, '<circle class="t" cx="330" cy="323" r="17"/><path class="t" d="M313 319h34M313 327h34"/>')}
    ${salida("160", "Motores", 464, '<circle class="t" cx="464" cy="323" r="17"/><text class="centro" x="464" y="329" style="font-size:17px;font-weight:600">M</text>')}
  </svg>`;
})();
