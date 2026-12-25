#!/usr/bin/env python3
"""Fond en douceur le bord des planches que la gravure d'origine coupe net : un sol, un tronc, une branche.

    python3 -I outils/fondre.py [id…]      sans argument : toutes les planches de la liste COUPES

Le bord devient un dégradé irrégulier, comme le bas d'une vignette gravée. Relancer l'outil ne change plus rien :
une planche déjà fondue ne touche plus son bord.

Les sols clairs (SOLS) gardaient, eux, un liseré blanchâtre et dentelé, comme découpé aux ciseaux : leurs teintes pâles
s'effacent vers le bord, et les herbes et les cailloux foncés restent entiers.
"""
import sys, os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
# Les planches coupées, le côté coupé et la profondeur du fondu (en part de l'image).
COUPES = {'cigogne': ('bas', .085), 'grue': ('bas', .075), 'hulotte': ('bas', .11), 'pygargue': ('bas', .085), 'roitelet': ('bas', .045),
          'rougegorge': ('bas', .075), 'rougequeue': ('bas', .085), 'grebe': ('droite', .1)}
# Les sols pâles : les zones où il n'y a que du sol (de x à x, à partir de y, en parts de l'image), jamais une plume claire.
SOLS = {'alouette': [(0, 1, .73)], 'avocette': [(0, 1, .73)], 'becasse': [(0, 1, .72)], 'bergeronnette': [(0, 1, .73)], 'butor': [(0, .36, .47), (.36, 1, .74)],
        'caille': [(0, 1, .72)], 'choucas': [(0, 1, .8)], 'cigogne': [(0, 1, .79)], 'colvert': [(0, 1, .77)], 'corbeau': [(0, 1, .82)], 'cygne': [(0, 1, .455)],
        'effraie': [(.5, 1, .67), (.25, .5, .82)], 'engoulevent': [(0, 1, .82)], 'faisan': [(0, 1, .66)], 'fou': [(0, .6, .72), (.6, 1, .85)], 'goeland': [(0, 1, .72)],
        'grand-duc': [(0, .74, .86)], 'grue': [(0, 1, .8)], 'harfang': [(0, .7, .77)], 'heron': [(0, 1, .68)], 'huitrier': [(0, 1, .77)], 'macareux': [(0, 1, .63)],
        'martinet': [(.45, 1, .72)], 'mouette': [(0, 1, .79)], 'oie': [(0, 1, .74)], 'pelerin': [(0, 1, .74)], 'perdrix': [(0, 1, .79)], 'pigeon': [(0, 1, .62)],
        'pingouin': [(0, 1, .76)], 'poule-deau': [(0, 1, .55)], 'pygargue': [(0, 1, .6)], 'tetras': [(0, 1, .85)], 'vanneau': [(0, 1, .76)]}
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'web', 'img', 'oiseaux')

def houle(n, g, pas):
    """Un relief doux entre 0 et 1, toujours le même pour une même planche."""
    k = max(3, n // pas + 2); p = g.random(k); x = np.linspace(0, k - 1.001, n); i = x.astype(int); f = x - i; f = f * f * (3 - 2 * f)
    return p[i] * (1 - f) + p[np.minimum(i + 1, k - 1)] * f

def bas(a, part, g):
    """a : opacité (h, l), le bord coupé en bas. Renvoie l'opacité adoucie, ou None s'il n'y a rien à faire."""
    h, l = a.shape; bord = a[-3:].max(0) > 90
    if bord.mean() < .03: return None
    H = max(8, int(h * part)); haut = H * (.55 + .75 * houle(l, g, max(6, l // 26)) + .14 * (houle(l, g, max(4, l // 60)) - .5))
    # la profondeur du dégradé suit la partie coupée, et s'éteint à ses deux bouts
    f = np.convolve(np.pad(bord.astype(float), H // 2, mode='edge'), np.ones(H // 2 * 2 + 1) / (H // 2 * 2 + 1), 'valid')[:l]
    haut = np.maximum(haut * np.clip(f * 1.6, .25, 1), 3)
    y = (h - 1 - np.arange(h))[:, None] / haut[None, :]; t = np.clip((y - .06) / .94, 0, 1); t = t * t * (3 - 2 * t)
    touche = np.clip(np.convolve(np.pad(bord.astype(float), 6, mode='edge'), np.ones(13) / 13, 'valid') * 3, 0, 1)[None, :]
    return a * (1 - touche * (1 - t))

def sol(A, zones, g):
    """A : la planche. Efface vers le bord les teintes pâles du sol. Renvoie la nouvelle opacité, ou None si c'est déjà fait."""
    a = A[..., 3]; h, l = a.shape; ici = np.zeros((h, l)); fondu = max(4, h * .05)
    y = np.arange(h)[:, None]; x = np.arange(l)[None, :]
    for x0, x1, y0 in zones: ici = np.maximum(ici, np.clip((y - y0 * h) / fondu, 0, 1) * np.clip((x - x0 * l) / fondu + (x0 <= 0), 0, 1) * np.clip((x1 * l - x) / fondu + (x1 >= 1), 0, 1))
    pale = np.clip((A[..., :3] @ [.299, .587, .114] - 118) / 62, 0, 1)
    dedans = nd.distance_transform_edt(np.pad(a > 110, 1))[1:-1, 1:-1]          # à combien de pixels du vide ?
    lisiere = (dedans > 0) & (dedans < l * .012) & (ici > .9) & (pale > .8)
    if lisiere.sum() < 20 or a[lisiere].mean() < 205: return None
    n = nd.gaussian_filter(g.random((h, l)), l / 55); n = (n - n.min()) / (n.max() - n.min())
    fond = l * .034 * (.45 + 1.25 * n); t = np.clip((dedans - .5) / fond, 0, 1); t = t * t * (3 - 2 * t)
    pale = nd.gaussian_filter(pale, l / 420)
    return a * (1 - ici * pale * (1 - t))

def main(ids):
    for id_, (cote, part) in COUPES.items():
        if ids and id_ not in ids: continue
        for nom in (id_, id_ + '-s'):
            f = os.path.join(D, nom + '.webp'); A = np.asarray(Image.open(f).convert('RGBA')).astype(float); k = {'bas': 0, 'droite': 1, 'gauche': 3}[cote]
            n = bas(np.rot90(A[..., 3], -k), part, np.random.default_rng(sum(map(ord, id_)) * 7 + k))
            if n is None: print(nom, 'déjà fondue'); continue
            A[..., 3] = np.rot90(n, k); avant = os.path.getsize(f)
            Image.fromarray(np.clip(A, 0, 255).astype('uint8'), 'RGBA').save(f, 'WEBP', quality=90, method=6, alpha_quality=100)
            print(nom, cote, avant, '→', os.path.getsize(f))
    for id_, zones in SOLS.items():
        if ids and id_ not in ids: continue
        for nom in (id_, id_ + '-s'):
            f = os.path.join(D, nom + '.webp'); A = np.asarray(Image.open(f).convert('RGBA')).astype(float)
            n = sol(A, zones, np.random.default_rng(sum(map(ord, id_))))
            if n is None: print(nom, 'sol déjà fondu'); continue
            A[..., 3] = n; Image.fromarray(np.clip(A, 0, 255).astype('uint8'), 'RGBA').save(f, 'WEBP', quality=90, method=6, alpha_quality=100); print(nom, 'sol fondu')
main(sys.argv[1:])
