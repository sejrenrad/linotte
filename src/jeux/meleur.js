// Mots mêlés : générateur sans interface. Les lettres qui restent, lues dans l'ordre, forment une phrase.
import {sansAccent} from '../noyau/dom.js';
export const nu=s=>sansAccent(s).toLowerCase().replace(/[^a-z]/g,'');
const DIR={facile:[[1,0],[0,1]],moyen:[[1,0],[0,1],[1,1],[1,-1]],grand:[[1,0],[0,1],[1,1],[1,-1],[-1,0],[0,-1],[-1,-1],[-1,1]]};
export const FORMATS={petit:{L:7,H:8,d:'facile',mots:[7,10]},moyen:{L:8,H:10,d:'moyen',mots:[10,14]},grand:{L:9,H:12,d:'grand',mots:[13,18]}};
export function meler(rng,mots,phrases,{L,H,d,mots:[mini,maxi]}){
  const D=DIR[d], M=mots.map(a=>({a,n:nu(a)})).filter(m=>m.n.length>2&&m.n.length<=Math.max(L,H)), parL={}; phrases.forEach(p=>{const n=nu(p).length;(parL[n]=parL[n]||[]).push(p)});
  let secours=null; for(let e=0;e<1100;e++){ const varier=e<250?.9:e<500?.4:0; // d'abord des grilles aux sens bien mêlés, puis n'importe quelle grille juste
    const G=Array(L*H).fill(''), P=[], pris={}, essai=rng.melange(M).sort((a,b)=>b.n.length-a.n.length+(rng()-.5)*5); let vide=L*H;
    for(const m of essai){ if(P.length>=maxi)break; if(P.some(p=>p.n.includes(m.n)||m.n.includes(p.n)))continue; let mieux=null,best=-1; const w=m.n.length;
      for(let t=0;t<46;t++){ const [dx,dy]=rng.un(D), sens=dx?dy?'biais':'ligne':'colonne', x=rng.entier(dx<0?w-1:0,dx>0?L-w:L-1), y=rng.entier(dy<0?w-1:0,dy>0?H-w:H-1); if(x<0||y<0||x>=L||y>=H||(dx>0&&x+w>L)||(dy>0&&y+w>H)||(dx<0&&x-w+1<0)||(dy<0&&y-w+1<0))continue; let c=0,ok=true;const trop=pris[sens]||0; for(let i=0;i<w;i++){const g=G[(y+dy*i)*L+x+dx*i];if(g){if(g!==m.n[i]){ok=false;break}c++}} if(!ok||c===w)continue; let v=c*3+rng()-trop*varier; // changer souvent de sens ; coller aux mots déjà posés laisse de plus grands trous pour les suivants
        for(const i of [-1,w]){const X=x+dx*i,Y=y+dy*i;if(X<0||Y<0||X>=L||Y>=H||G[Y*L+X])v+=.7} if(v>best){best=v;mieux={x,y,dx,dy,c,sens}} }
      if(!mieux)continue; const {x,y,dx,dy,c,sens}=mieux, k=[]; pris[sens]=(pris[sens]||0)+1; for(let i=0;i<w;i++){const q=(y+dy*i)*L+x+dx*i;G[q]=m.n[i];k.push(q)} vide-=w-c; P.push({a:m.a,n:m.n,k}); if(P.length>=mini&&parL[vide]&&rng()<.6)break }
    if(P.length<mini)continue; if(parL[vide])return finir(G,P,rng.un(parL[vide])); if(!secours&&vide>23)secours=[G,P] }
  return null;
  function finir(G,P,phrase){ const l=[...nu(phrase)], reste=[]; G.forEach((g,i)=>{if(!g){G[i]=l.shift();reste.push(i)}}); return {L,H,g:G.join(''),mots:P.sort((a,b)=>a.a.localeCompare(b.a,'fr')),phrase,reste} } }
