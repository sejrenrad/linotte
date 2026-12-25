# Fabrique l'icône de l'application (adaptative, monochrome et classique) à partir des images du jeu.   python3 outils/icone.py
from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); W = os.path.join(R, 'web/img'); RES = os.path.join(R, 'android/res')
N = 1296                       # 108 dp × 12
DP = N / 108
VIOLET, ENCRE, CREME = (66, 45, 128), (43, 33, 92), (253, 249, 240)

def fond():
    """Papier de couverture : le motif de plumes, un peu assombri pour laisser la place à l'oiseau."""
    p = Image.open(f'{W}/papiers/paires.webp').convert('RGB'); k = 40 * DP / p.width; p = p.resize((round(p.width * k), round(p.height * k)), Image.LANCZOS)
    f = Image.new('RGB', (N, N))
    for y in range(-p.height // 2, N, p.height):
        for x in range(-p.width // 2, N, p.width): f.paste(p, (x, y))
    return Image.blend(f, Image.new('RGB', (N, N), VIOLET), .18)

def oiseau(larg):
    """Le rouge-gorge et sa branche, sans les feuilles : la silhouette doit rester lisible en tout petit."""
    o = Image.open(f'{W}/oiseaux/rougegorge.webp').convert('RGBA'); o = o.crop(o.getbbox()); a = np.asarray(o).copy(); H, L = a.shape[:2]; y, x = np.mgrid[0:H, 0:L]; X, Y = x / L, y / H
    m = Image.new('L', (L, H), 0); q = ImageDraw.Draw(m)
    for P in (((0, .69), (.215, .69), (.215, 1.01), (0, 1.01)), ((.715, 0), (.93, 0), (.93, .368), (.76, .384), (.745, .393), (.728, .388), (.715, .37)), ((.735, .50), (.753, .497), (.753, .536), (.735, .536)), ((.715, .612), (.745, .592), (.77, .585), (.77, .67), (.745, .692), (.72, .692))): q.polygon([(u * L, v * H) for u, v in P], fill=255)
    lum = (a[..., :3] * [.3, .59, .11]).sum(-1) / 255; feuille = (X > .40) & (X < .56) & (Y > .708) & (Y < .825) & (lum > .5)
    a[..., 3] = np.where((np.asarray(m) > 0) | feuille, 0, a[..., 3]); o = Image.fromarray(a); o = o.crop(o.getbbox()); k = larg * DP / o.width
    return o.resize((round(o.width * k), round(o.height * k)), Image.LANCZOS)

def devant(etiquette=True):
    d = Image.new('RGBA', (N, N)); c = N / 2; S = 3
    if etiquette:
        g = Image.new('RGBA', (N, N)); q = ImageDraw.Draw(g); r = 29 * DP
        q.ellipse([c - r, c - r + 1.2 * DP, c + r, c + r + 1.2 * DP], fill=(20, 12, 50, 110)); d.alpha_composite(g.filter(ImageFilter.GaussianBlur(1.6 * DP)))
        e = Image.new('RGBA', (N * S, N * S)); q = ImageDraw.Draw(e)
        for r, coul in ((29, CREME), (26.9, ENCRE), (25.9, CREME), (25.1, ENCRE), (24.7, CREME)):
            a = [(c - r * DP) * S, (c - r * DP) * S, (c + r * DP) * S, (c + r * DP) * S]; q.ellipse(a, fill=coul + (255,))
        d.alpha_composite(e.resize((N, N), Image.LANCZOS))
    o = oiseau(62); x, y = round(c - o.width / 2 + .8 * DP), round(c - o.height / 2 + .2 * DP)
    om = Image.new('RGBA', (N, N)); noir = Image.new('RGBA', o.size, (30, 18, 40, 0)); noir.putalpha(o.getchannel('A').point(lambda v: v * 80 // 255)); om.alpha_composite(noir, (x, y + round(.9 * DP)))
    d.alpha_composite(om.filter(ImageFilter.GaussianBlur(.9 * DP))); d.alpha_composite(o, (x, y)); return d

def mono():
    """Pour les icônes à thème d'Android 13 : une silhouette où la gorge reste claire."""
    o = oiseau(60); a = np.asarray(o).astype(float); r, v, b, al = [a[..., i] for i in range(4)]
    gorge = np.clip((r - b - 70) / 60, 0, 1) * np.clip((r - v - 18) / 40, 0, 1); lum = (r * .3 + v * .59 + b * .11) / 255
    t = al * np.clip(1 - .72 * gorge - .55 * np.clip((lum - .55) / .3, 0, 1), .18, 1)
    m = Image.new('RGBA', (N, N)); s = Image.fromarray(t.astype('uint8')).filter(ImageFilter.GaussianBlur(.35 * DP)); k = Image.new('RGBA', o.size, (0, 0, 0, 0)); k.putalpha(s)
    m.alpha_composite(k, (round(N / 2 - o.width / 2 + .6 * DP), round(N / 2 - o.height / 2))); return m

def ecrit(im, dossier, nom, px, **k):
    p = os.path.join(RES, dossier); os.makedirs(p, exist_ok=True); im.resize((px, px), Image.LANCZOS).save(os.path.join(p, nom), **k)

F, D, M = fond(), devant(), mono(); entier = F.convert('RGBA'); entier.alpha_composite(D)
for nom, px in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
    c = round(108 * px); F2 = F.resize((c, c), Image.LANCZOS); p = os.path.join(RES, 'mipmap-' + nom); os.makedirs(p, exist_ok=True)
    F2.save(os.path.join(p, 'ic_fond.webp'), quality=88, method=6); ecrit(D, 'mipmap-' + nom, 'ic_devant.webp', c, quality=92, method=6); ecrit(M, 'mipmap-' + nom, 'ic_mono.webp', c, quality=90, method=6)
    # icône classique (Android 7) : découpe ronde des 72 dp visibles
    v = entier.crop([round(18 * DP)] * 2 + [round(90 * DP)] * 2); m = Image.new('L', v.size, 0); ImageDraw.Draw(m).ellipse([8, 8, v.width - 9, v.height - 9], fill=255); v.putalpha(m); ecrit(v, 'mipmap-' + nom, 'ic_launcher.png', round(48 * px))
# Écran de démarrage avant Android 12 : l'étiquette et l'oiseau, sans papier.
os.makedirs(os.path.join(RES, 'drawable-xxhdpi'), exist_ok=True); D.crop([round(20 * DP)] * 2 + [round(88 * DP)] * 2).resize((480, 480), Image.LANCZOS).save(os.path.join(RES, 'drawable-xxhdpi/depart.webp'), quality=92, method=6)
v = entier.crop([round(18 * DP)] * 2 + [round(90 * DP)] * 2).resize((512, 512), Image.LANCZOS).convert('RGB'); v.save(os.path.join(R, 'android/icone-512.png'))
# Planche de contrôle : masques rond, carré arrondi, thème, petite taille
if os.environ.get('CONTROLE'):
    P = Image.new('RGB', (1500, 420), (235, 235, 240)); z = entier.crop([round(18 * DP)] * 2 + [round(90 * DP)] * 2)
    def masque(im, px, rayon): im = im.resize((px, px), Image.LANCZOS).convert('RGBA'); m = Image.new('L', (px * 4, px * 4), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, px * 4 - 1, px * 4 - 1], px * 4 * rayon, fill=255); im.putalpha(m.resize((px, px), Image.LANCZOS)); return im
    for x, px, ray in ((20, 360, .5), (400, 360, .24), (780, 96, .5), (890, 96, .24), (780, 48, .5)): i = masque(z, px, ray); P.paste(i, (x, 30 if px != 48 else 150), i)
    for x, bg, fg in ((1010, (221, 225, 249), (60, 70, 120)), (1250, (45, 50, 80), (195, 205, 255))):
        t = Image.new('RGBA', (N, N), bg + (255,)); k = Image.new('RGBA', (N, N), fg + (0,)); k.putalpha(M.getchannel('A')); t.alpha_composite(k); i = masque(t.crop([round(18 * DP)] * 2 + [round(90 * DP)] * 2), 220, .5); P.paste(i, (x, 30), i)
    P.save(os.environ['CONTROLE'])
