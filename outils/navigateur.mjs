import {inflateSync} from 'node:zlib';
// Pilote minimal de Chromium (protocole DevTools) pour les vérifications visuelles et les parties automatiques.
import {writeFile,mkdir} from 'node:fs/promises'; import path from 'node:path';
const PORT=process.env.CDP||9333;
export const pause=ms=>new Promise(r=>setTimeout(r,ms));
// Chaque ouverture a son propre profil : deux vérifications menées de front ne partagent pas leurs parties enregistrées.
async function ongletIsole(){ const v=await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json(), ws=new WebSocket(v.webSocketDebuggerUrl); await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j}); let n=0; const att=new Map(); ws.onmessage=e=>{const m=JSON.parse(e.data),a=att.get(m.id);if(a){att.delete(m.id);m.error?a.j(new Error(m.error.message)):a.r(m.result)}};
  const cmd=(method,params={})=>new Promise((r,j)=>{att.set(++n,{r,j});ws.send(JSON.stringify({id:n,method,params}))}); const {browserContextId}=await cmd('Target.createBrowserContext',{disposeOnDetach:true}), {targetId}=await cmd('Target.createTarget',{url:'about:blank',browserContextId});
  return {webSocketDebuggerUrl:`ws://127.0.0.1:${PORT}/devtools/page/${targetId}`,fermer:async()=>{await cmd('Target.disposeBrowserContext',{browserContextId}).catch(()=>{});ws.close()}} }
export async function ouvrir(url,{l=393,h=852,dpr=2,sombre=false,mobile=true,avant='',reduit=false}={}){
  const cible=await ongletIsole().catch(async()=>{const c=await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`,{method:'PUT'})).json();return {...c,fermer:()=>fetch(`http://127.0.0.1:${PORT}/json/close/${c.id}`).catch(()=>{})}});
  const ws=new WebSocket(cible.webSocketDebuggerUrl); await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
  let id=0; const att=new Map(), erreurs=[], journaux=[]; let charge;
  ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.id){const a=att.get(m.id);att.delete(m.id); m.error?a.j(new Error(m.error.message)):a.r(m.result);return}
    if(m.method==='Runtime.exceptionThrown'){const d=m.params.exceptionDetails; erreurs.push((d.exception?.description||d.text)+' @'+(d.url||'')+':'+d.lineNumber)}
    if(m.method==='Runtime.consoleAPICalled'){const t=m.params.args.map(a=>a.value??a.description).join(' '); journaux.push(m.params.type+': '+t); if(m.params.type==='error')erreurs.push('console: '+t)}
    if(m.method==='Log.entryAdded'&&m.params.entry.level==='error')erreurs.push('log: '+m.params.entry.text+' '+(m.params.entry.url||''));
    if(m.method==='Page.loadEventFired')charge?.()};
  const cmd=(method,params={})=>new Promise((r,j)=>{att.set(++id,{r,j});ws.send(JSON.stringify({id,method,params}))});
  await Promise.all([cmd('Page.enable'),cmd('Runtime.enable'),cmd('Log.enable'),cmd('Emulation.setDeviceMetricsOverride',{width:l,height:h,deviceScaleFactor:dpr,mobile}),cmd('Emulation.setTouchEmulationEnabled',{enabled:mobile}),
    cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:sombre?'dark':'light'},{name:'prefers-reduced-motion',value:reduit?'reduce':'no-preference'}]})]);
  if(avant)await cmd('Page.addScriptToEvaluateOnNewDocument',{source:avant});
  const aller=async u=>{const p=new Promise(r=>charge=r); await cmd('Page.navigate',{url:u}); await Promise.race([p,pause(8000)])};
  await aller(url);
  const js=async(expr)=>{const r=await cmd('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true}); if(r.exceptionDetails)throw new Error((r.exceptionDetails.exception?.description||r.exceptionDetails.text)+'\n  dans: '+expr.slice(0,200)); return r.result.value};
  const attendre=async(expr,ms=6000)=>{const t=Date.now(); while(Date.now()-t<ms){if(await js(`!!(${expr})`))return true; await pause(60)} throw new Error('délai dépassé : '+expr)};
  const photo=async(f,o={})=>{await mkdir(path.dirname(f),{recursive:true}); const r=await cmd('Page.captureScreenshot',{format:'png',...o}); await writeFile(f,Buffer.from(r.data,'base64')); return f};
  const toucher=async(x,y)=>{await cmd('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]}); await cmd('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})};
  const glisser=async(pts,ms=12)=>{await cmd('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:pts[0][0],y:pts[0][1]}]}); for(const [x,y] of pts.slice(1)){await cmd('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y}]}); await pause(ms)} await cmd('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})};
  const centre=async sel=>js(`(()=>{const e=${sel.startsWith('(')?sel:`document.querySelector(${JSON.stringify(sel)})`}; if(!e)return null; e.scrollIntoView({block:'nearest'}); const r=e.getBoundingClientRect(); return [r.x+r.width/2,r.y+r.height/2]})()`);
  const tap=async sel=>{const c=await centre(sel); if(!c)throw new Error('introuvable : '+sel); await toucher(...c)};
  const fermer=async()=>{ws.close(); await cible.fermer()};
  return {cmd,js,attendre,photo,toucher,glisser,tap,centre,aller,fermer,erreurs,journaux};
}
// Lit une capture PNG (8 bits, sans entrelacement) : {l,h,gris(x,y)}.
export function pixels(b){ let p=8,l,h,c,D=[]; while(p<b.length){const n=b.readUInt32BE(p),t=b.toString('latin1',p+4,p+8),d=b.subarray(p+8,p+8+n);if(t==='IHDR'){l=d.readUInt32BE(0);h=d.readUInt32BE(4);c=d[9]===6?4:3}else if(t==='IDAT')D.push(d);p+=n+12}
  const z=inflateSync(Buffer.concat(D)),L=l*c,o=Buffer.alloc(L*h); for(let y=0;y<h;y++){const f=z[y*(L+1)];for(let i=0;i<L;i++){const v=z[y*(L+1)+1+i],A=i>=c?o[y*L+i-c]:0,B=y?o[(y-1)*L+i]:0,C=i>=c&&y?o[(y-1)*L+i-c]:0;let q=0;if(f===1)q=A;else if(f===2)q=B;else if(f===3)q=(A+B)>>1;else if(f===4){const e=A+B-C,x=Math.abs(e-A),w=Math.abs(e-B),u=Math.abs(e-C);q=x<=w&&x<=u?A:w<=u?B:C}o[y*L+i]=v+q}}
  return {l,h,gris:(x,y)=>{const i=(y*l+x)*c;return (o[i]*3+o[i+1]*6+o[i+2])/10}} }
