# « Sur le fil » : les planches gravées montrent chaque oiseau sur sa branche. Ici on retire la branche, on pose l'oiseau sur
# deux pattes à la même hauteur, et on cadre toutes les images pareil : carré, pattes à 80 % de la hauteur.
#   python3 outils/percher.py [dossier de sortie]
import os, sys
from PIL import Image, ImageDraw
RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE, SORTIE = os.path.join(RACINE, 'web/img/oiseaux'), sys.argv[1] if len(sys.argv) > 1 else os.path.join(RACINE, 'web/img/fil')
COTE, PATTES = 340, .80
# Pour chaque oiseau, en % de la planche : le contour à effacer, les deux pattes (haut), le niveau des pattes, leur couleur.
OISEAUX = {
 'merle': ([[(38,75),(44,70),(50,70),(55,69.5),(57,66),(62,62.7),(68,60.2),(75,56.7),(80,53.5),(100,48),(100,100),(38,100)]], [(54,67),(66,60)], 76.5, '#C2901F'),
 'pie': ([[(0,58),(7,57),(13,60),(18,62.3),(24,62.6),(30,61.6),(36,60),(42,58),(48,56.3),(51.5,55.5),(54,60),(56,66),(52,72),(40,80),(20,96),(0,96)], [(60.8,52.9),(73,64),(85,64),(85,42),(62,42),(60.8,50)]], [(18,61),(27,61)], 70, '#2B2A30'),
 'bouvreuil': ([[(8,64),(16,61.5),(20,64.5),(25,66.7),(30,68.2),(36,69.2),(39,71),(42,74.8),(44.5,73.2),(46,70),(52,78),(52,100),(8,100)]], [(30,67),(42,73)], 78.5, '#4A3B36'),
 'moineau': ([[(18,62),(27,60.2),(32,61.6),(40,62.2),(46,62.6),(48,66),(50,68.2),(52.5,66.7),(54,62),(62,70),(62,100),(18,100)]], [(33,61),(50,66.5)], 72.5, '#86664F'),
 'verdier': ([[(3,51),(20,52.5),(25,55.7),(30,58.2),(35,59.7),(42,60.2),(50,60.7),(56,58.8),(60,62),(76,70),(76,100),(3,100)]], [(36,59),(48,59.8)], 69, '#76594A'),
 'grive': ([[(40,75),(47,70.5),(49,69.2),(52,68.6),(54,64.7),(58,62.4),(63,60.3),(68,57.8),(72,54.3),(75,51.6),(82,49),(82,100),(40,100)]], [(51,67.5),(61,60.8)], 77, '#8A6C50'),
 'coucou': ([[(48,100),(50,88.6),(55,87),(60,84.8),(65,83),(70,81.3),(76,79.5),(76,100)]], [(57,85.5),(66,82)], 96, '#B5924E'),
 'huppe': ([[(40,100),(42,81),(46,78.4),(49,77.6),(51,74.6),(55,72.3),(60,68.9),(63,66.4),(66,64),(74,60),(74,100)]], [(48,76.5),(56,71)], 85, '#6E6A6C'),
 'rollier': ([[(45,100),(46,72),(50,69),(52,68.4),(55,66.6),(57,63.9),(62,62.4),(66,60.6),(70,58.6),(77,55),(77,100)]], [(52.5,67),(63,61.5)], 74.5, '#A9813F'),
 'chardonneret': ([[(38,100),(42,72),(46,69.6),(49,68.6),(54,66.8),(60,65.1),(64,63.2),(68,60.9),(76,57),(78,100)]], [(49,67.3),(60,64.3)], 76, '#8C6C5C'),
 'pinson': ([[(8,64),(24,58.9),(29,61.3),(33,63),(38,64.3),(44,65.3),(46,68.5),(47.7,70.1),(49.7,68.1),(51,65.1),(56,66.6),(64,70),(73,76),(73,100),(8,100)]], [(33,62.3),(47.5,68.8)], 73, '#6B5046'),
}
os.makedirs(SORTIE, exist_ok=True)
for nom, (trous, pattes, sol, teinte) in OISEAUX.items():
    im = Image.open(os.path.join(SOURCE, nom + '.webp')).convert('RGBA'); K = 2; L, H = im.width * K, im.height * K
    im = im.resize((L, H), Image.LANCZOS); P = lambda p: (p[0] * L / 100, p[1] * H / 100)
    m = Image.new('L', (L, H), 0); d = ImageDraw.Draw(m)
    for t in trous: d.polygon([P(p) for p in t], fill=255)
    a = im.getchannel('A'); a.paste(0, mask=m); im.putalpha(a)
    # Les pattes passent derrière le corps : une feuille à part, posée sous l'oiseau.
    y = sol * H / 100; bas = Image.new('RGBA', (L, H), (0, 0, 0, 0)); d = ImageDraw.Draw(bas); e = L * .0125
    for p in pattes:
        x, h = P(p); d.line([(x, h - H * .02), (x + e * .3, y)], fill=teinte, width=round(e * 1.25))
        for dx in (-2.6, 0, 2.6): d.line([(x + e * .3, y - e * .4), (x + dx * e, y + e * .9)], fill=teinte, width=round(e)); d.ellipse([x + dx * e - e * .5, y + e * .4, x + dx * e + e * .5, y + e * 1.4], fill=teinte)
    bas.alpha_composite(im); im = bas; g, h, dr, b = im.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()
    k = min(COTE * .985 / (dr - g), COTE * (PATTES - .01) / (y - h), COTE * (1 - PATTES - .005) / max(1, b - y)); im = im.crop((g, h, dr, b)); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    c = Image.new('RGBA', (COTE, COTE), (0, 0, 0, 0)); c.alpha_composite(im, (round((COTE - im.width) / 2), max(0, round(COTE * PATTES - (y - h) * k)))); f = os.path.join(SORTIE, nom + '.webp'); c.save(f, quality=82, method=6, alpha_quality=88); print(nom, im.size, os.path.getsize(f) // 1024, 'Ko')
