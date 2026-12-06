/* ---------- versão independente: Turmas, Dados, partilha e arranque ---------- */
function rvTurmasV(m){const L=S.turmas;
  m.innerHTML=rvHd('users','Turmas',`<label class="btn" for="rvt-pdf" title="PDF da grelha ou da lista da turma: números, nomes, curso, disciplina, formador, projeto e ano letivo">${ic('upload',15)} Importar PDF da turma</label><input type="file" id="rvt-pdf" accept=".pdf,application/pdf" hidden><button class="btn pri" id="rvt-nova">${ic('plus',15)} Nova turma</button>`)+
   (L.length?`<div class="rvgr">${L.map(t=>{const c=rvCurso(t.ck||rvCursoDe(t));return `<button type="button" class="rvcard" data-rvtu="${t.id}"><b>${esc(t.nome)}</b><span class="mut">${esc(c?c.n:'Curso por escolher')} · TIC, Módulo 03</span><span>${ic('users',13)} ${(t.alunos||[]).length} alunos${t.info&&t.info.disc?' · '+esc(t.info.disc):''}</span></button>`}).join('')}</div>`
   :`<div class="rvvazio">${ic('users',40)}<h3>Comece por criar uma turma</h3><p>Escolha o curso (Mecatrónica, Agropecuária, Turismo Ambiental e Rural ou Ação Educativa) e cole a lista de alunos. Depois crie a avaliação em Avaliações.</p></div>`);
  $('#rvt-nova').onclick=()=>rvTurmaDlg(null);$('#rvt-pdf').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)rvTurmaPdf(f)};m.querySelectorAll('[data-rvtu]').forEach(b=>b.onclick=()=>rvTurmaDlg(S.turmas.find(t=>t.id===b.dataset.rvtu)))}
function rvTurmaDlg(t,pre){const novo=!t;t=t||{id:uid(),nome:'',ck:'',alunos:[]};const P=pre||{};const I=Object.assign({},t.info||{},P.info||{});
  const AL=P.alunos||t.alunos||[];const lista=AL.map(a=>(a.num?a.num+';':'')+a.nome+(a.proc?';'+a.proc:'')).join('\n');const nomeT=P.nome||t.nome,ckT=P.ck||t.ck||rvCursoDe(t),pjT=P.projeto||t.projeto||'';
  openDrawer(novo?'Nova turma':'Editar turma',`<div class="ed"><label>Nome da turma</label><input id="rvt-n" maxlength="60" value="${esc(nomeT)}" placeholder="Ex.: 10.º A">
   <label>Curso</label><select id="rvt-c">${RV_CURSOS.map(c=>`<option value="${c.k}" ${ckT===c.k?'selected':''}>${esc(c.n)}</option>`).join('')}</select>
   <label>Código do projeto <span class="mut">(opcional, aparece nos relatórios)</span></label><input id="rvt-pj" maxlength="60" value="${esc(pjT)}" placeholder="ACORES2030-FSE+-…">
   <label>Curso (como no programa da escola)</label><input id="rvt-ic" maxlength="120" value="${esc(I.curso||'')}" placeholder="A06 - Turismo Ambiental e Rural (25-28)">
   <label>Disciplina</label><input id="rvt-id" maxlength="120" value="${esc(I.disc||'')}" placeholder="1400 - Tecnologias da Informação e Comunicação">
   <label>Formador(a)</label><input id="rvt-if" maxlength="120" value="${esc(I.formador||'')}"><label>Módulo / UFCD</label><input id="rvt-im" maxlength="120" value="${esc(I.modulo||'')}" placeholder="003"><label>Ano letivo</label><input id="rvt-ia" maxlength="20" value="${esc(I.ano||'')}" placeholder="2026/2027">
   <label>Alunos</label><p class="hint" style="margin-top:0">Um por linha: <code>número;nome</code>, <code>número;nome;n.º de processo</code> ou só o nome. Pode colar do Excel.</p><textarea id="rvt-a" rows="12" placeholder="1;Aluno Exemplo&#10;2;Aluna Exemplo">${esc(lista)}</textarea>
   <div class="rvbar" style="margin-top:12px"><button class="btn pri" id="rvt-ok">${ic('check',14)} Guardar</button>${novo?'':`<button class="btn" id="rvt-del">${ic('trash',14)} Apagar turma</button>`}</div></div>`);
  $('#rvt-ok').onclick=()=>{const nome=$('#rvt-n').value.trim();if(!nome)return toast('Escreva o nome da turma','erro');const ck=$('#rvt-c').value;const C=rvCurso(ck);
    const ant=new Map((t.alunos||[]).map(a=>[normT(a.nome),a]));const al=[];
    String($('#rvt-a').value).split(/\r?\n/).forEach((l,i)=>{const c=l.split(/[;\t]/).map(s=>s.trim().replace(/^"|"$/g,'')).filter(Boolean);if(!c.length)return;
      let proc=(c.find(z=>/^\d{5,9}$/.test(z))||'');const r=c.filter(z=>z!==proc);let num='',nm=r[0]||'';if(r.length>1&&/^\d{1,3}$/.test(r[0])){num=r[0];nm=r[1]}else{const x=nm.match(/^(\d{1,9})[\s.)-]+(.+)$/);if(x){if(x[1].length>4&&!proc)proc=x[1];else num=x[1];nm=x[2]}}
      if(!nm||/^(n|n\.º|num|número|nome)$/i.test(nm))return;const v=ant.get(normT(nm));al.push({id:v?v.id:uid(),num:num||String(al.length+1),nome:nm.slice(0,120),...(proc?{proc}:{})})});
    const info={curso:$('#rvt-ic').value.trim(),disc:$('#rvt-id').value.trim(),formador:$('#rvt-if').value.trim(),modulo:$('#rvt-im').value.trim(),ano:$('#rvt-ia').value.trim()};
    Object.assign(t,{nome:nome.slice(0,60),projeto:$('#rvt-pj').value.trim().slice(0,60),info,ck,curso:C?C.n:'',disciplina:'TIC',oferta:'profissional',alunos:al});if(novo)S.turmas.push(t);save();closeDrawer();toast('Turma guardada · '+al.length+' alunos','ok');vReview()};
  const d=$('#rvt-del');if(d)d.onclick=()=>{if(!confirm('Apagar a turma «'+t.nome+'»? As avaliações já criadas ficam.'))return;S.turmas=S.turmas.filter(x=>x!==t);save();closeDrawer();vReview()}}
