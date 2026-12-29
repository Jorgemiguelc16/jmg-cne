"""Recorta de la Norma DGE los símbolos de simbolos.json: [código, página, altura en la página de 780 de ancho, nombre].
Uso: python recortar-simbolos.py <pdf> <carpeta para las páginas>"""
import json, os, subprocess, sys
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__))
SAL = os.path.join(AQUI, "..", "img", "simbolos")
pdf, tmp = sys.argv[1:3]
os.makedirs(SAL, exist_ok=True); os.makedirs(tmp, exist_ok=True)
lista = json.load(open(os.path.join(AQUI, "simbolos.json"), encoding="utf8"))
pag = {}
for p in {s[1] for s in lista}:
    base = os.path.join(tmp, f"s{p}")
    if not os.path.exists(base + ".png"):
        subprocess.run(["pdftoppm", "-r", "300", "-gray", "-png", "-singlefile", "-f", str(p), "-l", str(p), pdf, base], check=True, stderr=subprocess.DEVNULL)
    pag[p] = Image.open(base + ".png").convert("L")

def limpiar(im):
    """Quita los puntos de la cuadrícula (manchas pequeñas y sueltas) y devuelve la caja del dibujo."""
    w, h = im.size; px = im.load(); visto = set(); quedan = []; borrar = []
    for y in range(h):
        for x in range(w):
            if px[x, y] < 150 and (x, y) not in visto:
                pila = [(x, y)]; visto.add((x, y)); m = []
                while pila:
                    a, b = pila.pop(); m.append((a, b))
                    for c in (-1, 0, 1):
                        for d in (-1, 0, 1):
                            q = (a + c, b + d)
                            if 0 <= q[0] < w and 0 <= q[1] < h and q not in visto and px[q] < 150:
                                visto.add(q); pila.append(q)
                xs = [a for a, _ in m]; ys = [b for _, b in m]
                if max(max(xs) - min(xs), max(ys) - min(ys)) >= 11:
                    quedan.append((min(xs), min(ys), max(xs), max(ys)))
                else:
                    borrar += m
    for a, b in borrar:
        for c in (-2, -1, 0, 1, 2):
            for d in (-2, -1, 0, 1, 2):
                if 0 <= a + c < w and 0 <= b + d < h and (px[a + c, b + d] >= 60 or (a + c, b + d) in borrar): px[a + c, b + d] = 255
    return quedan

for cod, p, y, _ in lista:
    im = pag[p]; k = im.width / 780
    x0, x1 = int(192 * k), int(329 * k)
    fila = lambda yy: sum(im.getpixel((x, yy)) < 140 for x in range(x0, x1, 6)) > (x1 - x0) / 6 * 0.9
    a = b = int(y * k)
    while not fila(a): a -= 1
    while not fila(b): b += 1
    if cod == "09-93-30": a = int(944 * k)
    if cod == "09-93-31": a = int(212 * k)
    if cod == "09-93-47": b = int(514 * k)
    rec = im.crop((x0, a + 5, x1, b - 5))
    cajas = limpiar(rec)
    limpio = rec
    m = 8
    r = limpio.crop((min(c[0] for c in cajas) - m, min(c[1] for c in cajas) - m, max(c[2] for c in cajas) + m, max(c[3] for c in cajas) + m))
    # negro con transparencia: así toma bien el tema claro y el oscuro
    fuera = Image.new("LA", r.size, (0, 0)); fuera.putalpha(r.point(lambda v: 255 - v))
    fuera.save(os.path.join(SAL, cod + ".png"), optimize=True)
print(len(lista), "símbolos")
