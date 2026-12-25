import {h,svg,vider,ajouter,sprite,image,pause,anime,calme,dit,plusieurs} from './dom.js';
import {ico} from './icones.js'; import {son} from './son.js'; import {vibrer} from './natif.js'; import {hasard} from './alea.js';
// --- Retour système : une pile de gestionnaires, le dernier posé répond. ---
const pile=[];
export function surRetour(f){ pile.push(f); return ()=>{const i=pile.indexOf(f); if(i>=0)pile.splice(i,1)} }
export function retour(){ const f=pile[pile.length-1]; if(!f)return false; f(); return true }
window.retour=retour; addEventListener('keydown',e=>{if(e.key==='Escape')retour()});
// --- Boutons ---
export const bouton=(txt,onclick,cls='',icone)=>h('button.btn',{type:'button',class:cls,onclick:e=>{son.touche();vibrer();onclick(e)}},icone&&ico(icone),txt);
export const rond=(icone,nom,onclick)=>h('button.rond',{type:'button','aria-label':nom,onclick:e=>{son.touche();onclick(e)}},ico(icone));
export const outil=(icone,nom,onclick)=>h('button.outil',{type:'button',onclick:e=>{son.touche();vibrer();onclick(e)}},ico(icone),h('span',nom));
export function choix(nom,options,valeur,surChange,rendu,classe='adversaires'){ const g=h(rendu?'div.'+classe:'div.choix',{class:!rendu&&options.length>3?'quatre':'',role:'radiogroup','aria-label':nom}); const maj=()=>[...g.children].forEach((b,i)=>{const on=options[i].id===valeur;b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1});
  options.forEach(o=>g.append(h('button',{type:'button',role:'radio',onclick:()=>{if(valeur===o.id)return;valeur=o.id;son.touche();vibrer();maj();surChange(valeur)}},rendu?rendu(o):o.nom)));
  g.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const i=(options.findIndex(o=>o.id===valeur)+d+options.length)%options.length;g.children[i].click();g.children[i].focus()}); maj(); return g }
