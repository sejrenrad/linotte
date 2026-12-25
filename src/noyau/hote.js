// L'hôte : ouvre un cahier, affiche sa page de garde, lance le jeu, garde la partie en cours, propose la suite.
import {h,vider,sprite,pause,anime,calme,maj,masquer,dit} from './dom.js';
import {bouton,rond,choix,tete,buvard,marque,surRetour,remarque,annonce,defilant} from './ui.js';
import {CAHIER} from '../donnees/cahiers.js'; import {SOLS} from '../donnees/sols.js'; import {OISEAU,OISEAUX,le} from '../donnees/oiseaux.js'; import {ROBOTS,LISTE_ROBOTS} from './robots.js';
import {lire,ecrire,effacer,reglages,piocher} from './memoire.js'; import {hasard} from './alea.js'; import {son} from './son.js'; import {vibrer,eveil,barres} from './natif.js'; import {theme} from './theme.js';
import {JEUX} from '../jeux/index.js'; import {guider,demonstration} from './geste.js';
export const papier=id=>`url(img/papiers/${id}.webp)`;
// Le lieu du jeu, dessiné au bas de la page (outils/decors.mjs). « À table ! » a sa nappe.
export const decor=c=>c.id==='table'?'none':`url(img/decors/${c.id}${theme()==='nuit'?'-n':''}.webp)`;
// Le paysage se tient debout entre le plateau et les boutons : sa ligne de sol est au ras des boutons, qui sont posés dessus.
// S'il n'a pas la place de se montrer, une lisière d'herbe borde les boutons ; et s'il ne reste vraiment rien, la page est unie. Jamais de morceau qui dépasse.
const CLAIR=/^(transparent|rgba\(0, 0, 0, 0\))$/, peint=(e,s)=>/^(IMG|CANVAS|BUTTON)$/.test(e.tagName)||s.backgroundImage!=='none'||s.boxShadow!=='none'||!CLAIR.test(s.backgroundColor)||[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim());
function basPeint(e){ if(e.matches('.pied,.suite,.main-g'))return 0; const s=getComputedStyle(e); if(s.display==='none'||s.visibility==='hidden'||+s.opacity<.05&&!(e.getAnimations&&e.getAnimations().length))return 0; if(e instanceof SVGElement&&e.tagName!=='svg'||!(e instanceof SVGElement)&&peint(e,s))return e.getBoundingClientRect().bottom; return Math.max(0,...[...e.children].map(basPeint)) }
function paysage(f,contenu,c,mode){ if(!f.isConnected||!contenu.isConnected)return true; const F=f.getBoundingClientRect(), H=Math.max(F.width,390)/2, g=(SOLS[c.id]||[.2])[0], P=[...contenu.children].find(e=>e.matches('.pied,.suite')), hauts=P?[...P.children].map(e=>e.getBoundingClientRect()).filter(r=>r.height>0).map(r=>r.top):[], haut=Math.min(F.bottom-12,...hauts);
  const voir=mode==='derriere'||haut-basPeint(contenu)>=56, leve=voir?Math.round(F.bottom-haut-g*H+3):-Math.round(H), pose=(k,v)=>f.style.setProperty(k,Math.round(v)+'px'); pose('--leve',leve); pose('--dessous',Math.max(0,leve)+(voir&&leve>0?1:0)); pose('--voile',Math.max(F.height-H-leve+34,mode==='derriere'?0:basPeint(contenu)-F.top+(mode==='accueil'?-4:24))); pose('--butte',haut-basPeint(contenu)>=26?F.bottom-haut+22:0); return voir }
