#!/usr/bin/env python3
"""Fabrique web/donnees/mots.js : dictionnaire compact (mots de 2 à 9 lettres, sans accents) avec une classe de familiarité.
Sources : Lexique 3.83 (CC BY-SA 4.0, lexique.org) et an-array-of-french-words (MIT). Téléchargées dans .cache/mots par outils/sources.sh.
Codage : mots triés ; chaque entrée = chiffre (longueur du préfixe commun avec le mot précédent) + suite du mot + marque éventuelle
  ' = connu (1)   " = courant (2)   ! = très courant (3)   ? = accepté mais jamais montré par le jeu"""
import csv,json,re,unicodedata,collections,os,sys
ICI=os.path.dirname(os.path.abspath(__file__)); C=os.path.join(ICI,'../.cache/mots/')
def n(s): return ''.join(c for c in unicodedata.normalize('NFD',s.replace('œ','oe').replace('æ','ae')) if unicodedata.category(c)!='Mn')
# Jamais proposés par le jeu (la joueuse ou le joueur peut les écrire) : vulgaire, sexuel, insultant, violent.
TAIRE=re.compile(r"""^(put(e|es|ain|ains|asse|asses|assier.*)|salop(e|es|er.*|iau.*|ard.*|ris.*)|salaud.*|encul.*|bites?|couill.*|chattes?|cons?|conn(e|es|ard.*|asse.*|erie.*)|deconn.*|(em|de)?merd.*
|chi(e|es|er|ee|ees|ez|ent|erie|eries|eur|eurs|euse|euses|asse|asses|otte|ottes|ant|ante|ants|antes|ait|ais|era|erai|eras)|pissen?t?|piss(e|es|er|ez|ee|ees|eux|euse|euses|eur|eurs|at|ait|ais|ant|ons|oir.*|otiere.*|era.*)|branl.*
|bais(e|es|er|ee|ees|ez|ons|ent|ait|ais|ant|era.*|eur|eurs|euse|euses|able|ables|odrome.*)|negr.*|bougnoul.*|bicots?|youpin.*|youtre.*|pedes?|peder.*|pedophil.*|tapettes?|tantouz.*|tarlouz.*|gouin.*|goudous?|fiottes?|niqu.*
|foutr.*|foutu.*|foutai.*|foutoir.*|foute?s?|foutez|foutent|foutant|foutons|sperm.*|viols?|violer.*|violeur.*|violeus.*|violee?s?|violai.*|violant|nazi.*|porn.*|sex(e|es|uel.*|y|isme.*|iste.*|uee?s?|ualit.*|ologue.*|to.*)|asexu.*|penis|vagin.*|vulv.*
|anus|anal|anale|anales|anaux|rectum.*|rectal.*|clito.*|phallu.*|phalli.*|testicul.*|scrotum.*|prepuce.*|nichons?|tetons?|seins?|fess.*|culs?|orgasm.*|orgi.*|coits?|copul.*|sodom.*|fellat.*|masturb.*|ejacul.*|erecti.*|partouz.*|prostitu.*|proxenet.*|catins?|garces?
|poufiass.*|pouffias.*|petass.*|grognass.*|bordel.*|suicid.*|zoophil.*|necrophil.*|incest.*|drogu.*|cocain.*|racis.*|fascis.*|fachos?|boches?|ritals?|chinetoq.*|chintok.*|bamboula.*|metequ.*|mongolien.*|debiles?|cretin.*|tuer.*|tueu.*|tuait|tuant|tuais|tuons|tuez|tuent|tues?|tuees?|tua|tuai|tuerie.*
|meurtr.*|assassin.*|egorg.*|cadavr.*|tortur.*|guillotin.*|massacr.*|genocid.*|cancer.*|sida|syphil.*|decapit.*|etrangl.*|pendais?|putref.*|morgue|morgues|avort.*|lesbien.*|tetas.*|bander?|bandaient|gonorr.*|chaudepis.*|urin.*|caca|cacas|diarrh.*|vomi.*|baisa|baisai|baises|deflor.*|depucel.*|puceau.*|pucell.*|trou.*du.*|zizis?|zobs?|quequette.*|nibards?|roberts|lolos?)$""".replace('\n',''))
def charger():
    A=json.load(open(C+'x/package/index.json')); V=set(w for w in map(n,A) if re.fullmatch('[a-z]{2,9}',w))
    fr=collections.defaultdict(float); lem={}; 
    with open(C+'Lexique383.tsv',encoding='utf-8') as f:
        for d in csv.DictReader(f,delimiter='\t'):
            w=n(d['ortho'])
            if not re.fullmatch('[a-z]{2,9}',w): continue
            v=(float(d['freqfilms2'])+float(d['freqlivres']))/2; fr[w]+=v
            if d['islem']=='1' and d['cgram'] in('NOM','VER','ADJ','ADV') and v>.4: 
                o,p=lem.get(w,('',0)); 
                if v>p: lem[w]=(d['ortho'],v)
    for bad in 'xi li ri hi cm mg cc km dg cl cf cg kg ch ms ph oc dl dm es ci na ca mn hz ml mm db go'.split(): V.discard(bad)
    V|={w for w,f in fr.items() if len(w)>2 and f>=.15 and re.search('[aeiouy]',w)}
    for bad in 'abc sos ufo uno tva cia fbi kgb usa ddt pdg pmu tgv btp hlm rmi smic adn asa acheleme achelemes'.split(): V.discard(bad)
    return V,fr,lem
if __name__=='__main__':
    V,fr,lem=charger(); L=sorted(V); o=[]; p=''; cpt=collections.Counter()
    for w in L:
        k=0
        while k<min(len(w),len(p)) and w[k]==p[k]: k+=1
        k=min(k,9); f=fr.get(w,0); m='?' if TAIRE.match(w) else '!' if f>=14 else '"' if f>=3 else "'" if f>=.6 else ''
        cpt[m]+=1; o.append(f'{k}{w[k:]}{m}'); p=w
    s=''.join(o); os.makedirs(ICI+'/../web/donnees',exist_ok=True)
    open(ICI+'/../web/donnees/mots.js','w').write('window.MOTS='+json.dumps(s)+';')
    json.dump({w:[a,round(v,2)] for w,(a,v) in lem.items() if w in V and not TAIRE.match(w)},open(C+'lemmes.json','w'),ensure_ascii=False)
    print(len(L),'mots',dict(cpt),len(s)//1024,'Ko'); print([w for w in L if TAIRE.match(w)][::9])