export function interrupteur(nom,detail,val,surChange){ const b=h('button.inter',{type:'button',role:'switch','aria-checked':!!val,onclick:()=>{val=!val;b.setAttribute('aria-checked',val);vibrer();surChange(val);son.touche()}},h('span',nom,detail&&h('small',detail)),h('i')); return b }
// --- Médaillon : la tête de l'oiseau dans un rond. tete=[x%,y%,zoom%]. Sans oiseau, c'est toi : le rouge-gorge, tourné vers son adversaire. ---
const TOI={sprite:'rougegorge',tete:[15,33,232],miroir:true};
export function tete(o,cls=''){ const {sprite:nom,tete:t=[25,22,230],miroir}=o||TOI, [x,y,z]=t; return h('span.tete',{class:(o?'':'toi ')+cls},h('img',{src:image(nom,true),alt:'',draggable:'false',style:{width:z+'%',left:(50-(miroir?100-x:x)*z/100)+'%',top:'50%',transform:`translateY(${-y}%)`+(miroir?' scaleX(-1)':'')}})) }
export const remarque=(t,ecrit=true)=>h('span.remarque',{class:(ecrit?'ecrit':'')+(t.length>19?' longue':'')},t);
export const etiquette=(t,e)=>h('span.etiquette',{style:e&&{'--e':e}},h('span',t));
// --- Buvard : feuille rose qui monte du bas ---
export function buvard({contenu,fermable=true,nom='Panneau',surFermer,couleurs}){
  const v=h('div.voile'), b=h('div.buvard.defile',{role:'dialog','aria-modal':'true','aria-label':nom,tabindex:'-1',style:couleurs||null}); let ouvert=true; const avant=document.activeElement;
  const lever=surRetour(()=>{if(fermable)fermer();else surFermer&&surFermer('retour')});
  function fermer(r){ if(!ouvert)return Promise.resolve(); ouvert=false; lever(); v.classList.remove('la'); b.classList.remove('la'); if(avant&&avant.focus&&document.contains(avant))avant.focus({preventScroll:true}); if(fermable&&surFermer)surFermer(r); return pause(calme()?0:300).then(()=>{v.remove();b.remove()}) }
  if(fermable){ v.addEventListener('click',()=>fermer()); let y0=null; b.addEventListener('pointerdown',e=>{if(b.scrollTop<=0)y0=e.clientY}); b.addEventListener('pointerup',e=>{if(y0!=null&&e.clientY-y0>90)fermer();y0=null}) }
  ajouter(b,[].concat(typeof contenu==='function'?contenu(fermer):contenu)); document.body.append(v,b); b.getBoundingClientRect(); requestAnimationFrame(()=>{v.classList.add('la');b.classList.add('la')}); setTimeout(()=>{v.classList.add('la');b.classList.add('la')},60); b.focus({preventScroll:true}); return {fermer,el:b}
}
export const annonce=(()=>{let e;return t=>{if(!e){e=h('div.cache',{'aria-live':'polite'});document.body.append(e)} e.textContent='';setTimeout(()=>e.textContent=t,30)}})();
// --- La consigne : un pictogramme, un verbe en gras (*comme ceci*), et l'avancée de la partie en petites cases. ---
// nom : ce que valent les cases, écrit à côté d'elles. « Manche » donne « Manche 1 sur 3 » ; ['mot','mots'] compte ce qui est réussi : « 2 mots sur 4 ».
// picto : nom d'icône, robot (on voit sa tête), élément à montrer tel quel (un plat, un oiseau) ou null (toi). ton : '' | 'bien' | 'non' | 'autre' (ce n'est pas à toi).
export function consigne(total=0,nom=''){
  const p=h('span.picto',{'aria-hidden':'true'}), t=h('p',{'aria-live':'polite'}), S=Array.from({length:total>1?total:0},()=>h('i')), mot=nom&&h('span.ou-suivi'), suivi=S.length?h('div.suivi',{role:'img'},S,mot):null, el=h('div.consigne',{class:suivi?'suivie':''},p,h('div',t,suivi)); let clef='', rang=1;
  // Un petit mot ne reste pas seul au bout de la première ligne (« … : il / sème une graine ») : il passe avec le suivant, si les deux lignes y suffisent.
  const ecrire=x=>{vider(t);x.split('*').forEach((m,i)=>{if(m)t.append(i%2?h('b',m):m)})}, colle=x=>x.replace(/([.:!?…,]\*|[.:!?…]|\*) (\S{1,3}) (?=\S)/g,'$1 $2\u00a0');
  el.dire=(picto,texte,ton='')=>{ const nom=picto&&picto.nodeType?picto.dataset.nom||'vue':picto&&picto.id||picto, c=nom+'|'+texte+'|'+ton; if(c===clef)return el; const bouge=clef&&clef.split('|')[0]!==String(nom); clef=c; if(bouge||!p.firstChild){vider(p).append(typeof picto==='string'?ico(picto):picto&&picto.nodeType?picto:tete(picto)); p.classList.toggle('objet',!!(picto&&picto.nodeType)); p.classList.toggle('bec',typeof picto!=='string')}
    el.dataset.ton=ton; texte=String(texte); const lie=colle(texte); ecrire(lie); if(lie!==texte)requestAnimationFrame(()=>{if(clef===c&&t.offsetHeight>parseFloat(getComputedStyle(t).lineHeight)*2.5)ecrire(texte)}); if(bouge)anime(p,[{transform:'scale(.72)'},{transform:'none'}],280); return el };
  el.avance=(k,R=[])=>{ S.forEach((e,i)=>{e.className=R[i]===true?'ok':R[i]===false?'non':i===k&&!Array.isArray(nom)?'la':i<k?'fait':''}); if(suivi){ if(k>=0)rang=Math.min(k+1,total); const n=R.filter(x=>x===true).length, d=(Array.isArray(nom)?`${n} ${nom[plusieurs(n)?1:0]}`:`${nom} ${rang}`).trim()+`${dit(' sur ')}${total}`; suivi.setAttribute('aria-label',d); if(mot)mot.textContent=d } return el };
  return el }
// Une zone qui défile le montre : un bouton rond au bas, tant qu'il reste quelque chose dessous.
export function defilant(el){ const b=h('button.voir-bas',{type:'button','aria-label':'Voir la suite',onclick:e=>{e.stopPropagation();el.scrollBy({top:Math.max(60,el.clientHeight*.7),behavior:calme()?'auto':'smooth'})}},svg('<path d="m6 9.500 6 6 6-6"/>'));
  const maj=()=>{ const reste=el.scrollHeight-el.clientHeight-el.scrollTop, y=el.clientHeight>40&&reste>(b.parentNode?6:20); if(y&&el.lastChild!==b)el.append(b); else if(!y&&b.parentNode)b.remove() }; let prevu=0; const bientot=()=>{if(!prevu)prevu=requestAnimationFrame(()=>{prevu=0;maj()})};
  el.addEventListener('scroll',bientot,{passive:true}); new MutationObserver(bientot).observe(el,{childList:true,subtree:true,characterData:true}); if(window.ResizeObserver)new ResizeObserver(bientot).observe(el); bientot() }
