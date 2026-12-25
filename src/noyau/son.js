// Tous les sons sont synthétisés : bois pincé, papier, graines, gazouillis. Rien de strident, rien en boucle rythmée.
import {reglages,surReglage} from './memoire.js';
let A=null,sortie,effets,ambi,bruit,dort=false,mAmb=null,vent=null;
const F={do4:261.6,re4:293.7,mi4:329.6,sol4:392,la4:440,do5:523.3,re5:587.3,mi5:659.3,sol5:784,la5:880,do6:1046.5,re6:1174.7,mi6:1318.5,sol6:1568,la6:1760};
export function reveiller(){
  if(dort)return; if(!A){ const C=window.AudioContext||window.webkitAudioContext; if(!C)return; try{A=new C({latencyHint:'interactive'})}catch{return} monter(A); }
  if(A.state==='suspended')A.resume().catch(()=>{}); ambiance();
}
function monter(c){
  const lim=c.createDynamicsCompressor(); lim.threshold.value=-14; lim.ratio.value=5; lim.release.value=.25; lim.connect(c.destination);
  sortie=c.createGain(); sortie.gain.value=.9; sortie.connect(lim);
  // petite réverbération de sous-bois
  const n=Math.floor(c.sampleRate*1.300), ir=c.createBuffer(2,n,c.sampleRate); for(let k=0;k<2;k++){const d=ir.getChannelData(k);let lp=0;for(let i=0;i<n;i++){const e=Math.pow(1-i/n,3.200);lp+=(Math.random()*2-1-lp)*(.55-.35*i/n);d[i]=lp*e}}
  const rv=c.createConvolver(); rv.buffer=ir; const g=c.createGain(); g.gain.value=.32; rv.connect(g); g.connect(sortie);
  effets=c.createGain(); effets.connect(sortie); effets.connect(rv); ambi=c.createGain(); ambi.gain.value=0; ambi.connect(sortie); ambi.connect(rv);
  const m=c.sampleRate*2; bruit=c.createBuffer(1,m,c.sampleRate); const d=bruit.getChannelData(0); let b0=0,b1=0,b2=0; for(let i=0;i<m;i++){const w=Math.random()*2-1;b0=.99765*b0+w*.099046;b1=.963*b1+w*.2965164;b2=.57*b2+w*1.0526913;d[i]=(b0+b1+b2+w*.1848)*.16}
}
export const __monterPour=c=>{A=c;monter(c)};               // pour les tests hors ligne
const pret=()=>A&&reglages.sons&&!dort;
function enveloppe(t,att,dur,vol,bus,pan){ const g=A.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+att); g.gain.exponentialRampToValueAtTime(.0001,t+dur); if(pan&&A.createStereoPanner){const p=A.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(bus)}else g.connect(bus); return g }
function osc(type,f,t,dur,g){ const o=A.createOscillator(); o.type=type; o.frequency.setValueAtTime(f,t); o.connect(g); o.start(t); o.stop(t+dur+.05); return o }
// lamelle pincée (kalimba)
export function pince(f,{dans=0,vol=.2,duree=1.100,pan=0}={}){ if(!pret())return; const t=A.currentTime+dans+.005; osc('sine',f,t,duree,enveloppe(t,.004,duree,vol,effets,pan)); osc('sine',f*2.010,t,duree*.5,enveloppe(t,.003,duree*.45,vol*.18,effets,pan)); osc('sine',f*5.430,t,.12,enveloppe(t,.002,.09,vol*.12,effets,pan)) }
function froisse({dans=0,vol=.1,duree=.12,de=2500,a=1200,q=.8,bus=effets}={}){ if(!A||dort)return; const t=A.currentTime+dans+.005,s=A.createBufferSource(); s.buffer=bruit; const f=A.createBiquadFilter(); f.type='bandpass'; f.Q.value=q; f.frequency.setValueAtTime(de,t); f.frequency.exponentialRampToValueAtTime(a,t+duree); s.connect(f); f.connect(enveloppe(t,duree*.25,duree,vol,bus)); s.start(t,Math.random()*1.500); s.stop(t+duree+.05) }
function bois(f,{dans=0,vol=.16}={}){ if(!pret())return; const t=A.currentTime+dans+.005, o=osc('sine',f*1.500,t,.09,enveloppe(t,.001,.085,vol,effets)); o.frequency.exponentialRampToValueAtTime(f,t+.02); froisse({dans,vol:vol*.9,duree:.025,de:3500,a:2500,q:.5}) }
// sifflements : liste de [début, durée, f0, f1, volume, vibrato(Hz), profondeur]
function siffle(seg,{dans=0,vol=.12,pan=0,bus=effets}={}){ if(!A||dort)return 0; const t0=A.currentTime+dans+.01; let fin=0;
  for(const [d,l,f0,f1,v=1,vh=0,vp=0] of seg){ const t=t0+d,g=A.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol*v,t+Math.min(.02,l*.3)); g.gain.setValueAtTime(vol*v,t+l*.6); g.gain.linearRampToValueAtTime(0,t+l);
    if(pan&&A.createStereoPanner){const p=A.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(bus)}else g.connect(bus);
    const o=osc('sine',f0,t,l,g); o.frequency.exponentialRampToValueAtTime(f1,t+l); if(vh){const m=A.createOscillator(),mg=A.createGain();m.frequency.value=vh;mg.gain.value=vp*f0;m.connect(mg);mg.connect(o.frequency);m.start(t);m.stop(t+l)} fin=Math.max(fin,d+l) } return fin }
