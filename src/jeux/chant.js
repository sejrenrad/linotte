import './chant.css';
import {h,anime,calme,sprite,svg} from '../noyau/dom.js'; import {ico} from '../noyau/icones.js'; import {son,calmerAmbiance} from '../noyau/son.js'; import {reglages,piocher} from '../noyau/memoire.js'; import {OISEAUX,OISEAU,VERS_GAUCHE} from '../donnees/oiseaux.js'; import {quizOiseaux,demoQuiz} from '../noyau/quizoiseaux.js'; import {voisins,mystere} from '../noyau/portraits.js'; import {charger,lireCri,taireCri,enveloppe,CRIS} from '../noyau/cris.js';
// Un chant se présente comme un message vocal : un gros bouton pour écouter, des barres qui se remplissent.
const NB=34, barres=V=>{const p=V.map((v,i)=>`M${4+i*7} ${(30-v*26).toFixed(1)}v${(v*52).toFixed(1)}`).join('');return [0,1].map(()=>{const e=svg(`<path d="${p}"/>`,`0 0 ${V.length*7+1} 60`,'');e.setAttribute('preserveAspectRatio','none');return e})};
export function partition(id,{surEtat}={}){
  const onde=h('span.onde-c',{'aria-hidden':'true'},barres(Array(NB).fill(.06))), bt=h('button.jouer-c',{type:'button','aria-label':'Écouter',onclick:()=>lecture?arreter():jouer(1)},ico('ecouter')), el=h('div.partition-c',onde,bt); let tampon=null,lecture=null,mort=false,im=0;
  const etat=()=>{bt.classList.toggle('joue',!!lecture);bt.setAttribute('aria-label',lecture?'Arrêter':'Écouter');bt.firstChild.replaceWith(lecture?h('i.carre-c'):ico('ecouter'));surEtat&&surEtat(!!lecture)}, remplir=k=>{onde.lastChild.style.clipPath=`inset(0 ${(100-100*k).toFixed(1)}% 0 0)`}; remplir(0);
  const pret=charger(id).then(t=>{ if(mort)return; tampon=t; onde.textContent=''; onde.append(...barres(enveloppe(t,NB))); remplir(0); if(!calme())anime(onde,[{transform:'scaleY(.25)'},{transform:'none'}],260) });
  function suivre(){ if(!lecture||mort)return; remplir(Math.min(1,lecture.avance())); im=requestAnimationFrame(suivre) }
  async function jouer(v=1){ try{await pret}catch{el.classList.add('muette');return false} if(mort||!tampon)return false; lecture=lireCri(tampon,{vitesse:v,surFin(){lecture=null;cancelAnimationFrame(im);if(!mort){el.classList.remove('va');remplir(0);etat()}}}); if(!lecture)return false; el.classList.add('va'); etat(); suivre(); return true }
  const arreter=()=>taireCri();
  return {el,jouer,arreter,pret,get lecture(){return lecture},ranger(){mort=true;cancelAnimationFrame(im);taireCri()}} }
