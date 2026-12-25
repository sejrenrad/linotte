// Les deux langues : le jeu est écrit en français, la version anglaise est assemblée à la construction.
//   src/en/<fichier>        remplace le fichier français de même nom (données : questions, oiseaux…)
//   src/en/textes/<f>.json  traduit les textes d'un script : { "texte français": "English text" } ; {0}, {1}… sont les valeurs insérées
//   node outils/langue.mjs              ce qui manque et ce qui ne sert plus
//   node outils/langue.mjs liste <f>    les textes d'un script, un par ligne (JSON)
import {parse} from 'acorn'; import {readFileSync,existsSync,readdirSync} from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const R=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'), S=path.join(R,'src');
export const table=rel=>path.join(S,'en/textes',rel.replace(/\.js$/,'.json').replace(/[\\/]/g,'-')), double=rel=>path.join(S,'en',rel);
// Un texte à traduire : des mots, pas un identifiant, une couleur ou un tracé. dit('mot') marque ceux qui y ressemblent.
const texte=x=>/^\d+ \p{L}{3,}|[À-ÿœ’«]|\p{L}{2,} \p{L}|^\p{Lu}\p{Ll}+/u.test(x)&&!/^[MmLlCcZzHhVvAaQqSs][-\d. ]/.test(x)&&!/^<(path|g|svg|circle|ellipse|rect|line|defs)/.test(x)&&!/^[\w-]+(\.[\w-]+)+$/.test(x)&&!/^(Enter|Escape|Arrow\w+|Jost|Ecole)$|^\d+ \d+px /.test(x);
const MUET=new Set(['a','l','p','x','f','id','s','oiseau','sprite','matiere']);   // champs jamais lus par le joueur (auteurs, licences, liens, identifiants)
const TOUJOURS={'donnees/cris.js':['o','d','n'],'donnees/mets.js':['nom'],'donnees/bac-listes.js':['nom']};   // champs toujours affichés, même en un seul mot
const PARLE=new Set(['dit','pluriel','consigne','annonce']);
export function textes(source,rel=''){ const L=[], T=TOUJOURS[rel.replace(/\\/g,'/')]||[]; const go=(n,force)=>{ if(!n||typeof n!=='object')return; if(Array.isArray(n)){n.forEach(x=>go(x,force));return} if(n.type==='ImportDeclaration')return;
    if(n.type==='Literal'){ if(typeof n.value==='string'&&(texte(n.value)||force&&/\p{L}{2}/u.test(n.value)))L.push({k:n.value,a:n.start,b:n.end}); return }
    if(n.type==='TemplateLiteral'){ const k=n.quasis.map((q,i)=>q.value.cooked+(i<n.expressions.length?`{${i}}`:'')).join(''); if(texte(k.replace(/\{\d\}/g,'·'))||texte(k)||/(^|[} \d*(])\p{L}{4,}/u.test(k)&&/[{\d]\}? \p{L}{3}|\}\p{L}{3}| [!?:]/u.test(k)&&!/[<;#=]|\d(px|deg|ms)|\b(rotate|scale|translate)/.test(k))L.push({k,a:n.start,b:n.end,ex:n.expressions}); go(n.expressions,false); return }
    if(n.type==='BinaryExpression'&&/^[!=]==?$/.test(n.operator))return;
    if(n.type==='CallExpression'){ go(n.callee,false); const f=n.callee.name; go(n.arguments,PARLE.has(f)); return }
    if(n.type==='MemberExpression'){ go(n.object,false); if(n.computed)go(n.property,false); return }
    if(n.type==='Property'){ if(n.computed)go(n.key,false); if(!MUET.has(n.key.name)||n.value.type!=='Literal')go(n.value,T.includes(n.key.name)); return }
    if(force&&n.type==='ConditionalExpression'){ go(n.test,false); go(n.consequent,true); go(n.alternate,true); return }
    for(const c in n)if(c!=='type'&&n[c]&&typeof n[c]==='object')go(n[c],force&&n.type==='ArrayExpression') };
  go(parse(source,{ecmaVersion:'latest',sourceType:'module'}),false); return L }
// Remplace les textes d'un script ; les expressions insérées sont traduites à leur tour.
const SANS=['donnees/loupes.js'];   // que des identifiants
export function traduire(source,T,manque=()=>{},rel=''){ if(SANS.includes(rel.replace(/\\/g,'/')))return source; const L=textes(source,rel).sort((x,y)=>x.a-y.a);
  const rendre=(a,b)=>{ let o='',i=a; for(const t of L){ if(t.a<i||t.b>b)continue; o+=source.slice(i,t.a); const v=T[t.k]; if(v===undefined){manque(t.k);o+=source.slice(t.a,t.b)} else if(!t.ex)o+=JSON.stringify(v); else o+='`'+v.split(/(\{\d\})/).map(m=>{const q=/^\{(\d)\}$/.exec(m);return q&&t.ex[q[1]]?'${'+rendre(t.ex[q[1]].start,t.ex[q[1]].end)+'}':m.replace(/[`\\]|\$\{/g,'\\$&').replace(/\n/g,'\\n')}).join('')+'`'; i=t.b } return o+source.slice(i,b) }; return rendre(0,source.length) }
export const scripts=()=>['','noyau','jeux','donnees'].flatMap(d=>readdirSync(path.join(S,d)).filter(f=>f.endsWith('.js')).map(f=>path.join(d,f))).filter(f=>!SANS.includes(f));
if(process.argv[1]===fileURLToPath(import.meta.url)){ const [,,quoi,f]=process.argv, lire=r=>readFileSync(path.join(S,r),'utf8');
  if(quoi==='liste'){ for(const k of new Set(textes(lire(f),f).map(t=>t.k)))console.log(JSON.stringify(k)) }
  else { let n=0,m=0; for(const r of scripts()){ if(existsSync(double(r)))continue; const K=new Set(textes(lire(r),r).map(t=>t.k)); if(!K.size)continue; const T=existsSync(table(r))?JSON.parse(readFileSync(table(r),'utf8')):{}; n+=K.size;
      for(const k of K){ if(T[k]===undefined){m++;if(!process.env.COURT)console.log(`manque   ${r} : ${JSON.stringify(k)}`)} else for(const q of T[k].match(/\{\d\}/g)||[])if(!k.includes(q)){m++;console.log(`valeur   ${r} : ${JSON.stringify(T[k])}`)} } for(const k in T)if(!K.has(k)){m++;console.log(`inutile  ${r} : ${JSON.stringify(k)}`)} }
    for(const f of readdirSync(path.join(S,'donnees')).filter(f=>f.endsWith('.txt')))if(!existsSync(double('donnees/'+f))){m++;console.log('manque   donnees/'+f)}
    console.log(`${n} textes, ${m} à revoir`); process.exitCode=m?1:0 } }
