// Planche de portraits à choisir : commune à « Qui chante ? », « À qui la plume ? » et « Qui suis-je ? ».
import '../jeux/portraits.css';
import {h,sprite,svg,dit} from './dom.js'; import {ico} from './icones.js'; import {tete} from './ui.js'; import {OISEAUX,OISEAU} from '../donnees/oiseaux.js';
const TONS=['#CFE1F4','#F8E3B0','#D6EBDB','#F6D9DC','#E3DAF5','#FBDDC8'];
const rvb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)), loin=(a,b)=>Math.hypot(...rvb(a).map((v,i)=>v-rvb(b)[i]));
// Les fonds des portraits : chacun le sien, jamais celui de la page (on dirait un trou).
export const pastels=fond=>TONS.filter(t=>loin(t,fond)>22);
const rang=id=>OISEAUX.findIndex(o=>o.id===id);
// Coupe les longs noms au bon endroit quand la case est étroite.
const COUPES=['Bergeron-nette','Charbon-nière','Chardon-neret','Chevê-chette','Engou-levent','Troglo-dyte','Rouge-queue','Gorge-bleue','Hiron-delle','Créce-relle','Rossi-gnol','Étour-neau','Marti-net','Pin-gouin','Balbu-zard'].map(c=>[c.replace('-',''),c.replace('-','\u00AD')]);
export const cesure=nom=>COUPES.reduce((n,[a,b])=>n.replace(a,b),nom);
// L'oiseau mystère : le même pour tous les jeux où il faut trouver qui c'est. Il chante bec ouvert.
export const mystere=(chante=false,cls='')=>svg(`<path class="br" d="M10 101.500C34 97 70 98 112 100.500M52 88v11M63 88v11"/><path d="M98 99c2-7 8-9 13-8-1 6-6 9-13 8Z"/><path d="M3 82C16 76 26 66 32 53 40 34 53 18 72 18c15 0 25 10 25 23 0 3-.4 6-1.200 9C93 76 76 91 54 91c-9 0-17-2-23-6-9 1-19 1-28-3Z"/>${chante?'<path d="M93 27 116 17.500 95.500 41ZM95 42.500l19 1.500-20 8Z"/>':'<path d="M94 31.500 115 39 94 47Z"/>'}<circle class="bl" cx="80.500" cy="34" r="4"/><path class="bl" d="M49.800 53.500c.5-6.500 5.200-10.200 11.300-10.200 6.600 0 11.200 3.900 11.200 9.700 0 8.300-8.700 8.200-8.900 15.200h-6.800c0-9.700 8-9.500 8-14.500 0-2.200-1.500-3.600-3.900-3.600-2.500 0-4 1.500-4.300 4.300ZM56 76.500a4.100 4.100 0 1 1 8.200 0 4.100 4.100 0 0 1-8.200 0Z"/>`,'0 8 120 98','mystere '+cls);
// ids : oiseaux proposés ; images : portraits ou noms seuls ; cm : afficher la taille ; surChoix(id)
export function planche(ids,{images=true,cm=false,colonnes=2,surChoix,nom='Oiseaux',fond='#FFFFFF'}){
  const F=pastels(fond), d=rang(ids[0]), B={}, el=h('div.planche-p',{class:(images?'':'noms ')+(cm?'avec-cm':''),style:{'--c':colonnes},role:'group','aria-label':nom});
  ids.forEach((id,k)=>{const o=OISEAU[id]; B[id]=h('button.portrait-p',{type:'button','aria-label':o.nom+(cm?`, ${o.cm} centimètres`:''),onclick:()=>surChoix(id)},images&&h('span.vue-p',{style:{'--v':F[(k+(k/colonnes|0)+d)%F.length]}},sprite(id)),h('span.nom-p',cesure(o.nom)),cm&&h('small',o.cm+' cm')); el.append(B[id])});
  return {el,B,
    choisir(id){for(const k in B){B[k].classList.toggle('choisi',k===id);B[k].setAttribute('aria-pressed',k===id)}},
    barrer(id){B[id].classList.add('barre');B[id].classList.remove('choisi');B[id].disabled=true},
    // Montre la bonne réponse, celle qu'on a donnée et celle du robot.
    reveler(ok,moi,robot,r){for(const k in B){const b=B[k], bon=k===ok, vote=k===moi||!!robot&&k===r; b.disabled=true;b.classList.remove('choisi');b.classList.toggle('ok',bon);b.classList.toggle('non',vote&&!bon);b.classList.toggle('pale',!bon&&!vote); if(!bon&&!vote)continue;
      b.append(h('i.verdict-p',ico(bon?'valider':'fermer')))}
      if(robot){el.classList.add('dits-p');[[null,moi],[robot,r]].forEach(([qui,id])=>el.append(h('span.avis-p',{class:(id===ok?'juste':'faux')+(/[^ -]{10}/.test(OISEAU[id].nom)?' long-av':'')},tete(qui),h('span',h('small',qui?`${qui.court||qui.nom}${dit(' a dit')}`:'Tu as dit'),h('b',cesure(OISEAU[id].nom))),h('i.verdict-p',ico(id===ok?'valider':'fermer')))))}}};
}
// Des voisins plausibles : même milieu, taille proche, puis n'importe qui.
export function voisins(rng,id,n,{niv=3,permis=null}={}){
  const o=OISEAU[id], A=OISEAUX.filter(x=>x.id!==id&&x.niv<=niv&&(!permis||permis.includes(x.id))), dedans=new Set();
  const lots=[A.filter(x=>x.milieu===o.milieu),A.filter(x=>Math.abs(x.cm-o.cm)<=o.cm*.35),A], parts=[Math.ceil(n*.45),Math.ceil(n*.75),n];
  lots.forEach((l,i)=>{for(const x of rng.melange(l)){if(dedans.size>=parts[i])break;dedans.add(x.id)}}); return [...dedans].slice(0,n);
}