/* importar a turma de um PDF (grelha de avaliação ou lista da turma): números de processo, nomes e dados da turma */
async function rvPdfLinhas(f){const lib=window.pdfjsLib;if(!lib)throw new Error('leitor de PDF indisponível');const doc=await lib.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false}).promise;const L=[],items=[];
  for(let p=1;p<=Math.min(doc.numPages,30);p++){const pg=await doc.getPage(p);const tc=await pg.getTextContent();const it=tc.items.filter(i=>i.str&&i.str.trim()).map(i=>({t:i.str.trim(),x:i.transform[4],y:Math.round(i.transform[5]),p}));items.push(...it);
    const rows=[];for(const i of it.sort((a,b)=>b.y-a.y||a.x-b.x)){let r=rows.find(r=>Math.abs(r.y-i.y)<=2.5);if(!r)rows.push(r={y:i.y,it:[]});r.it.push(i)}rows.forEach(r=>{r.it.sort((a,b)=>a.x-b.x);L.push(r.it)})}
  return {L,items}}
async function rvTurmaPdf(f){try{toast('A ler «'+f.name+'»…','ok');const {L,items}=await rvPdfLinhas(f);const T=items.map(i=>i.t);
    const al=[],vistos=new Set();for(const row of L){for(let k=0;k<row.length;k++){const m=/^(\d{7})(?:\s+(.+))?$/.exec(row[k].t);if(!m)continue;let nome=m[2]||'';let j=k+1;while(!nome&&j<row.length){if(/\p{L}{2,}/u.test(row[j].t)&&!/^\d/.test(row[j].t))nome=row[j].t;j++}
        nome=nome.replace(/\s+(\d+([.,]\d+)?\s*)+(Sim|Não)?\s*$/,'').replace(/\s+(Sim|Não)$/,'').trim();if(!nome||vistos.has(m[1]))continue;vistos.add(m[1]);al.push({num:String(al.length+1),proc:m[1],nome})}}
    const info={};T.forEach(t=>{let m;
      if(!info.curso&&(m=/^([A-Z]?\d{2,3}) - (.+\(\d{2}-\d{2}\))$/.exec(t)))info.curso=t;
      else if(!info.disc&&/^\d{4} - \S/.test(t))info.disc=t;
      else if(!info.formador&&/^[1-9]\d{0,2} - [A-ZÁ-Ú][\p{L}'’.-]+( [\p{L}'’.-]+)+$/u.test(t)&&!/\(\d{2}-\d{2}\)/.test(t))info.formador=t;
      if(!info.projeto&&(m=/(ACORES\s?2030-[\w+]+-\d{5,})/i.exec(t)))info.projeto=m[1];
      if(!info.ano&&(m=/Ano Letivo (\d{4}\/\d{4})/i.exec(t)))info.ano=m[1];
      if(!info.modulo&&(m=/^(0\d{2}(?: - .+)?)$/.exec(t)))info.modulo=m[1]});
    if(!info.modulo){const mi=items.find(i=>/^M[óo]dulo:?$/i.test(i.t));if(mi){const near=items.filter(i=>i.p===mi.p&&Math.abs(i.y-mi.y)<=3&&i.x>mi.x).sort((a,b)=>a.x-b.x)[0];if(near&&/^\d{2,4}/.test(near.t))info.modulo=near.t}}
    if(!al.length)return toast('Não encontrei alunos neste PDF (procuro números de processo com 7 algarismos seguidos do nome).','erro');
    const cod=info.curso?info.curso.split(' - ')[0]:'';const ck=rvCursoDe({curso:info.curso||''});
    const ex=S.turmas.find(t=>cod&&(t.nome===cod||normT(t.nome).startsWith(normT(cod)+' ')))||null;
    rvTurmaDlg(ex,{nome:ex?ex.nome:(cod||f.name.replace(/\.pdf$/i,'').replace(/^TURMA[_ ]?/i,'')),ck,projeto:info.projeto||'',alunos:al,info:{curso:info.curso||'',disc:info.disc||'',formador:info.formador||'',modulo:info.modulo||'',ano:info.ano||''}});
    toast(al.length+' alunos encontrados'+(ex?' · confirme para atualizar a turma «'+ex.nome+'»':' · confirme e guarde'),'ok')}
  catch(e){console.warn(e);toast('Não foi possível ler o PDF: '+(e&&e.message||e),'erro')}}
