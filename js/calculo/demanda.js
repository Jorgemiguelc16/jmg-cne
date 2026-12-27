/* Cálculos de la Sección 050 del CNE-Utilización, usados para generar y corregir los casos. Potencias en W, áreas en m². */
const Demanda = {
  corriente: (w, v, trifasico, fp = 1) => w / (v * fp * (trifasico ? Math.sqrt(3) : 1)),

  // 050-104(4) y (5): fracción de la corriente nominal que puede usar una carga continua
  factorContinua: (marca, tabla) => (marca === 100 ? (tabla === 2 ? 1 : 0.85) : tabla === 2 ? 0.8 : 0.7),

  // 050-102: lo que queda para el circuito derivado, en %
  caidaDerivado: alimentador => Math.min(2.5, 4 - alimentador),

  // 050-110(1)
  areaVivienda: (piso1, superiores, sotano) => piso1 + superiores + 0.75 * sotano,

  // 050-110(2): solo hasta 200 m²
  prevision: a => (a <= 90 ? 3000 : a <= 150 ? 5000 : a <= 200 ? 8000 : null),

  // 050-200(1)(a)(iv) y 050-202(1)(a)(iv)
  cocina: w => (w ? 6000 + 0.4 * Math.max(0, w - 12000) : 0),

  // 050-300(1)
  cocinaDerivado: w => 8000 + 0.4 * Math.max(0, w - 12000),

  // 050-200(1)(a)(i) y (ii)
  basicaVivienda: a => 2500 + 1000 * Math.ceil(Math.max(0, a - 90) / 90),

  // 050-202(1)(a)(i), (ii) y (iii)
  basicaDepartamento: a => 1500 + (a > 45 ? 1000 : 0) + 1000 * Math.ceil(Math.max(0, a - 90) / 90),

  // 050-200(1)(a)(vi): solo cuentan las cargas de más de 1 500 W
  adicionalesVivienda(cargas, hayCocina) {
    const s = cargas.filter(w => w > 1500).reduce((t, w) => t + w, 0);
    return hayCocina ? 0.25 * s : Math.min(s, 6000) + 0.25 * Math.max(0, s - 6000);
  },

  // 050-202(3)(a): 100 % · 65 % (2) · 40 % (2) · 30 % (15) · 25 % (resto), de mayor a menor carga
  edificio(cargas) {
    const o = [...cargas].sort((a, b) => b - a),
      tramos = [
        [1, 1],
        [2, 0.65],
        [2, 0.4],
        [15, 0.3],
        [Infinity, 0.25]
      ];
    let i = 0,
      total = 0;
    for (const [n, f] of tramos) {
      total += f * o.slice(i, i + n).reduce((t, w) => t + w, 0);
      i += n;
    }
    return total;
  },

  // 050-204(2), 050-206(2) y 050-208(2): f1 hasta 900 m² y f2 al exceso, sobre la carga por m²
  porArea(carga, area, f1, f2) {
    if (area <= 900) return f1 * carga;
    const w = carga / area;
    return f1 * w * 900 + f2 * w * (area - 900);
  }
};
if (typeof module !== "undefined") module.exports = { Demanda };
