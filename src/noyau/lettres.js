import '../jeux/lettres.css';
import {h,anime} from './dom.js'; import {reglages} from './memoire.js';
export const voyelle=l=>'aeiouy'.includes(l.toLowerCase());
export const tuile=(l,onclick)=>h('button.tuile',{type:'button','aria-label':l.toUpperCase(),onclick},l);
// Des rangées de longueur voisine : jamais une lettre seule sur la dernière ligne.
export function rangs(e){ const n=e.children.length,t=e.firstElementChild,z=e.parentNode; e.style.maxWidth=''; if(!n||!t.offsetWidth)return; const g=parseFloat(getComputedStyle(e).columnGap)||0,l=t.offsetWidth+g,c=getComputedStyle(z),place=Math.max(1,Math.floor((z.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)+g)/l)); e.style.maxWidth=Math.ceil(n/Math.ceil(n/place))*l+'px' }
// Sablier facultatif (réglage désactivé d'origine)
export function sable(ctx,secondes,fin){ if(!reglages.sablier)return null; const i=h('i'),e=h('div.sable',{role:'timer','aria-label':'Sablier'},i); const a=i.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:secondes*1000,fill:'forwards'}); const t=ctx.apres(secondes*1000,fin); e.arrete=()=>{ctx.annuler(t);a.pause()}; return e }
export const secouer=e=>{e.classList.remove('secoue');void e.offsetWidth;e.classList.add('secoue')};
