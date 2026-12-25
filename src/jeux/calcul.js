// Moteur du « Compte est bon » : recherche en profondeur croissante, donc la solution trouvée est la plus courte.
export const OPS={'+':(a,b)=>a+b,'−':(a,b)=>a>b?a-b:b>a?b-a:null,'×':(a,b)=>a*b,'÷':(a,b)=>{const x=Math.max(a,b),y=Math.min(a,b);return y>0&&x%y===0?x/y:null}};
export function resoudre(nums,cible){
  function va(N,d){ const n=N.length; for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ const a=Math.max(N[i],N[j]),b=Math.min(N[i],N[j]); const R=[]; for(let k=0;k<n;k++)if(k!==i&&k!==j)R.push(N[k]);
      for(let o=0;o<4;o++){ let r; if(o===0)r=a+b; else if(o===1){r=a-b;if(r===0||r===b)continue} else if(o===2){if(b===1)continue;r=a*b;if(r>9999)continue} else {if(b===1||a%b)continue;r=a/b;if(r===b)continue}
        if(r===cible)return [[a,'+−×÷'[o],b,r]]; if(d>1){R.push(r);const s=va(R,d-1);R.pop();if(s){s.unshift([a,'+−×÷'[o],b,r]);return s}} } } return null }
  if(nums.includes(cible))return []; for(let d=1;d<nums.length;d++){const s=va(nums,d);if(s)return s} return null }
export function tirage(rng,niv){ const petits=[1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10], gros=[25,50,75,100]; for(;;){ let N,min,max,k;
    if(niv==='doux'){N=rng.tirer([2,3,4,5,6,7,8,9,10],4);min=11;max=99;k=rng.entier(2,3)} else if(niv==='moyen'){N=[...rng.tirer(petits.slice(2),4),rng.un([10,25,25,50])];min=50;max=399;k=rng.entier(3,4)} else {const g=rng.entier(1,2);N=[...rng.tirer(petits,6-g),...rng.tirer(gros,g)];min=101;max=999;k=rng.entier(3,5)}
    let L=rng.melange(N), v=L.pop(); for(let i=0;i<k&&L.length;i++){const b=L.pop(),o=rng.un(['+','−','×','×','+','÷']);const r=OPS[o](v,b);if(r===null||r>5000||r<=0){i--;if(!L.length)break;continue}v=r} if(v<min||v>max||N.includes(v))continue; const sol=resoudre(N,v); if(!sol||sol.length<(niv==='doux'?2:niv==='moyen'?2:3))continue; return {nums:rng.melange(N),cible:v,sol} } }
