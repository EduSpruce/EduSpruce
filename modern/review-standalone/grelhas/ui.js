/* ---------- Grelhas: separador do Spruce Review — importar o Excel da escola, preencher e exportar em PDF igual ao Excel ---------- */
const GXU={zoom:null,doc:null,folha:null,aluno:null,W:null,hist:[]};
const GXM={};/* modelos lidos (cache em memória) */
const gxS=()=>{S.gx=S.gx&&typeof S.gx==='object'?S.gx:{};S.gx.modelos=Array.isArray(S.gx.modelos)?S.gx.modelos:[];S.gx.docs=Array.isArray(S.gx.docs)?S.gx.docs:[];return S.gx};
async function gxModeloGuardar(id,M){GXM[id]=M;const txt=JSON.stringify(M);if(rvIdb&&!rvSoLS)await rvIdbOp('readwrite',s=>s.put(txt,'gxm:'+id));else throw new Error('Este navegador não deixa guardar ficheiros grandes. Use a webapp ou outro navegador.')}
async function gxModelo(id){if(GXM[id])return GXM[id];if(!rvIdb)return null;const t=await rvIdbOp('readonly',s=>s.get('gxm:'+id));if(!t)return null;return GXM[id]=JSON.parse(t)}
async function gxModeloApagar(id){delete GXM[id];if(rvIdb)await rvIdbOp('readwrite',s=>s.delete('gxm:'+id))}
const GX_TIPO={grelha:'Grelha de Avaliação',mra:'Mecanismo de Recuperação (MRA)',livro:'Livro Excel'};
/* lista */
function rvGrelhasV(m){const G=gxS();if(GXU.doc){const d=G.docs.find(x=>x.id===GXU.doc);if(d)return gxEditor(m,d);GXU.doc=null}
  m.innerHTML=rvHd('table','Grelhas (Excel)',`<label class="btn pri" for="gx-f">${ic('upload',15)} Importar ficheiro Excel</label><input type="file" id="gx-f" accept=".xlsm,.xlsx,application/vnd.ms-excel.sheet.macroEnabled.12,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" multiple hidden>`)+
   `<p class="hint">Importe a Grelha de Avaliação ou a Grelha do MRA da escola (.xlsm). A app mostra as folhas tal como no Excel, faz as mesmas contas, e exporta cada página em PDF igual ao Excel. O ficheiro fica só neste navegador (nada é enviado).</p>`+
   (G.docs.length?`<div class="rvgr">${G.docs.slice().sort((a,b)=>(b.alt||0)-(a.alt||0)).map(d=>{const mo=G.modelos.find(x=>x.id===d.modelo);return `<button type="button" class="rvcard" data-gxd="${d.id}"><b>${esc(d.titulo||'Sem título')}</b><span class="mut">${esc(GX_TIPO[mo&&mo.tipo]||'Excel')}${mo?' · '+esc(mo.ficheiro||''):''}</span><span>${ic('clock',13)} ${new Date(d.alt||d.criado||Date.now()).toLocaleString('pt-PT')}</span></button>`}).join('')}</div>`
   :`<div class="rvvazio">${ic('table',40)}<h3>Importe a grelha da escola</h3><p>Escolha o ficheiro Excel (por exemplo «Grelha de Avaliação - 2026.2027.xlsm» ou «Grelha de MRA.xlsm»). Pode importar vários de uma vez.</p></div>`)+
   (G.modelos.length?`<section class="rvpanel"><h3>${ic('file',16)} Modelos importados</h3>${G.modelos.map(mo=>`<div class="rvrow"><span><b>${esc(mo.ficheiro||mo.id)}</b> <span class="mut">· ${esc(GX_TIPO[mo.tipo]||'')} · importado a ${new Date(mo.t).toLocaleDateString('pt-PT')}</span></span><span class="rvsp" style="flex:1"></span><button class="btn" data-gxn="${mo.id}">${ic('plus',14)} Nova em branco</button><button class="btn" data-gxc="${mo.id}">${ic('copy',14)} Nova com os dados do ficheiro</button><button class="btn" data-gxx="${mo.id}" title="Apagar modelo">${ic('trash',14)}</button></div>`).join('')}</section>`:'');
  $('#gx-f').onchange=async e=>{const fs=[...e.target.files];e.target.value='';for(const f of fs)await gxImportar(f);vReview()};
  m.querySelectorAll('[data-gxd]').forEach(b=>b.onclick=()=>{GXU.doc=b.dataset.gxd;GXU.folha=null;GXU.aluno=null;vReview()});
  m.querySelectorAll('[data-gxn],[data-gxc]').forEach(b=>b.onclick=async()=>{const id=b.dataset.gxn||b.dataset.gxc;const d=await gxNovoDoc(id,!!b.dataset.gxn);if(d){GXU.doc=d.id;vReview()}});
  m.querySelectorAll('[data-gxx]').forEach(b=>b.onclick=async()=>{const id=b.dataset.gxx;const n=G.docs.filter(d=>d.modelo===id).length;if(!confirm('Apagar este modelo'+(n?' e as '+n+' grelhas feitas a partir dele':'')+'?'))return;G.docs=G.docs.filter(d=>d.modelo!==id);G.modelos=G.modelos.filter(x=>x.id!==id);await gxModeloApagar(id);save();vReview()})}
