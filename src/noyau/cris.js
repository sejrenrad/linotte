// Les enregistrements : chargés un par un par balise script (fonctionne aussi depuis file://), décodés, dessinés en barres comme un message vocal.
import {contexte,lireCri,taireCri} from './son.js'; import {CRIS} from '../donnees/cris.js';
const attente={}, memo=new Map();
window.CRI=(id,b64)=>{ const a=attente[id]; if(a){delete attente[id];a(b64)} };
const octets=b=>{const t=atob(b),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return u.buffer};
export function charger(id){ if(memo.has(id))return memo.get(id); const p=new Promise((ok,non)=>{ attente[id]=ok; const s=document.createElement('script'); s.src=`donnees/cris/${id}.js`; s.onload=()=>{s.remove();if(attente[id]){delete attente[id];non(new Error('vide'))}}; s.onerror=()=>{s.remove();delete attente[id];non(new Error('introuvable'))}; document.head.append(s) }).then(b=>{const A=contexte(); if(!A)throw new Error('pas de son'); return new Promise((ok,non)=>{const r=A.decodeAudioData(octets(b),ok,non); r&&r.catch&&r.catch(non)})});
  memo.set(id,p); p.catch(()=>memo.delete(id)); if(memo.size>6)memo.delete(memo.keys().next().value); return p }
export {lireCri,taireCri,CRIS};
// Le chant en n barres, de 0 à 1 : la hauteur dit la force du son.
export function enveloppe(tampon,n){ const d=tampon.getChannelData(0), pas=d.length/n, E=Array.from({length:n},(_,i)=>{ const a=Math.floor(i*pas), b=Math.floor((i+1)*pas), k=Math.max(1,Math.floor((b-a)/700)); let s=0,m=0; for(let j=a;j<b;j+=k){s+=d[j]*d[j];m++} return Math.sqrt(s/Math.max(1,m)) }), max=Math.max(...E,1e-6); return E.map(v=>Math.max(.05,Math.pow(v/max,.62))) }
