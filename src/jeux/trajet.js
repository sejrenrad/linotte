// La migration : un trajet unique qui passe par toutes les cases (générateur et aide, sans interface).
export const voisin=(n,m,a,b)=>{const d=Math.abs(a-b);return (d===1&&(a/n|0)===(b/n|0))||d===n};
const bord=(a,b)=>a<b?a+'-'+b:b+'-'+a;
export const passe=(P,a,b)=>voisin(P.n,P.m,a,b)&&!P.murs.includes(bord(a,b));
// Chemin hamiltonien au hasard : on part d'un aller-retour régulier que l'on replie sur lui-même, des centaines de fois.
export function chemin(rng,n,m){ let p=[]; for(let y=0;y<m;y++)for(let x=0;x<n;x++)p.push(y*n+(y%2?n-1-x:x)); const V=k=>[k%n?k-1:-1,k%n<n-1?k+1:-1,k-n,k+n].filter(v=>v>=0&&v<n*m);
  for(let i=0;i<n*m*22;i++){ if(rng()<.5)p.reverse(); const e=p[p.length-1], v=rng.un(V(e).filter(x=>x!==p[p.length-2])), k=p.indexOf(v); p=[...p.slice(0,k+1),...p.slice(k+1).reverse()] } return p }
export function carte(rng,n,m,etapes,murs){ const sol=chemin(rng,n,m), T=n*m, pos=[0]; // escales : le départ, l'arrivée, et des points assez espacés entre les deux
  for(let i=1;i<etapes-1;i++){const b=i*(T-1)/(etapes-1),j=(T-1)/(etapes-1)*.36;pos.push(Math.round(b+(rng()*2-1)*j))} pos.push(T-1); const suite=new Set(sol.slice(1).map((c,i)=>bord(sol[i],c))), tous=[]; for(let k=0;k<T;k++){if(k%n<n-1)tous.push(bord(k,k+1));if(k+n<T)tous.push(bord(k,k+n))}
  return {n,m,sol,esc:pos.map(i=>sol[i]),murs:rng.tirer(tous.filter(b=>!suite.has(b)),murs)} }
// Le tracé p est-il encore correct (escales dans l'ordre) ? Et terminé ?
export const suivante=(P,p)=>P.esc.findIndex(e=>!p.includes(e));
export const fini=(P,p)=>p.length===P.n*P.m&&p[0]===P.esc[0]&&p[p.length-1]===P.esc[P.esc.length-1];
export function peutAller(P,p,c){ const d=p[p.length-1]; if(d===undefined)return c===P.esc[0]; if(p.includes(c)||!passe(P,d,c))return false; const e=P.esc.indexOf(c); return e<0||(e===suivante(P,p)&&(e<P.esc.length-1||p.length===P.n*P.m-1)) }
// Aide : prolonge le tracé si une solution existe encore (recherche bornée), sinon renvoie null.
export function terminer(P,p,budget=60000){ const T=P.n*P.m, V=k=>[k%P.n?k-1:-1,k%P.n<P.n-1?k+1:-1,k-P.n,k+P.n].filter(v=>v>=0&&v<T&&passe(P,k,v)), pris=new Uint8Array(T), q=p.slice(); let b=budget; q.forEach(k=>pris[k]=1);
  const libre=k=>V(k).filter(v=>!pris[v]).length;
  function relie(d){ const vu=new Uint8Array(T),f=[d];let n=0;while(f.length){for(const v of V(f.pop()))if(!pris[v]&&!vu[v]){vu[v]=1;n++;f.push(v)}}return n===T-q.length }
  function va(){ if(--b<0)return false; if(q.length===T)return true; const d=q[q.length-1]; if(!relie(d))return false; let C=V(d).filter(c=>peutAller(P,q,c)); C=C.map(c=>[c,libre(c)]).sort((x,y)=>x[1]-y[1]); for(const [c] of C){q.push(c);pris[c]=1;if(va())return true;q.pop();pris[c]=0} return false }
  return va()?q:(b<0?undefined:null) }
