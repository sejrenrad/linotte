# « Dans la brume » : trois nuages à l'encre, au grain d'estampe comme les paysages. Écrit web/img/nuages/1.webp … 3.webp
#   python3 outils/nuages.py [dossier de sortie]
import os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as flou
RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SORTIE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(RACINE, 'web/img/nuages')
L, H, K = 600, 330, 2          # taille finale, puis suréchantillonnage
# Chaque nuage est un tas de boules (centre x, y et rayon, en % de la largeur) posées sur une base presque plate.
TAS = [
    [(16, 37, 11), (28, 27, 14.5), (45, 20, 17.5), (62, 24, 16), (76, 32, 13), (86, 39, 9), (37, 36, 14), (57, 36, 15)],
    [(14, 39, 9.5), (26, 31, 13.5), (39, 27, 14), (56, 20, 18), (73, 29, 15), (86, 38, 10), (43, 37, 13), (63, 37, 14)],
    [(17, 35, 13), (33, 23, 17), (51, 26, 15), (67, 22, 15.5), (80, 33, 13), (89, 40, 8), (41, 37, 14), (61, 37, 14)],
]
TEINTES = [(255, 255, 255), (251, 250, 254), (240, 238, 250), (224, 222, 243), (206, 205, 234)]
os.makedirs(SORTIE, exist_ok=True)
for n, tas in enumerate(TAS):
    alea = np.random.default_rng(41 + n); l, h = L * K, H * K; Y, X = np.mgrid[0:h, 0:l].astype(np.float32); u = l / 100
    bruit = lambda s: (lambda b: b / np.abs(b).max())(flou(alea.normal(size=(h, l)).astype(np.float32), s))
    # Un bord vivant : de larges ondulations, puis le tremblé du papier.
    ondes = bruit(17 * K) * 6 * K + bruit(4 * K) * 4 * K + bruit(.9 * K) * 1.5 * K
    champ = np.full((h, l), 1e9, np.float32); haut = np.full((h, l), -1e9, np.float32); nx = np.zeros((h, l), np.float32); ny = nx.copy()
    for x, y, r in tas:
        dx, dy, R = X - x * u, Y - y * u, r * u; d = np.hypot(dx, dy); champ = np.minimum(champ, d - R)
        z = np.sqrt(np.maximum(R * R - d * d, 0)) + (y * u) * .55 - np.maximum(d - R, 0); m = z > haut; haut[m] = z[m]; nx[m] = (dx / R)[m]; ny[m] = (dy / R)[m]
    base = (Y - 48.5 * u) / 1.0; socle = np.hypot(np.maximum(np.abs(X - 51 * u) - 31 * u, 0), Y - 41 * u) - 7.5 * u; champ = np.maximum(np.minimum(champ, socle), base) + ondes
    alpha = np.clip(.5 - champ / (1.6 * K), 0, 1)
    # La lumière vient d'en haut à gauche ; l'ombre se pose en points d'encre.
    nx, ny = flou(nx, 9 * K), flou(ny, 9 * K); jour = -.42 * nx - .8 * ny; jour -= np.clip((Y / u - 34) / 15, 0, 1) * .55; jour += np.clip(-champ / (7 * K), 0, 1) * -.05
    t = np.clip(1.45 - jour * 2.05, 0, len(TEINTES) - 1.001); grain = flou(alea.normal(size=(h, l)).astype(np.float32), .62 * K); grain = np.clip(.5 + grain / grain.std() * .3, 0, 1)
    i = np.clip(np.floor(t + grain * .98).astype(int), 0, len(TEINTES) - 1); image = np.array(TEINTES, np.float32)[i]
    out = np.dstack([image, alpha * 255]).astype(np.uint8); f = os.path.join(SORTIE, f'{n + 1}.webp')
    Image.fromarray(out, 'RGBA').resize((L, H), Image.LANCZOS).save(f, quality=82, alpha_quality=88, method=6); print(os.path.basename(f), os.path.getsize(f) // 1024, 'Ko')