// Les voix de L'écho : chacune a sa hauteur ET son geste, pour qu'on puisse jouer à l'oreille.
export const VOIX=[
 [[0,.15,523,520,1],[.19,.17,523,518,.9]],                                   // deux notes graves
 [[0,.16,587,740,1],[.16,.24,740,587,1]],                                    // une vague
 [[0,.10,988,980,.8],[.12,.10,740,735,.9],[.24,.12,988,980,.8]],             // ti-tu-ti
 [[0,.36,880,900,.8,26,.06]],                                                // un trille
 [[0,.08,1480,1320,.6],[.09,.08,1320,1180,.65],[.18,.08,1180,1050,.7],[.27,.13,1050,990,.7]], // une cascade
 [[0,.12,1175,1568,.6],[.16,.20,1568,1560,.55,9,.012]]                       // un point d'interrogation
];
export const chanter=(i,o)=>pret()?siffle(VOIX[i],{vol:.17,...o}):0;
export const son={
  touche(){ pret()&&froisse({vol:.14,duree:.03,de:3200,a:2000}) }, pose(){ bois(520,{vol:.12}) }, graine(i=0){ bois(620+i%5*55,{vol:.1}) },
  carte(){ pret()&&froisse({vol:.24,duree:.1,de:1800,a:3600,q:.7}) }, page(){ if(pret()){froisse({vol:.27,duree:.34,de:700,a:3000,q:.6});froisse({dans:.3,vol:.14,duree:.12,de:900,a:500})} },
  gomme(){ if(pret()){froisse({vol:.18,duree:.07,de:1500,a:1100});froisse({dans:.09,vol:.18,duree:.07,de:1300,a:1700})} }, crayon(){ pret()&&froisse({vol:.17,duree:.09,de:4200,a:3000,q:1.400}) },
  lettre(i=0){ pince([F.do5,F.re5,F.mi5,F.sol5,F.la5,F.do6,F.re6,F.mi6,F.sol6][i%9],{vol:.09,duree:.5}) },
  juste(){ pince(F.sol5,{vol:.15}); pince(F.do6,{dans:.1,vol:.15}) }, bien(){ [F.do5,F.mi5,F.sol5,F.do6].forEach((f,i)=>pince(f,{dans:i*.085,vol:.14,pan:i*.2-.3})) },
  faux(){ pince(F.mi4,{vol:.14,duree:.5}); pince(F.do4,{dans:.12,vol:.14,duree:.7}) }, fin(){ [F.do5,F.sol5,F.mi5,F.la5,F.do6].forEach((f,i)=>pince(f,{dans:i*.14,vol:.13,duree:1.800,pan:.4-i*.2})) },
  note:n=>pince(F[n]||n,{vol:.15}), envol(){ if(pret())for(let i=0;i<5;i++)froisse({dans:i*.07,vol:.2*(1-i*.13),duree:.05,de:900,a:500}) }, pepie(){ pret()&&siffle([[0,.05,2700,3300,.6],[.09,.06,2900,3500,.6]],{vol:.09}) }, vent(){ pret()&&froisse({vol:.24,duree:.8,de:400,a:900,q:.5}) }
};
// --- Ambiance : un souffle d'air et, de loin en loin, un oiseau (ou un grillon la nuit). ---
const hz=(a,b)=>a+Math.random()*(b-a);
const LOIN=[()=>{const f=hz(2400,3200);return Array.from({length:4+Math.random()*4|0},(_,i)=>[i*.13,.07,f*(i%2?1:1.180),f*(i%2?.97:1.150),.8])},
 ()=>{const f=hz(1500,2100);return [[0,.18,f,f*1.250],[.24,.22,f*1.250,f*.9],[.52,.12,f*1.500,f*1.450,.6],[.7,.2,f*.95,f*1.100,.7]]},
 ()=>{const f=hz(3200,3900);return Array.from({length:9},(_,i)=>[i*.075,.045,f*(1-i*.035),f*(.97-i*.035),.5+.05*i])}, ()=>{const f=hz(2700,3100);return [[0,.09,f,f*.99],[.13,.12,f*.78,f*.77],[.33,.09,f,f*.99],[.46,.12,f*.78,f*.77]]}];