export function couverture(c,large){ return h('button.cahier',{type:'button','aria-label':`${c.titre}. ${c.bulle}`,class:large?'large':'',style:{backgroundImage:papier(c.id),'--v':c.jour.fond}},h('span.vignette'),sprite(c.oiseau,{petit:!large}),h('span.etiquette',{style:{'--e':c.sombre?'#33414E':c.jour.ton}},h('span',c.titre))) }
const meler=(a,b,t)=>/^#/.test(b)?'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join(''):a;
// La lisière : une frange de brins d'herbe, tirée une fois pour toutes, aux deux tons du sol.
const brins=(n,g,bas,haut)=>{ let d=''; for(let i=0;i<n;i++){ const x=(i+g()*.8)/n*390, H=bas+(haut-bas)*g()*g(), l=2.6+g()*2.2, p=(g()-.5)*H*.75; for(const X of x<24?[x,x+390]:x>366?[x,x-390]:[x])d+=`M${(X-l).toFixed(1)} 31Q${(X-l*.3+p*.25).toFixed(1)} ${(31-H*.6).toFixed(1)} ${(X+p).toFixed(1)} ${(31-H).toFixed(1)}Q${(X+l*.6+p*.3).toFixed(1)} ${(31-H*.5).toFixed(1)} ${(X+l).toFixed(1)} 31Z` } return d }, suite=a=>()=>(a=(a*16807)%2147483647)/2147483647, LISIERES={};
const lisiere=(a,b)=>LISIERES[a+b]=LISIERES[a+b]||`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='390' height='30' viewBox='0 0 390 30'><path d='${brins(58,suite(7),13,29)}' fill='${a}'/><path d='${brins(74,suite(23),7,21)}' fill='${b}'/></svg>`).replace(/'/g,'%27')}")`;
export function teintes(c){ const nuit=theme()==='nuit', t=nuit?c.nuit:c.jour, sol=(SOLS[c.id]||[0,t.fond,t.fond])[nuit?2:1]; const A=meler(t.fond,sol,.42), B=meler(t.fond,sol,.72); return {'--decor':decor(c),'--sol-d':sol,'--butte-b':B,'--lisiere':lisiere(A,B),'--fond':t.fond,'--plat':t.plat,'--trait':t.trait,'--ton':t.ton,'--surton':t.surton,'--vue':c.sombre?'#CFE1F4':c.jour.fond} }
// Les feuilles ouvertes dans un cahier (règle, épreuve, fin de partie) sont faites du même papier que lui.
export function feuille(c){ const nuit=theme()==='nuit',t=nuit?c.nuit:c.jour,craie=nuit||c.sombre; return {'--buvard':t.fond,'--buvard-encre':craie?'#F4F1E8':'#2B2160','--encre2':craie?'#C3CBCF':'#524B7C','--ton':t.ton,'--surton':t.surton,'--plat':t.plat,'--trait':t.trait,'--correction':craie?'#FF9DAA':'#C2264A','--juste':craie?'#A8DDBE':'#185A3E','--faux':craie?'#FFA9B4':'#B3213F'} }
export function page({titre,surRetour:rt,droite,couleurs,sombre,bord}){
  const p=h('div.plateau'), t=h('h1',titre), b=h('header.barre',rond('retour','Retour',()=>rt()),t,droite||h('span',{style:{width:'48px'}}));
  const f=h('div.feuillet',{class:sombre?'sombre':'',style:couleurs},b,p), e=h('section.ouvert',{tabindex:'-1','aria-label':titre,style:{'--bord':bord||couleurs&&couleurs['--ton']}},f); return {e,f,b,p,t}
}
// La couverture s'approche puis s'ouvre, comme un vrai cahier.
export async function feuilleter(cover,montrer,ouvrir=true){
  if(!cover||calme()||!cover.isConnected){ montrer(); return }
  const r=cover.getBoundingClientRect(), W=innerWidth,H=innerHeight,s=Math.max(W/r.width,H/r.height)*1.020, x=W/2-(r.left+r.width/2)-(s-1)*0, y=H/2-(r.top+r.height/2);
  const c=cover.cloneNode(true); Object.assign(c.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',margin:0,zIndex:40,transformOrigin:'0 50%',willChange:'transform',transition:'none',aspectRatio:'auto',pointerEvents:'none'}); c.setAttribute('aria-hidden','true'); c.tabIndex=-1;
  const tx=W/2-r.left-r.width*s/2, P='perspective(2200px) ', loin=P+'translate(0px,0px) scale(1) rotateY(0deg)', pres=P+`translate(${tx}px,${y}px) scale(${s}) rotateY(0deg)`, ouvert=P+`translate(${tx}px,${y}px) scale(${s}) rotateY(-104deg)`;
  document.body.append(c); cover.style.visibility='hidden'; const A=(a,b,d,e)=>anime(c,[{transform:a},{transform:b}],{duration:d,easing:e,fill:'forwards'});
  if(ouvrir){ await A(loin,pres,300,'cubic-bezier(.5,0,.3,1)'); montrer(); son.page(); await A(pres,ouvert,460,'cubic-bezier(.45,.05,.3,1)') }
  else { son.page(); await A(ouvert,pres,300,'cubic-bezier(.4,0,.3,1)'); montrer(); await A(pres,loin,300,'cubic-bezier(.4,0,.2,1)') }
  cover.style.visibility=''; c.remove();
}
let encours=null; export const jeuOuvert=()=>encours;
export function ouvrirJeu(id,{cover=null,promenade=null,options=null,surFin=null}={}){
  if(encours)return; const c=CAHIER[id], J=JEUX[id]; let vie=0, minuteurs=new Set(), instance=null, demo=null, main=null;
  const pg=page({titre:c.titre,surRetour:()=>quitter(),couleurs:teintes(c),bord:theme()==='nuit'?c.nuit.trait:c.sombre?c.jour.trait:c.jour.ton,sombre:c.sombre||false,droite:rond('aide','Règle du jeu',()=>regle())});
  encours={id,pg}; pg.f.dataset.jeu=id; const lever=surRetour(()=>quitter()); const ferme=surFin||(()=>{});
  const opts={adv:c.duel?'pierrot':'seul',niveau:J.niveaux?J.debut||J.niveaux[0].id:'',...lire('options.'+id,{}),...options};
  if(c.duel_seul&&opts.adv==='seul')opts.adv='pierrot'; if(J.niveaux&&!J.niveaux.some(n=>n.id===opts.niveau))opts.niveau=J.niveaux[0].id;
  const seul=()=>!c.duel||opts.adv==='seul', montrerDemo=cadre=>demonstration(cadre,d=>J.demo(d,{duel:!seul(),robot:seul()?null:ROBOTS[opts.adv],niveau:opts.niveau})), enjeu=()=>typeof J.enjeu==='function'?J.enjeu(!!promenade,seul()?null:ROBOTS[opts.adv]):J.enjeu;
  const stop=()=>{vie++;demo&&demo();demo=null;main&&main();main=null;minuteurs.forEach(clearTimeout);minuteurs.clear();try{instance&&instance.fin&&instance.fin()}catch(e){console.error(e)}instance=null;delete window.__jeu};
  async function quitter(r){ if(!encours)return; stop(); eveil(false); lever(); const p=pg.e; encours=null; document.querySelectorAll('.accueil').forEach(a=>a.inert=false); await feuilleter(cover,()=>p.remove(),false); p.remove(); cover&&cover.isConnected&&cover.focus({preventScroll:true}); barres(theme()==='nuit'); ferme(r) }
  // La règle rejoue la démonstration, aux couleurs du cahier, puis la dit en mots.
  function regle(){ let fin=null; const cadre=J.demo&&h('div.demo.demo-r',{'aria-hidden':'true',class:c.sombre?'sombre':'',style:teintes(c)}); if(cadre)cadre.inert=true;
    buvard({couleurs:feuille(c),nom:'Règle du jeu',surFermer:()=>fin&&fin(),contenu:f=>[h('h2',c.titre),cadre,...[].concat(J.regle).map(t=>h('p',t)),h('div.suite',bouton('Compris',()=>f()))].filter(Boolean)}); if(cadre)fin=montrerDemo(cadre) }
  // La page d'accueil du jeu : l'oiseau et son titre, comme une planche et sa légende ; un tour de jeu montré ; ce qu'il faut faire, puis comment on gagne ;
  // une carte qui dit contre qui et à quel niveau, déjà réglée au plus facile ; et l'on joue. Les choix se font sur une feuille, à part.
  function garde(){ stop(); const etat=lire('partie.'+id,null); vider(pg.p); pg.t.textContent=''; masquer(pg.b.lastChild); pg.f.classList.add('en-garde'); pg.f.classList.remove('sans-decor');
    const resume=h('p.regle'), but=h('p.enjeu-g',{'aria-live':'polite'}), cadre=h('div.demo',{'aria-hidden':'true'}), rejouerDemo=()=>{if(demo&&J.demo.length>1){demo();demo=montrerDemo(cadre)}}; cadre.inert=true;
    const niv=()=>J.niveaux&&J.niveaux.find(n=>n.id===opts.niveau), carte=h('button.partie-g',{type:'button',onclick:()=>{son.touche();vibrer();choisir()}}), reglable=c.duel||J.niveaux&&J.niveaux.length>1;
    function dire(){ const r=seul()?null:ROBOTS[opts.adv], n=niv(), titre=r?`Contre ${r.nom}`:c.duel?'En solo':`Niveau ${n?n.nom.toLowerCase():dit('unique')}`, facile=n&&[dit('Facile'),dit('Moyen'),dit('Difficile')].includes(n.nom)?n.nom.toLowerCase():'', petit=[r?[dit('facile'),dit('moyen'),dit('difficile')][r.force]:c.duel&&facile,n?n.mot:r?J.effet?J.effet[r.force]:r.qui:'à ton rythme'].filter(Boolean).join(' · ');
      resume.textContent=typeof J.resume==='function'?J.resume(!seul()):J.resume; const gain=r?enjeu():J.but||''; but.textContent=gain; but.hidden=!gain; cadre.classList.toggle('avec-but',!!gain); vider(carte).append(c.duel?tete(r):jauge(n),h('span.mots-g',h('b',titre),h('small',petit)),h('span.change-p','Changer')); carte.setAttribute('aria-label',`${titre}, ${petit}. ${dit('Changer')}`) }
    function choisir(){ const liste=[...(c.duel_seul?[]:[{id:'seul',nom:'En solo'}]),...LISTE_ROBOTS.map(r=>({id:r.id,nom:r.nom,r}))], avant=opts.adv+opts.niveau;
      buvard({nom:'Ta partie',couleurs:feuille(c),surFermer:()=>{if(opts.adv+opts.niveau!==avant){rejouerDemo();boutons()}},contenu:f=>[h('h2','Ta partie'),
        c.duel&&h('fieldset.regler',h('legend','Contre qui ?'),choix('Adversaire',liste,opts.adv,v=>{opts.adv=v;dire()},o=>[tete(o.r||null),h('span',o.r&&o.r.court||o.nom),h('small',o.r?[dit('facile'),dit('moyen'),dit('difficile')][o.r.force]:'au calme')])),
        J.niveaux&&J.niveaux.length>1&&h('fieldset.regler',h('legend',J.nomNiveau||'Quel niveau ?'),choix('Niveau',J.niveaux,opts.niveau,v=>{opts.niveau=v;dire()},n=>[h('span.puce'),h('span',h('b',n.nom),h('small',n.dit))],'niveaux')),
        h('div.suite',bouton('C’est bon',()=>f(),'large'))].filter(Boolean)}) }
    const suite=h('div.suite'), boutons=()=>{ const autre=etat&&((etat.__adv||opts.adv)!==opts.adv||(etat.__niv||opts.niveau)!==opts.niveau); [...suite.querySelectorAll('.btn')].forEach(b=>b.remove()); suite.append(...!etat?[bouton('Jouer',()=>jouer(null),'large')]:autre?[bouton('Jouer cette nouvelle partie',()=>jouer(null),'large'),bouton('Reprendre l’ancienne partie',()=>jouer(etat),'nu large')]:[bouton('Reprendre la partie',()=>jouer(etat),'large'),bouton('Commencer une nouvelle partie',()=>jouer(null),'nu large')]) }; if(reglable)suite.append(carte); boutons();
    dire(); pg.p.append(h('div.garde.defile',h('div.titre-g',h('h2',{class:c.titre.length>15?'long-g':''},c.titre.replace('-','-\u2060')),sprite(c.oiseau,{petit:false})),resume,cadre,but,suite));
    if(J.demo)demo=montrerDemo(cadre); else cadre.remove();
    // Petit écran ou texte agrandi : la page se resserre plutôt que de défiler sous le bouton.
    const G=pg.p.firstChild; requestAnimationFrame(()=>{if(!G.isConnected)return;for(const n of ['serre','serre-2','serre-3'])if(G.scrollHeight>G.clientHeight+1)G.classList.add(n);pg.f.classList.toggle('sans-decor',!paysage(pg.f,G,c,'accueil'))}) }
  // La difficulté en un coup d'œil : une, deux, trois graines pleines.
  function jauge(n){ const k=J.niveaux?J.niveaux.indexOf(n):0; const t=Math.max(3,J.niveaux?J.niveaux.length:0); return h('span.jauge-g',{class:t>3?'quatre':''},Array.from({length:t},(_,i)=>h('i',{class:i<=k?'la':''}))) }
  let parleur=null;
  function jouer(etat){
    stop(); const v=vie; ecrire('options.'+id,{adv:opts.adv,niveau:opts.niveau}); if(etat){opts.adv=etat.__adv||opts.adv;opts.niveau=etat.__niv||opts.niveau}
    const robot=c.duel&&opts.adv!=='seul'?ROBOTS[opts.adv]:null, zone=h('div.jeu',{class:'jeu-'+id}); vider(pg.p); pg.p.append(zone); pg.t.textContent=c.titre; pg.f.classList.remove('en-garde','parle'); pg.f.classList.toggle('sans-decor',!!J.nu); ['--leve','--dessous','--voile','--butte'].forEach(k=>pg.f.style.removeProperty(k)); masquer(pg.b.lastChild,false); eveil(true);
    const ctx={id,zone,robot,niveau:opts.niveau,etat,rng:hasard,court:!!promenade,
      vivant:()=>v===vie, apres(ms,f){const t=setTimeout(()=>{minuteurs.delete(t);if(v===vie)f()},ms*(window.__allure||1));minuteurs.add(t);return t}, annuler(t){clearTimeout(t);minuteurs.delete(t)}, attendre:ms=>new Promise(r=>ctx.apres(ms,r)),
      sauver(e){ if(v===vie)ecrire('partie.'+id,{...e,__adv:opts.adv,__niv:opts.niveau}) }, oublier(){effacer('partie.'+id)},
      feuille:feuille(c), duel(o){ if(!robot)return null; const m=marque(robot,o), dit=m.dire, n=lire('enjeu.'+id,0); parleur=m; m.dire=(clef,t)=>{ if(clef==='debut'&&n<3){ecrire('enjeu.'+id,n+1);if(!promenade)return;clef=enjeu().replace('\n',' ')} dit(clef,t) }; return m }, garde, quitter:()=>quitter(), fin:r=>v===vie&&terminer(r),
      // À la toute première partie, une main montre le premier geste sur le plateau ; elle s'efface dès que l'on touche l'écran.
      guider(cible,glisse=false,delai=900,o={}){ let finie=false; const ranger=()=>{finie=true;main&&main();main=null}; if(lire('vu.'+id,0)||etat)return ranger;
        // Quelqu'un qui joue avant qu'elle n'arrive n'a plus besoin d'elle ; un simple appui sur la consigne ne compte pas.
        const touche=e=>{ if(!main&&!e.target.closest('button:not([disabled]),[role=button],canvas,svg,.perchu,.grille-w,.toile-cv,.roue'))return; zone.removeEventListener('pointerdown',touche,true); ecrire('vu.'+id,1); main&&main(); main=null }; zone.addEventListener('pointerdown',touche,true);
        ctx.apres(delai,()=>{ if(!main&&!finie&&!lire('vu.'+id,0))main=guider(zone,cible,glisse,o) }); return ranger } };
    if(!J.nu&&J.paysage!=='fixe'){ let attend=0, vu=null; const mesure=()=>{const voir=paysage(pg.f,zone,c,J.paysage);return voir}, poser=()=>{clearTimeout(attend);attend=setTimeout(()=>{if(v!==vie)return;const voir=mesure();if(vu===null){vu=voir;pg.f.classList.toggle('sans-decor',!vu)}},260)}; new MutationObserver(poser).observe(zone,{childList:true,subtree:true}); if(window.ResizeObserver)new ResizeObserver(poser).observe(zone); requestAnimationFrame(()=>v===vie&&mesure()) }
    try{ instance=J.jouer(ctx)||{}; window.__jeu=instance; zone.querySelectorAll('.defile,.lignes').forEach(defilant) }catch(e){ console.error(e); effacer('partie.'+id); if(etat)return jouer(null); throw e }
  }
  // r : {gagnant:0|1|null, remarque, titre, texte, oiseau, contenu}
  function terminer(r){ main&&main(); main=null; parleur&&parleur.taire(); parleur=null; effacer('partie.'+id); const robot=opts.adv!=='seul'&&c.duel?ROBOTS[opts.adv]:null; son.fin(); vibrer('net');
    const mot=r.remarque||(r.gagnant===1?'Bien joué quand même':r.gagnant===0?'Bravo !':'Joli !'), parole=robot&&r.gagnant!==undefined?hasard.un(robot[r.gagnant===0?'defaite':r.gagnant===1?'victoire':'nul']):null, o=OISEAU[r.oiseau]||OISEAU[piocher('savoir',OISEAUX.map(x=>x.id),1,hasard)[0]];
    annonce(`${mot}. ${r.titre||''}`);
    const s=buvard({nom:'Fin de la partie',couleurs:feuille(c),fermable:false,surFermer:()=>{s.fermer();quitter('fini')},contenu:f=>[h('div',remarque(mot)),r.titre&&h('h2',r.titre),r.texte&&h('p',r.texte),r.contenu,
      parole&&h('div',{style:{display:'flex',gap:'12px',alignItems:'center',marginTop:'14px'}},tete(robot),h('p',{style:{flex:1}},`« ${parole} »`)),
      r.savoir!==false&&h('div.savoir',h('small','Le savais-tu ?'),sprite(o.id),h('p',h('b',o.nom+'. '),typeof r.savoir==='string'?r.savoir:o.texte)),
      h('div.suite',promenade?[bouton(promenade.suite,()=>{f();quitter('suite')},'large'),bouton('Rester encore un peu',()=>{f();jouer(null)},'nu large')]:[bouton(r.suite||'Encore une partie',()=>{f();jouer(null)},'large'),h('div.rang',(c.duel||J.niveaux&&J.niveaux.length>1)&&bouton(J.niveaux?'Autre niveau':'Autre adversaire',()=>{f();garde()},'clair'),bouton('Retour aux jeux',()=>{f();quitter('fini')},'clair'))])]});
    pauseNature() }
  document.querySelectorAll('.accueil').forEach(a=>a.inert=true);
  feuilleter(cover,()=>{document.body.append(pg.e); pg.e.focus({preventScroll:true}); barres(theme()==='nuit'||c.sombre)},true); promenade&&!lire('partie.'+id,null)&&options?jouer(null):garde();
  encours.jouer=jouer; encours.garde=garde; encours.quitter=quitter; return encours
}
// --- Pause nature : après un bon moment de jeu, et seulement entre deux parties. ---
let temps=lire('temps',{j:0,s:0}), derniere=Date.now();
setInterval(()=>{ if(document.visibilityState==='hidden'){derniere=Date.now();return} if(encours){const j=new Date().getDate();if(temps.j!==j)temps={j,s:0};temps.s+=10;ecrire('temps',temps)} },10000);
const IDEES=['Regarde par la fenêtre pendant une minute. Combien d’oiseaux ?','Ouvre la fenêtre et compte trois bruits différents.','Repère le plus gros arbre visible de chez toi. Quelle est sa couleur, aujourd’hui ?','Va boire un verre d’eau, et regarde le ciel en passant.','Cherche un nuage qui ressemble à un animal.','Écoute : est-ce qu’un oiseau chante en ce moment ?'];
export function pauseNature(force){ if(!force&&(!reglages.pause||temps.s<25*60))return; temps.s=0; ecrire('temps',temps); setTimeout(()=>buvard({nom:'Pause nature',contenu:f=>[h('div',remarque('Et si on levait le nez ?')),h('p',hasard.un(IDEES)),h('p',{style:{color:'var(--encre2)'}},'Les cahiers restent ouverts à la même page.'),h('div.suite',bouton('Bonne idée',()=>f(),'large'))]}),force?0:900) }
