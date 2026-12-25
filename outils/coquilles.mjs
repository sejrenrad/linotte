// Dessine les œufs du « Compte est bon », tirés avec le grain des autres images : web/img/compte/oeuf-0…5.webp et oeuf-or.webp.
// La forme épouse exactement l'arrondi de .oeuf (50 % / 60 % 60 % 40 % 40 %) ; le milieu reste nu, pour le nombre.
// Nécessite un Chromium ouvert avec --remote-debugging-port=9333.   node outils/coquilles.mjs
import {ouvrir} from './navigateur.mjs'; import {writeFile,mkdir} from 'node:fs/promises'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const O=process.env.VERS||path.join(path.dirname(fileURLToPath(import.meta.url)),'../web/img/compte'), W=100, H=118, n1=x=>x.toFixed(1);
const FORME='M0 70.800A50 70.800 0 0 1 100 70.800A50 47.200 0 0 1 0 70.800Z';
const des=s=>()=>(s=s*16807%2147483647)/2147483647;
const dedans=(x,y,m=0)=>{const ry=y<70.8?70.8:47.2;return ((x-50)/(50-m))**2+((y-70.8)/(ry-m))**2<1}, nombre=(x,y,m=1)=>((x-50)/(33*m))**2+((y-64)/(23*m))**2<1;
// Une tache de coquille : jamais ronde, un peu étirée, le bord irrégulier.
const tache=(r,x,y,t)=>{const k=7,a0=r()*6.28,e=.62+r()*.38,rot=r()*6.28,P=Array.from({length:k},(_,i)=>{const a=a0+i/k*6.283,q=t*(.72+r()*.5),u=Math.cos(a)*q,v=Math.sin(a)*q*e;return [x+u*Math.cos(rot)-v*Math.sin(rot),y+u*Math.sin(rot)+v*Math.cos(rot)]});const m=(p,q)=>`${n1((p[0]+q[0])/2)} ${n1((p[1]+q[1])/2)}`;return `M${m(P[k-1],P[0])}`+P.map((p,i)=>`Q${n1(p[0])} ${n1(p[1])} ${m(p,P[(i+1)%k])}`).join('')+'Z'};
// Les taches se serrent vers le gros bout, comme sur un vrai œuf ; quelques-unes montent.
const semis=(r,n,t0,t1,bas,marge=1)=>{let d='',k=0,j=0;while(k<n&&j++<n*80){const x=r()*100,y=r()*118,p=bas>0?((y/118)**bas):1;if(r()>p||!dedans(x,y,2.5)||nombre(x,y,marge))continue;d+=tache(r,x,y,t0+(t1-t0)*r()**2);k++}return d};
const OEUFS=[ // fond, taches pâles, taches vives : moineau, merle, grive, rouge-gorge, caille, corneille
  ['#F8EDD6',['#D9BF97',44,1.1,2.7,.7],['#8A5A2B',42,.8,2.3,1.1]],
  ['#BFE0E4',['#93BFC4',36,1.4,3.4,.6],['#8C6A4A',34,.8,2.1,1.2]],
  ['#A8D0EA',['#7FB2D6',16,1.6,3.2,.8],['#22304F',15,1.1,2.9,.3]],
  ['#F8D9CB',['#E8AE98',50,1.4,3.6,.8],['#B4553F',38,.8,2.2,1.4]],
  ['#F0DDB2',['#CBA66A',30,1.8,4.4,.6],['#5B3A20',22,1.6,4.8,.9]],
  ['#D3DEC4',['#A9B995',34,1.6,3.8,.7],['#5F6A3E',30,1,3,1]]];
const oeuf=(k)=>{ const r=des(4000+k*977), or=k==='or', [f,p,v]=or?['#F6C945',['#E0A526',34,1.3,3.2,.7],['#A9782B',30,.8,2.2,1.1]]:OEUFS[k], R=or?des(91):r;
  return `<g clip-path="url(#c)"><path d="${FORME}" fill="${f}"/><path d="${semis(R,p[1],p[2],p[3],p[4],.92)}" fill="${p[0]}" opacity=".8"/><path d="${semis(R,v[1],v[2],v[3],v[4],1.12)}" fill="${v[0]}" opacity=".86"/><path d="M100 0V118H0V84C10 104 30 111 50 109C78 106 93 84 91 58C90 34 78 12 64 0Z" fill="${or?'#8A4B12':'#2B2160'}" opacity=".13"/><path d="M17 58C18 37 27 20 39 11" fill="none" stroke="#fff" stroke-width="6.500" stroke-linecap="round" opacity=".72"/></g>` };
const cad=c=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block"><defs><clipPath id="c"><path d="${FORME}"/></clipPath><filter id="t" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="2" seed="4" result="A"/><feDisplacementMap in="SourceGraphic" in2="A" scale="1.200" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="9" result="B"/><feColorMatrix in="B" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 7.300" result="g"/><feComposite in="d" in2="g" operator="in"/></filter></defs><g filter="url(#t)">${c}</g></svg>`;
await mkdir(O,{recursive:true}); const n=await ouvrir('about:blank',{l:W,h:H,dpr:2.8,mobile:false}); await n.cmd('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}});
for(const k of [0,1,2,3,4,5,'or']){ await n.js(`document.body.style.margin=0;document.body.innerHTML=${JSON.stringify(cad(oeuf(k)))};new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))`); const r=await n.cmd('Page.captureScreenshot',{format:'webp',quality:84,clip:{x:0,y:0,width:W,height:H,scale:1}}); await writeFile(path.join(O,`oeuf-${k}.webp`),Buffer.from(r.data,'base64')); console.log(k,Math.round(r.data.length*.75/1024)+' Ko') }
await n.fermer();