function rvBaixarTxt(nome,txt,tipo){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:tipo||'application/json'}));a.download=nome;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function rvDadosV(m){const d=RV();const nAl=d.av.reduce((s,a)=>s+a.al.length,0);const kb=Math.round(rvEstadoTxt().length/1024);
  m.innerHTML=rvHd('gear','Dados e definições','')+`<section class="rvpanel"><h3>${ic('pencil',16)} Escola, professor e disciplina</h3><p class="hint" style="margin-top:0">Aparecem no cabeçalho da app, nos relatórios e no histórico.</p><div class="ed">
    <label>Escola</label><input data-rvcf="escola" maxlength="120" value="${esc(S.cfg.escola||'')}"><label>Ano letivo</label><input data-rvcf="ano" maxlength="20" value="${esc(S.cfg.ano||'')}" placeholder="2026/2027">
    <label>Professor</label><input data-rvcf="professor" maxlength="80" value="${esc(S.cfg.professor||'')}"><label>Disciplina</label><input data-rvcf="disciplina" maxlength="80" value="${esc(S.cfg.disciplina||'')}"></div></section>
   <section class="rvpanel"><h3>${ic('download',16)} Cópia de segurança</h3><p class="hint" style="margin-top:0">Tudo fica guardado só neste navegador (${S.turmas.length} turmas, ${d.av.length} avaliações, ${nAl} sites, ${d.enun.length} enunciados · ${kb} KB). Descarregue uma cópia regularmente: se limpar os dados do navegador ou mudar de computador, é com ela que recupera tudo. Contém nomes de alunos: guarde-a num local seguro.</p>
    <div class="rvbar"><button class="btn pri" id="rvd-exp">${ic('download',14)} Descarregar cópia</button><label class="btn" for="rvd-f">${ic('upload',14)} Abrir cópia…</label><input type="file" id="rvd-f" accept=".json,application/json" hidden></div></section>
   <section class="rvpanel"><h3>${ic('trash',16)} Apagar</h3><p class="hint" style="margin-top:0">Apaga todos os dados desta ferramenta neste navegador.</p><button class="btn" id="rvd-del">${ic('trash',14)} Apagar tudo</button></section>
   ${RV_WEB?`<section class="rvpanel"><h3>${ic('file',16)} Versão num só ficheiro</h3><p class="hint" style="margin-top:0">A mesma ferramenta num ficheiro HTML que abre sem internet instalada. A análise automática dos sites funciona melhor aqui, na webapp.</p><a class="btn" href="Spruce-Review.html" download>${ic('download',14)} Descarregar HTML</a></section>`:''}
   <p class="hint">Inclui html2canvas, jsPDF e fflate (licença MIT) e a fonte Carlito (licença SIL OFL), para as grelhas e os PDF.</p>
   <p class="hint">Spruce Review v${RV_VERSAO} · ${RV_WEB?'webapp':'ficheiro HTML'} · parte da EduSpruce.</p>`;
  m.querySelectorAll('[data-rvcf]').forEach(i=>i.onchange=()=>{const k=i.dataset.rvcf;S.cfg[k]=i.value.trim().slice(0,+i.maxLength||120)||RV_ESC_DEF[k];i.value=S.cfg[k];save();rvCabApp();toast('Guardado','ok')});
  $('#rvd-exp').onclick=async()=>{let o=JSON.parse(rvEstadoTxt());try{const G=gxS();o.gxm={};for(const mo of G.modelos){const M=await gxModelo(mo.id);if(M)o.gxm[mo.id]=M}}catch(_){}rvBaixarTxt('spruce-review-copia-'+isoHoje()+'.json',JSON.stringify(o))};
  $('#rvd-f').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(String(r.result));if(!o||o.app!=='spruce-review')throw 0;
      if(!confirm('Substituir os dados deste navegador pelos da cópia de '+new Date(o.t||Date.now()).toLocaleString('pt-PT')+'?'))return;const gm=o.gxm&&typeof o.gxm==='object'?o.gxm:null;rvAplicarEstado(o);saveNow();if(gm)(async()=>{for(const k in gm){try{await gxModeloGuardar(k,gm[k])}catch(e){toast(e.message,'erro')}}})();UI.rvEd=null;UI.rvTab='av';vReview();toast('Cópia aberta','ok')}catch(_){toast('Ficheiro inválido: não é uma cópia do Spruce Review','erro')}};r.readAsText(f)};
  $('#rvd-del').onclick=()=>{if(!confirm('Apagar TODOS os dados (turmas, avaliações, correções)? Não há volta atrás sem uma cópia.'))return;if(!confirm('Tem a certeza?'))return;rvAplicarEstado({});saveNow();UI.rvEd=null;UI.rvTab='tur';vReview();toast('Dados apagados','ok')}}
