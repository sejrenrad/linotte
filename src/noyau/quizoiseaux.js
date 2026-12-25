// Moteur commun aux quiz d'oiseaux : une question, une scène (plume, chant…), quatre portraits, une explication.
// J : {tirer() → [{id, ids, …}], question(q) → [picto, texte], images, scene(q) → {el, indices:[{icone, nom, f}], reveler(bon), ranger()}, explique(q), proba(q), fin(premier, T)}
import '../jeux/quizoiseaux.css';
import {h,vider,anime} from './dom.js'; import {son} from './son.js'; import {vibrer} from './natif.js'; import {bouton,outil,consigne} from './ui.js'; import {planche,pastels} from './portraits.js'; import {OISEAU,le} from '../donnees/oiseaux.js'; import {CAHIER} from '../donnees/cahiers.js';
export function quizOiseaux(ctx,J){
  const {zone,robot,rng}=ctx, s=ctx.etat||(L=>({L,T:L.length,i:0,pts:[0,0],premier:0,R:[]}))(J.tirer()), T=s.T; s.R=s.R||[];
  const M=ctx.duel({chiffres:true}), C=consigne(T,ctx.id==='plume'?'Plume':'Chant'), S=h('div.grandit.scene-o'), bas=h('div.bas-o'), pied=h('div.pied.pied-o');
  zone.append(...[M&&M.el,C,S,bas,pied].filter(Boolean)); if(M){M.points(0,s.pts[0],false);M.points(1,s.pts[1],false)}
  let q,P,V,fait=false;
  function question(anim){ if(V&&V.ranger)V.ranger(); if(s.i>=s.L.length)return terminer(); q=s.L[s.i]; fait=false; bas.className='bas-o'; const [picto,texte]=J.question(q,s.i>=T); C.dire(picto,(s.i<T?'':'On y revient. ')+texte); C.avance(s.i,s.R);
    V=J.scene(q); vider(S).append(V.el); P=planche(q.ids,{images:J.images,surChoix:repondre,nom:'Quel oiseau ?',fond:CAHIER[ctx.id].jour.fond}); vider(bas).append(P.el); if(anim){anime(S.firstChild,[{opacity:0,transform:'translateX(20px)'},{opacity:1,transform:'none'}],280);anime(P.el,[{opacity:0},{opacity:1}],280)}
    vider(pied).append(h('div.outils',V.indices.map(x=>{const b=outil(x.icone,x.nom,()=>x.f(b,t=>C.dire('indice',t)));return b}))); V.pose&&V.pose(); M&&M.tour(null); ctx.sauver(s); V.lancer&&V.lancer(!!anim) }
  async function repondre(id){ if(fait)return; fait=true; const bon=id===q.id; let r=null; vibrer(bon?'net':'non'); P.choisir(id);
    if(M){ r=rng.chance(J.proba(robot.force,q))?q.id:rng.un(q.ids.filter(x=>x!==q.id)); bas.classList.add('attend'); M.tour(1); C.dire(robot,`${robot.nom} choisit aussi…`,'autre'); await ctx.attendre(700); bas.classList.remove('attend'); M.tour(null) }
    P.reveler(q.id,id,robot,r); bas.classList.add('revelee'); bon?son.juste():son.note('la4'); V.reveler(bon); const o=OISEAU[q.id]; if(s.i<T)s.R[s.i]=bon; bon?C.dire('valider',`*Juste !* C’est ${le(o)}.`,'bien'):C.dire('fermer',`*Eh non,* c’était ${le(o)}.`,'non'); C.avance(-1,s.R); bas.append(h('p.dit-p',{'aria-live':'polite'},h('b',o.complet+'. '),J.explique(q)));
    if(M){ if(bon){s.pts[0]++;M.points(0,s.pts[0])} if(r===q.id){s.pts[1]++;M.points(1,s.pts[1])} if(rng.chance(.4))M.dire(bon?r===q.id?'aussi':'bravo':r===q.id?'gagne':'rate') } else if(!bon)s.L.push({...q,ids:rng.melange(q.ids),encore:true});
    if(bon&&!q.encore)s.premier++; s.i++; ctx.sauver(s); vider(pied).append(bouton(s.i>=s.L.length?'Voir le résultat':J.suivant||'Question suivante',()=>question(true),'large')) }
  function terminer(){ const [x,y]=s.pts,o=s.L[s.L.length-1].id; if(M)ctx.fin({gagnant:x>y?0:x<y?1:null,titre:`${x} à ${y}`,oiseau:o}); else ctx.fin({...J.fin(s.premier,T),titre:`${s.premier} sur ${T} du premier coup`,oiseau:o}) }
  if(M&&!ctx.etat)ctx.apres(500,()=>M.dire('debut')); question(false);
  // Le premier geste : la main passe sur les quatre oiseaux, une fois la question lue ou écoutée. Le nom reste visible.
  ctx.guider(()=>P&&!fait?q.ids.map(id=>{const r=P.B[id].getBoundingClientRect();return [r.left+r.width*.6,r.top+r.height*(P.B[id].querySelector('.vue-p')?.36:.5)]}):null,false,J.pause||2600);
  return {s,get q(){return q},get V(){return V},fin(){V&&V.ranger&&V.ranger()},jouerBien(){ const b=pied.querySelector('.btn.large'); if(b){b.click();return true} if(fait)return false; P.B[q.id].click(); return true }};
}
// La démonstration commune : une scène à gauche, quatre portraits à droite, le doigt touche le bon.
export async function demoQuiz(d,{el,x,y,l,t,ids,bon,avant,apres,fond='#CADAF1'}){ const F=pastels(fond), e=d.met(el,x,y,l,t), K=ids.map((id,i)=>d.met(h('span.mini-p',{style:{'--v':F[(i+(i>>1))%F.length]}},h('img.oiseau',{src:`img/oiseaux/${id}-s.webp`,alt:'',draggable:'false'})),213+(i%2)*66,60+(i/2|0)*70,60,64));
  await d.attend(500); avant&&await avant(e); await d.attend(500); await d.tape([215+(bon%2)*66,58+(bon/2|0)*70],620); K[bon].classList.add('ok'); d.anime(K[bon],[{transform:'none'},{transform:'scale(1.14)'},{transform:'none'}],420); await d.cache(); apres&&await apres(e) }
