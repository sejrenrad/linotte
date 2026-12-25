# « Le jeu de l'oie » : l'oie des cases, détachée du caillou et de la paille de sa planche (web/img/oiseaux/oie.webp), debout sur ses pattes.
#   python3 outils/oie.py   ->  web/img/oie.webp
import os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
im = Image.open(os.path.join(RACINE, 'web/img/oiseaux/oie.webp')).convert('RGBA'); A = np.asarray(im).astype(float); h, l = A.shape[:2]
R, V, B, a = [A[..., i] for i in range(4)]; Y, X = np.mgrid[0:h, 0:l]
# Au-dessus des pattes, tout est à l'oie ; en dessous, on ne garde que le rose des pattes et des doigts.
rose = (R - V > 26) & (R - B > 18) & (R > 120)
bas = Y > h * .655
zone = (X > l * .40) & (X < l * .68)
garde = np.where(bas, rose & zone, True) & (a > 40)
garde = nd.binary_closing(garde, iterations=3) & (a > 40)
E, n = nd.label(garde); T = nd.sum(garde, E, range(1, n + 1)); garde = E == 1 + int(np.argmax(T))
garde = nd.binary_fill_holes(garde)
m = np.clip(nd.gaussian_filter(garde.astype(float), .9) * 1.7 - .35, 0, 1); A[..., 3] = np.minimum(a, m * 255)
s = Image.fromarray(A.astype('uint8'), 'RGBA'); s = s.crop(s.getchannel('A').point(lambda v: 255 if v > 30 else 0).getbbox()); L = 260
s = s.resize((L, round(s.height * L / s.width)), Image.LANCZOS); f = os.path.join(RACINE, 'web/img/oie.webp'); s.save(f, quality=86, alpha_quality=92, method=6); print(s.size, os.path.getsize(f) // 1024, 'Ko')
g = Image.new('RGBA', (s.width * 3 + 60, s.height * 3 + 40), '#F6D67E'); g.alpha_composite(s.resize((s.width * 3, s.height * 3), Image.LANCZOS), (30, 20)); os.path.isdir(os.path.join(RACINE, '.cache/oeil')) and g.convert('RGB').save(os.path.join(RACINE, '.cache/oeil/oie-debout.png'))
