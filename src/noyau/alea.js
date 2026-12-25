// Hasard reproductible : utile pour la promenade du jour et pour les tests.
export function graine(n){ let a=n>>>0; const r=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}; return outils(r) }
export function empreinte(s){ let x=2166136261; for(const c of s){x^=c.charCodeAt(0);x=Math.imul(x,16777619)} return x>>>0 }
function outils(r){ r.entier=(a,b)=>a+Math.floor(r()*(b-a+1)); r.un=t=>t[Math.floor(r()*t.length)]; r.melange=t=>{t=t.slice();for(let i=t.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[t[i],t[j]]=[t[j],t[i]]}return t}; r.tirer=(t,n)=>r.melange(t).slice(0,n); r.chance=p=>r()<p;
  r.poids=(t,f)=>{let s=0;const w=t.map(x=>{const v=f(x);s+=v;return v});let v=r()*s;for(let i=0;i<t.length;i++){v-=w[i];if(v<0)return t[i]}return t[t.length-1]}; return r }
export const hasard=outils(()=>Math.random());