/* sem turma: leva às Turmas */
{const _n=rvNovaDlg;rvNovaDlg=function(){if(!rvTurmas().length){UI.rvTab='tur';UI.rvEd=null;vReview();return toast('Crie primeiro a turma (curso e alunos).','aviso')}return _n.apply(this,arguments)}}
/* a página privada do aluno precisa da conta EduSpruce: aqui fica o relatório */
rvAlPartilhar=function(m,av,E,al){m.innerHTML=`<section class="rvpanel"><h3>${ic('printer',16)} Relatório individual</h3><p class="hint" style="margin-top:0">Exporte em PDF (ou imprima) e entregue ao aluno.</p><div class="rvbar"><button class="btn pri" id="rv-pdf">${ic('download',14)} Exportar PDF</button><button class="btn" id="rv-rel">${ic('printer',14)} Imprimir</button></div><p class="hint">O PDF fica com o nome «${esc(rvPdfNome(al))}».</p></section>
  <section class="rvpanel"><h3>${ic('send',16)} Página privada do aluno</h3><p class="hint" style="margin:0">${esc(RV_SO_ES)}</p></section>`;$('#rv-rel').onclick=()=>rvRelatorio(av,E,[al]);$('#rv-pdf').onclick=e=>rvPdfAluno(av,E,al,e.currentTarget)};
