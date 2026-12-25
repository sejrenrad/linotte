// La main qui montre : sur la page de garde (une démonstration en boucle, avec les vraies pièces du jeu) et au tout premier coup d'une partie.
import {h,svg,vider,anime,calme,pause} from './dom.js';
const MAIN='<path d="M20.500 68H48v13a3 3 0 0 1-3 3H23.500a3 3 0 0 1-3-3z" style="fill:var(--ton)"/><path d="M19 41V11.500a5.500 5.500 0 0 1 11 0V30.500l1-.3a5 5 0 0 1 6.300 2.600 5 5 0 0 1 6.700 2.200 5 5 0 0 1 7.500 4.500V50c0 7-1.800 11.500-4 14.500-.8 1.100-1 2.300-1 3.500H22.500c0-2.400-1.200-4.300-3-6.300L7.800 47.200a5.200 5.200 0 0 1 8-6.600l3.200 3.500Z" fill="#FFF9F0" stroke="#2B2160" stroke-width="2.800" stroke-linejoin="round"/><path d="M30 31v8.500M37.300 33.500v7M44.200 36.500v5.500" fill="none" stroke="#2B2160" stroke-width="2.300" stroke-linecap="round"/><path d="M22.800 11.800a1.800 1.800 0 0 1 3.500 0" fill="none" stroke="#E3A6A0" stroke-width="2" stroke-linecap="round"/><path d="M20.500 72.500H48" stroke="#fff" stroke-width="2.200"/>';
const T=(x,y)=>`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
// Une main, son bout de doigt en (x,y) : va(), appuie(), leve(). bords() -> [largeur, hauteur] visibles : près du bas ou du bord droit, elle se penche pour rester entière.
export function main(bords){ const rond=h('i'), d=svg(MAIN,'0 0 60 84','dessin-g'), bras=h('span.bras-g',d), e=h('div.main-g',{'aria-hidden':'true'},rond,bras); let X=0,Y=0; e.style.opacity=0;
  const pencher=(x,y)=>{ const [W,H]=bords?bords():[1e4,1e4], bas=H-y-5, a=bas<58?Math.acos(Math.max(.16,Math.min(1,bas/58)))*180/Math.PI:W-x<27?24:0; bras.style.transform=`rotate(${(a&&W-x>76?-a:a).toFixed(0)}deg)` };
  return {el:e, ici:()=>[X,Y], cachee:()=>e.style.opacity!=='1', poser(x,y){X=x;Y=y;e.style.transform=T(x,y);bras.style.transition='none';pencher(x,y);void bras.offsetWidth;bras.style.transition=''},
    async voir(oui=true,ms=220){ if((e.style.opacity==='1')===oui)return; e.style.opacity=oui?1:0; await anime(e,[{opacity:oui?0:1},{opacity:oui?1:0}],ms) },
    async va(x,y,ms=520,easing='cubic-bezier(.45,.05,.25,1)'){ const a=T(X,Y); X=x;Y=y; e.style.transform=T(x,y); pencher(x,y); await anime(e,[{transform:a},{transform:T(x,y)}],{duration:ms,easing}) },
    async appuie(){ d.classList.add('bas'); anime(rond,[{transform:'translate(-50%,-50%) scale(.2)',opacity:.75},{transform:'translate(-50%,-50%) scale(1)',opacity:0}],{duration:480}); await pause(calme()?0:130) },
    leve(){ d.classList.remove('bas') } } }
// Au premier coup : la main refait le geste sur le vrai plateau jusqu'à ce que l'on touche l'écran. cible() -> liste d'éléments (ou de points de l'écran).
// Quand le doigt doit glisser, sa route est tracée d'avance, avec une flèche au bout, et il la repasse : même sur une image arrêtée, on voit d'où il part et où il va.
// o.dans : la pièce sous laquelle court la route (elle passe alors derrière les lettres) ; o.genre : son allure ; o.trace===false : pas de route ; o.decale : le bout du doigt, à côté de la route pour la laisser voir ;
// o.pas(k) : le plateau répond quand le doigt arrive au point k, comme en vrai (−1 : tout s'efface).
export function guider(zone,cible,glisse,o={}){ const m=main(()=>[zone.offsetWidth,zone.offsetHeight]), ou=o.dans||zone, [gx,gy]=o.decale||(glisse?[5,10]:[0,0]), trait=svg('<path class="route-g"/><path/><path/>','0 0 10 10','trace-g '+(o.genre||'')), [route,fil,pointe]=trait.children, pas=k=>{try{o.pas&&o.pas(k)}catch{}}; if(glisse&&o.trace!==false)o.dans?ou.prepend(trait):ou.append(trait); zone.append(m.el); let vif=true;
  const tracer=Z=>{ const z=zone.getBoundingClientRect(), r=ou.getBoundingClientRect(), P=Z.map(p=>[p[0]+z.left-r.left,p[1]+z.top-r.top]); trait.setAttribute('viewBox',`0 0 ${ou.offsetWidth} ${ou.offsetHeight}`); [route,fil].forEach(t=>t.setAttribute('d',P.map((p,i)=>(i?'L':'M')+p.map(v=>v.toFixed(1)).join(' ')).join(''))); const f=P[P.length-1], a=P.slice(0,-1).reverse().find(p=>Math.hypot(f[0]-p[0],f[1]-p[1])>9)||P[0]; pointe.setAttribute('d','M-12-10.500 3 0-12 10.500'); pointe.setAttribute('transform',`translate(${f[0].toFixed(1)} ${f[1].toFixed(1)}) rotate(${(Math.atan2(f[1]-a[1],f[0]-a[0])*180/Math.PI).toFixed(1)})`); const L=P.slice(1).reduce((t,p,i)=>t+Math.hypot(p[0]-P[i][0],p[1]-P[i][1]),0); fil.style.strokeDasharray=`${L} ${L+60}`; fil.style.strokeDashoffset=L; return L }, oter=()=>{pas(-1);m.el.remove();trait.remove()};
  const point=e=>{const z=zone.getBoundingClientRect(); if(Array.isArray(e))return [e[0]-z.left,e[1]-z.top]; const r=e.getBoundingClientRect(); return glisse?[r.left+r.width/2-z.left,r.top+r.height/2-z.top]:[r.left+r.width*(r.width>=50&&r.width<150?.56:.5)-z.left,r.top+r.height*(r.height>=44?.7:.5)-z.top]};
  (async()=>{ while(vif){ const g=cible(), la=()=>g.every(e=>Array.isArray(e)||e.isConnected&&e.getClientRects().length>0); if(!g||!g.length||g.some(e=>!e)||!la())break; const R=g.map(point), P=R.map(p=>[p[0]+gx,p[1]+gy]); if(calme()){if(glisse&&P.length>1){tracer(R);fil.style.strokeDashoffset=0;trait.style.opacity=1}P.forEach((_,k)=>pas(k));m.poser(...P[P.length-1]);m.voir();return}
      m.poser(P[0][0]+11,P[0][1]+15); await m.voir(); if(!vif)break; await m.va(...P[0],260); if(!vif)break; await m.appuie(); if(!glisse){await pause(140);m.leve()} let long=0, fait=0; if(glisse&&P.length>1){long=tracer(R);trait.style.opacity=1} if(!vif)break; pas(0);
      if(!la()){m.voir(false,120);continue}
      for(let k=1;k<P.length;k++){ const p=P[k]; if(!vif||!la())break; const loin=Math.hypot(p[0]-m.ici()[0],p[1]-m.ici()[1]), ms=glisse?Math.max(170,loin*5):460; if(long){const a=long-fait;fait+=loin;const b=Math.max(0,long-fait);fil.style.strokeDashoffset=b;anime(fil,[{strokeDashoffset:a},{strokeDashoffset:b}],{duration:ms,easing:'linear'})} await m.va(...p,ms,glisse?'linear':undefined); if(vif)pas(k); if(!glisse){await m.appuie();await pause(140);m.leve()} }
      if(!vif)break; await pause(glisse?700:900); m.leve(); trait.style.opacity=0; await m.voir(false); if(vif)pas(-1); await pause(600) } if(vif)oter() })();
  return ()=>{ if(!vif)return; vif=false; pas(-1); trait.style.opacity=0; m.voir(false,160).then(()=>{m.el.remove();trait.remove()}) } }
// La démonstration : une scène de 320 × 190 que le jeu remplit avec ses propres pièces, puis rejoue. scenario(d) est une petite pièce de théâtre.
const FIN={};
export function demonstration(cadre,scenario){ const W=320,H=190, s=h('div.sc'), fixe=calme(); let vif=true, posee=false, m; cadre.append(s);
  const taille=()=>s.style.setProperty('--z',Math.max(.3,Math.min((cadre.clientWidth-4)/W,(cadre.clientHeight-12)/H))||1), ro=window.ResizeObserver?new ResizeObserver(taille):null; ro&&ro.observe(cadre); taille();
  const ok=()=>{if(s.isConnected)posee=true;else if(posee)vif=false;if(!vif)throw FIN}, xy=e=>Array.isArray(e)?e:[e.cx,e.cy];
  const d={W,H,scene:s,fixe, vif:()=>vif,
    // met : pose une pièce, centrée en (x,y) ; ses propres transformations restent libres.
    met(e,x,y,l,t,ou=s){ const b=h('div.pose-d',{style:{left:x+'px',top:y+'px',width:l?l+'px':null,height:t?t+'px':null}},e); ou.append(b); e.cx=x;e.cy=y;e.pose=b; return e },
    async bouge(e,x,y,ms=420,o={}){ const b=e.pose,dx=e.cx-x,dy=e.cy-y; e.cx=x;e.cy=y; b.style.left=x+'px';b.style.top=y+'px'; await anime(b,[{transform:`translate(-50%,-50%) translate(${dx}px,${dy}px)`},{transform:'translate(-50%,-50%)'}],{duration:ms,easing:'cubic-bezier(.4,.1,.2,1)',...o}); ok() },
    async attend(ms){ await pause(fixe?0:ms); ok() },
    async anime(e,k,o){ await anime(e,k,o); ok() },
    async va(e,ms){ const [x,y]=xy(e); if(m.cachee()){m.poser(x+15,y+20);await m.voir();ok()} await m.va(x,y,ms); ok() },
    // Sur une grande image, le doigt se pose un peu en bas à droite : il ne cache pas la tête de l'oiseau.
    async tape(e,ms){ const p=e.pose,l=p?p.offsetWidth:0,t=p?p.offsetHeight:0; await d.va(l>=60&&t>=60?[e.cx+l*.16,e.cy+t*.2]:e,ms); await m.appuie(); ok(); m.leve() },
    async tire(points,ms=420,pas){ await d.va(points[0]); await m.appuie(); ok(); pas&&pas(0); for(let i=1;i<points.length;i++){await m.va(...xy(points[i]),ms,'cubic-bezier(.4,.1,.3,1)');ok();pas&&pas(i)} m.leve() },
    async cache(){ await m.voir(false); ok() } };
  // Un geste lancé sans l'attendre ne doit pas se plaindre quand la scène s'arrête.
  for(const k of ['bouge','attend','anime','va','tape','tire','cache']){const f=d[k];d[k]=(...a)=>{const p=f(...a);p.catch(()=>{});return p}}
  (async()=>{ do{ vider(s); m=main(()=>{const z=+s.style.getPropertyValue('--z')||1;return [W/2+cadre.clientWidth/z/2,H/2+cadre.clientHeight/z/2]}); s.append(m.el); await scenario(d); await d.attend(1900) }while(!fixe&&vif) })().catch(e=>{if(e!==FIN)console.error(e)});
  return ()=>{ vif=false; ro&&ro.disconnect(); s.remove() } }
