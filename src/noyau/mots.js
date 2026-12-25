// Dictionnaire : chargé à la demande par une balise script (fonctionne aussi depuis file://).
import {sansAccent,ANGLAIS} from './dom.js';
const LISTE=n=>`donnees/${n}${ANGLAIS?'.en':''}.js`, ARTICLE=ANGLAIS?/^(the|an?)(?=[a-z]{3})/:/^(le|la|les|un|une)(?=[a-z]{3})/;
let promesse=null, L=null, C=null; // L : mots triés, C : classe (0 rare, 1 connu, 2 courant, 3 très courant, 9 accepté mais jamais montré)
const script=u=>new Promise((r,j)=>{const s=document.createElement('script');s.src=u;s.onload=()=>r();s.onerror=()=>j(new Error('introuvable : '+u));document.head.append(s)});
export function decoder(s){ const m=[],c=[]; let p='',i=0; const n=s.length; while(i<n){ const k=s.charCodeAt(i)-48; let j=i+1; while(j<n){const x=s.charCodeAt(j); if(x<97)break; j++} p=p.slice(0,k)+s.slice(i+1,j); let v=0; const x=s[j]; if(x==="'")v=1;else if(x==='"')v=2;else if(x==='!')v=3;else if(x==='?')v=9; if(v)j++; m.push(p);c.push(v);i=j } return [m,c] }
export function charger(){ return promesse||(promesse=(window.MOTS?Promise.resolve():script(LISTE('mots'))).then(()=>{[L,C]=decoder(window.MOTS);window.MOTS=null;return L.length}).catch(e=>{promesse=null;throw e})) }
export const norme=s=>sansAccent(s).toLowerCase().replace(/[^a-z]/g,'');
function rang(m){ let a=0,b=L.length-1; while(a<=b){const k=(a+b)>>1; if(L[k]===m)return k; if(L[k]<m)a=k+1; else b=k-1} return -1 }
export const existe=m=>rang(norme(m))>=0;
export const classe=m=>{const k=rang(norme(m));return k<0?-1:C[k]};
// Tous les mots faisables avec ces lettres. min : longueur minimale ; cl : classe minimale (les mots « jamais montrés » sont écartés)
export function faisables(lettres,min=2,cl=0){ const cpt=new Int8Array(26); for(const x of norme(lettres))cpt[x.charCodeAt(0)-97]++; const n=norme(lettres).length, o=[], u=new Int8Array(26);
  bcl: for(let i=0;i<L.length;i++){ const m=L[i],l=m.length; if(l<min||l>n||C[i]===9||C[i]<cl)continue; u.fill(0); for(let j=0;j<l;j++){const k=m.charCodeAt(j)-97; if(++u[k]>cpt[k])continue bcl} o.push({m,c:C[i]}) } return o }
// Réponses acceptées au petit bac
let pBac=null; const BAC={};
export function chargerBac(){ return pBac||(pBac=(window.BAC?Promise.resolve():script(LISTE('bac'))).then(()=>{for(const k in window.BAC)BAC[k]=new Set(decoder(window.BAC[k])[0]);window.BAC=null}).catch(e=>{pBac=null;throw e})) }
export function accepte(cat,mot){ const m=norme(mot), S=BAC[cat]; if(!S||m.length<2)return false; return S.has(m)||(/[sx]$/.test(m)&&S.has(m.slice(0,-1)))||S.has(m.replace(ARTICLE,'')) }