const NOTES=()=>svg('<g fill="currentColor"><ellipse cx="16" cy="52" rx="8" ry="6" transform="rotate(-20 16 52)"/><ellipse cx="46" cy="46" rx="8" ry="6" transform="rotate(-20 46 46)"/><ellipse cx="92" cy="62" rx="7" ry="5.200" transform="rotate(-20 92 62)"/><ellipse cx="132" cy="40" rx="7" ry="5.200" transform="rotate(-20 132 40)"/></g><path d="M23 50V20l30-6v30M23 28l30-6M98.500 60V28c2 7 12 8 10 18M138.500 38V8c2 7 12 8 10 18" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linejoin="round" stroke-linecap="round"/>','0 0 156 74','notes-c');
const ONDE=()=>{const p=[8,16,28,20,34,14,8,22,36,26,12,18,30,16,8].map((v,i)=>`M${4+i*6} ${24-v/2}v${v}`).join('');return h('span.onde-c',...[0,1].map(()=>svg(`<path d="${p}"/>`,'0 0 92 48','')))};
export default {
  enjeu:court=>court?'Quatre chants :\nqui en reconnaît le plus gagne.':'Huit chants, les mêmes pour vous deux.\nQui en reconnaît le plus gagne.',
  resume:'Monte le son, écoute le chant et touche l’oiseau qui chante.',
  demo:d=>demoQuiz(d,{el:h('div.demo-c',h('div.voix-c',h('span.jouer-c',ico('ecouter')),ONDE()),mystere(true)),x:88,y:95,l:150,t:160,ids:['pinson','coucou','merle','huppe'],bon:1,
    async avant(e){ const o=e.querySelector('.onde-c'); o.classList.add('va'); d.anime(e.lastChild,[{transform:'none'},{transform:'rotate(-5deg)'},{transform:'none'}],{duration:420,iterations:3}); await d.anime(o.lastChild,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],{duration:1300,easing:'linear'}) },
    async apres(e){ const o=sprite('coucou',{petit:false}); o.classList.add('revele-c'); e.lastChild.replaceWith(o); await d.anime(o,[{opacity:0,transform:'scale(.8)'},{opacity:1,transform:'none'}],300) }}),
  regle:['Chaque extrait est un vrai enregistrement. Réécoute-le autant que tu veux, ou au ralenti pour les chanteurs pressés. Certains oiseaux ne chantent pas : ils tambourinent, claquent du bec ou font siffler leurs ailes.','Si le son est coupé, « Les paroles » l’écrivent tel qu’on l’entend. En solo, un chant manqué revient à la fin.'],
  niveaux:[{id:'connus',nom:'Facile',mot:'chants connus',dit:'Les chants que l’on entend le plus souvent.'},{id:'melange',nom:'Difficile',mot:'tous les chants',dit:'Tous les chants, même les plus rares.'},{id:'noms',nom:'Noms seuls',mot:'noms sans image',dit:'Tous les chants, et des réponses sans image.'}],
  jouer(ctx){
    const {rng}=ctx, T=ctx.court?4:8, noms=ctx.niveau==='noms', dispo=Object.keys(CRIS).filter(id=>!CRIS[id].grave), base=ctx.niveau==='connus'?dispo.filter(id=>OISEAU[id].niv===1):dispo; calmerAmbiance(true);
    const muet=!reglages.sons;
    const J=quizOiseaux(ctx,{images:!noms,suivant:'Chant suivant',pause:4600,question:q=>muet?['muet','Le son est coupé : *lis le chant*, puis touche l’oiseau.']:['oreille',/^(tambour|bec|ailes)$/.test(CRIS[q.id].t)?'*Écoute,* puis touche l’oiseau qui fait ce bruit.':'*Écoute,* puis touche l’oiseau qui chante.'],
      tirer:()=>piocher('chant.'+(ctx.niveau==='connus'?1:2),base.length>=T?base:dispo,T,rng).map(id=>({id,ids:rng.melange([id,...(ctx.niveau==='connus'?rng.tirer(base.filter(x=>x!==id),3):voisins(rng,id,3,{permis:dispo}))])})),
      scene(q){ const c=CRIS[q.id], mots=h('p.mots-c'), P=partition(q.id), perche=h('div.perche-c',mystere(true)), el=h('div.scene-c',P.el,h('div.bas-c',perche,mots,NOTES())); // Les longs chants doivent tenir sous la bulle : les lettres rapetissent un peu, puis l'oiseau leur laisse sa place.
        const bas=el.lastChild, tenir=()=>{ bas.classList.remove('seul-c'); mots.style.fontSize=''; if(!mots.textContent||!bas.clientHeight)return; const deborde=()=>mots.offsetHeight>bas.clientHeight||mots.scrollWidth>mots.clientWidth+1; const reduire=min=>{let t=parseFloat(getComputedStyle(mots).fontSize);while(deborde()&&t>min)mots.style.fontSize=(t-=.5)+'px'}; reduire(16); if(deborde()){mots.style.fontSize='';bas.classList.add('seul-c');reduire(14)} }; if(window.ResizeObserver)new ResizeObserver(tenir).observe(bas);
        const ecrire=()=>{if(!mots.textContent){mots.textContent=`«\u00a0${c.o}\u00a0»`.replace(/[^ ]+/g,m=>m.length<21?m.replace(/-/g,'-\u2060'):m);tenir();anime(mots,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],260)}};
        if(muet)ecrire(); P.pret.catch(()=>{P.el.classList.add('muette');ecrire()});
        return {el,ranger:P.ranger,lancer(){if(reglages.sons)ctx.apres(350,()=>{if(!P.lecture)P.jouer(1)});},indices:[{icone:'lent',nom:'Au ralenti',f:()=>P.jouer(.5)},{icone:'mots',nom:'Les paroles',f(b){ecrire();son.crayon();b.disabled=true}}],
          reveler(){ ecrire(); if(!muet)el.classList.add('vu-c'); const o=sprite(q.id,{petit:false}); // Il regarde vers sa bulle.
            o.classList.toggle('demi-tour-c',VERS_GAUCHE.has(q.id)); perche.firstChild.replaceWith(o); anime(perche,[{opacity:0,transform:'translateY(14px) scale(.9)'},{opacity:1,transform:'none'}],380) }} },
      explique:q=>CRIS[q.id].d||OISEAU[q.id].texte, proba:f=>[.45,.7,.9][f]-(noms?.08:0), fin:(p,T)=>({remarque:p>=T*.8?'Quelle oreille !':p>=T*.5?'Belle écoute !':'L’oreille se fait !'}) });
     const fin=J.fin; J.fin=()=>{fin();calmerAmbiance(false)}; return J;
  }
};
