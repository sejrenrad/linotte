// Dessine le grand chêne en deux calques (ramure, feuillage) : web/img/arbre-dos.webp et web/img/arbre-feuilles.webp
import {ouvrir} from './navigateur.mjs'; import {writeFile} from 'node:fs/promises'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const O=process.env.VERS||path.join(path.dirname(fileURLToPath(import.meta.url)),'../web/img'); const W=360,H=400;
let a=20261224; const R=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const feuille=(f,n)=>`<path d="M0 22C-3 17-9 18-9 12C-15 11-14 4-10 2C-16-1-14-9-8-9C-11-15-5-20 0-24C5-20 11-15 8-9C14-9 16-1 10 2C14 4 15 11 9 12C9 18 3 17 0 22Z" fill="${f}"/><path d="M0 28L0-14M0 10L-6 6M0 10L6 6M0 0L-7-4M0 0L7-4" fill="none" stroke="${n}" stroke-width="1.400" stroke-linecap="round"/>`;
const gland=`<path d="M-6 0C-6 9-2 13 0 15C2 13 6 9 6 0Z" fill="#E9B94E"/><path d="M-8 1C-8-6 8-6 8 1Z" fill="#8A5A2B"/>`;
const L=[[180,120,150,96],[92,150,82,74],[270,148,82,76],[136,78,86,58],[228,80,88,60],[180,190,132,54]];
const dedans=(x,y,m=1)=>L.some(([cx,cy,rx,ry])=>((x-cx)/(rx*m))**2+((y-cy)/(ry*m))**2<1);
function semer(n,m,coul,smin,smax,tri,creux=0){ const o=[]; let k=0; while(o.length<n&&k++<n*60){ const x=20+R()*(W-40),y=R()*262+20; if(!dedans(x,y,m)||creux&&dedans(x,y,creux))continue; const l=Math.min(1,Math.max(0,.5+(150-y)/300+(130-x)/900+(R()-.5)*.55)); o.push({x,y,l,s:smin+R()*(smax-smin),r:R()*360}) } o.sort((p,q)=>tri?p.l-q.l:q.y-p.y); return o.map(p=>{const c=coul[Math.min(coul.length-1,Math.floor(p.l*coul.length))];return `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.r.toFixed(0)}) scale(${p.s.toFixed(2)})">${feuille(c[0],c[1])}</g>`}).join('') }
// Une branche s'amincit jusqu'à sa pointe et porte ses rameaux.
const ecorce='#6B4630', ombre='#50321F', clair='#8A6044';
function branche(P,w0,w1,rameaux=0){ // P : quatre points d'une courbe de Bézier
  const N=16,pt=t=>{const u=1-t;return [0,1].map(k=>u*u*u*P[0][k]+3*u*u*t*P[1][k]+3*u*t*t*P[2][k]+t*t*t*P[3][k])}, G=[],D=[],o=[]; let nor;
  for(let i=0;i<=N;i++){const t=i/N,[x,y]=pt(t),[a,b]=pt(Math.max(0,t-.02)),[c,d]=pt(Math.min(1,t+.02)),l=Math.hypot(c-a,d-b)||1,w=(w0+(w1-w0)*Math.pow(t,.8))/2*(1+(R()-.5)*.1);nor=[-(d-b)/l,(c-a)/l];G.push([x+nor[0]*w,y+nor[1]*w]);D.unshift([x-nor[0]*w,y-nor[1]*w]);
    if(rameaux&&i>3&&i<N&&i%Math.max(2,Math.round(N/rameaux))===0){const s2=(i/2|0)%2?1:-1,lg=(16+R()*16)*(1.15-t*.5),an=Math.atan2(d-b,c-a)+s2*(.6+R()*.4),x2=x+Math.cos(an)*lg,y2=y+Math.sin(an)*lg-4;o.push(branche([[x,y],[x+Math.cos(an)*lg*.4,y+Math.sin(an)*lg*.4],[x2-2,y2+5],[x2,y2]],Math.max(2.2,w*.95),1.1))}}
  const f=q=>q.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L');
  return o.join('')+`<path d="M${f(G)}L${f(D)}Z" fill="${ecorce}" stroke="${ecorce}" stroke-width=".8" stroke-linejoin="round"/><path d="M${f(D.slice().reverse().filter((_,i)=>i>0&&i<N-1))}" fill="none" stroke="${clair}" stroke-width="${Math.max(.7,w0*.1).toFixed(1)}" stroke-linecap="round" opacity=".55"/>` }
