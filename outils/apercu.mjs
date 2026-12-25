// Prépare l'aperçu en ligne dans .sortie/apercu : même jeu, polices intégrées à la feuille de style.   node outils/apercu.mjs
import {readFileSync,writeFileSync,mkdirSync,readdirSync,statSync} from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const R=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'), W=path.join(R,'web'), S=path.join(R,'.sortie/apercu'); mkdirSync(S,{recursive:true});
writeFileSync(path.join(S,'app.css'),readFileSync(path.join(W,'app.css'),'utf8').replace(/url\(["']?(fonts\/[a-z]+\.woff2)["']?\)/g,(_,f)=>`url(data:font/woff2;base64,${readFileSync(path.join(W,f)).toString('base64')})`));
writeFileSync(path.join(S,'index.html'),`<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>Buissonnière</title>
<meta name="claude:search" content="Buissonnière, un recueil de vingt-huit petits jeux d’esprit au grand air : cris d’oiseaux à reconnaître, plumes à rendre à leur propriétaire, devinettes, mémoire, mots, calcul, logique, puzzle, mah-jong et culture générale, sur le thème des oiseaux et de la nature. On joue tranquillement seul, ou contre un oiseau robot (Pierrot le moineau, Margot la pie, Maître Corbeau). L’allure est celle de vieux cahiers d’école couverts de papier à motifs, avec des planches d’oiseaux du XIXe siècle. Aperçu jouable d’un jeu mobile Android : brain games, chants d’oiseaux, petit bac, mot le plus long, mots mêlés, nonogramme, troc, awalé, reversi, jeu de l’oie.">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#F3F4FA">
<link rel="stylesheet" href="app.css">
<style>html{background:#F3F4FA}@media(prefers-color-scheme:dark){html{background:#1E2B27}}</style>
</head>
<body><div id="app"></div><script src="app.js"></script></body>
</html>
`);
const L=[]; const va=d=>{for(const f of readdirSync(path.join(W,d)).sort()){const p=path.join(d,f);if(statSync(path.join(W,p)).isDirectory())va(p);else if(!['index.html','app.css'].includes(p)&&!/^fonts/.test(p))L.push(p)}}; va('');
writeFileSync(path.join(S,'liste.txt'),L.join('\n')); console.log(L.length+2+' fichiers', Math.round(L.reduce((a,p)=>a+statSync(path.join(W,p)).size,0)/1e6*10)/10+' Mo');
