#!/usr/bin/env python3
"""Fabrique les listes de mots anglaises : web/donnees/mots.en.js, web/donnees/bac.en.js et .cache/mots/lemmes-en.json (même codage que mots.py et bac.py).
Sources : SCOWL par le paquet wordlist-english (licence libre SCOWL), WordNet et Wiktionary (outils/donnees/categories-en.json, voir wordnet.py), GeoNames (CC BY 4.0), prénoms de la Social Security américaine (domaine public)."""
import json,re,unicodedata,collections,os,csv,sys
ICI=os.path.dirname(os.path.abspath(__file__)); C=os.path.join(ICI,'../.cache/mots/'); D=os.path.join(ICI,'../web/donnees/')
def n(s): return ''.join(c for c in unicodedata.normalize('NFD',s) if unicodedata.category(c)!='Mn').lower()
def serrer(s): return re.sub('[^a-z]','',n(s).replace('œ','oe').replace('æ','ae').replace('ø','o').replace('ł','l').replace('ß','ss').replace('đ','d').replace('ı','i'))
# Jamais proposés par le jeu (la joueuse ou le joueur peut les écrire) : vulgaire, sexuel, insultant, violent.
TAIRE=re.compile(r"""^(?!(arsen|squawk|niggl|pimpl|prickl|farth|lustr|savag|shagg|throttl|harems?$|hearse|queer).*)(fuck.*|shit.*|bullshit.*|cunt.*|twat.*|wank.*|tosser.*|prick.*|cocks?|cocksuck.*|dicks?|dickhead.*|pussy|pussies|tits?|titt(y|ies)|boob(s|y|ies)?|arse.*|ass|asses|asshole.*|bastard.*|bitch.*|bollock.*|bugger.*|crap.*|piss.*|slut.*|whor(e|es|ing|ish|ehouse).*|hooker.*|tart(y|ed)|slag.*|skank.*|porn.*|sex.*|unsex.*|bisex.*|homosex.*|heterosex.*|penis.*|penile|vagin.*|vulva.*|clitor.*|phall.*|testic.*|testes|testis|scrot.*|semen|sperm.*|orgasm.*|orgy|orgies|erotic.*|erotica|erect(ion|ions)|condom.*|dildo.*|anal|anally|anus.*|rectum.*|rectal.*|enema.*|butt(ock|ocks)|nipple.*|breast(s|ed|ing)?|bosom.*|nude.*|nudity|nudi(e|es|sm|st|sts)|naked.*|strip(per|pers|tease).*|incest.*|paedo.*|pedo(phil.*)?|rap(e|ed|es|ing|ist|ists)|molest.*|masturb.*|ejacul.*|coitus|coital|copulat.*|fornic.*|sodom.*|prostitut.*|brothel.*|pimp.*|horn(y|ier|iest)|randy|kink.*|fetish.*|lust.*|groin.*|crotch.*|pubic|puberty|menstr.*|tampon.*|abort.*|foetus.*|fetus.*
|nigg.*|negro.*|negress.*|coon.*|spic|spics|spick.*|wop|wops|dago.*|kike.*|yid|yids|chink.*|gook.*|jap|japs|paki.*|wog|wogs|honk(y|ie|ies)|gyp|gyps|gypp.*|darky|darkies|squaw.*|redskin.*|halfbreed.*|mulatto.*|golliwog.*|fag|fags|faggot.*|dyke.*|lesb.*|queer.*|poof.*|trann(y|ies)|homo|homos|spastic.*|spaz.*|retard.*|cretin.*|moron.*|imbecil.*|cripple.*|midget.*|lunatic.*|mongol.*|savage.*|heathen.*|infidel.*
|nazi.*|fascis.*|racis.*|hitler.*|genocid.*|holocaust.*|slave.*|slavery|enslav.*|terroris.*|jihad.*|kill.*|murder.*|slaughter.*|massacr.*|assassin.*|strangl.*|throttl.*|stab|stabs|stabbed|stabbing.*|behead.*|decapit.*|disembow.*|tortur.*|mutilat.*|suicid.*|corpse.*|cadaver.*|carcass.*|morgue.*|coffin.*|hearse.*|execut(ed|ing|ion|ions|ioner)|hang(ed|man|men)|gallows|guillotin.*|lynch.*|dead(ly|lier)?|death.*|died?|dies|dying|gore|gored|gory|bloody|bleed.*|blood(ied|shed|bath).*|weapon.*|gun|guns|gunn.*|gunshot.*|bomb.*|missile.*|grenade.*
|heroin|cocaine.*|cannabis|marijuana|opium.*|opiate.*|crack(head|pot).*|junk(ie|ies|y)|stoned|addict.*|drug.*|overdos.*|drunk.*|cancer.*|tumou?r.*|leukaem.*|leukem.*|syphil.*|gonorr.*|herpes|aids|lepr.*|leper.*|vomit.*|puk(e|ed|es|ing)|diarrh.*|faec.*|fec(al|es)|turd.*|poo|poos|poop.*|pee|peed|pees|peeing|urin.*|snot.*|fart.*|excrem.*|damn.*|goddam.*|hell|hells|satan.*|jerk(off).*|screw(ed|ing)|shag.*|hump(ed|ing)|bonk.*|git|gits|prat|prats|hag|hags|hussy|hussies|floozy|bimbo.*|harlot.*|strumpet.*|concubin.*|harem.*|virgin.*|deflower.*|hymen.*|castrat.*|eunuch.*)$""".replace('\n',''))
def dico():
    cl={}
    for f,v in [('70',0),('60',0),('55',0),('50',0),('40',1),('35',1),('20',2),('10',3)]:
        for var in ('english','british','american'):
            for w in json.load(open(f'{C}en-scowl/package/{var}-words-{f}.json')):
                w=n(w)
                if re.fullmatch('[a-z]{2,9}',w): cl[w]=max(cl.get(w,0),v if var!='american' else min(v,1))
    # Deux lettres : seulement celles que tout le monde connaît. Les sigles et abréviations s'en vont.
    DEUX=set('ad ah am an as at ax be by do ed eh em en ex go ha he hi hm if in is it la lo ma me mi my no of oh ok on or ox pa pi re sh so ti to uh um up us we ye yo'.split())-{'ed','ok','em','en','re'}
    for w in list(cl):
        if len(w)==2 and w not in DEUX or not re.search('[aeiouy]',w) and w not in('hmm','shh','psst','brr'): del cl[w]
    for w in 'etc eng asst dept govt acct mfg pkwy apr aug dec feb jan mar nov oct sept jun mon tue wed thu fri sat sun usa ufo tv pc pm est edt gmt aka inc ltd corp misc approx assn bldg blvd ave capt cont encl est exec fwd gal gen hosp incl intl lab lat lbs lieut maj max med mil min mgr natl neg obj opp orig pct pkg pvt recd rep rev sec secy sgt spec sq std tel temp univ vol vols yrs ans abbr abbrev adj adv attn'.split():
        if w not in('mar','sat','sun','wed','lab','mon','max','med','min','rev','rep','temp','gal','est','spec','jun','fri','ave','mil','maj','lat','gen','exec'): cl.pop(w,None)
    for w in 'mar mon jun fri est gen lat maj mil med ave exec'.split():
        if w!='mar' : cl.pop(w,None)
    return cl