async function gxImportar(f){try{toast('A ler «'+f.name+'»…','ok');const buf=await f.arrayBuffer();const M=GX.ler(buf);const id=uid();const tipo=GRG.tipo(M);
    const G=gxS();G.modelos.push({id,ficheiro:f.name,tipo,t:Date.now(),tam:f.size});await gxModeloGuardar(id,M);save();
    const d=await gxNovoDoc(id,false);toast('«'+f.name+'» importado: '+GX_TIPO[tipo],'ok');return d}catch(e){console.warn(e);toast('Não foi possível ler «'+f.name+'»: '+(e.message||e),'erro')}}
function gxTitulo(W){const t=GRG.tipo(W.M);const s=v=>GRG.str(v);if(t==='grelha')return [s(W.get(GRG.AFM,4,6)),s(W.get(GRG.AFM,5,6)),s(W.get(GRG.AFM,5,18))].filter(Boolean).join(' · ')||'Grelha de Avaliação';
  if(t==='mra')return 'MRA · '+([s(W.get(GRG.MRA,9,4)),s(W.get(GRG.MRA,13,6))].filter(Boolean).join(' · ')||'Mecanismo de Recuperação');return W.M.sheets[0]?W.M.sheets[0].name:'Livro'}
async function gxNovoDoc(mid,branco){const M=await gxModelo(mid);if(!M)return toast('O modelo não está neste navegador.','erro');const d={id:uid(),modelo:mid,v:{},hid:{},st:{},lk:{},criado:Date.now(),alt:Date.now()};const W=new GW(M,d);
  if(branco){GRG.apagarAval(W)}GRG.inicio(W);d.titulo=(branco?'Nova · ':'')+gxTitulo(W);gxS().docs.push(d);save();return d}
