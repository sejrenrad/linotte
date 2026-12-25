// Assemble src/ en un seul script classique et une seule feuille de style (web/app.js, web/app.css).
import * as esbuild from 'esbuild'; import {readFileSync} from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const R=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
// Typographie française : espaces insécables devant ? ! ; : », après «, dans les nombres, et inversions (« a-t-il ») qui ne se coupent pas.
// (L'espace insécable reste une espace valide pour JavaScript : appliquer la règle aux sources est sans risque.)
const ponctuer=s=>s.replace(/(?<=[\p{L}\d’»)…%}°.]) (?=[?!;:»])/gu,'\u00a0').replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»');
const typo={name:'typo',setup(b){
  b.onLoad({filter:/[\\/]src[\\/].*\.js$/},a=>({contents:ponctuer(readFileSync(a.path,'utf8')),loader:'js'}));
  b.onLoad({filter:/[\\/]src[\\/].*\.txt$/},a=>({contents:ponctuer(readFileSync(a.path,'utf8')).replace(/(?<=\d) (?=\d{3}(?!\d))/g,'\u00a0').replace(/(?<=\d) (?=(°C|km|kg|ans|%|×|=))/g,'\u00a0').replace(/(?<=\p{L})-(t-)?(?=(?:je|tu|il|elle|on|ils|elles|ce)(?!\p{L}))/gu,(_,t)=>t?'-\u2060t-\u2060':'-\u2060'),loader:'text'}))}};
const r=await esbuild.build({plugins:[typo],entryPoints:[path.join(R,'src/main.js')],bundle:true,format:'iife',outfile:path.join(R,'web/app.js'),target:['chrome87'],minify:!process.argv.includes('--clair'),charset:'utf8',legalComments:'none',external:['fonts/*','img/*'],metafile:true,logLevel:'warning'});
for(const f in r.metafile.outputs)console.log(path.basename(f),Math.round(r.metafile.outputs[f].bytes/1024)+' Ko');
