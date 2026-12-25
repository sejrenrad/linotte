// Range un enregistrement dans le jeu.   node outils/cri.mjs merle mon-merle.mp3
// Quatre à douze secondes, en mp3 mono de préférence. Il faut ensuite une ligne pour cet oiseau dans src/donnees/cris.js (transcription, description, auteur, licence, page).
import {readFileSync,writeFileSync} from 'node:fs'; import {OISEAU} from '../src/donnees/oiseaux.js'; import {CRIS} from '../src/donnees/cris.js';
const [,,id,f]=process.argv; if(!OISEAU[id]||!f){console.error('Usage : node outils/cri.mjs <oiseau> <fichier.mp3>\nOiseaux : '+Object.keys(OISEAU).join(' '));process.exit(1)}
const b=readFileSync(f); if(!(b.toString('latin1',0,3)==='ID3'||(b[0]===0xff&&(b[1]&0xe0)===0xe0))){console.error('Ce fichier ne semble pas être un mp3.');process.exit(1)}
writeFileSync(new URL(`../web/donnees/cris/${id}.js`,import.meta.url),`CRI("${id}","${b.toString('base64')}")`); console.log(`web/donnees/cris/${id}.js écrit (${Math.round(b.length/1024)} Ko).`+(CRIS[id]?' Pense à vérifier sa ligne dans src/donnees/cris.js.':' Il manque sa ligne dans src/donnees/cris.js.'));
