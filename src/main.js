import './style/base.css'; import './style/ecrans.css';
import {accueil} from './accueil.js'; import {appliquer,surTheme} from './noyau/theme.js'; import {marges,pret} from './noyau/natif.js'; import {reglages} from './noyau/memoire.js'; import {bienvenue} from './reglages.js'; import {ouvrirJeu,jeuOuvert} from './noyau/hote.js'; import {charger} from './noyau/mots.js';
marges(); appliquer();
const A=accueil(); document.getElementById('app').replaceWith(A); document.documentElement.classList.add('pret');
// Les deux polices d'abord, pour que rien ne saute à l'ouverture ; jamais plus d'une seconde d'attente.
Promise.race([Promise.all(['400 18px Jost','600 18px Jost','400 24px Ecole'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,1000))]).catch(()=>{}).then(pret);
surTheme(()=>{ if(!jeuOuvert())A.dessiner() });
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'&&!jeuOuvert()){const j=new Date().toDateString();if(j!==main.jour){main.jour=j;A.dessiner()}} }); const main={jour:new Date().toDateString()};
if(!reglages.bienvenue)setTimeout(bienvenue,500);
document.addEventListener('contextmenu',e=>e.preventDefault());
(window.requestIdleCallback||(f=>setTimeout(f,1500)))(()=>setTimeout(()=>charger().catch(()=>{}),1200));   // dictionnaire préparé en silence
window.Buissonniere={ouvrirJeu,jeuOuvert,A};
