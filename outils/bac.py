#!/usr/bin/env python3
"""Fabrique web/donnees/bac.js : réponses acceptées au petit bac, par catégorie (même codage que mots.js, sans marques).
Sources : catégories du Wiktionnaire (CC BY-SA 4.0), Wikidata (CC0), prénoms Insee et communes geo.api.gouv.fr (Licence Ouverte)."""
import json,os,re,unicodedata,csv,collections
ICI=os.path.dirname(os.path.abspath(__file__)); C=os.path.join(ICI,'../.cache/mots/')
def n(s): return re.sub('[^a-z]','',''.join(c for c in unicodedata.normalize('NFD',s.replace('œ','oe').replace('æ','ae').replace('Œ','OE').replace('Æ','ae')) if unicodedata.category(c)!='Mn').lower())
W=json.load(open(ICI+'/donnees/wikt.json')); g=lambda *k:[x for c in k for x in W.get(c+' en français',[]) if ':' not in x]
pre=collections.Counter()
with open(C+'p/nat2022.csv',encoding='utf-8') as f:
    for r in csv.reader(f,delimiter=';'):
        if r[0] in '12' and not r[1].startswith('_'): pre[r[1]]+=int(r[3])
com=[c['nom'] for c in json.load(open(C+'communes.json')) if c.get('population',0)>=800]
fruits=g('Fruits','Légumes'); betes=g('Mammifères','Poissons','Insectes','Animaux','Reptiles','Rongeurs','Chiens','Dinosaures','Amphibiens','Crustacés','Mollusques','Félins','Oiseaux')
S={'oiseau':g('Oiseaux'),'animal':betes,'plante':g('Fleurs','Plantes','Arbres','Arbres fruitiers')+fruits,'fruit':fruits,'pays':['Angleterre','Écosse','Corée','Corée du Nord','Hollande','Pays de Galles','République tchèque','Biélorussie','Bélarus','Myanmar','Taïwan','République démocratique du Congo','Guinée-Bissau','Guinée équatoriale','Îles Salomon','Salomon','Sainte-Lucie','Antigua-et-Barbuda','Viêt Nam','Swaziland','Zaïre','Soudan du Sud','Îles Marshall','Marshall'],
 'ville':com+json.load(open(ICI+'/donnees/villes.json'))+g('Capitales'),'prenom':[p for p,k in pre.items() if k>=250 and len(p)>1],'metier':g('Métiers'),
 'table':g('Préparations culinaires','Desserts','Boissons','Pâtisseries','Fromages','Fruits de mer')+fruits,'objet':g('Ustensiles de cuisine','Meubles','Outils','Instruments de musique','Vêtements')}
out={}
for k,L in S.items():
    V=sorted({w for w in map(n,L) if 2<=len(w)<=24}); p='';o=[]
    for w in V:
        i=0
        while i<min(len(w),len(p),9) and w[i]==p[i]: i+=1
        o.append(f'{i}{w[i:]}'); p=w
    out[k]=''.join(o); print(k,len(V),len(out[k])//1024,'Ko')
open(ICI+'/../web/donnees/bac.js','w').write('window.BAC='+json.dumps(out)+';')
