/* Progreso guardado en este navegador, y repaso espaciado: cada acierto aleja la pregunta (1, 3, 7, 15, 30 días);
   cada error la devuelve al inicio. */
const CLAVE = "jmg-cne-progreso",
  ESPERA = [0, 1, 3, 7, 15, 30];
const hoy = (mas = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + mas);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const progresoVacio = () => ({ lecciones: {}, items: {}, dias: {} });
// tarjetas y marcas llegaron después: las copias antiguas no las traen
const esObjeto = x => !!x && typeof x === "object" && !Array.isArray(x),
  esProgreso = d =>
    esObjeto(d) &&
    ["lecciones", "items", "dias"].every(k => esObjeto(d[k])) &&
    ["tarjetas", "marcas"].every(k => d[k] === undefined || esObjeto(d[k]));
// Nuevo estado de una pregunta después de responderla
function avanzar(it, bien, fecha = hoy) {
  const a = it || { caja: 0, ok: 0, mal: 0 };
  // Si todavía no tocaba repasarla, acertar otra vez el mismo día no la aleja más
  const tocaba = !it || !it.vence || it.vence <= fecha();
  const caja = bien ? (tocaba ? Math.min(a.caja + 1, 5) : a.caja) : 0;
  return {
    caja,
    ok: a.ok + (bien ? 1 : 0),
    mal: a.mal + (bien ? 0 : 1),
    vence: bien && !tocaba ? a.vence : fecha(ESPERA[caja])
  };
}
const Almacen = {
  d: progresoVacio(),
  falla: false,
  leer() {
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE));
      if (esProgreso(d)) this.d = d;
    } catch (e) {
      this.falla = true;
    }
  },
  guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(this.d));
      this.falla = false;
    } catch (e) {
      this.falla = true;
    }
  },
  leccion(id) {
    this.d.lecciones[id] = hoy();
    this.guardar();
  },
  responder(id, bien) {
    this.d.items[id] = avanzar(this.d.items[id], bien);
    this.d.dias[hoy()] = (this.d.dias[hoy()] || 0) + 1;
    this.guardar();
  },
  // Suma al total del día lo que no entra al repaso espaciado: cifras, retos
  contar(n = 1) {
    this.d.dias[hoy()] = (this.d.dias[hoy()] || 0) + n;
    this.guardar();
  },
  // Las tarjetas de memoria llevan su propio repaso
  tarjeta(id, bien) {
    this.d.tarjetas ??= {};
    this.d.tarjetas[id] = avanzar(this.d.tarjetas[id], bien);
    this.contar();
  },
  // Mejores resultados: «050-examen», «050-reto», «050-mapa». Guarda el mayor y dice si es un récord
  marca: k => Almacen.d.marcas?.[k],
  marcar(k, v) {
    this.d.marcas ??= {};
    const a = this.d.marcas[k];
    if (a !== undefined && a >= v) return false;
    this.d.marcas[k] = v;
    this.guardar();
    return true;
  },
  // Dominada: acertada en al menos tres repasos
  dominada: id => (Almacen.d.items[id]?.caja || 0) >= 3,
  pendiente: id => !!Almacen.d.items[id] && Almacen.d.items[id].vence <= hoy()
};
if (typeof module !== "undefined") module.exports = { avanzar, esProgreso, progresoVacio };
