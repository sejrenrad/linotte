import {h,vider,maj} from './noyau/dom.js'; import {bouton,buvard,remarque,surRetour} from './noyau/ui.js'; import {graine,empreinte,hasard} from './noyau/alea.js'; import {lire,ecrire} from './noyau/memoire.js';
import {CAHIER} from './donnees/cahiers.js'; import {TABLEAUX,TABLEAU,RECITATIONS,saison} from './donnees/saisons.js'; import {ouvrirJeu,papier} from './noyau/hote.js'; import {son} from './noyau/son.js'; import {ico} from './noyau/icones.js';
const cle=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
// Trois haltes tirées du jour : observer ou retenir, puis des lettres ou des nombres, puis de la logique.
export function duJour(k=cle()){ const r=graine(empreinte('promenade'+k)), s=saison(), T=TABLEAUX.filter(t=>t.s.includes(s)); return {k,etapes:[r.un(['paires','echo','chene','table','chant','plume','quisuisje']),r.un(['motlong','brume','ronde','compte','meles']),r.un(['lecon','devinettes','fil','territoires','rosace','nid','troc','canevas','migration','oeufs','mahjong','puzzle'])],tableau:r.un(T).id,recit:r.entier(0,99)} }
export function cartePromenade(refaire){
  const p=duJour(), e=lire('promenade',{}), faites=e.k===p.k?e.n:0, t=TABLEAU[p.tableau], fini=faites>=3;
  const haltes=h('ol.haltes',p.etapes.map((id,i)=>h('li',{class:i<faites?'faite':i===faites?'la':''},h('span.mini',{style:{backgroundImage:papier(id)}},i<faites&&ico('valider')),h('span',CAHIER[id].titre))));
  return h('section.promenade',h('img.vue',{src:`img/tableaux/${t.id}.webp`,alt:`${t.titre}, ${t.auteur}`,style:{objectPosition:t.c}}),
    h('div.corps',h('h2','La promenade du jour'),h('p',fini?'Tu as fait le tour. Le chemin sera différent demain.':faites?`Halte ${faites+1} sur 3 : ${CAHIER[p.etapes[faites]].titre}.`:'Trois petits jeux, une dizaine de minutes, et c’est tout pour aujourd’hui.'),haltes,
      bouton(fini?'Revoir la récitation':faites?'Reprendre le chemin':'Partir',()=>fini?arrivee(p):marcher(p,faites,refaire),fini?'clair large':'large'))) }
function marcher(p,n,refaire){ if(n>=3){arrivee(p);refaire();return}
  ouvrirJeu(p.etapes[n],{promenade:{suite:n<2?'Continuer le chemin':'Arriver'},surFin:r=>{ if(r==='suite'){ecrire('promenade',{k:p.k,n:n+1});refaire();marcher(p,n+1,refaire)}else refaire() }}) }
export function arrivee(p){ const t=TABLEAU[p.tableau], s=saison(), L=RECITATIONS.filter(r=>!r.s||r.s===s), r=L[p.recit%L.length]; son.fin();
  const e=h('section.arrivee',{role:'dialog','aria-label':'Fin de la promenade'},h('figure',h('img',{src:`img/tableaux/${t.id}.webp`,alt:'',style:{objectPosition:t.c}}),h('figcaption',h('b',t.titre),`, ${t.auteur}, ${t.an}`)),
    h('div.recit',h('div.vers',r.t.map(v=>h('p',v))),h('p.auteur',r.a)),h('div.colonne',h('p',{style:{textAlign:'center',marginBottom:'14px'}},'La promenade est finie. Bonne journée dehors.'),bouton('Rentrer',()=>fermer(),'large')));
  const lever=surRetour(()=>fermer()); const fermer=()=>{lever();e.classList.remove('la');setTimeout(()=>e.remove(),420)}; document.body.append(e); e.getBoundingClientRect(); e.classList.add('la') }