/* editor */
async function gxEditor(m,d){const M=await gxModelo(d.modelo);if(!M){m.innerHTML=rvHd('table','Grelha','')+`<div class="alert">${ic('alert',15)} O modelo Excel desta grelha não está neste navegador. Importe de novo o ficheiro.</div><button class="btn" id="gx-v">${ic('back',14)} Voltar</button>`;$('#gx-v').onclick=()=>{GXU.doc=null;vReview()};return}
  const W=GXU.W&&GXU.W.doc===d&&GXU.W.M===M?GXU.W:(GXU.W=new GW(M,d));const F=GRG.folhas(W);if(!GXU.folha||!F.some(f=>f.k===GXU.folha))GXU.folha=F[0]&&F[0].k;const fo=F.find(f=>f.k===GXU.folha);
  let sn=GXU.folha;if(sn==='@alunos'){if(!GXU.aluno||!fo.alunos.some(a=>a.S.name===GXU.aluno))GXU.aluno=fo.alunos[0].S.name;sn=GXU.aluno}
  const Sx=W.S(sn);
  m.innerHTML=`<div class="rvhd"><button class="btn" id="gx-v">${ic('back',15)} Grelhas</button><h2 style="min-width:0"><input id="gx-tit" class="gx-tit" value="${esc(d.titulo||'')}" maxlength="160" aria-label="Título"></h2><span class="rvsp"></span>
     <button class="btn" id="gx-max" title="Aumentar a grelha para o ecrã inteiro (Esc para sair)">${document.body.classList.contains('gx-max')?'⤡ Reduzir':'⤢ Aumentar'}</button><button class="btn" id="gx-zm" title="Reduzir">−</button><button class="btn" id="gx-zf" title="Ajustar à largura">${GXU.zoom?Math.round(GXU.zoom*100)+'%':'Ajustar'}</button><button class="btn" id="gx-zp" title="Ampliar">+</button>
     <button class="btn pri" id="gx-pdf">${ic('download',14)} PDF desta folha</button><button class="btn" id="gx-pdft">${ic('download',14)} PDF de tudo</button><button class="btn" id="gx-imp">${ic('printer',14)} Imprimir</button><button class="btn" id="gx-mais" title="Mais">⋯</button></div>
   <div class="seg rvtabs">${F.map(f=>`<button type="button" data-gxt="${esc(f.k)}" class="${f.k===GXU.folha?'on':''}">${esc(f.n)}</button>`).join('')}</div>
   ${GXU.folha==='@alunos'?`<div class="rvrow" style="margin:8px 0"><label for="gx-al"><b>Formando</b></label><select id="gx-al">${fo.alunos.map(a=>`<option value="${esc(a.S.name)}" ${a.S.name===sn?'selected':''}>${esc(GRG.str(W.get(GRG.AFM,a.row,3)))} · ${esc(GRG.str(W.get(GRG.AFM,a.row,4)))}</option>`).join('')}</select><button class="btn" id="gx-ala">‹</button><button class="btn" id="gx-als">›</button><button class="btn" id="gx-pdfa">${ic('download',14)} PDF de todos os formandos</button></div>`:''}
   <div class="gx-wrap" id="gx-wrap"><div id="gx-sz" style="position:relative"><div class="gx-zoom" id="gx-zoom" style="position:absolute;left:0;top:0"><div class="gx-sheet" id="gx-sheet"></div></div></div></div>`;
  $('#gx-v').onclick=()=>{GXU.doc=null;GXU.W=null;document.body.classList.remove('gx-max');vReview()};
  $('#gx-tit').onchange=e=>{d.titulo=e.target.value.trim().slice(0,160);d.alt=Date.now();save()};
  m.querySelectorAll('[data-gxt]').forEach(b=>b.onclick=()=>{GXU.folha=b.dataset.gxt;vReview()});
  const al=$('#gx-al');if(al){al.onchange=()=>{GXU.aluno=al.value;vReview()};const idx=fo.alunos.findIndex(a=>a.S.name===sn);$('#gx-ala').disabled=idx<=0;$('#gx-als').disabled=idx>=fo.alunos.length-1;
    $('#gx-ala').onclick=()=>{GXU.aluno=fo.alunos[idx-1].S.name;vReview()};$('#gx-als').onclick=()=>{GXU.aluno=fo.alunos[idx+1].S.name;vReview()};
    $('#gx-pdfa').onclick=e=>gxPdf(W,fo.alunos.map(a=>a.S.name),GRG.nomePdf(W,'@alunos','Todos os formandos'),e.currentTarget)}
  const zf=f=>{GXU.zoom=f;gxDesenhar(W,Sx)};$('#gx-zf').onclick=()=>zf(GXU.zoom?null:1);$("#gx-zm").onclick=()=>zf(Math.max(.3,(GXU.zoom||gxFit(W,Sx))-.1));$("#gx-zp").onclick=()=>zf(Math.min(3,(GXU.zoom||gxFit(W,Sx))+.1));
  $('#gx-pdf').onclick=e=>gxPdf(W,[sn],GRG.nomePdf(W,GXU.folha==='@alunos'?'@aluno':sn,GXU.folha==='@alunos'?GRG.str(W.get(sn,11,11))+' '+GRG.str(W.get(sn,11,4)):null),e.currentTarget);
  $('#gx-pdft').onclick=e=>{const L=[];for(const f of F){if(f.k==='@alunos')f.alunos.forEach(a=>L.push(a.S.name));else L.push(f.k)}gxPdf(W,L,GRG.nomePdf(W,'@tudo'),e.currentTarget)};
  $('#gx-imp').onclick=()=>gxImprimir(W,[sn]);
  $('#gx-max').onclick=()=>{document.body.classList.toggle('gx-max');vReview()};
  $('#gx-mais').onclick=()=>gxMaisDlg(W,d);
  gxDesenhar(W,Sx);
  if(!gxEditor._r){gxEditor._r=1;addEventListener('resize',()=>{if(GXU.doc&&!GXU.zoom&&UI.rvTab==='gx'){const W2=GXU.W;const s2=W2&&W2.S(GXU.folha==='@alunos'?GXU.aluno:GXU.folha);if(s2)gxDesenhar(W2,s2)}})}}
