// Pont vers la coque Android (window.Natif est injecté par l'application). Dans un navigateur, repli discret.
import {reglages} from './memoire.js';
const N=()=>window.Natif;
export function vibrer(type='leger'){ if(!reglages.vibrations)return; try{ if(N()?.vibrer)N().vibrer(type); else if(navigator.vibrate&&navigator.userActivation?.hasBeenActive)navigator.vibrate(type==='net'?14:type==='non'?[10,50,10]:6) }catch{} }
export function barres(sombre){ try{N()?.barres?.(!!sombre)}catch{} }
export function eveil(oui){ try{N()?.eveil?.(!!oui)}catch{} }
export const nuitSysteme=()=>{ try{return N()?.nuit?.()}catch{} };   // indéfini dans un navigateur
export function pret(){ try{N()?.pret?.()}catch{} }
export function marges(){ try{ const m=N()?.marges?.(); if(m){const [h,b]=m.split(',').map(Number); poserMarges(h,b)} }catch{} }
export function poserMarges(h,b){ const s=document.documentElement.style; s.setProperty('--haut',(h||0)+'px'); s.setProperty('--bas',(b||0)+'px') }
window.poserMarges=poserMarges;
