// Othello : règles et réflexion, sans interface. Plateau n×n à plat : 0 vide, 1 soleil (toi), 2 lune (robot).
const D=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
export function neuf(n=8){ const p=Array(n*n).fill(0),m=n/2; p[(m-1)*n+m-1]=p[m*n+m]=2; p[(m-1)*n+m]=p[m*n+m-1]=1; return p }
export function prises(p,n,k,j){ if(p[k])return []; const r=k/n|0,c=k%n,o=3-j,L=[]; for(const [a,b] of D){ let y=r+a,x=c+b; const T=[]; while(y>=0&&x>=0&&y<n&&x<n&&p[y*n+x]===o){T.push(y*n+x);y+=a;x+=b} if(T.length&&y>=0&&x>=0&&y<n&&x<n&&p[y*n+x]===j)L.push(...T) } return L }
export const coups=(p,n,j)=>{const L=[];for(let k=0;k<p.length;k++)if(!p[k]&&prises(p,n,k,j).length)L.push(k);return L};
export const jouer=(p,n,k,j)=>{const q=p.slice();for(const t of prises(p,n,k,j))q[t]=j;q[k]=j;return q};
export const compte=p=>[p.filter(v=>v===1).length,p.filter(v=>v===2).length];
const P8=[120,-20,20,5,5,20,-20,120,-20,-40,-5,-5,-5,-5,-40,-20,20,-5,15,3,3,15,-5,20,5,-5,3,3,3,3,-5,5], P6=[100,-20,14,14,-20,100,-20,-40,-4,-4,-40,-20,14,-4,4,4,-4,14];
const poids=(n,k)=>{const r=k/n|0,c=k%n,y=Math.min(r,n-1-r);return n===8?P8[y*8+c]:P6[y*6+c]};
function valeur(p,n,j){ let v=0; const o=3-j; for(let k=0;k<p.length;k++)if(p[k])v+=(p[k]===j?1:-1)*poids(n,k);
  // Un coin pris rend ses voisins sûrs.
  for(const [c,vs] of [[0,[1,n,n+1]],[n-1,[n-2,2*n-1,2*n-2]],[n*(n-1),[n*(n-2),n*(n-1)+1,n*(n-2)+1]],[n*n-1,[n*n-2,n*(n-1)-1,n*(n-1)-2]]])if(p[c])for(const x of vs)if(p[x]===p[c])v+=(p[c]===j?1:-1)*(Math.abs(poids(n,x))+4);
  return v+6*(coups(p,n,j).length-coups(p,n,o).length) }
export function chercher(p,n,j,prof,a=-1e9,b=1e9,fin=false,passe=false,stop=null){ if(stop&&stop())return 0; const L=coups(p,n,j); if(!L.length){ if(passe){const [x,y]=compte(p);return (j===1?x-y:y-x)*1000} return -chercher(p,n,3-j,prof,-b,-a,fin,true,stop) } if(prof<=0&&!fin)return valeur(p,n,j); L.sort((x,y)=>poids(n,y)-poids(n,x)); for(const k of L){const v=-chercher(jouer(p,n,k,j),n,3-j,prof-1,-b,-a,fin,false,stop);if(v>a)a=v;if(a>=b)break} return a }
export function reflechir(p,n,j,force,rng=Math.random){ const L=coups(p,n,j); if(L.length<2)return L[0]; const vides=p.filter(v=>!v).length, t0=Date.now(), stop=()=>Date.now()-t0>700;
  if(force===0)return rng()<.35?L[Math.floor(rng()*L.length)]:L.map(k=>({k,v:poids(n,k)*.12+prises(p,n,k,j).length*4+rng()*9})).sort((a,b)=>b.v-a.v)[0].k;
  const fin=vides<=(force===2?9:6), prof=force===2?4:2; L.sort((x,y)=>poids(n,y)-poids(n,x)); let a=-1e9,mieux=L[0]; const R=[];
  for(const k of L){ // force 2 : élagage à la racine, une valeur coupée n'est qu'une borne et ne peut donc pas remplacer la meilleure
    const v=-chercher(jouer(p,n,k,j),n,3-j,prof-1,-1e9,force===2?-a:1e9,fin,false,stop); if(R.length&&stop())break; R.push({k,v:v+rng()*22}); if(v>a){a=v;mieux=k} }
  return force===2?mieux:R.sort((x,y)=>y.v-x.v)[0].k }