// L'image obtenue, sur la feuille de fin : on la touche pour la voir en grand.
const vueDe=(src,alt)=>{ if(typeof src==='string')return h('img',{src,alt,draggable:'false'}); const c=h('canvas',{role:'img','aria-label':alt}); c.width=src.width; c.height=src.height; c.getContext('2d').drawImage(src,0,0); return c };
export function toileFin(src,alt){ return h('button.toile-fin',{type:'button','aria-label':`Voir en grand : ${alt}`,onclick:()=>{son.touche();enGrand(src,alt)}},vueDe(src,''),h('span.loupe-fin',ico('loupe'))) }
function enGrand(src,alt){ let la=true; const fermer=()=>{if(!la)return;la=false;lever();anime(v,[{opacity:1},{opacity:0}],160).then(()=>v.remove())}, v=h('div.en-grand',{role:'dialog','aria-modal':'true','aria-label':alt,tabindex:'-1',onclick:fermer},vueDe(src,alt),rond('fermer','Fermer',fermer)), lever=surRetour(fermer); document.body.append(v); anime(v,[{opacity:0},{opacity:1}],200); v.focus({preventScroll:true}) }
// Un outil qui reste enclenché : un interrupteur à la place de l'icône.
export const bascule=(nom,on,f)=>{const b=h('button.outil',{type:'button',role:'switch','aria-checked':!!on,onclick:()=>{const v=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',v);son.touche();f(v)}},h('i.inter-m'),h('span',nom));return b};
// --- Marque d'un duel : toi à gauche, l'oiseau à droite, les points au milieu ---
export function marque(robot,{max=0,chiffres=false}={}){
  const peu=max>0&&max<=4, nb=!peu&&(chiffres||max>0), cote=(nom,o)=>{const m=h('div.marque'),v=h('span','0'),n=h('span.n',v,max>0&&h('small','/'+max)),G=peu&&h('span.gains-j',Array.from({length:max},()=>h('i'))),T=h('span.qui-j',tete(o)),e=h('div.joueur',T,h('div',h('b',nom),peu?G:!nb&&m),nb&&n);return {e,m,n,v,G,T,p:0}};
  const J=[cote('Toi',null),cote(robot.court||robot.nom,robot)], el=h('div.duel',J[0].e,J[1].e); let bulle,mt,propos;
  const taire=()=>{bulle&&bulle.remove();const f=el.closest('.feuillet');f&&f.classList.remove('parle')};
  // Texte agrandi, score à deux chiffres : les cartes se resserrent d'elles-mêmes, ensemble, plutôt que de couper un nom.
  const serrer=()=>{const N=['etroit-j','etroit-2'];J.forEach(({e})=>e.classList.remove(...N));for(const c of N)if(J.some(({e})=>{const b=e.querySelector('b');return b.scrollWidth>b.clientWidth}))J.forEach(({e})=>e.classList.add(c))}; if(window.ResizeObserver)new ResizeObserver(serrer).observe(el);
  const pts=(j,n,anim=true)=>{const x=J[j],long=String(n).length!==x.v.textContent.length;x.p=n;x.v.textContent=n;if(x.G)[...x.G.children].forEach((e,i)=>e.classList.toggle('la',i<n));if(long)requestAnimationFrame(serrer);if(anim)anime(x.G?x.G.children[Math.max(0,n-1)]:x.v,[{transform:'scale(1.5)'},{transform:'none'}],320); x.e.setAttribute('aria-label',`${j?robot.nom:'Toi'} : ${n}${max>0?dit(' sur ')+max:''}`)}; pts(0,0,false);pts(1,0,false);
  return {el,points:pts,plus:(j,n=1)=>pts(j,J[j].p+n),valeur:j=>J[j].p,
    // Ce que l'oiseau marmonne en réfléchissant s'efface dès que c'est à toi : la bulle ne doit pas te faire attendre.
    // tour(2) : les deux jouent en même temps, les deux cartes sont allumées.
    tour(j){J.forEach((x,i)=>x.e.classList.toggle('actif',i===j||j===2));if(j===0&&propos==='joue'){propos='';taire()}},
    // Ce que chacun joue sur le plateau (un soleil, un pion…), accroché à son portrait.
    signe(j,e){J[j].T.querySelectorAll('.signe-j').forEach(x=>x.remove());J[j].T.append(h('span.signe-j',e))},
    // La bulle s'ouvre par-dessus le titre : elle ne cache jamais ni la consigne ni le plateau.
    dire(cle,duree=2300){ propos=cle; const t=Array.isArray(robot[cle])?hasard.un(robot[cle]):cle; bulle&&bulle.remove(); clearTimeout(mt); bulle=h('div.bulle',t); el.append(bulle); const f=el.closest('.feuillet'); f&&f.classList.add('parle'); anime(bulle,[{opacity:0,transform:'translateY(6px) scale(.94)'},{opacity:1,transform:'none'}],200); const b=bulle; mt=setTimeout(()=>{anime(b,[{opacity:1},{opacity:0}],160).then(()=>{b.remove();if(b===bulle&&f)f.classList.remove('parle')})},Math.max(duree,900+t.length*48)); son.pepie(); annonce(robot.nom+' : '+t) }, taire };
}
// --- Saisie au doigt : suit un pointeur unique ---
export function glisser(el,{debut,bouge,fin}){ let id=null; el.addEventListener('pointerdown',e=>{if(id!=null||e.button>0)return; const ok=debut(e); if(ok===false)return; id=e.pointerId; try{el.setPointerCapture(id)}catch{} e.preventDefault()}); el.addEventListener('pointermove',e=>{if(e.pointerId===id)bouge(e)}); const f=e=>{if(e.pointerId!==id)return; id=null; fin(e,e.type==='pointercancel')}; el.addEventListener('pointerup',f); el.addEventListener('pointercancel',f); el.style.touchAction='none' }
export {h,svg,ico,vider,sprite,pause,anime};
