/* Casos con cálculo de la EM.010 */
const CASOS_EM010 = (() => {
  const al = (a, b, paso = 1) => a + paso * Math.floor(Math.random() * (Math.floor((b - a) / paso) + 1)),
    uno = l => l[al(0, l.length - 1)],
    n = num;
  return [
    {
      id: "em010-c01",
      l: "e3",
      t: "Iluminancia inicial",
      gen() {
        const [t, e] = uno([
            ["cocina de vivienda", 300],
            ["oficina de lectura y datos", 500],
            ["escalera común", 150],
            ["sala de estar", 100]
          ]),
          f = uno([0.6, 0.7, 0.75, 0.8]),
          v = e / f;
        return {
          q: `Una ${t} requiere ${e} lux mantenidos. Con un factor de mantenimiento de ${n(f, 2)}, ¿qué iluminancia inicial debe tener?`,
          v,
          u: "lux",
          pasos: ["FM = iluminancia mantenida / iluminancia inicial", `${e} / ${n(f, 2)} = ${n(v, 1)} lux`],
          r: "EM010-5.8"
        };
      }
    },
    {
      id: "em010-c02",
      l: "e3",
      t: "Uniformidad",
      gen() {
        const m = al(300, 600, 50),
          v = uno([0.4, 0.5, 0.6, 0.7]),
          x = m * v;
        return {
          q: `En una oficina se mide una iluminancia media de ${m} lux y una mínima de ${n(x)} lux. ¿Cuál es la uniformidad Uo?`,
          v,
          u: "(sin unidad)",
          pasos: ["Uo = iluminancia mínima / iluminancia media", `${n(x)} / ${m} = ${n(v, 1)}`],
          r: "EM010-5.23"
        };
      }
    },
    {
      id: "em010-c03",
      l: "e6",
      t: "Medir en un plano",
      gen() {
        const e = uno([20, 25, 50, 75, 100, 200]),
          c = al(2, 18),
          v = (c * e) / 100;
        return {
          q: `En un plano a escala 1:${e}, una tubería mide ${c} cm. ¿Cuántos metros son en la obra?`,
          v,
          u: "m",
          pasos: [`${c} cm × ${e} = ${n(c * e)} cm`, `${n(c * e)} / 100 = ${n(v, 1)} m`],
          r: "EM010-8(5)"
        };
      }
    },
    {
      id: "em010-c04",
      l: "e7",
      t: "Emergencia en una clínica",
      gen() {
        const a = al(20, 60, 5),
          b = al(30, 90, 5),
          c = al(10, 40, 5),
          d = uno([60, 70, 80]),
          v = a + b + c;
        return {
          q: `Una clínica tiene instalados ${a} kW de alumbrado y tomacorrientes, ${b} kW de equipos médicos y ${c} kW de aire acondicionado. Su máxima demanda es el ${d} % de la potencia instalada. ¿Qué potencia mínima debe cubrir el generador de emergencia?`,
          v,
          u: "kW",
          pasos: [
            "En salud se usa el 100 % de la potencia instalada, no la máxima demanda",
            `${a} + ${b} + ${c} = ${n(v)} kW`
          ],
          r: "EM010-11.3"
        };
      }
    }
  ];
})();