function gxFit(W,Sx){const A=GR.area(W,Sx,false);const g=GR.geo(W,Sx,A.rows,A.cols);const wr=$('#gx-wrap');const w=wr?wr.clientWidth-26:1000;return Math.max(.3,Math.min(1.6,w/g.W))}
function gxDesenhar(W,Sx){const box=$('#gx-sheet');if(!box)return;const A=GR.area(W,Sx,false);const R=GR.html(W,Sx,{rows:A.rows,cols:A.cols,edit:true,edFn:z=>gxEd(W,Sx,z)});box.style.width=R.g.W+'px';box.style.height=R.g.H+'px';box.innerHTML=R.html;GXU.g=R.g;GXU.S=Sx;GXU.A=A;
  const z=GXU.zoom||gxFit(W,Sx);const zm=$('#gx-zoom');zm.style.transform=`scale(${z})`;zm.style.width=R.g.W+'px';zm.style.height=R.g.H+'px';const sz=$('#gx-sz');sz.style.width=Math.ceil(R.g.W*z)+'px';sz.style.height=Math.ceil(R.g.H*z)+'px';const zb=$('#gx-zf');if(zb)zb.textContent=GXU.zoom?Math.round(GXU.zoom*100)+'%':'Ajustar ('+Math.round(z*100)+'%)';
  box.onclick=e=>{const cb=e.target.closest('[data-cb]');if(cb){gxMudar(W,Sx,cb.dataset.cb,'@toggle');return}const bt=e.target.closest('[data-macro]');if(bt){gxMacro(W,Sx,bt.dataset.macro);return}const c=e.target.closest('[data-a]');if(c)gxEditar(W,Sx,c.dataset.a)}}
function gxEd(W,Sx,a){const x=W.raw(Sx,a);const xf=W.xf(x&&x.s);const lo=W.doc.lk&&W.doc.lk[Sx.name]&&a in W.doc.lk[Sx.name]?W.doc.lk[Sx.name][a]:null;const prot=Sx.prot||GRG.tipo(W.M)==='grelha';
  if(lo!=null)return !lo;if(prot)return !xf.lk;return !(x&&x.f!=null)}
