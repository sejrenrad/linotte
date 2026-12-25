import {h,vider,sprite,maj,anime,calme,ANGLAIS} from './noyau/dom.js'; import {son} from './noyau/son.js'; import {ico} from './noyau/icones.js'; import {bouton,rond,choix} from './noyau/ui.js';
import {CAHIERS,MATIERES} from './donnees/cahiers.js'; import {MOTS,saison} from './donnees/saisons.js'; import {couverture,ouvrirJeu} from './noyau/hote.js'; import {empreinte} from './noyau/alea.js';
import {ouvrirReglages} from './reglages.js'; import {ouvrirCarnet} from './carnet.js'; import {cartePromenade} from './promenade.js';
let filtre='tous';
const jour=()=>{const d=maj(new Intl.DateTimeFormat(ANGLAIS?'en-GB':'fr-FR',{weekday:'long',day:'numeric',month:'long'}).format(new Date()));return ANGLAIS?d:d.replace(/ 1 /,' 1er ')};
export function accueil(){
  const racine=h('main.accueil.defile'), et=h('div'), som=h('nav.onglets.sommaire',{'aria-label':'Rayons'});
  const dessiner=()=>{ const d=new Date(), m=MOTS[saison(d)], mot=m[empreinte(d.toDateString())%m.length];
    remplir(et); vider(racine).append(
    h('header.entete',h('div.colonne',h('div.haut',h('h1','Linotte'),rond('reglages','Réglages',ouvrirReglages)),
      h('div.date',h('span',{style:{position:'relative',display:'inline-block'}},jour(),h('u',{html:'<svg viewBox="0 0 200 9" preserveAspectRatio="none"><path d="M1 5.500C40 3.500 90 6.500 130 4.500S185 4 199 5" vector-effect="non-scaling-stroke"/></svg>'}))),
      h('p.mot',mot))),
    h('div.colonne',cartePromenade(()=>dessiner()),
      h('div',{style:{marginTop:'30px'}},choix('Afficher',[{id:'tous',nom:'Tous les cahiers'},{id:'duel',nom:'Contre un oiseau'}],filtre,v=>{filtre=v;remplir(et);anime(et,[{opacity:.2,transform:'translateY(8px)'},{opacity:1,transform:'none'}],260)}),som),et,
      carteCarnet())) };
  function remplir(z){ vider(z); vider(som); for(const [id,nom] of MATIERES){ const L=CAHIERS.filter(c=>c.matiere===id&&(filtre==='tous'||c.duel)); if(!L.length)continue; let seul=L.filter(c=>!c.large).length%2;
      const S=h('section.matiere',h('h2',nom),h('div.etagere',L.map((c,i)=>{const large=c.large||(seul&&i===L.length-1&&!L.some(x=>x.large)); const b=couverture(c,large); if(c.duel)b.append(h('span.duo',{title:'Se joue aussi contre un oiseau'},ico('duel'))); b.addEventListener('click',()=>ouvrirJeu(c.id,{cover:b})); return b}))); z.append(S); som.append(h('button',{type:'button',onclick:()=>{son.touche();racine.scrollTo({top:racine.scrollTop+S.getBoundingClientRect().top-racine.getBoundingClientRect().top-parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--haut')||0)-12,behavior:calme()?'auto':'smooth'})}},nom)) } }
  dessiner(); racine.dessiner=dessiner; return racine }
function carteCarnet(){ const b=h('button.carnet-carte',{type:'button',onclick:()=>ouvrirCarnet()},h('span.fils'),['hirondelle','mesange-bleue','loriot','bouvreuil'].map(s=>sprite(s)),h('span.txt',h('b','Le carnet d’oiseaux'),h('span','72 espèces, leurs planches, leurs voix et leurs petites histoires'))); return h('section.matiere',h('h2','À feuilleter'),b) }
