// Assemble src/ en un script classique par langue et une seule feuille de style (web/app.js en français, web/app.en.js en anglais, web/app.css).
import * as esbuild from 'esbuild'; import {readFileSync,existsSync,rmSync} from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url'; import {traduire,table,double} from './langue.mjs';
const R=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
// Typographie française : espaces insécables devant ? ! ; : », après «, dans les nombres, et inversions (« a-t-il ») qui ne se coupent pas.
// (L'espace insécable reste une espace valide pour JavaScript : appliquer la règle aux sources est sans risque.)
const ponctuer=s=>s.replace(/(?<=[\p{L}\d’»)…%}°.]) (?=[?!;:»])/gu,'\u00a0').replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»');
// La version anglaise : mêmes sources, textes et données remplacés (outils/langue.mjs). Un texte oublié arrête la construction.
const manque=[]; const anglais={name:'anglais',setup(b){ b.onLoad({filter:/[\\/]src[\\/].*\.(js|txt)$/},a=>{ const rel=path.relative(path.join(R,'src'),a.path), autre=double(rel), js=/\.js$/.test(rel);
  if(existsSync(autre))return {contents:readFileSync(autre,'utf8'),loader:js?'js':'text'}; if(!js){manque.push(rel);return {contents:readFileSync(a.path,'utf8'),loader:'text'}}
  const T=existsSync(table(rel))?JSON.parse(readFileSync(table(rel),'utf8')):{}; return {contents:traduire(readFileSync(a.path,'utf8'),T,k=>manque.push(rel+' : '+k),rel),loader:'js'} }) }};
const typo={name:'typo',setup(b){
  b.onLoad({filter:/[\\/]src[\\/].*\.js$/},a=>({contents:ponctuer(readFileSync(a.path,'utf8')),loader:'js'}));
  b.onLoad({filter:/[\\/]src[\\/].*\.txt$/},a=>({contents:ponctuer(readFileSync(a.path,'utf8')).replace(/(?<=\d) (?=\d{3}(?!\d))/g,'\u00a0').replace(/(?<=\d) (?=(°C|km|kg|ans|%|×|=))/g,'\u00a0').replace(/(?<=\p{L})-(t-)?(?=(?:je|tu|il|elle|on|ils|elles|ce)(?!\p{L}))/gu,(_,t)=>t?'-\u2060t-\u2060':'-\u2060'),loader:'text'}))}};
for(const langue of ['fr','en']){ const r=await esbuild.build({plugins:[langue==='en'?anglais:typo],define:{LANGUE:JSON.stringify(langue)},entryPoints:[path.join(R,'src/main.js')],bundle:true,format:'iife',outfile:path.join(R,langue==='en'?'web/app.en.js':'web/app.js'),target:['chrome87'],minify:!process.argv.includes('--clair'),charset:'utf8',legalComments:'none',external:['fonts/*','img/*'],metafile:true,logLevel:'warning'});
for(const f in r.metafile.outputs)console.log(path.basename(f),Math.round(r.metafile.outputs[f].bytes/1024)+' Ko'); }
rmSync(path.join(R,'web/app.en.css'),{force:true});   // la même feuille de style sert aux deux langues
if(manque.length){console.error('Sans traduction anglaise :\n  '+manque.slice(0,40).join('\n  ')+(manque.length>40?`\n  … et ${manque.length-40} autres`:''));if(!process.argv.includes('--quand-meme'))process.exit(1)}