/* lista de uma validação de dados */
function gxLista(W,Sx,a){const p=GX.ref(a);const D=Sx.dv.find(d=>d.t==='list'&&d.sq.some(g=>p.r>=g.r1&&p.r<=g.r2&&p.c>=g.c1&&p.c<=g.c2));if(!D||!D.f1)return null;
  let f=D.f1.trim();if(/^"/.test(f))return f.replace(/^"|"$/g,'').split(',').map(s=>s.trim()).filter((s,i,L)=>s!==''||i<L.length-1).filter(Boolean);
  try{const v=GF.ev(W.parse(f),W.ctx(Sx,p.r,p.c));const o=[];if(v&&v.rg){const g=v.rg;const [mr]=W.maxRow(g.sh);for(let r=g.r1;r<=Math.min(g.r2,mr);r++)for(let c=g.c1;c<=g.c2;c++){const z=W.get(g.sh,r,c);const s=GRG.str(z);if(s&&!GF.isE(z)&&!o.includes(s))o.push(s)}}else if(v!=null&&!GF.isE(v))o.push(GRG.str(v));return o}catch(_){return null}}
function gxDvNum(Sx,a){const p=GX.ref(a);return Sx.dv.find(d=>(d.t==='whole'||d.t==='decimal')&&d.sq.some(g=>p.r>=g.r1&&p.r<=g.r2&&p.c>=g.c1&&p.c<=g.c2))}
function gxEditar(W,Sx,a){if(!gxEd(W,Sx,a))return;const p=GX.ref(a);const g=GXU.g;const MM=GR.merges(Sx);const mg=MM[p.r+':'+p.c];
  const x0=g.X(mg?mg.c1:p.c),y0=g.Y(mg?mg.r1:p.r);const w=(mg?g.X(mg.c2+1):g.X(p.c+1))-x0,h=(mg?g.Y(mg.r2+1):g.Y(p.r+1))-y0;
  const box=$('#gx-sheet');box.querySelectorAll('.gx-inp,.gx-sel').forEach(e=>e.remove());const L=gxLista(W,Sx,a);const x=W.raw(Sx,a);const xf=W.xf(x&&x.s);const f=W.M.styles.fonts[xf.f]||{};
  const cur=W.get(Sx.name,p.r,p.c);const code=W.fmtCode(xf);let txt=cur==null||GF.isE(cur)?'':typeof cur==='number'?(/%/.test(code)?String(+(cur*100).toFixed(10)).replace('.',',')+'%':String(+cur.toFixed(10)).replace('.',',')):typeof cur==='boolean'?(cur?'VERDADEIRO':'FALSO'):GF.str(cur);
  let el;if(L){el=document.createElement('select');el.innerHTML='<option value=""></option>'+L.map(o=>`<option ${o===txt?'selected':''}>${esc(o)}</option>`).join('')+(txt&&!L.includes(txt)?`<option selected>${esc(txt)}</option>`:'')}
  else{el=document.createElement(xf.w||h>40?'textarea':'input');el.value=txt;if(el.tagName==='INPUT')el.type='text'}
  el.className='gx-inp';el.style.cssText=`left:${x0-1}px;top:${y0-1}px;width:${Math.max(w+2,L?160:60)}px;height:${Math.max(h+2,22)}px;${GR.fontCss(f)}color:#000;`;box.appendChild(el);el.focus();if(el.select&&!L)el.select();
  let feito=false;const ok=(mv)=>{if(feito)return;feito=true;const v=el.value;el.remove();if(v!==txt)gxMudar(W,Sx,a,v);if(mv)gxMover(W,Sx,a,mv)};
  el.onkeydown=e=>{if(e.key==='Escape'){feito=true;el.remove()}else if(e.key==='Enter'&&!(el.tagName==='TEXTAREA'&&e.altKey)){e.preventDefault();ok(e.shiftKey?'up':'down')}else if(e.key==='Tab'){e.preventDefault();ok(e.shiftKey?'left':'right')}};
  el.onblur=()=>setTimeout(()=>ok(null),0);if(L)el.onchange=()=>ok(null)}
function gxMover(W,Sx,a,dir){const p=GX.ref(a);const A=GXU.A;let ri=A.rows.indexOf(p.r),ci=A.cols.indexOf(p.c);for(let k=0;k<400;k++){if(dir==='down')ri++;else if(dir==='up')ri--;else if(dir==='right')ci++;else ci--;if(ri<0||ci<0||ri>=A.rows.length||ci>=A.cols.length)return;const z=GX.addr(A.rows[ri],A.cols[ci]);if(gxEd(W,Sx,z)&&!(GR.merges(Sx)[A.rows[ri]+':'+A.cols[ci]]&&GR.merges(Sx)[A.rows[ri]+':'+A.cols[ci]].r1!==A.rows[ri])){setTimeout(()=>gxEditar(W,Sx,z),0);return}}}
function gxValor(W,Sx,a,v){const x=W.raw(Sx,a);const xf=W.xf(x&&x.s);const code=W.fmtCode(xf);const s=String(v).trim();if(s==='')return null;
  if(/^(verdadeiro|true)$/i.test(s))return true;if(/^(falso|false)$/i.test(s))return false;
  const pc=/^([-+]?\d+(?:[.,]\d+)?)\s*%$/.exec(s);if(pc)return +pc[1].replace(',','.')/100;
  if(/^[-+]?\d+(?:[.,]\d+)?$/.test(s)){let n=+s.replace(',','.');if(/%/.test(code)&&n>1)n=n/100;return n}
  const dt=/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})$/.exec(s);if(dt){let y=+dt[3];if(y<100)y+=2000;return Math.round((Date.UTC(y,+dt[2]-1,+dt[1])-Date.UTC(1899,11,30))/864e5)}
  return s.slice(0,32000)}
