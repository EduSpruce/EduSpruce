// Constrói o Spruce Review independente a partir de moderno/review.js (a mesma ferramenta da EduSpruce):
//   /review/app/index.html          webapp (eduspruce.pt/review/app/, instalável, funciona sem rede)
//   /review/app/Spruce-Review.html  um só ficheiro HTML (exemplos corretos embutidos)
// Uso: node modern/review-standalone/build.mjs
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {fileURLToPath} from 'node:url';
const AQUI=path.dirname(fileURLToPath(import.meta.url)),RAIZ=path.resolve(AQUI,'../..'),SRC=path.join(RAIZ,'modern/src');
const ler=f=>fs.readFileSync(f,'utf8');
let rv=ler(path.join(SRC,'moderno/review.js'));
// 1) sem a ligação ao menu, às Definições e às Apps da EduSpruce (fica o CSS)
const m1='/* ---------- menu, vista, definições, Apps ---------- */',m2="(()=>{const st=document.createElement('style');st.id='review-css'";
const i1=rv.indexOf(m1),i2=rv.indexOf(m2);if(i1<0||i2<i1)throw new Error('review.js mudou: marcas do fim não encontradas');
rv=rv.slice(0,i1)+rv.slice(i2);
// 2) trocas (cada uma tem de encaixar)
const T=[
  ["if(!rvOn())return go('inicio');",'',1],
  ['setTimeout(function rvCiclo(){rvPortalVerTodos().finally(()=>setTimeout(rvCiclo,120000))},25000);','',1],
  ["RV_REF+((E&&E.curso)||'agro')+'/'+ref+'.webp'","rvRefU(((E&&E.curso)||'agro')+'/'+ref)",1],
  ['${RV_REF}${k}/${r}.webp',"${rvRefU(k+'/'+r)}",2],
  ["['ref','image','Exemplos corretos']]","['ref','image','Exemplos corretos'],['gx','table','Grelhas (Excel)'],['tur','users','Turmas'],['dad','gear','Dados']]",1],
  ['return `<section class="pg"><h1>','return `<section class="pg">${rvCabRel(av)}<h1>',1],
  ["</figcaption></figure>`).join('')}`:''}</section>`};","</figcaption></figure>`).join('')}`:''}${rvRodRel()}</section>`};",1],
  ['figcaption{font-size:11px;color:#555}</style>','figcaption{font-size:11px;color:#555}${RV_REL_CSS}</style>',1],
  ['{av:rvListaAv,enun:rvListaEnun,com:rvBanco,ref:rvRefs}','{av:rvListaAv,enun:rvListaEnun,com:rvBanco,ref:rvRefs,gx:rvGrelhasV,tur:rvTurmasV,dad:rvDadosV}',1],
];
for(const [a,b,n] of T){const k=rv.split(a).length-1;if(k!==n)throw new Error(`troca não encaixa (${k}≠${n}): ${a}`);rv=rv.split(a).join(b)}
// 3) ícones usados
const nav=ler(path.join(SRC,'app/052-navegacao.js'));const a0=nav.indexOf('const ICONS={');let i=nav.indexOf('{',a0),d=0,j=i;
for(;j<nav.length;j++){if(nav[j]==='{')d++;else if(nav[j]==='}'){d--;if(!d)break}}
const ICONS=Function('return ('+nav.slice(i,j+1)+')')();
ICONS.globo='<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>';
ICONS.camera='<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>';
ICONS.send=ICONS.send||'<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>';
const prelude=ler(path.join(AQUI,'prelude.js')),extras=ler(path.join(AQUI,'extras.js'));
ICONS.table=ICONS.table||'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16M15 4v16"/>';
const GRELHAS=['xlsx','formulas','motor','render','regras','ui'].map(f=>ler(path.join(AQUI,'grelhas',f+'.js'))).join('\n');
const FONTES=['Regular','Bold','Italic','BoldItalic'].map(k=>`@font-face{font-family:'Carlito';src:url(data:font/woff2;base64,${fs.readFileSync(path.join(AQUI,'grelhas/fontes/carlito-'+k+'.woff2')).toString('base64')}) format('woff2');font-weight:${/Bold/.test(k)?700:400};font-style:${/Italic/.test(k)?'italic':'normal'}}`).join('');
const usados={};for(const s of [rv,extras,GRELHAS])for(const m of s.matchAll(/'([a-z]+)'/g))if(ICONS[m[1]])usados[m[1]]=ICONS[m[1]];
// 4) exemplos corretos
const REF=path.join(RAIZ,'review/ref');const refs={};
for(const c of fs.readdirSync(REF))for(const f of fs.readdirSync(path.join(REF,c)))if(f.endsWith('.webp'))refs[c+'/'+f.replace(/\.webp$/,'')]='data:image/webp;base64,'+fs.readFileSync(path.join(REF,c,f)).toString('base64');
const ver=JSON.parse(ler(path.join(RAIZ,'versao.json')));const VERSAO=ler(path.join(AQUI,'VERSAO')).trim(); // versão da ferramenta independente (1.0 = primeira versão estável); mudar a cada atualização
const css=ler(path.join(AQUI,'base.css'));
const LIBS=['html2canvas.min.js','jspdf.umd.min.js','fflate.min.js','pdfjs.min.js','pdfjs.worker.min.js'].map(f=>ler(path.join(AQUI,'lib',f)));const LIBH=LIBS.map(x=>"'sha256-"+crypto.createHash('sha256').update(x).digest('base64')+"'").join(' ');
const LOGOS={};for(const k of ['episj','adisj','fse'])LOGOS[k]='data:image/webp;base64,'+fs.readFileSync(path.join(AQUI,'logos',k+'.webp')).toString('base64');
function pagina(web){
  const cab=`const RV_WEB=${web};const RV_VERSAO=${JSON.stringify(VERSAO)};const ICONS=${JSON.stringify(usados)};const RV_LOGOS=${JSON.stringify(LOGOS)};\n`+
    (web?"const rvRefU=x=>'../ref/'+x+'.webp';\n":`const RV_REFS_DADOS=${JSON.stringify(refs)};const rvRefU=x=>RV_REFS_DADOS[x]||'';\n`);
  const js=cab+'const GX_FONTES='+JSON.stringify(FONTES)+';\n'+prelude+'\n'+rv+'\n'+GRELHAS+'\n'+extras;
  const h=crypto.createHash('sha256').update(js).digest('base64');
  const csp=`default-src 'none'; script-src 'sha256-${h}' ${LIBH}; style-src 'unsafe-inline'; img-src 'self' data: blob: https:; media-src 'self' data: blob:; font-src 'self' data:; connect-src https:; ${web?"manifest-src 'self'; worker-src 'self'; ":''}object-src 'none'; base-uri 'none'; form-action 'none'`;
  return {js,html:`<!doctype html>
<html lang="pt-PT">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#c2410c">
<title>Spruce Review · avaliação de sites</title>
${web?'<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon.svg" type="image/svg+xml">\n<link rel="apple-touch-icon" href="icon-192.png">':`<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(ICON_SVG)}">`}
<style>
${css}</style>
</head>
<body>
<header class="cab" id="rv-cab"></header>
<header class="top"><span class="logo" aria-hidden="true">${'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+usados.globo+'</svg>'}</span><b>Spruce <em>Review</em></b><span class="ver">v${VERSAO}</span><span class="mut" style="font-size:13px">· avaliação dos sites · Módulo 03 de TIC</span><span class="sp"></span><span id="rv-gu" aria-live="polite"></span></header>
<div id="view"><p class="hint">A abrir…</p></div>
<div id="dwscrim"></div>
<aside id="drawer" role="dialog" aria-modal="true" aria-labelledby="dw-t"><div class="dwh"><b id="dw-t"></b><button class="btn" id="dw-x">Fechar</button></div><div class="dwb" id="dw-b"></div></aside>
<footer class="rod"><img src="${LOGOS.fse}" alt="Açores 2030 · Governo dos Açores · Portugal 2030 · Cofinanciado pela União Europeia"></footer>
<div id="toast" role="status" aria-live="polite"></div>
<noscript><p style="padding:20px">É preciso ativar o JavaScript no navegador.</p></noscript>
${LIBS.map(x=>'<script>'+x+'</script>').join('\n')}
<script>${js}</script>
</body>
</html>
`}}
const ICON_SVG=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#c2410c"/><g transform="translate(96 96) scale(13.33)" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS.globo}</g></svg>`;
const OUT=path.join(RAIZ,'review/app');fs.mkdirSync(OUT,{recursive:true});
const W=pagina(true),F=pagina(false);
fs.writeFileSync(path.join(OUT,'index.html'),W.html);fs.writeFileSync(path.join(OUT,'Spruce-Review.html'),F.html);
fs.writeFileSync(path.join(OUT,'icon.svg'),ICON_SVG);
fs.writeFileSync(path.join(OUT,'manifest.webmanifest'),JSON.stringify({name:'Spruce Review',short_name:'Spruce Review',description:'Avaliação dos sites dos alunos · Módulo 03 de TIC',lang:'pt-PT',start_url:'./',scope:'./',display:'standalone',background_color:'#f7f5f3',theme_color:'#c2410c',
  icons:[{src:'icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any'},{src:'icon-192.png',sizes:'192x192',type:'image/png'},{src:'icon-512.png',sizes:'512x512',type:'image/png'}]},null,1));
const sw=`/* Spruce Review · service worker: abre sempre a versão mais recente quando há rede; a cópia guardada só serve sem rede. Não guarda dados de alunos. */
const C='spruce-review-${crypto.createHash('sha1').update(W.html).digest('hex').slice(0,10)}';
const L=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png',${Object.keys(refs).map(k=>`'../ref/${k}.webp'`).join(',')}];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(L)).catch(()=>{}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k.startsWith('spruce-review-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;if(!/\\/review\\/(app|ref)\\//.test(u.pathname))return;
  e.respondWith(fetch(r).then(res=>{if(res.ok&&!/Spruce-Review\\.html$/.test(u.pathname)){const x=res.clone();caches.open(C).then(c=>c.put(r,x))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./index.html'))))});
`;
fs.writeFileSync(path.join(OUT,'sw.js'),sw);
for(const [n,p] of [['webapp',W],['ficheiro',F]])fs.writeFileSync(path.join('/tmp','rv-'+n+'.js'),p.js);
console.log('ok · review/app/ ·',Object.keys(usados).length,'ícones ·',Object.keys(refs).length,'exemplos ·',Math.round(F.html.length/1024),'KB (ficheiro)');
