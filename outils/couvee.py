# « Les œufs du coucou » : le nid à remplir, tressé brin par brin. Deux calques, pour que les œufs se posent dans le creux :
# web/img/couvee/fond.webp (le creux et le bord arrière) et web/img/couvee/bord.webp (le bord avant, par-dessus les œufs).
#   python3 outils/couvee.py [dossier de sortie]
import math, os, random, sys
from PIL import Image, ImageDraw, ImageFilter
RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SORTIE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(RACINE, 'web/img/couvee')
L, H, K = 640, 252, 2
BRINS = ['#4A2D14', '#5E3B1C', '#6B4522', '#7A5128', '#8A5E30', '#9A6B38', '#B08146', '#C79A5C', '#DDB877']
hasard = random.Random(20261225)
# Un point du nid : angle a (0 à droite, tourne vers le bas), et r de 0 (bord du creux) à 1 (bord extérieur).
def point(a, r):
    c, s = math.cos(a), math.sin(a)
    xi, yi = 320 + 243 * c, 108 + (60 if s > 0 else 62) * s
    xe, ye = 320 + 305 * c, 118 + (112 if s > 0 else 100) * s
    return ((xi + (xe - xi) * r) * K, (yi + (ye - yi) * r) * K)
def brin(d, a, da, r0, r1, teinte, e):
    n = 9; bosse = hasard.uniform(-.09, .09); P = [point(a + da * t / n, r0 + (r1 - r0) * t / n + bosse * math.sin(math.pi * t / n)) for t in range(n + 1)]
    d.line(P, fill=teinte, width=max(1, round(e * K)), joint='curve')
    for x, y in (P[0], P[-1]): d.ellipse([x - e * K / 2, y - e * K / 2, x + e * K / 2, y + e * K / 2], fill=teinte)
def tresse(d, debut, fin, n):
    # Du plus sombre, au fond, au plus clair, au-dessus.
    for i in range(n):
        p = i / n; a = hasard.uniform(debut, fin); s = math.sin(a); r = hasard.uniform(-.04, 1.0)
        k = p * 6.2 + hasard.uniform(-1.2, 1.9) - (1.6 if r > .72 and s > 0 else 0) - (1.2 if r < .1 else 0) + (.7 if s < 0 else 0)
        brin(d, a, hasard.choice((-1, 1)) * hasard.uniform(.12, .46), r, min(1.07, max(-.06, r + hasard.uniform(-.34, .34))), BRINS[min(8, max(0, int(k)))], hasard.uniform(2.1, 4.3) * (1.12 - p * .35))
def rebelles(d, debut, fin, n):
    for _ in range(n):
        a = hasard.uniform(debut, fin); brin(d, a, hasard.choice((-1, 1)) * hasard.uniform(.05, .13), .86, hasard.uniform(1.1, 1.24), hasard.choice(BRINS[2:8]), hasard.uniform(1.7, 2.7))
def feuille(im, x, y, r, t, c, n):
    f = Image.new('RGBA', (120, 120), (0, 0, 0, 0)); d = ImageDraw.Draw(f); P = [(60 + math.sin(math.pi * u / 20) * 15 * (1 if u <= 20 else -1), 14 + (u if u <= 20 else 40 - u) * 4.4) for u in range(41)]
    P = [(60 + 15 * math.sin(math.pi * u / 20), 14 + u * 4.4) for u in range(21)] + [(60 - 15 * math.sin(math.pi * u / 20), 14 + u * 4.4) for u in range(20, -1, -1)]
    d.polygon(P, fill=c); d.line([(60, 18), (60, 108)], fill=n, width=3); f = f.resize((round(120 * t), round(120 * t)), Image.LANCZOS).rotate(r, Image.BICUBIC, expand=True); im.alpha_composite(f, (round(x * K - f.width / 2), round(y * K - f.height / 2)))
def plume(im, x, y, r, t):
    f = Image.new('RGBA', (120, 160), (0, 0, 0, 0)); d = ImageDraw.Draw(f)
    for u in range(46):
        h = 12 + u * 2.7; w = 26 * math.sin(math.pi * min(1, (u + 4) / 50)) ** .7
        for s in (-1, 1): d.line([(60, h + 12), (60 + s * w * hasard.uniform(.8, 1.05), h)], fill=hasard.choice(['#FFFDF6', '#F3ECDD', '#E9DFCB']), width=4)
    d.line([(60, 20), (60, 154)], fill='#CDBB9A', width=3); f = f.resize((round(120 * t), round(160 * t)), Image.LANCZOS).rotate(r, Image.BICUBIC, expand=True); im.alpha_composite(f, (round(x * K - f.width / 2), round(y * K - f.height / 2)))
def creux(im):
    l, h = im.size; m = Image.new('L', (l, h), 0); d = ImageDraw.Draw(m); d.polygon([point(k * math.pi / 60, .16) for k in range(120)], fill=255)
    fond = Image.new('RGBA', (l, h), '#3B2411'); d = ImageDraw.Draw(fond)
    for i in range(620):
        a = hasard.uniform(0, 2 * math.pi); p = i / 620; brin(d, a, hasard.choice((-1, 1)) * hasard.uniform(.2, .7), -hasard.uniform(.1, 3.0), -hasard.uniform(.1, 3.0), ['#3F2712', '#4A2F17', '#573A1E', '#664626', '#7A5732', '#8E6A40'][min(5, int(p * 3.4 + hasard.random() * 2.4))], hasard.uniform(1.2, 2.2))
    ombre = Image.new('L', (l, h), 0); d = ImageDraw.Draw(ombre); d.polygon([(x, y - 26 * K) for x, y in (point(k * math.pi / 60, .1) for k in range(120))], fill=150); fond.paste(Image.new('RGBA', (l, h), '#24140A'), mask=ombre.filter(ImageFilter.GaussianBlur(15 * K)).point(lambda v: int(v * .62)))
    im.paste(fond, mask=m)
def finir(im, nom):
    im = im.resize((L, H), Image.LANCZOS); f = os.path.join(SORTIE, nom + '.webp'); im.save(f, quality=84, alpha_quality=90, method=6); print(nom, os.path.getsize(f) // 1024, 'Ko')
os.makedirs(SORTIE, exist_ok=True); V = lambda: Image.new('RGBA', (L * K, H * K), (0, 0, 0, 0))
fond = V(); d = ImageDraw.Draw(fond); d.polygon([point(k * math.pi / 60, .9) for k in range(120)], fill='#4A2D14'); creux(fond); rebelles(d, math.pi * .98, math.pi * 2.02, 34); tresse(d, math.pi * .96, math.pi * 2.04, 780)
feuille(fond, 92, 52, 62, .8, '#5E9A6B', '#3F7350'); feuille(fond, 128, 34, 22, .7, '#7DB583', '#4E8A60'); finir(fond, 'fond')
bord = V(); d = ImageDraw.Draw(bord); d.polygon([point(k * math.pi / 60, .04) for k in range(61)] + [point(k * math.pi / 60, .93) for k in range(60, -1, -1)], fill='#4A2D14'); rebelles(d, -.02, math.pi * 1.02, 40); tresse(d, -.03, math.pi * 1.03, 1050)
plume(bord, 520, 176, -58, .72); feuille(bord, 138, 186, 118, .75, '#5E9A6B', '#3F7350'); finir(bord, 'bord')