function gxMudar(W,Sx,a,v){const d=W.doc;const ant=d.v[Sx.name]&&a in d.v[Sx.name]?d.v[Sx.name][a]:undefined;
  let val;if(v==='@toggle'){const p=GX.ref(a);const c=W.get(Sx.name,p.r,p.c);val=!(c===true||c===1)}else val=gxValor(W,Sx,a,v);
  const dv=gxDvNum(Sx,a);if(dv&&typeof val==='number'&&dv.f1!=null&&/^-?[\d.]+$/.test(dv.f1)){const lo=+dv.f1,hi=dv.f2!=null&&/^-?[\d.]+$/.test(dv.f2)?+dv.f2:null;const bad=dv.op==='between'||!dv.op?(val<lo||(hi!=null&&val>hi)):dv.op==='greaterThanOrEqual'?val<lo:dv.op==='lessThanOrEqual'?val>lo:dv.op==='greaterThan'?val<=lo:false;
    if(bad||(dv.t==='whole'&&val!==Math.round(val))){toast(dv.msg||('Valor inválido nesta célula'+(hi!=null?' (de '+lo+' a '+hi+')':'')+'.'),'erro');return}}
  if(typeof val==='string'&&gxDvNum(Sx,a)){toast('Esta célula só aceita números.','erro');return}
  if(a==='F4'&&Sx.name===GRG.AFM&&GRG.tipo(W.M)==='grelha'&&GRG.str(W.get(GRG.AFM,4,6))!==''&&confirm('Deseja apagar todas as avaliações?')){GRG.apagarAval(W)}
  GXU.hist.push({doc:d.id,sn:Sx.name,a,ant});if(GXU.hist.length>200)GXU.hist.shift();
  W.set(Sx.name,a,val);const msgs=GRG.depois(W,Sx.name,a,true);d.alt=Date.now();save();msgs.forEach(t=>toast(t,'aviso'));
  const F=GRG.folhas(W);if(GXU.folha!=='@alunos'&&!F.some(f=>f.k===GXU.folha)){GXU.folha=F[0].k}
  if(['E50','E457','F4'].includes(a)&&Sx.name===GRG.AFM){vReview();return}gxDesenhar(W,Sx)}