/* PDF descarregado diretamente: «Teste Prático - Nome do Aluno - M3 TIC.pdf» (sem a janela de impressão) */
const rvPdfNome=al=>('Teste Prático - '+String(al.nome||'Aluno').replace(/[\\/:*?"<>|#&'%{}$!`=@+]/g,' ').replace(/\s+/g,' ').trim()+' - M3 TIC').slice(0,150)+'.pdf';
function rvRelHtml(av,E,L){let h='';const o=window.open;window.open=()=>({document:{write:x=>{h+=x},close(){}},print(){},focus(){}});try{rvRelatorio(av,E,L)}finally{window.open=o}return h}
async function rvPdfAluno(av,E,al,btn){if(!window.jspdf||!window.html2canvas)return toast('Não foi possível criar o PDF neste navegador.','erro');
  const html=rvRelHtml(av,E,[al]);if(!html)return;if(btn){btn.disabled=true;btn.dataset.t=btn.innerHTML;btn.innerHTML=ic('download',14)+' A criar o PDF…'}
  const fr=document.createElement('iframe');fr.setAttribute('aria-hidden','true');fr.style.cssText='position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;background:#fff';document.body.appendChild(fr);
  try{await new Promise(ok=>{fr.onload=ok;fr.srcdoc=html});const d=fr.contentDocument;d.body.style.margin='0';d.body.style.padding='0 38px';
    await Promise.all([...d.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r})));fr.style.height=(d.documentElement.scrollHeight+20)+'px';
    const ESC=2,cv=await window.html2canvas(d.body,{scale:ESC,backgroundColor:'#ffffff',useCORS:true,logging:false,windowWidth:794});
    const pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait'});const MX=0,MY=12,W=210,H=297-2*MY;const pxmm=cv.width/W,lim=Math.floor(H*pxmm);
    const top0=d.body.getBoundingClientRect().top;const cortes=[...d.body.querySelectorAll('header,.rvcl,h1,.sub,.tot,h2,tr,p,figure,footer,table')].map(e=>Math.round((e.getBoundingClientRect().bottom-top0)*ESC)).filter(y=>y>0).sort((a,b)=>a-b);
    let y=0,pg=0;while(y<cv.height-4){let fim=Math.min(cv.height,y+lim);if(fim<cv.height){const c=cortes.filter(v=>v>y+lim*.5&&v<=y+lim);if(c.length)fim=c[c.length-1]}
      const sl=document.createElement('canvas');sl.width=cv.width;sl.height=fim-y;sl.getContext('2d').drawImage(cv,0,y,cv.width,fim-y,0,0,cv.width,fim-y);
      if(pg)pdf.addPage();pdf.addImage(sl.toDataURL('image/jpeg',.92),'JPEG',MX,MY,W,(fim-y)/pxmm);pg++;y=fim}
    pdf.setProperties({title:rvPdfNome(al).replace(/\.pdf$/,''),author:S.cfg.professor||'',creator:'Spruce Review'});pdf.save(rvPdfNome(al));rvLog(al,'Relatório exportado em PDF');save();toast('PDF descarregado: '+rvPdfNome(al),'ok')}
  catch(e){console.warn(e);toast('Não foi possível criar o PDF: '+(e&&e.message||e),'erro')}
  finally{fr.remove();if(btn){btn.disabled=false;btn.innerHTML=btn.dataset.t}}}
rvPortalTodosDlg=function(){toast(RV_SO_ES,'aviso')};
/* arranque */
(async()=>{$('#dw-x').onclick=closeDrawer;$('#dwscrim').onclick=closeDrawer;addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer()});
  await rvCarregar();rvCabApp();RV();if(!S.turmas.length&&!RV().av.length)UI.rvTab='tur';vReview();
  if(RV_WEB&&'serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})})();