const tronc=[
  branche([[166,250],[140,214],[98,212],[44,196]],15,2.6,5), branche([[196,250],[222,216],[262,212],[316,194]],15,2.6,5),
  branche([[128,216],[114,182],[104,150],[74,86]],9.5,2.2,4), branche([[236,216],[250,182],[262,150],[286,86]],9.5,2.2,4),
  branche([[172,250],[160,196],[150,130],[134,62]],11,2.2,5), branche([[188,250],[200,196],[212,130],[226,58]],11,2.2,5),
  branche([[180,256],[176,196],[186,128],[178,48]],15,2.4,6),
  `<path d="M146 400C158 374 162 334 160 290C159 268 154 252 148 238C160 244 170 247 180 247C191 247 202 243 214 236C206 252 201 268 200 290C198 334 203 374 218 400C200 390 192 398 184 397C174 396 164 392 146 400Z" fill="${ecorce}"/>`,
  `<path d="M171 262C168 304 172 346 166 390M184 256C187 300 183 338 189 384M178 292C176 318 180 340 178 366M193 282C191 310 194 336 197 362" fill="none" stroke="${ombre}" stroke-width="2" stroke-linecap="round"/><path d="M164 288C166 326 162 356 156 386M176 262C177 276 175 288 177 300" fill="none" stroke="${clair}" stroke-width="1.700" stroke-linecap="round" opacity=".8"/><ellipse cx="181" cy="322" rx="6" ry="9" fill="${ombre}"/><ellipse cx="181" cy="322" rx="3" ry="5.500" fill="#2F1C11"/>`].join('');
const cad=(id,c)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="display:block"><defs><filter id="t" x="0" y="0" width="${W}" height="${H}" filterUnits="userSpaceOnUse"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="4" result="A"/><feDisplacementMap in="SourceGraphic" in2="A" scale="3.200" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2" seed="9" result="B"/><feColorMatrix in="B" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 7.700" result="g"/><feComposite in="d" in2="g" operator="in"/></filter></defs><g filter="url(#t)">${c}</g></svg>`;
// Feuillage ouvert : le bord garde ses feuilles vives ; au milieu, un fond pâle et presque uni, sur lequel les oiseaux se détachent.
const clairs=[['#A3CFB2','#93C3A4'],['#ABD5BA','#9BC9AC'],['#B4DBC2','#A4CFB3']], vifs=[['#1F5A4C','#123B33'],['#2A6E58','#184A3D'],['#3C8567','#235C4A'],['#57A07A','#2F7459'],['#7FBB92','#3F8566']];
// Quelques brins clairs au pied du tronc, un peu plus hauts de part et d'autre.
const herbe=[...Array(17)].map((_,i)=>{const x=128+i*6.6,h=7+Math.abs(i-8)*.9*(1-Math.max(0,Math.abs(i-8)-5)*.24)+R()*4;return `<path d="M${x.toFixed(1)} 399C${(x+(R()-.5)*4).toFixed(1)} ${(399-h*.5).toFixed(1)} ${(x+(R()-.5)*7).toFixed(1)} ${(399-h*.8).toFixed(1)} ${(x+(R()-.5)*11).toFixed(1)} ${(399-h).toFixed(1)}" stroke="${i%3?'#7DBB98':'#5FA384'}" stroke-width="2" fill="none" stroke-linecap="round"/>`}).join('');
const dos=cad('d',semer(380,.93,clairs,.7,1,true)+tronc+semer(210,.985,vifs,.6,.86,true,.8)+herbe);
const fe=cad('f',semer(430,.985,vifs,.66,.98,true)+[[70,120],[150,56],[246,70],[300,150],[120,196],[214,196],[190,120]].map(([x,y])=>`<g transform="translate(${x} ${y}) rotate(${(R()*50-25).toFixed(0)}) scale(.95)">${gland}</g>`).join(''));
const n=await ouvrir('about:blank',{l:W,h:H,dpr:2.2,mobile:false}); await n.cmd('Emulation.setDefaultBackgroundColorOverride',{color:{r:0,g:0,b:0,a:0}});
for(const [f,s] of [['arbre-dos',dos],['arbre-feuilles',fe]]){ await n.js(`document.body.style.margin=0;document.body.innerHTML=${JSON.stringify(s)};new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))`); const r=await n.cmd('Page.captureScreenshot',{format:'webp',quality:84}); await writeFile(path.join(O,f+'.webp'),Buffer.from(r.data,'base64')); console.log(f,Math.round(r.data.length*.75/1024)+' Ko') }
await n.fermer();
