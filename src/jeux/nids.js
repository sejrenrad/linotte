// « Au nid ! » : règles et résolution. Une position = place de chaque nid + poussins déjà bordés.
// niveau : {W,H,murs:[k],nids:[{c,f:[[dx,dy]…],x,y}],pous:[{k,c}]}  (k = y*W+x)
export const FORMES=[[[0,0]],[[0,0],[1,0]],[[0,0],[0,1]],[[0,0],[1,0],[0,1]],[[0,0],[1,0],[1,1]],[[0,0],[0,1],[1,1]],[[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0]],[[0,0],[0,1],[0,2]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[0,1],[0,2],[1,2]],[[1,0],[1,1],[0,2],[1,2]],[[1,0],[0,1],[1,1],[2,1]]];
export const debut=n=>({p:n.nids.map(q=>q.y*n.W+q.x),b:0});         // p : position (-1 = envolé), b : masque des poussins bordés
export function occupe(n,e,sauf){ const o=new Set(n.murs); n.nids.forEach((q,i)=>{if(i!==sauf&&e.p[i]>=0){const x=e.p[i]%n.W,y=Math.floor(e.p[i]/n.W);q.f.forEach(([a,b])=>o.add((y+b)*n.W+x+a))}}); n.pous.forEach((q,i)=>{if(!(e.b>>i&1)&&(sauf===undefined||q.c!==n.nids[sauf].c))o.add(q.k)}); return o }
export function tient(n,o,i,x,y){ return n.nids[i].f.every(([a,b])=>x+a>=0&&x+a<n.W&&y+b>=0&&y+b<n.H&&!o.has((y+b)*n.W+x+a)) }
export function balade(n,e,i){ const o=occupe(n,e,i), d=e.p[i], vu=new Map([[d,null]]), f=[d]; let b=e.b; while(f.length){const k=f.shift(),x=k%n.W,y=Math.floor(k/n.W);n.nids[i].f.forEach(([a,c])=>n.pous.forEach((q,j)=>{if(q.c===n.nids[i].c&&q.k===(y+c)*n.W+x+a)b|=1<<j}));for(const [a,c] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+c,q=Y*n.W+X;if(X>=0&&X<n.W&&Y>=0&&Y<n.H&&!vu.has(q)&&tient(n,o,i,X,Y)){vu.set(q,k);f.push(q)}}} return {vu,b} }
// Suite de déplacements [[nid, case d'arrivée (-1 : il s'envole)], …], [] si c'est fini, null si la recherche est trop longue.
// poids 0 : la plus courte (vérification des niveaux). poids > 0 : recherche orientée, bien plus rapide (indices en cours de partie).
export function resoudre(n,e=debut(n),max=80000,poids=0){
  const {W,H,nids,pous}=n, m=nids.length, C=W*H, B=2**(6*m), P64=nids.map((_,i)=>64**i);
  const cases=nids.map(q=>Array.from({length:C},(_,k)=>{const x=k%W,y=Math.floor(k/W),o=[];for(const [a,b] of q.f){if(x+a>=W||y+b>=H)return null;o.push((y+b)*W+x+a)}return o}));
  const duNid=pous.map(q=>nids.findIndex(z=>z.c===q.c)), masque=nids.map((_,i)=>pous.reduce((s,_,j)=>duNid[j]===i?s|1<<j:s,0)), mur=new Uint8Array(C); n.murs.forEach(k=>mur[k]=1);
  const code=(p,b)=>{let v=b*B;for(let i=0;i<m;i++)v+=(p[i]<0?63:p[i])*P64[i];return v}, but=B-1;
  const S=[code(e.p,e.b)], de=[-1], qui=[0], ou=[0], g=[0], V=new Set(S); if(S[0]%B===but)return []; const occ=new Uint8Array(C), vu=new Uint8Array(C), st=new Uint8Array(C), p=Array(m), F=[[0]];
  const reste=b=>{let r=pous.length;while(b){r--;b&=b-1}return r}; const suite=z=>{const L=[];while(de[z]>=0){L.unshift([qui[z],ou[z]]);z=de[z]}return L};
  const ajoute=(t,q,i,r,nb)=>{if(V.has(t))return false;V.add(t);const z=S.push(t)-1;de.push(q);qui.push(i);ou.push(r);g.push(g[q]+1);const f=g[z]+poids*reste(nb);(F[f]||(F[f]=[])).push(z);return t%B===but?z:0};
  for(let f=0,pris=0;pris<max;){ while(f<F.length&&(!F[f]||!F[f].length))f++; if(f>=F.length)return null; const file=F[f]; const q=poids?file.pop():(file.t=file.t||0,file[file.t++]); if(!poids&&file.t>=file.length)F[f]=null; pris++; const s=S[q], bas=s%B, b=Math.floor(s/B); for(let i=0;i<m;i++)p[i]=Math.floor(bas/P64[i])%64;
    for(let i=0;i<m;i++){ if(p[i]===63)continue; occ.set(mur); for(let j=0;j<m;j++)if(j!==i&&p[j]!==63)for(const k of cases[j][p[j]])occ[k]=1; for(let j=0;j<pous.length;j++)if(!(b>>j&1)&&duNid[j]!==i)occ[pous[j].k]=1;
      vu.fill(0); let sp=0,nb=b; st[sp++]=p[i]; vu[p[i]]=1; const K=cases[i]; while(sp){const k=st[--sp],x=k%W;for(const c of K[k])for(let j=0;j<pous.length;j++)if(pous[j].k===c&&duNid[j]===i)nb|=1<<j;for(const r of [x<W-1?k+1:-1,x?k-1:-1,k+W<C?k+W:-1,k>=W?k-W:-1]){if(r<0||vu[r]||!K[r])continue;let ok=true;for(const c of K[r])if(occ[c]){ok=false;break}if(ok){vu[r]=1;st[sp++]=r}}}
      const base=nb*B+bas-p[i]*P64[i]; if((nb&masque[i])===masque[i]){const z=ajoute(base+63*P64[i],q,i,-1,nb);if(z)return suite(z);if(poids&&z!==false&&F[f-1]&&F[f-1].length)f--}
      else for(let r=0;r<C;r++)if(vu[r]&&(r!==p[i]||nb!==b))ajoute(base+r*P64[i],q,i,r,nb) }
    if(poids){f=0} }
  return null }
export const plein=(n,b,i)=>n.pous.every((q,j)=>q.c!==n.nids[i].c||(b>>j&1));
export const lire=t=>{const [d,m,q,p]=t.split('|'),[W,H]=d.split('x').map(Number);return {W,H,murs:m?m.split(',').map(Number):[],nids:q.split(' ').map(a=>{const [c,f,k]=a.split(',').map(Number);return {c,f:FORMES[f],x:k%W,y:Math.floor(k/W),no:f}}),pous:p.split(' ').map(a=>{const [c,k]=a.split(',').map(Number);return {c,k}})}};
export const ecrire=n=>`${n.W}x${n.H}|${n.murs.join()}|${n.nids.map(q=>`${q.c},${FORMES.indexOf(q.f)},${q.y*n.W+q.x}`).join(' ')}|${n.pous.map(q=>q.c+','+q.k).join(' ')}`;
