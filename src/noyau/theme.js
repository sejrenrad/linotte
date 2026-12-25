import {reglages,surReglage} from './memoire.js'; import {barres,nuitSysteme} from './natif.js';
const mq=matchMedia('(prefers-color-scheme: dark)');
// Une page hôte peut poser data-theme="dark" ou "light" sur la racine (aperçu en ligne) : on le lit comme la préférence du système.
let hote; const R=document.documentElement, lireHote=()=>{const t=R.dataset.theme;if(t==='dark'||t==='light'){hote=t==='dark';return true}return false}; lireHote();
export const theme=()=>reglages.theme==='auto'?((nuitSysteme()??hote??mq.matches)?'nuit':'jour'):reglages.theme;
const suivi=new Set(); export const surTheme=f=>suivi.add(f);
export function appliquer(){ const t=theme(); document.documentElement.dataset.theme=t; document.querySelector('meta[name=theme-color]')?.setAttribute('content',t==='nuit'?'#1E2B27':'#F3F4FA'); barres(t==='nuit'); suivi.forEach(f=>f(t)) }
mq.addEventListener?.('change',appliquer); surReglage(k=>k==='theme'&&appliquer()); window.appliquerTheme=appliquer; new MutationObserver(()=>{if(lireHote())appliquer()}).observe(R,{attributes:true,attributeFilter:['data-theme']});
