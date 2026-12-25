// Règles de l'awalé (variante « abapa ») et réflexion du robot.  Trous 0-5 : toi, de gauche à droite ; 6-11 : l'autre, en tournant.
export const neuf=()=>({p:Array(12).fill(4),s:[0,0],j:0});
const cote=(p,j)=>{let t=0;for(let i=j*6;i<j*6+6;i++)t+=p[i];return t};
export function semer(e,i){ const p=e.p.slice(), chemin=[]; let n=p[i], k=i; p[i]=0; while(n){k=(k+1)%12;if(k===i)continue;p[k]++;n--;chemin.push(k)} const a=1-e.j, pris=[]; let q=k; const r=p.slice(); let g=0; while(Math.floor(q/6)===a&&(r[q]===2||r[q]===3)){g+=r[q];pris.push(q);r[q]=0;q=(q+11)%12} if(g&&cote(r,a)===0){return {p,s:e.s.slice(),j:a,chemin,pris:[],g:0,dernier:k,chelem:true}} const s=e.s.slice(); s[e.j]+=g; return {p:g?r:p,s,j:a,chemin,pris,g,dernier:k} }
export function coups(e){ const L=[]; for(let i=e.j*6;i<e.j*6+6;i++)if(e.p[i])L.push(i); if(cote(e.p,1-e.j)===0)return L.filter(i=>cote(semer(e,i).p,1-e.j)>0); return L }
// La partie s'ouvre deux coups chacun après la mise en place, quand un seul trou est bon à récolter : la règle se voit tout de suite.
// Parmi ces débuts, on garde l'un des plus réguliers : des trous qui se ressemblent, peu de graines à suivre.
export function ouverture(rng){ let choix=null, note=1e9; for(let k=0;k<700;k++){ let e=neuf(); for(let t=0;t<4&&e;t++){ const L=coups(e).filter(i=>!semer(e,i).g); if(!L.length){e=null;break} const x=semer(e,rng.un(L)); e={p:x.p,s:x.s,j:x.j} } if(!e)continue; const V=coups(e).map(i=>semer(e,i)).filter(x=>x.g); if(V.length!==1||V[0].pris.length!==1||V[0].chemin.length>7||coups({...e,j:1}).some(i=>semer({...e,j:1},i).g>3))continue;
  const p=e.p, n=p.filter(v=>!v).length*3+p.reduce((a,v)=>a+Math.abs(v-4),0)/2+Math.max(...p)+V[0].chemin.length*.6+rng()*3; if(n<note){note=n;choix=e} } return choix||neuf() }
export const finie=e=>e.s[0]>24||e.s[1]>24||!coups(e).length;
// Les dernières graines peuvent se courir après sans fin. On s'arrête à la troisième fois que revient la même position, ou après un moment sans récolte (d'autant plus court qu'il reste peu de graines) ; chacun garde alors les siennes.
export function enRond(e,vide,vues){ const cle=e.p.join()+'/'+e.j, reste=48-e.s[0]-e.s[1]; vues[cle]=(vues[cle]||0)+1; return vues[cle]>2||vide>=Math.min(36,4+2*reste) }
export function solder(e){ const s=[e.s[0]+cote(e.p,0),e.s[1]+cote(e.p,1)]; return {p:Array(12).fill(0),s,j:e.j} }
function evaluer(e,j){ let v=(e.s[j]-e.s[1-j])*10; for(let i=0;i<12;i++){const m=Math.floor(i/6)===j?1:-1,n=e.p[i]; if(n===1||n===2)v-=m*1.500; else if(n>11)v+=m*3} return v }
function nega(e,d,a,b){ if(e.s[0]>24||e.s[1]>24)return (e.s[e.j]>24?1:-1)*(1000+d); const L=coups(e); if(!L.length){const f=solder(e).s;return (f[e.j]-f[1-e.j])*20} if(d===0)return evaluer(e,e.j); let m=-1e9; const E=L.map(i=>semer(e,i)).sort((x,y)=>y.g-x.g); for(const x of E){const v=-nega(x,d-1,-b,-a);if(v>m)m=v;if(v>a)a=v;if(a>=b)break} return m }
export function reflechir(e,force,rng){ const L=coups(e); if(L.length<2)return L[0]; const d=[1,4,8][force], bruit=[9,3,.4][force]; if(force===0&&rng.chance(.3))return rng.un(L); let m=-1e9,c=L[0]; for(const i of L){const v=-nega(semer(e,i),d-1,-1e9,1e9)+rng()*bruit;if(v>m){m=v;c=i}} return c }
