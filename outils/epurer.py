#!/usr/bin/env python3
"""Efface les filets pâles, à demi transparents, que le découpage a laissés en l'air autour des planches (un liseré fantôme à quelques pixels du dos, par exemple).
Les vrais détails restent : tout ce qui est foncé (aigrettes, brins), ce qui touche le dessin, et le fondu du bas.   python3 -I outils/epurer.py [oiseau…]   (sans effet la seconde fois)"""
import glob, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'web/img/oiseaux'); HUIT = np.ones((3, 3))
def fantomes(a):
    al = a[..., 3] / 255.; L, n = nd.label(al > .5, HUIT)
    if not n: return np.zeros(al.shape, bool)
    t = nd.sum(al > .5, L, range(1, n + 1)); corps = np.isin(L, 1 + np.flatnonzero(t >= max(60, .004 * t.max())))
    m = (al > 0) & (nd.distance_transform_edt(~corps) > 1.45); L, n = nd.label(m, HUIT); g = np.zeros_like(m)
    for i, s in enumerate(nd.find_objects(L), 1):
        z = L[s] == i
        if s[0].stop <= a.shape[0] * .9 and al[s][z].max() <= .8: g[s] |= z
    return g & ((a[..., :3].min(axis=2) > 125) | (al < .06))
if __name__ == '__main__':
    faits = 0
    for f in sorted(glob.glob(D + '/*.webp')):
        nom = os.path.basename(f)[:-5].replace('-s', '')
        if sys.argv[1:] and nom not in sys.argv[1:]: continue
        a = np.array(Image.open(f).convert('RGBA')); g = fantomes(a)
        if g.sum() < 12: continue
        a[g] = 0; Image.fromarray(a, 'RGBA').save(f, 'WEBP', quality=92, method=6, alpha_quality=100); faits += 1
    print(faits, 'planches épurées')
