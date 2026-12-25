// Petits outils DOM.  h('button.btn', {onclick, 'aria-label':…}, enfants…)
export function h(sel, props, ...enfants){
  const m=/^([a-z0-9-]*)(.*)$/i.exec(sel), e=document.createElement(m[1]||'div');
  for(const p of m[2].match(/[.#][^.#]+/g)||[]) p[0]==='.'?e.classList.add(p.slice(1)):e.id=p.slice(1);
  if(props!=null && (typeof props!=='object'||props.nodeType||Array.isArray(props))){enfants.unshift(props);props=null}
  if(props) for(const k in props){ const v=props[k]; if(v==null)continue; if(k.startsWith('aria-')){e.setAttribute(k,String(v));continue} if(v===false)continue;
    if(k==='style'&&typeof v==='object'){for(const s in v) s.startsWith('--')?e.style.setProperty(s,v[s]):e.style[s]=v[s]}
    else if(k==='class') String(v).split(/\s+/).forEach(c=>c&&e.classList.add(c));
    else if(k==='html') e.innerHTML=v;
    else if(k.startsWith('on')) e.addEventListener(k.slice(2),v);
    else if(k==='data') Object.assign(e.dataset,v);
    else e.setAttribute(k,v===true?'':v) }
  ajouter(e,enfants); return e;
}
export function ajouter(e,enfants){ for(const c of enfants){ if(c==null||c===false)continue; Array.isArray(c)?ajouter(e,c):e.append(c.nodeType?c:document.createTextNode(c)) } return e }
export const vider=e=>{e.textContent='';return e};
// Masque sans démonter ni replier : l'opacité garde les icônes peintes, là où « visibility » en perdait parfois.
export const masquer=(e,oui=true)=>{e.classList.toggle('masque',oui);e.inert=oui;if(oui)e.setAttribute('aria-hidden','true');else e.removeAttribute('aria-hidden')};
export const remplacer=(e,...enfants)=>ajouter(vider(e),enfants);
export function svg(contenu,vb='0 0 24 24',cls='ico'){ const d=document.createElement('div'); d.innerHTML=`<svg class="${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${contenu}</svg>`; return d.firstChild }
export const pause=ms=>new Promise(r=>setTimeout(r,ms*(window.__allure||1)));
export const calme=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('calme');
export const image=(slug,petit)=>`img/oiseaux/${slug}${petit?'-s':''}.webp`;
export function sprite(slug,{petit=true,alt='',cls=''}={}){ return h('img.oiseau',{src:image(slug,petit),alt,class:cls,draggable:'false',decoding:'async'}) }
export const borner=(v,a,b)=>Math.max(a,Math.min(b,v));
export const maj=s=>s.charAt(0).toUpperCase()+s.slice(1);
export const sansAccent=s=>s.replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/Œ/g,'OE').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
// Marque un petit mot affiché, pour que la version anglaise le traduise (outils/langue.mjs).
export const dit=s=>s;
// En anglais, zéro prend le pluriel.
export const ANGLAIS=typeof LANGUE!=='undefined'&&LANGUE==='en', plusieurs=n=>ANGLAIS?n!==1:n>1;
export const pluriel=(n,mot,mots)=>`${n} ${plusieurs(n)?(mots||mot+'s'):mot}`;
// Animation Web qui ne bloque jamais (même si l'onglet dort ou si l'animation est annulée).
export function anime(e,etapes,opts){ if(!e||!e.animate)return Promise.resolve(); const o=typeof opts==='number'?{duration:opts}:{...opts}; if(calme()){o.duration=Math.min(o.duration||0,1);o.delay=0}
  const a=e.animate(etapes,{easing:'cubic-bezier(.2,.7,.2,1)',fill:'none',...o}); return Promise.race([a.finished.catch(()=>{}),pause((o.duration||0)+(o.delay||0)+120)]) }
// Du doigt au dessin, et retour : un svg peut être centré dans une boîte plus grande que lui, il faut donc passer par sa propre échelle.
export const dansSvg=(S,x,y)=>{const M=S.getScreenCTM();return [(x-M.e)/M.a,(y-M.f)/M.d]}, surEcran=(S,x,y)=>{const M=S.getScreenCTM();return [M.e+x*M.a,M.f+y*M.d]};
