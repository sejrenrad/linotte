// Tout reste sur l'appareil. Si le stockage est indisponible, on joue quand même (mémoire vive).
const P='linotte.', vive={};
// Ce qui dépend des mots (parties en cours, questions déjà vues, grilles) est rangé à part dans chaque langue : changer la langue du téléphone ne casse et n'efface rien.
const EN=typeof LANGUE!=='undefined'&&LANGUE==='en', K=cle=>EN&&/^(partie|vus|ronde|promenade)(\.|$)/.test(cle)?'en.'+cle:cle;
export function lire(cle,defaut){ cle=K(cle); try{const v=localStorage.getItem(P+cle); return v==null?(cle in vive?vive[cle]:defaut):JSON.parse(v)}catch{return cle in vive?vive[cle]:defaut} }
export function ecrire(cle,val){ cle=K(cle); vive[cle]=val; try{localStorage.setItem(P+cle,JSON.stringify(val))}catch{} }
export function effacer(cle){ cle=K(cle); delete vive[cle]; try{localStorage.removeItem(P+cle)}catch{} }
export function toutEffacer(){ for(const k in vive)delete vive[k]; try{Object.keys(localStorage).filter(k=>k.startsWith(P)).forEach(k=>localStorage.removeItem(k))}catch{} }
const DEFAUT={sons:true,ambiance:true,vibrations:true,sablier:false,pause:true,theme:'auto',bienvenue:false};
export const reglages={...DEFAUT,...lire('reglages',{})};
const ecoute=new Set();
export function regler(k,v){ reglages[k]=v; ecrire('reglages',reglages); ecoute.forEach(f=>f(k,v)) }
export const surReglage=f=>ecoute.add(f);
// Évite de reproposer trop vite les mêmes questions, oiseaux, etc.
export function piocher(cle,ids,n,rng){ let vus=lire('vus.'+cle,[]).filter(i=>ids.includes(i)); let libres=ids.filter(i=>!vus.includes(i)); if(libres.length<n){vus=vus.slice(Math.max(0,vus.length-Math.floor(ids.length/4)));libres=ids.filter(i=>!vus.includes(i))} if(libres.length<n)libres=ids; const t=rng.tirer(libres,n); ecrire('vus.'+cle,[...vus,...t].slice(-Math.max(n,ids.length))); return t }