document.addEventListener('keydown',e=>{if(!GXU.doc||UI.rvTab!=='gx')return;if(e.key==='Escape'&&document.body.classList.contains('gx-max')&&!e.target.closest('input,textarea,select')&&!document.querySelector('#drawer.on')){document.body.classList.remove('gx-max');vReview();return}if((e.ctrlKey||e.metaKey)&&e.key==='z'&&!e.target.closest('input,textarea,select')){const h=GXU.hist.filter(x=>x.doc===GXU.doc).pop();if(!h)return;e.preventDefault();GXU.hist.splice(GXU.hist.lastIndexOf(h),1);const W=GXU.W;if(h.ant===undefined){delete W.dv(h.sn)[h.a]}else W.dv(h.sn)[h.a]=h.ant;W.limpar();GRG.depois(W,h.sn,h.a,false);save();vReview()}});
function gxMacro(W,Sx,mc){const m=String(mc).replace(/^.*!/,'').toLowerCase();
  if(/pdf/.test(m))return $('#gx-pdf').click();if(/imprimir|print/.test(m))return $('#gx-imp').click();if(/guardar|save/.test(m)){saveNow();return toast('Grelha guardada!','ok')}
  if(/painel|irpara|inicio|home|voltar|sair/.test(m)){GXU.folha=GRG.tipo(W.M)==='grelha'?GRG.AFM:null;return vReview()}
  if(/macrotest3/.test(m)){W.set(GRG.AFM,'E50','Sim');GRG.depois(W,GRG.AFM,'E50',true);GXU.folha=GRG.TE;save();return vReview()}
  if(/macrojoel/.test(m)){W.set(GRG.AFM,'E457','Sim');GRG.depois(W,GRG.AFM,'E457',true);GXU.folha=GRG.TP;save();return vReview()}
  if(/apagaraval/.test(m)){if(!confirm('Apagar as avaliações desta folha?'))return;if(/tp$/.test(m))GRG.limparRange(W,GRG.TP,'E9:N33');else if(/te$/.test(m))GRG.limparRange(W,GRG.TE,'E9:S33');else GRG.apagarAval(W);save();return gxDesenhar(W,Sx)}
  if(/defs|msgbox|info|mensagem/.test(m))return toast('Grelha da Escola Profissional da Ilha de São Jorge · preencha as células brancas; as contas são feitas como no Excel.','ok');
  toast('Este botão do Excel não tem função aqui.','aviso')}
function gxMaisDlg(W,d){openDrawer('Grelha',`<div class="ed"><p class="hint" style="margin-top:0">Modelo: ${esc((gxS().modelos.find(m=>m.id===d.modelo)||{}).ficheiro||'')}</p>
  <button class="btn" id="gx-dup">${ic('copy',14)} Duplicar esta grelha</button><button class="btn" id="gx-limpa" style="margin-top:6px">${ic('refresh',14)} Apagar todas as avaliações</button>
  <button class="btn" id="gx-repor" style="margin-top:6px">${ic('refresh',14)} Repor como no ficheiro Excel</button><button class="btn" id="gx-del" style="margin-top:6px">${ic('trash',14)} Apagar esta grelha</button></div>`);
  $('#gx-dup').onclick=()=>{const c=JSON.parse(JSON.stringify(d));c.id=uid();c.titulo=(d.titulo||'')+' (cópia)';c.criado=c.alt=Date.now();gxS().docs.push(c);save();closeDrawer();GXU.doc=c.id;GXU.W=null;vReview()};
  $('#gx-limpa').onclick=()=>{if(!confirm('Apagar todas as avaliações desta grelha?'))return;GRG.apagarAval(W);GRG.inicio(W);d.alt=Date.now();save();closeDrawer();vReview()};
  $('#gx-repor').onclick=()=>{if(!confirm('Repor tudo como está no ficheiro Excel importado? Perde o que escreveu aqui.'))return;d.v={};d.hid={};d.st={};d.lk={};W.limpar();GRG.inicio(W);d.alt=Date.now();save();closeDrawer();vReview()};
  $('#gx-del').onclick=()=>{if(!confirm('Apagar a grelha «'+(d.titulo||'')+'»?'))return;gxS().docs=gxS().docs.filter(x=>x!==d);GXU.doc=null;GXU.W=null;save();closeDrawer();vReview()}}
/* páginas → PDF (uma imagem por página, à resolução de impressão) */
async function gxPaginasHtml(W,L){const ctx={data:new Date().toLocaleDateString('pt-PT'),hora:new Date().toLocaleTimeString('pt-PT',{hour:'2-digit',minute:'2-digit'}),fich:(gxS().modelos.find(m=>m.id===W.doc.modelo)||{}).ficheiro||''};const P=[];
  for(const sn of L){const Sx=W.S(sn);if(!Sx)continue;for(const pg of GR.paginas(W,Sx))P.push(GR.pagHtml(W,Sx,pg,{...ctx,folha:sn}))}return P}
