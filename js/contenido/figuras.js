/* Esquemas de las demás normas. Los de la Sección 050 están en su carpeta */
// Banco de medidores, visto de frente y a escala (230 px por metro). Medidas de la lámina 1
FIGURAS.medidores = (() => {
  const K = 230,
    piso = 440,
    y = m => piso - m * K,
    x0 = 170,
    w = 0.2 * K,
    fila = base =>
      [0, 1, 2, 3, 4]
        .map(i => {
          const x = x0 + (0.34 + 0.2) * K + i * w;
          return `<rect x="${x}" y="${y(base + 0.4)}" width="${w}" height="${0.4 * K}"/><circle cx="${x + w / 2}" cy="${y(base + 0.26)}" r="13"/><path d="M${x + 12} ${y(base + 0.1)}h${w - 24}"/>`;
        })
        .join(""),
    // Cota vertical u horizontal con su medida
    cv = (x, a, b, t, lado = -1) =>
      `<path class="cota" d="M${x} ${y(a)}V${y(b)}M${x - 6} ${y(a)}h12M${x - 6} ${y(b)}h12"/><text class="medida" x="${x + lado * 12}" y="${(y(a) + y(b)) / 2 + 6}" style="text-anchor:${lado < 0 ? "end" : "start"}">${t}</text>`,
    ch = (a, b, t) => {
      const X = m => x0 + m * K;
      return `<path class="cota" d="M${X(a)} 356H${X(b)}M${X(a)} 350v12M${X(b)} 350v12"/><text class="medida" x="${(X(a) + X(b)) / 2}" y="384">${t}</text>`;
    };
  return `<svg viewBox="0 0 900 470" role="img" aria-label="Banco de medidores en dos filas: caja toma a 0,50 m del suelo, altura máxima 1,80 m, 0,20 m entre la caja toma y los medidores y entre las dos filas">
    <path class="cota tenue" d="M60 ${y(1.8)}H700"/><text x="708" y="${y(1.8) + 6}" style="text-anchor:start">Máximo 1,80 m del suelo</text>
    <g class="fg-eq"><path d="M40 ${piso}H860"/><path d="M${x0 + 0.12 * K} ${y(0.5)}V${piso}M${x0 + 0.22 * K} ${y(0.5)}V${piso}"/><rect x="${x0}" y="${y(1.19)}" width="${0.34 * K}" height="${0.69 * K}"/>${fila(0.55)}${fila(1.15)}</g>
    <g class="fg-n"><text x="${x0 + 0.17 * K}" y="${y(0.87)}">Caja</text><text x="${x0 + 0.17 * K}" y="${y(0.87) + 22}">toma F1</text></g>
    ${cv(140, 0, 0.5, "0,50 m")}${cv(140, 0.5, 1.19, "0,69 m")}${cv(548, 0.55, 0.95, "0,40 m", 1)}${cv(548, 0.95, 1.15, "0,20 m", 1)}${cv(548, 1.15, 1.55, "0,40 m", 1)}
    ${ch(0, 0.34, "0,34")}${ch(0.34, 0.54, "0,20")}${ch(0.54, 1.54, "D = 5 × 0,20 = 1,00 m")}
    <g class="fg-n"><text x="760" y="180">Medidor monofásico</text><text x="760" y="270">Medidor trifásico</text></g><text x="760" y="204">0,20 × 0,40 m</text><text x="760" y="294">0,26 × 0,47 m</text><text x="760" y="360">Fondo de la cajuela: 0,21 m</text></svg>`;
})();
// Forma y color de cada tipo de señal, con dibujos propios
FIGURAS.senales = `<svg viewBox="0 0 900 220" role="img" aria-label="Prohibición: círculo rojo con diagonal. Obligación: círculo azul. Advertencia: triángulo amarillo. Evacuación: rectángulo verde. Contra incendios: cuadrado rojo">
  <g stroke="#c1121f" stroke-width="13" fill="#fff"><circle cx="90" cy="85" r="56"/><path d="M51 46l78 78"/></g>
  <circle cx="270" cy="85" r="62" fill="#0b4ea2"/><path d="M270 50v46M270 116v2" stroke="#fff" stroke-width="13" stroke-linecap="round"/>
  <path d="M450 24l70 122H380z" fill="#ffcc00" stroke="#111" stroke-width="7" stroke-linejoin="round"/><path d="M458 58l-24 44h17l-8 32 29-46h-18z" fill="#111"/>
  <rect x="556" y="42" width="148" height="86" rx="5" fill="#0a7a3b"/><path d="M586 85h82M642 60l28 25-28 25" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="748" y="24" width="122" height="122" rx="5" fill="#c1121f"/><path d="M796 62h26a8 8 0 0 1 8 8v58h-42V70a8 8 0 0 1 8-8zM802 62V46h14v16M816 48l24 4" fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
  <g class="fg-n"><text x="90" y="184">Prohibición</text><text x="270" y="184">Obligación</text><text x="450" y="184">Advertencia</text><text x="630" y="184">Evacuación</text><text x="809" y="184">Contra incendios</text></g></svg>`;