def coder(L,marque):
    o=[];p=''
    for w in L:
        k=0
        while k<min(len(w),len(p),9) and w[k]==p[k]: k+=1
        o.append(f'{k}{w[k:]}{marque(w)}'); p=w
    return ''.join(o)
if __name__=='__main__':
    cl=dico(); L=sorted(cl); s=coder(L,lambda w:'?' if TAIRE.match(w) else ["","'",'"','!'][cl[w]])
    open(D+'mots.en.js','w').write('window.MOTS='+json.dumps(s)+';'); print(len(L),'mots',collections.Counter(cl.values()),len(s)//1024,'Ko')
    json.dump({w:[w,[0,1,5,25][v]] for w,v in cl.items() if v and not TAIRE.match(w)},open(C+'lemmes-en.json','w'))
    if '--taire' in sys.argv: print(' '.join(w for w in L if TAIRE.match(w) and cl[w]))
    f=ICI+'/donnees/categories-en.json'
    if os.path.exists(f):
        W=json.load(open(f)); T=open(ICI+'/../src/en/donnees/bac-listes.js',encoding='utf-8').read(); sait={k:v.split(',') for k,v in re.findall(r"(\w+):\{nom:'[^']*',mots:l\(`([^`]*)`\)",T)}
        noms=collections.Counter(); 
        for r in csv.DictReader(open(C+'en/noms.csv')): noms[r['name']]+=float(r['percent'])
        villes=[x for r in csv.reader(open(C+'en/cities15000.txt',encoding='utf-8'),delimiter='\t',quoting=csv.QUOTE_NONE) for x in (r[1],r[2])]
        V={k:set(sait[k])|set(W.get(k,[])) for k in sait}; V['ville']|=set(villes); V['prenom']|={p for p,v in noms.items() if v>.0004}; V['animal']|=V['oiseau']; V['plante']|=V['fruit']; V['table']|=V['fruit']
        V['pays']|=set('Bahrain,Barbados,Belarus,Benin,Bosnia and Herzegovina,Brunei,Burkina Faso,Burma,Burundi,Cape Verde,Cabo Verde,Central African Republic,Chad,Comoros,Congo,Czech Republic,Czechia,Democratic Republic of the Congo,East Timor,Equatorial Guinea,Eswatini,Great Britain,Guinea-Bissau,Holland,Ivory Coast,Kosovo,Kyrgyzstan,Liechtenstein,Marshall Islands,Mauritania,Micronesia,Montenegro,Myanmar,Nauru,North Korea,North Macedonia,Macedonia,Northern Ireland,Palestine,Papua New Guinea,Russia,Saint Lucia,San Marino,Sierra Leone,Solomon Islands,South Sudan,Swaziland,Tajikistan,Timor-Leste,Trinidad and Tobago,Turkmenistan,UK,United Arab Emirates,United States of America,USA,Vatican City,Azerbaijan,Armenia,Andorra,Antigua and Barbuda'.split(','))
        out={}
        for k in sait:
            X=sorted({w for w in map(serrer,V[k]) if 2<=len(w)<=24 and not TAIRE.match(w)}); out[k]=coder(X,lambda w:''); print(' ',k,len(X),len(out[k])//1024,'Ko')
        open(D+'bac.en.js','w').write('window.BAC='+json.dumps(out)+';')
