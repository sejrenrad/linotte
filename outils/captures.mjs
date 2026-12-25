// Les captures d'écran du README et de la page de présentation : huit écrans du vrai jeu, en français et en anglais.
//   node outils/captures.mjs [dossier]     (il faut le serveur et le navigateur des essais ; la CI les refait à chaque envoi)
import {statSync} from 'node:fs'; import path from 'node:path'; import {ouvrir,pause} from './navigateur.mjs';
const D=process.argv[2]||'.sortie/screenshots', JEUX={table:'table',territories:'territoires',mist:'brume',wheel:'ronde',goose:'oie',mahjong:'mahjong',feather:'plume'};
// Un hasard toujours le même, pour que deux captures ne diffèrent que si le jeu a changé.
const AVANT=`localStorage.clear();localStorage.setItem('linotte.reglages','{"bienvenue":true,"sons":false,"ambiance":false,"pause":false}');Math.random=(s=>()=>{s=(s*16807)%2147483647;return s/2147483647})(4242)`;
const prise=async(n,f)=>{ await n.photo(f,{format:'webp',quality:88}); const t=statSync(f).size; if(t<12000)throw new Error(`capture presque vide : ${f} (${t} octets)`); console.log(f,Math.round(t/1024)+' Ko') };
async function langue(l){ const n=await ouvrir(`http://${l}.localhost:8123/?langue=${l}`,{l:360,h:720,dpr:1.5,avant:AVANT});
  await n.attendre("document.querySelector('.accueil')&&document.fonts.status==='loaded'",15000); await pause(1500); await prise(n,path.join(D,l,'home.webp'));
  for(const [f,id] of Object.entries(JEUX)){ await n.js(`Linotte.ouvrirJeu('${id}')&&1`); await n.attendre("document.querySelector('.garde .suite .btn')",15000); await pause(900); await n.js(`[...document.querySelectorAll('.garde .suite .btn')].pop().click()`);
    await n.attendre("document.querySelector('.jeu .consigne')",15000); await pause(f==='table'?1600:f==='goose'?3300:4000); await prise(n,path.join(D,l,f+'.webp')); await n.js(`Linotte.jeuOuvert()&&Linotte.jeuOuvert().quitter()`); await pause(500) }
  const e=n.erreurs; await n.fermer(); if(e.length)throw new Error(e.join('\n')) }
await Promise.all(['en','fr'].map(langue));