const NUIT=[()=>Array.from({length:12},(_,i)=>[i*.055+(i/3|0)*.12,.025,4300,4250,.35]), ()=>[[0,.5,430,405,1],[1.100,.12,420,430,.5],[1.300,.7,440,395,1,7,.012]]];
function ambiance(){
  if(!A)return; const on=reglages.ambiance&&!dort&&!silence; ambi.gain.cancelScheduledValues(A.currentTime); ambi.gain.setTargetAtTime(on?1:0,A.currentTime,on?1.500:.2);
  if(on&&!vent){ vent=A.createBufferSource(); vent.buffer=bruit; vent.loop=true; const f=A.createBiquadFilter(); f.type='lowpass'; f.frequency.value=680; const g=A.createGain(); g.gain.value=.07; const l=A.createOscillator(),lg=A.createGain(); l.frequency.value=.07; lg.gain.value=.04; l.connect(lg); lg.connect(g.gain); vent.connect(f); f.connect(g); g.connect(ambi); vent.start(); l.start() }
  clearTimeout(mAmb); if(on) (function suite(){ mAmb=setTimeout(()=>{ if(!dort&&!silence&&reglages.ambiance&&document.visibilityState!=='hidden'){const h=new Date().getHours(),T=h<6||h>=21?NUIT:LOIN; siffle(T[Math.random()*T.length|0](),{vol:hz(.018,.045),pan:hz(-.8,.8),bus:ambi})} suite() },hz(3500,11000)) })();
}
surReglage((k)=>{ if(k==='ambiance'||k==='sons'){reveiller();ambiance()} });
// --- Enregistrements : les vrais chants (voir cris.js). Une seule lecture à la fois ; l'ambiance se tait pendant l'écoute. ---
export const contexte=()=>{ reveiller(); return A };
let lecteur=null; export function taireCri(){ if(lecteur){const l=lecteur;lecteur=null;l.fini=true;try{l.g.gain.setTargetAtTime(0,A.currentTime,.03);l.s.stop(A.currentTime+.15)}catch{} l.surFin&&l.surFin(false)} }
export function lireCri(tampon,{vitesse=1,surFin}={}){ if(!contexte())return null; taireCri(); const s=A.createBufferSource(),g=A.createGain(); s.buffer=tampon; s.playbackRate.value=vitesse; g.gain.value=1.1; s.connect(g); g.connect(sortie); const l={s,g,surFin,debut:A.currentTime+.03,duree:tampon.duration/vitesse,avance:()=>borne((A.currentTime-l.debut)/l.duree)}; lecteur=l; s.onended=()=>{if(l.fini)return;l.fini=true;if(lecteur===l)lecteur=null;surFin&&surFin(true)}; s.start(l.debut); return l }
const borne=x=>Math.max(0,Math.min(1,x));
let silence=false; export function calmerAmbiance(oui){ silence=oui; if(A)ambiance() }
export function dormir(oui){ dort=oui; if(!A)return; if(oui){clearTimeout(mAmb);A.suspend().catch(()=>{})}else{A.resume().catch(()=>{});ambiance()} }
document.addEventListener('visibilitychange',()=>dormir(document.visibilityState==='hidden'));
addEventListener('pointerdown',reveiller,{passive:true}); addEventListener('pointerup',reveiller,{passive:true}); window.dormir=dormir;
