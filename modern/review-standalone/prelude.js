/* Spruce Review (versão independente) — o que a ferramenta precisa da EduSpruce, em pequeno.
   Os dados ficam neste navegador (IndexedDB) e numa cópia de segurança que o professor descarrega. */
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=(v,d=1)=>v==null||v===''?'':(Math.round(v*Math.pow(10,d))/Math.pow(10,d)).toString().replace('.',',');
const normT=s=>(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const isoHoje=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const ic=(n,sz)=>{sz=Math.round((sz||16)*1.2);const p=ICONS[n];return p?`<svg class="ic" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`:''};
const ES_CH_MAL=/[<>"'&\x60\\\u0000-\u001f]/;
function esLimpo(v,p){p=p||0;if(v==null)return null;const t=typeof v;
  if(t==='number')return isFinite(v)?v:0;if(t==='boolean')return v;if(t==='string')return v.length>200000?v.slice(0,200000):v;
  if(t!=='object'||p>8)return null;if(Array.isArray(v))return v.slice(0,2000).map(x=>esLimpo(x,p+1));
  const o={};let n=0;for(const k of Object.keys(v)){if(n++>=3000)break;if(!k||k.length>120||ES_CH_MAL.test(k)||k==='__proto__'||k==='constructor'||k==='prototype')continue;o[k]=esLimpo(v[k],p+1)}return o}
const esTxtOk=(x,n)=>(typeof x==='string'||typeof x==='number'?String(x):'').slice(0,n||200);
const esIdOk=x=>{x=typeof x==='string'||typeof x==='number'?String(x):'';return /^[\w\-:.|~]{1,80}$/.test(x)&&x!=='__proto__'&&x!=='constructor'&&x!=='prototype'?x:''};
const esNumOk=x=>{x=typeof x==='number'||typeof x==='string'?+x:0;return isFinite(x)?x:0};
const aaCurto=n=>{const p=String(n||'').trim().split(/\s+/);return p.length>1?p[0]+' '+p[p.length-1][0]+'.':p[0]||''};
const aaHex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const RV_SO_ES='A página privada do aluno (com autoavaliação) só existe na EduSpruce. Aqui use o relatório individual (imprimir / PDF).';
const aaSb=async()=>{throw new Error(RV_SO_ES)};const aaErro=e=>(e&&e.message)||String(e);
const aaCodigo=()=>'';const aaCifrar=async()=>{throw new Error(RV_SO_ES)};const aaDecifrar=async()=>null;const aaQrLib=async()=>{};const aaQR=()=>'';
const hubN=(n,s,p)=>n+' '+(n===1?s:p);
const TITLES={};let VIEW='review';window.__esPronto=false;
const barBtns=()=>{};
/* turmas desta versão: sempre de TIC do ensino profissional */
const ofertaDe=()=>'profissional',tipoEscola=()=>'profissional',escolaDe=()=>({});
const A=()=>({turmas:S.turmas});const turmasFiltradas=a=>(a?a.turmas:[]);
let go=v=>{if(v==='inicio'){UI.rvTab='tur';UI.rvEd=null}vReview()};
/* estado e gravação */
const S={cfg:{professor:'',reviewOn:true},rv:{},turmas:[]};const UI={};
const RV_DB='spruce-review',RV_LS='spruce-review-estado';let rvIdb=null,rvSaveT=null,rvSoLS=false;
function rvIdbAbrir(){return new Promise((ok,ko)=>{try{const r=indexedDB.open(RV_DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)}catch(e){ko(e)}})}
function rvIdbOp(modo,fn){return new Promise((ok,ko)=>{const tx=rvIdb.transaction('kv',modo);const q=fn(tx.objectStore('kv'));tx.oncomplete=()=>ok(q&&q.result);tx.onerror=()=>ko(tx.error)})}
function rvEstadoTxt(){return JSON.stringify({app:'spruce-review',v:1,t:Date.now(),cfg:S.cfg,rv:S.rv,turmas:S.turmas})}
async function saveNow(){clearTimeout(rvSaveT);rvSaveT=null;const txt=rvEstadoTxt();
  try{if(rvIdb&&!rvSoLS)await rvIdbOp('readwrite',s=>s.put(txt,'estado'));else localStorage.setItem(RV_LS,txt);rvMarca('Guardado')}
  catch(e){rvMarca('Não foi possível guardar','erro');toast('Não foi possível guardar neste navegador: descarregue a cópia de segurança (Dados).','erro')}}
function save(){rvMarca('A guardar…');clearTimeout(rvSaveT);rvSaveT=setTimeout(saveNow,300)}
function rvMarca(t,k){const m=$('#rv-gu');if(m){m.textContent=t;m.dataset.k=k||''}}
function rvAplicarEstado(o){o=esLimpo(o)||{};S.cfg=Object.assign({professor:'',reviewOn:true},o.cfg||{});S.rv=o.rv&&typeof o.rv==='object'?o.rv:{};S.turmas=Array.isArray(o.turmas)?o.turmas:[]}
async function rvCarregar(){let txt=null;
  try{rvIdb=await rvIdbAbrir();txt=await rvIdbOp('readonly',s=>s.get('estado'))}catch(_){rvSoLS=true}
  if(!txt)try{txt=localStorage.getItem(RV_LS)}catch(_){}
  if(txt)try{rvAplicarEstado(JSON.parse(txt))}catch(_){}
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(_){}}
addEventListener('pagehide',()=>{if(rvSaveT)saveNow()});addEventListener('beforeunload',()=>{if(rvSaveT)saveNow()});
/* gaveta e avisos */
function openDrawer(title,html){const d=$('#drawer');if(!d.classList.contains('on'))openDrawer.ret=document.activeElement;$('#dw-t').textContent=title;$('#dw-b').innerHTML=html;d.classList.add('on');document.body.classList.add('dw-on');
  setTimeout(()=>{if(!d.contains(document.activeElement)){const f=d.querySelector('.dwb input:not([type=hidden]),.dwb select,.dwb textarea,.dwb button');(f||$('#dw-x')).focus({preventScroll:true})}},60)}
function closeDrawer(){const d=$('#drawer');if(!d.classList.contains('on'))return;d.classList.remove('on');document.body.classList.remove('dw-on');const r=openDrawer.ret;openDrawer.ret=null;if(r&&document.contains(r)&&r.focus)try{r.focus({preventScroll:true})}catch(_){}}
let rvToastT;function toast(m,tipo){const t=$('#toast');if(!t)return;m=String(m==null?'':m);tipo=tipo||(/erro|não foi|inválid/i.test(m)?'erro':'ok');t.textContent=m;t.className='on '+tipo;clearTimeout(rvToastT);rvToastT=setTimeout(()=>t.className='',tipo==='erro'?6000:3200)}
