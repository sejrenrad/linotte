// Le marché du troc : générateur et solveur, sans interface (testé séparément).
// Un panier est un tableau de quantités ; un marchand {a:[[denrée,n]…], b:[denrée,n]} prend a et rend b.
export const peut=(p,m)=>m.a.every(([d,n])=>p[d]>=n);
export const troquer=(p,m)=>{const q=p.slice();m.a.forEach(([d,n])=>q[d]-=n);q[m.b[0]]+=m.b[1];return q};
export const rempli=(p,but)=>but.every(([d,n])=>p[d]>=n);
// Parcours en largeur depuis un panier : distance de chaque panier atteignable (au plus max paniers).
export function explorer(p,M,max=9000){ const vus=new Map([[p.join(),{p,d:0,de:null,m:-1}]]), file=[p.join()]; for(let i=0;i<file.length&&vus.size<max;i++){const x=vus.get(file[i]);M.forEach((m,k)=>{if(!peut(x.p,m))return;const q=troquer(x.p,m),c=q.join();if(q.reduce((a,b)=>a+b)>14||vus.has(c))return;vus.set(c,{p:q,d:x.d+1,de:file[i],m:k});file.push(c)})} return vus }
// Plus court chemin d'échanges vers la commande, ou null si elle n'est plus possible.
export function chemin(p,M,but){ const V=explorer(p,M); let but0=null; for(const [c,x] of V)if(rempli(x.p,but)&&(!but0||x.d<V.get(but0).d))but0=c; if(!but0)return null; const L=[]; for(let c=but0;V.get(c).de!==null;c=V.get(c).de)L.unshift(V.get(c).m); return L }
export const NIVEAUX={petit:{d:4,m:3,prof:[2,3,4]},moyen:{d:5,m:4,prof:[3,4,5]},grand:{d:6,m:5,prof:[5,6,7]}};
export function marche(rng,{d,m},prof){
  for(let t=0;t<4000;t++){
    const M=[],vu=new Set(); for(let g=0;M.length<m&&g<60;g++){ const [x,y,z]=rng.tirer([...Array(d).keys()],3), deux=rng.chance(.34), a=deux?[[x,1],[y,rng.entier(1,2)]]:[[x,rng.entier(1,3)]], b=[deux?z:y,rng.poids([1,2,3],v=>[0,5,4,1][v])]; const pris=a.reduce((n,[,k])=>n+k,0); if(b[1]>pris+1||(pris===1&&b[1]===1))continue; const c=a.map(v=>v[0]).join('+')+'>'+b[0]; if(vu.has(c))continue; vu.add(c); M.push({a,b}) }
    if(M.length<m)continue; const p=Array(d).fill(0); rng.tirer([...Array(d).keys()],2).forEach((k,i)=>p[k]=i?rng.entier(1,2):rng.entier(2,4)); const V=explorer(p,M,4000); if(V.size<prof*3||V.size>=4000)continue;
    // Commandes candidates : une ou deux denrées ; on garde celles dont le plus court chemin a la bonne longueur.
    const T=[...V.values()], C=new Map(); for(const x of T){ if(x.d>prof)continue; for(let i=0;i<d;i++)for(let n=1;n<=x.p[i];n++){ const s=[[i,n]]; note(s,x.d); for(let j=i+1;j<d;j++)for(let k=1;k<=Math.min(2,x.p[j]);k++)if(n<=2)note([[i,n],[j,k]],x.d) } }
    function note(b,dist){const c=b.join(';'),v=C.get(c);if(!v||v.d>dist)C.set(c,{b,d:dist})}
    // Rien de ce que veut le client n'est déjà dans le panier : une coche verte ne doit jamais être un piège.
    let L=[...C.values()].filter(v=>v.d===prof&&v.b.reduce((a,[,n])=>a+n,0)<=4&&v.b.every(([i])=>!p[i])); if(!L.length)continue; const but=rng.un(L).b, sol=chemin(p,M,but); if(!sol||sol.length!==prof)continue; const usage=new Set(sol); if(usage.size<Math.min(m,prof)-1&&usage.size<3)continue;
    const morts=T.filter(x=>x.d<=prof&&!chemin(x.p,M,but)).length; if(prof>2&&!morts)continue; // il faut pouvoir se tromper
    return {p,M,but,min:prof} }
  return null }