async function gxPdf(W,L,nome,btn){if(!window.jspdf||!window.html2canvas)return toast('Não foi possível criar o PDF neste navegador.','erro');const P=await gxPaginasHtml(W,L);if(!P.length)return toast('Nada para exportar.','erro');
  const t0=btn&&btn.innerHTML;if(btn){btn.disabled=true;btn.innerHTML=ic('download',14)+' A criar o PDF…'}
  const host=document.createElement('div');host.style.cssText='position:fixed;left:-20000px;top:0;z-index:-1';document.body.appendChild(host);
  try{if(document.fonts&&document.fonts.ready)await document.fonts.ready;let pdf=null;
    for(let i=0;i<P.length;i++){host.innerHTML=P[i];const el=host.firstElementChild;const wpx=parseFloat(el.style.width),hpx=parseFloat(el.style.height);const land=wpx>hpx;
      await Promise.all([...el.querySelectorAll('img')].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r})));
      const cv=await window.html2canvas(el,{scale:3,backgroundColor:'#ffffff',logging:false,useCORS:true,width:wpx,height:hpx,windowWidth:wpx});
      const fmt=[wpx*25.4/96,hpx*25.4/96];if(!pdf)pdf=new window.jspdf.jsPDF({unit:'mm',format:land?[fmt[1],fmt[0]]:fmt,orientation:land?'landscape':'portrait',compress:true});else pdf.addPage(land?[fmt[1],fmt[0]]:fmt,land?'landscape':'portrait');
      pdf.addImage(cv.toDataURL('image/jpeg',.93),'JPEG',0,0,fmt[0],fmt[1],undefined,'FAST');if(btn)btn.innerHTML=ic('download',14)+` A criar o PDF… ${i+1}/${P.length}`}
    pdf.setProperties({title:nome.replace(/\.pdf$/,''),creator:'Spruce Review',author:S.cfg.professor||''});pdf.save(nome);toast('PDF descarregado: '+nome,'ok')}
  catch(e){console.warn(e);toast('Não foi possível criar o PDF: '+(e&&e.message||e),'erro')}finally{host.remove();if(btn){btn.disabled=false;btn.innerHTML=t0}}}
async function gxImprimir(W,L){const P=await gxPaginasHtml(W,L);const fr=document.createElement('iframe');fr.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(fr);
  const land=P[0]&&/width:(\d+\.?\d*)px;height:(\d+\.?\d*)px/.exec(P[0]);const L2=land&&+land[1]>+land[2];
  fr.srcdoc=`<!doctype html><html><head><meta charset="utf-8"><style>@page{size:A4 ${L2?'landscape':'portrait'};margin:0}body{margin:0}${GX_FONTES}${GR.css}.gx-page{page-break-after:always}.gx-page:last-child{page-break-after:auto}</style></head><body>${P.join('')}</body></html>`;
  fr.onload=()=>{setTimeout(()=>{try{fr.contentWindow.print()}catch(_){}setTimeout(()=>fr.remove(),60000)},400)}}
/* estilos do separador */
(()=>{const st=document.createElement('style');st.textContent=GX_FONTES+GR.css+`
html body .gx-wrap{overflow:auto;background:#e7e5e4;border:1px solid var(--line);border-radius:12px;padding:12px;margin-top:10px;max-height:calc(100vh - 230px);min-height:300px}
html body .gx-zoom{transform-origin:0 0;box-shadow:0 2px 12px #0002}html body .gx-tit{font:inherit;font-weight:700;border:1px solid transparent;background:transparent;width:min(60vw,640px);padding:4px 6px;border-radius:8px}html body .gx-tit:hover,html body .gx-tit:focus{border-color:var(--line);background:var(--panel)}
@media (prefers-color-scheme:dark){html body .gx-wrap{background:#2a2624}}
html body.gx-max .cab,html body.gx-max .top,html body.gx-max .rod,html body.gx-max .rvnav{display:none!important}html body.gx-max #view{max-width:none;padding:8px 12px}html body.gx-max .gx-wrap{max-height:calc(100vh - 150px)}`;document.head.appendChild(st)})();
