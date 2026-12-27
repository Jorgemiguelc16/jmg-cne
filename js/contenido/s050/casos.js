/* Casos con cálculo de la Sección 050: cada vez salen con números distintos. gen() devuelve enunciado, respuesta, unidad,
   pasos de la solución y regla. Las cuentas las hace js/calculo/demanda.js. */
const CASOS_050 = (() => {
  const D = Demanda,
    al = (a, b, paso = 1) => a + paso * Math.floor(Math.random() * (Math.floor((b - a) / paso) + 1)),
    uno = l => l[al(0, l.length - 1)],
    n = num;
  return [
    {
      id: "050-c01",
      l: "l2",
      t: "Corriente de una carga",
      gen() {
        const w = al(2200, 9900, 100),
          tri = Math.random() < 0.4,
          v = tri ? 380 : 220,
          i = D.corriente(w, v, tri);
        return {
          q: `Una carga de ${n(w)} W se alimenta a ${v} V, ${tri ? "trifásica" : "monofásica"}, con cos φ = 1. ¿Cuál es su corriente?`,
          v: i,
          u: "A",
          pasos: [tri ? `I = ${n(w)} / (√3 × 380)` : `I = ${n(w)} / 220`, `I = ${n(i, 1)} A`],
          r: "050-100"
        };
      }
    },
    {
      id: "050-c02",
      l: "l2",
      t: "Caída disponible",
      gen() {
        const a = al(5, 24) / 10,
          x = D.caidaDerivado(a);
        return {
          q: `El alimentador tiene una caída de tensión de ${n(a, 1)} %. ¿Cuánto puede caer como máximo el circuito derivado?`,
          v: x,
          u: "%",
          pasos: [`Por el total: 4 − ${n(a, 1)} = ${n(4 - a, 1)} %`, "Por tramo: 2,5 %", `Rige el menor: ${n(x, 1)} %`],
          r: "050-102(2)"
        };
      }
    },
    {
      id: "050-c03",
      l: "l3",
      t: "Carga continua máxima",
      gen() {
        const i = uno([20, 32, 40, 50, 63, 80, 100]),
          m = uno([80, 100]),
          t = uno([1, 2]),
          f = D.factorContinua(m, t);
        return {
          q: `Circuito de ${i} A nominales. El equipo está marcado para operación continua al ${m} % y el conductor se eligió con la Tabla ${t}. ¿Cuál es la carga continua máxima?`,
          v: i * f,
          u: "A",
          pasos: [`Equipo al ${m} % con Tabla ${t} → ${n(f * 100)} %`, `${i} × ${n(f, 2)} = ${n(i * f, 1)} A`],
          r: m === 100 ? "050-104(4)" : "050-104(5)"
        };
      }
    },
    {
      id: "050-c04",
      l: "l5",
      t: "Área de vivienda",
      gen() {
        const a = al(60, 100, 5),
          b = al(40, 90, 5),
          s = al(20, 60, 4),
          x = D.areaVivienda(a, b, s);
        return {
          q: `Vivienda con primer piso de ${a} m², segundo piso de ${b} m² y sótano de ${s} m² (áreas techadas interiores). ¿Qué área se usa en el cálculo?`,
          v: x,
          u: "m²",
          pasos: [
            `Pisos: ${a} + ${b} = ${a + b} m²`,
            `Sótano: 0,75 × ${s} = ${n(0.75 * s, 1)} m²`,
            `Total: ${n(x, 1)} m²`
          ],
          r: "050-110(1)"
        };
      }
    },
    {
      id: "050-c05",
      l: "l6",
      t: "Vivienda con cocina eléctrica",
      gen() {
        const a = al(70, 290, 10),
          c = uno([8, 10, 12, 14, 16]) * 1000,
          s = al(2000, 5000, 200),
          b = D.basicaVivienda(a),
          k = D.cocina(c),
          o = D.adicionalesVivienda([s], true),
          w = b + k + o,
          i = D.corriente(w, 220, false);
        return {
          q: `Vivienda unifamiliar de ${a} m², cocina eléctrica de ${n(c / 1000)} kW y secadora de ${n(s)} W. Suministro monofásico de 220 V, cos φ = 1. ¿Cuál es la capacidad mínima de la acometida?`,
          v: Math.max(40, i),
          u: "A",
          pasos: [
            `Básica y área adicional: 2 500 + ${n(b - 2500)} = ${n(b)} W`,
            `Cocina: ${c > 12000 ? `6 000 + 0,40 × ${n(c - 12000)} = ` : ""}${n(k)} W`,
            `Secadora, con cocina: 0,25 × ${n(s)} = ${n(o)} W`,
            `Total: ${n(w)} W → ${n(i, 1)} A`,
            `Mayor entre ${n(i, 1)} A y 40 A: ${n(Math.max(40, i), 1)} A`
          ],
          r: "050-200(1)"
        };
      }
    },
    {
      id: "050-c06",
      l: "l6",
      t: "Vivienda sin cocina eléctrica",
      gen() {
        const a = al(100, 260, 10),
          x = al(3000, 5000, 500),
          y = al(3500, 5500, 500),
          b = D.basicaVivienda(a),
          o = D.adicionalesVivienda([x, y], false),
          w = b + o;
        return {
          q: `Vivienda unifamiliar de ${a} m² sin cocina eléctrica. Tiene dos cargas adicionales, de ${n(x)} W y ${n(y)} W. ¿Cuál es la carga total calculada?`,
          v: w,
          u: "W",
          pasos: [
            `Básica y área adicional: ${n(b)} W`,
            `Adicionales: ${n(x)} + ${n(y)} = ${n(x + y)} W`,
            `100 % hasta 6 000 W${x + y > 6000 ? `, más 25 % de ${n(x + y - 6000)} W` : ""}: ${n(o)} W`,
            `Total: ${n(w)} W`
          ],
          r: "050-200(1)(a)(vi)"
        };
      }
    },
    {
      id: "050-c07",
      l: "l7",
      t: "Un departamento",
      gen() {
        const a = al(40, 200, 5),
          c = uno([8, 10, 14, 15]) * 1000,
          b = D.basicaDepartamento(a),
          k = D.cocina(c);
        return {
          q: `Departamento de ${a} m² con cocina eléctrica de ${n(c / 1000)} kW y ninguna otra carga mayor de 1 500 W. ¿Cuál es su carga calculada?`,
          v: b + k,
          u: "W",
          pasos: [
            "Primeros 45 m²: 1 500 W",
            `Segundos 45 m² o fracción: ${a > 45 ? "1 000" : "0"} W`,
            `Exceso sobre 90 m²: ${n(1000 * Math.ceil(Math.max(0, a - 90) / 90))} W`,
            `Cocina: ${n(k)} W`,
            `Total: ${n(b + k)} W`
          ],
          r: "050-202(1)"
        };
      }
    },
    {
      id: "050-c08",
      l: "l7",
      t: "Edificio de departamentos",
      gen() {
        const c = al(6, 26),
          w = al(7000, 10000, 500),
          v = D.edificio(Array(c).fill(w));
        const pasos = [];
        let q = c;
        for (const [k, f] of [
          [1, 1],
          [2, 0.65],
          [2, 0.4],
          [15, 0.3],
          [Infinity, 0.25]
        ]) {
          const m = Math.min(q, k);
          if (m > 0) pasos.push(`${m} × ${n(w)} × ${n(f, 2)} = ${n(m * w * f)} W`);
          q -= m;
        }
        pasos.push(`Total: ${n(v)} W`);
        return {
          q: `Edificio con ${c} departamentos iguales de ${n(w)} W cada uno, sin climatización ni servicios comunes. ¿Qué carga se considera en la acometida principal?`,
          v,
          u: "W",
          pasos,
          r: "050-202(3)(a)"
        };
      }
    },
    {
      id: "050-c09",
      l: "l8",
      t: "Hotel de más de 900 m²",
      gen() {
        const a = al(1000, 3000, 100),
          v = D.porArea(20 * a, a, 0.8, 0.65);
        return {
          q: `Hotel de ${n(a)} m² (dimensiones exteriores), solo con la carga básica. ¿Cuál es la demanda?`,
          v,
          u: "W",
          pasos: [
            `Carga básica: 20 W/m²`,
            `Primeros 900 m²: 0,80 × 20 × 900 = 14 400 W`,
            `Exceso de ${n(a - 900)} m²: 0,65 × 20 × ${n(a - 900)} = ${n(13 * (a - 900))} W`,
            `Demanda: ${n(v)} W`
          ],
          r: "050-208(2)(b)"
        };
      }
    },
    {
      id: "050-c10",
      l: "l8",
      t: "Escuela de hasta 900 m²",
      gen() {
        const a = al(500, 900, 50),
          s = al(200, 400, 50),
          t = 50 * s + 10 * (a - s);
        return {
          q: `Escuela de ${a} m², de los cuales ${s} m² son aulas, sin otras cargas. ¿Cuál es la demanda?`,
          v: 0.75 * t,
          u: "W",
          pasos: [
            `Aulas: ${s} × 50 = ${n(50 * s)} W`,
            `Resto: ${a - s} × 10 = ${n(10 * (a - s))} W`,
            `0,75 × ${n(t)} = ${n(0.75 * t)} W`
          ],
          r: "050-204"
        };
      }
    },
    {
      id: "050-c11",
      l: "l9",
      t: "Circuito de la cocina",
      gen() {
        const c = al(13, 20) * 1000,
          v = D.cocinaDerivado(c);
        return {
          q: `Cocina eléctrica de ${n(c / 1000)} kW en una vivienda. ¿Qué demanda se considera para su circuito derivado?`,
          v: v / 1000,
          u: "kW",
          pasos: [
            `Exceso sobre 12 kW: ${n(c / 1000 - 12)} kW`,
            `8 + 0,40 × ${n(c / 1000 - 12)} = ${n(v / 1000, 1)} kW`
          ],
          r: "050-300(1)(b)"
        };
      }
    }
  ];
})();
