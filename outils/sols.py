#!/usr/bin/env python3
"""Ligne de sol de chaque paysage : quelle part du dessin est du sol, depuis le bas, et de quelle couleur (jour, nuit).
Le jeu s'en sert pour poser le paysage debout sur les boutons.  À relancer après outils/decors.mjs :  python3 -I outils/sols.py"""
import glob, os
import numpy as np
from PIL import Image
ICI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Là où le dessin n'a pas de limite franche (eau, sillons, allées), la ligne est choisie à l'œil.
MAIN = {'canevas': .235, 'migration': .2, 'paires': .15, 'puzzle': .2, 'semis': .15, 'territoires': .22}
def lire(f):
    a = np.asarray(Image.open(f).convert('RGBA')).astype(float); H, W = a.shape[:2]; al = a[..., 3:] / 255
    if al[-6:].mean() < .5: return 0, 'transparent'
    q = 8; g = (a[..., :3] * al + 128 * (1 - al))[:H//q*q, :W//(2*q)*(2*q)].reshape(H//q, q, W//(2*q), 2*q, 3).mean(axis=(1, 3))
    bas = np.median(g[-2:], axis=(0, 1)); loin = (np.sqrt(((g - np.median(g, axis=1, keepdims=True))**2).sum(-1)) > 16).mean(axis=1)
    k = H//q - 1
    while k > 0 and loin[k] < .045: k -= 1
    return round((H - (k + 1) * q) / H, 3), '#%02X%02X%02X' % tuple(int(round(v)) for v in bas)
L = []
for f in sorted(glob.glob(ICI + '/web/img/decors/*.webp')):
    n = os.path.basename(f)[:-5]
    if n.endswith('-n') or n == 'plateau': continue  # le plateau de l'oie n'est pas un paysage
    s, jour = lire(f); _, nuit = lire(f[:-5] + '-n.webp'); L.append(f"{n}:[{MAIN.get(n, s)},'{jour}','{nuit}']")
open(ICI + '/src/donnees/sols.js', 'w').write('// Fabriqué par outils/sols.py : part de sol au bas de chaque paysage, couleur de jour, couleur de nuit.\nexport const SOLS={' + ',\n '.join(L) + '};\n')
print(len(L), 'paysages')
