"""Range les noms anglais de WordNet (© Princeton University, licence libre) par catégorie du petit bac, dans outils/donnees/categories-en.json.
Les oiseaux y sont complétés par la catégorie « en:Birds » du Wiktionary (CC BY-SA 4.0), déjà dans ce fichier.
   outils/sources.sh && python3 outils/wordnet.py && python3 outils/mots-en.py"""
import json,os
ICI=os.path.dirname(os.path.abspath(__file__)); D=ICI+'/../.cache/mots/en-wordnet/package/dict/'; F=ICI+'/donnees/categories-en.json'
MOTS={};FILS={};SENS={}
for l in open(D+'data.noun',encoding='utf-8'):
    if l[0]==' ':continue
    a=l.split('|')[0].split(); k=int(a[3],16); MOTS[a[0]]=[a[4+2*i].replace('_',' ') for i in range(k)]; p=5+2*k
    FILS[a[0]]=[a[p+4*i+1] for i in range(int(a[4+2*k])) if a[p+4*i]=='~']
for l in open(D+'index.noun',encoding='utf-8'):
    if l[0]!=' ': a=l.split(); SENS[a[0]]=a[-int(a[2]):]
R={'oiseau':'bird.1','animal':'animal.1','plante':'plant.2 fruit.1','fruit':'edible_fruit.1 vegetable.1 nut.1 berry.1 berry.2 legume.3 herb.2','metier':'worker.1 professional.1 skilled_worker.1 entertainer.1 artist.1 creator.2 official.1 educator.1 scientist.1 leader.1 athlete.1 communicator.1 health_professional.1 merchant.1 cook.1 adviser.1 serviceman.1 preserver.2 expert.1',
 'table':'food.1 food.2 beverage.1 dish.2 flavorer.1 ingredient.3','objet':'furnishing.2 container.1 implement.1 tableware.1 appliance.2 home_appliance.1 clothing.1 musical_instrument.1 toy.1 plaything.1 bedclothes.1 lamp.1 lamp.2 linen.3 electronic_equipment.1 timepiece.1 mirror.1 footwear.1 footwear.2 fabric.1 cleaning_implement.1 floor_cover.1 stationery.1 book.2'}
SAUF={'animal':'hominid.1 person.1'}
def sous(L):
    vu=set(); P=[SENS[w][int(i)-1] for w,i in (x.rsplit('.',1) for x in L.split()) if w in SENS and int(i)<=len(SENS[w])]
    while P:
        s=P.pop()
        if s not in vu: vu.add(s); P+=FILS.get(s,[])
    return vu
if __name__=='__main__':
    A=json.load(open(F)) if os.path.exists(F) else {}; O={}
    for k,L in R.items():
        O[k]=sorted({m for s in sous(L)-sous(SAUF.get(k,'')) for m in MOTS[s] if len(m)<25}|set(A.get(k,[]) if k=='oiseau' else [])); print(k,len(O[k]))
    json.dump(O,open(F,'w',encoding='utf-8'),ensure_ascii=False)
