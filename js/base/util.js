/* Ayudas comunes */
const $ = (s, d = document) => d.querySelector(s),
  $$ = (s, d = document) => [...d.querySelectorAll(s)];
// Texto seguro para HTML; el número y su unidad («40 A», «80 %») no se separan al final de la línea
const esc = s =>
  String(s)
    .replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])
    .replace(/(\d) (?=%|(?:A|V|W|kW|kVA|m²|mm²|lux)(?![\wáéíóúñ]))/g, "$1\u00a0");
// Número al estilo del Código: espacio en los miles y coma decimal
function num(x, dec = 0) {
  const [e, d] = Math.abs(x).toFixed(dec).split(".");
  return (x < 0 ? "−" : "") + e.replace(/\B(?=(\d{3})+$)/g, "\u00a0") + (d && +d ? "," + d.replace(/0+$/, "") : "");
}
// Lee lo que escribe el usuario: «11 550», «52,5» o «52.5»
function leerNum(s) {
  const t = String(s).replace(/\s/g, "").replace(",", ".");
  return /^-?\d+(\.\d+)?$/.test(t) ? +t : NaN;
}
const azar = l => l[Math.floor(Math.random() * l.length)];
function mezclar(l) {
  const a = [...l];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const cita = r => `<button type="button" class="cita" data-regla="${esc(r)}">${esc(nombreRegla(r))}</button>`;
// Símbolo de la Norma DGE recortado del PDF. En una pregunta no se dice su nombre
const simbolo = (c, nombre = "Símbolo del plano") =>
  `<img class="simb" src="img/simbolos/${c}.png" alt="${esc(nombre)}" />`;
// **negrita**, [[050-104(3)]] cita y {{09-93-17}} símbolo
const fmt = s =>
  esc(s)
    .replace(/\{\{([\d-]+)\}\}/g, (_, c) => simbolo(c))
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    // el paréntesis y la puntuación van pegados a la cita, para que no queden solos al final de la línea
    .replace(/(\(?)\[\[(.+?)\]\]([).,:;]*)/g, (_, a, r, z) => `<span class="junto">${a}${cita(r)}${z}</span>`);
const sinTildes = s =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
if (typeof module !== "undefined") module.exports = { num, leerNum, azar, mezclar, fmt, sinTildes };
