/* 1.232 · Jornal › Entrevistas: guiões de entrevista, respostas escritas pelo professor ou pelo aluno numa ligação privada (/entrevista.html, cifrada com eduspruce_autoav, sem SQL novo), exportação e peça no jornal */
const ENT_MODELO=()=>({id:uid(),titulo:'À conversa com um(a) aluno/a do PROFIJ',tag:'PROFIJ II · Operador/a de Logística',eyebrow:'A voz dos alunos',
  intro:'O teu percurso, as tuas escolhas e os teus sonhos. Conta-nos como tem sido a tua experiência no curso.',
  grupos:[{t:'A tua escolha',s:'Como tudo começou.',qs:['Porque decidiste ingressar no curso de Operador/a de Logística?','Antes de entrares no curso, sabias o que era a logística?','O que mais te surpreendeu neste curso?','Que diferenças encontras entre este curso e o ensino regular?']},
   {t:'O dia a dia no curso',s:'As tuas aprendizagens e os teus desafios.',qs:['Qual é a atividade de que mais gostaste até agora?','Qual tem sido o teu maior desafio?','Achas que este curso te está a ajudar a ser mais responsável? Porquê?','A logística é uma área profissional em que te imaginas a trabalhar no futuro?','Que importância tem a logística numa ilha como São Jorge?']},
   {t:'O teu futuro',s:'O que esperas das próximas etapas.',qs:['Estás entusiasmado/a com a Formação Prática em Contexto de Trabalho? Porquê?','Onde gostarias de realizar essa formação?','Consideras que escolher um curso profissionalizante é uma boa opção? Porquê?','Como imaginas o teu futuro daqui a cinco anos?','Que conselho darias a um(a) colega que estivesse a pensar ingressar neste curso?','Se tivesses de descrever o curso em três palavras, quais escolherias?']}],
  rapidaT:'Sem tempo para pensar!',rapida:['Disciplina favorita?','Teoria ou prática?','Trabalhar sozinho/a ou em equipa?','Computador ou empilhador?','A tua maior qualidade?','Algo que precisas de melhorar?','A profissão dos teus sonhos?','Um objetivo para este ano?','Uma palavra que te define?','Voltarias a escolher este curso?'],modelo:true});
function ENT(){const {j,y}=JN();j.guioes=Array.isArray(j.guioes)?j.guioes:[];if(!j.guioes.length&&!j.guioesIni){j.guioes.push(ENT_MODELO());j.guioesIni=1}y.ent=Array.isArray(y.ent)?y.ent:[];return {G:j.guioes,L:y.ent,y}}
const entPergs=g=>{const o=[];(g.grupos||[]).forEach((gr,gi)=>(gr.qs||[]).forEach((q,qi)=>o.push({id:'p'+gi+'_'+qi,q,g:gi})));(g.rapida||[]).forEach((q,i)=>o.push({id:'r'+i,q,rap:1}));return o};
const entTot=e=>(e.qs||[]).length;const entFeitas=e=>(e.qs||[]).filter(q=>String((e.resp||{})[q.id]||'').trim()).length;
function entTexto(e){const L=[String(JN().cfg.nome||'Jornal Escolar').toUpperCase(),e.titulo,...(e.tag?[e.tag]:[]),...(e.quem?['Entrevistado/a: '+e.quem]:[]),...(e.turma?['Turma/curso: '+e.turma]:[]),''];let rap=false;
  (e.qs||[]).forEach(q=>{if(q.rap&&!rap){rap=true;L.push(String(e.rapidaT||'Ronda rápida').toUpperCase(),'')}const r=String((e.resp||{})[q.id]||'').trim()||'[Por responder]';L.push(q.rap?q.q:'RC – '+q.q,q.rap?r:'Aluno/a – '+r,'')});return L.join('\n')}
/* guião em texto: «# Parte», «> subtítulo», «- pergunta»; «## Ronda rápida» (título opcional depois de «##») */
function entGuiaoTxt(g){let t='';(g.grupos||[]).forEach(gr=>{t+='# '+gr.t+'\n'+(gr.s?'> '+gr.s+'\n':'')+(gr.qs||[]).map(q=>'- '+q).join('\n')+'\n\n'});if((g.rapida||[]).length)t+='## '+(g.rapidaT||'Ronda rápida')+'\n'+g.rapida.map(q=>'- '+q).join('\n')+'\n';return t.trim()}
function entGuiaoLer(txt){const G=[],R=[];let cur=null,rap=false,rT='';String(txt).split('\n').forEach(l=>{const s=l.trim();if(!s)return;
  if(/^##/.test(s)){rap=true;rT=s.replace(/^#+\s*/,'')||'Ronda rápida';return}if(/^#/.test(s)){rap=false;cur={t:s.replace(/^#+\s*/,''),s:'',qs:[]};G.push(cur);return}
  if(/^>/.test(s)){if(cur&&!rap)cur.s=s.replace(/^>\s*/,'');return}const q=s.replace(/^[-*•\d.)\s]+/,'').trim();if(!q)return;if(rap)R.push(q);else{if(!cur){cur={t:'Perguntas',s:'',qs:[]};G.push(cur)}cur.qs.push(q)}});
  return {grupos:G.filter(g=>g.qs.length),rapida:R,rapidaT:rT||'Ronda rápida'}}
const entUrl=c=>location.origin+location.pathname.replace(/[^/]*$/,'')+'entrevista.html#'+c;
async function entChaves(code){const te=new TextEncoder();const id=aaHex(await crypto.subtle.digest('SHA-256',te.encode('es-en-id:'+code))).slice(0,40);
  const base=await crypto.subtle.importKey('raw',te.encode(code),'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:te.encode('es-en-k:'+id),iterations:150000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);return {id,k}}
function entDadosAluno(e){const {cfg}=JN();const grupos=[];(e.qs||[]).filter(q=>!q.rap).forEach(q=>{let g=grupos[q.g];if(!g)g=grupos[q.g]={t:(e.grupos[q.g]||{}).t||'',s:(e.grupos[q.g]||{}).s||'',qs:[]};g.qs.push({id:q.id,q:q.q})});
  return {v:1,jornal:cfg.nome||'Jornal Escolar',ano:jnAnoNome(),titulo:e.titulo,tag:e.tag||'',eyebrow:e.eyebrow||'',intro:e.intro||'',quem:e.quem||'',grupos:grupos.filter(Boolean),rapidaT:e.rapidaT||'Ronda rápida',rapida:(e.qs||[]).filter(q=>q.rap).map(q=>({id:q.id,q:q.q})),resp:e.resp||{}}}
async function entPortalAbrir(e,dias){if(e.portal){try{await entPortalFechar(e)}catch(_){}}const code=aaCodigo(10);const {id,k}=await entChaves(code);
  const expira=new Date(Date.now()+Math.min(60,dias||14)*864e5).toISOString();const sb=await aaSb();const r=await sb.from('eduspruce_autoav').insert({id,dados:await aaCifrar(entDadosAluno(e),k),expira});
  if(r.error)throw new Error(aaErro(r.error));e.portal={code,expira:Date.parse(expira),criado:Date.now()};save();return e.portal}
async function entPortalFechar(e){if(!e.portal)return;try{await entPortalImportar(e)}catch(_){}const {id}=await entChaves(e.portal.code);const sb=await aaSb();const rd=await sb.from('eduspruce_autoav').delete().eq('id',id);if(rd&&rd.error)throw new Error(aaErro(rd.error));e.portal=null;save()}
async function entPortalImportar(e){if(!e.portal)return 0;const {id,k}=await entChaves(e.portal.code);const sb=await aaSb();const r=await sb.from('eduspruce_autoav_resp').select('id,conteudo').eq('sessao',id).order('id');if(r.error)throw new Error(aaErro(r.error));
  const L=r.data||[];if(!L.length)return 0;const x=L[L.length-1];if(e.rid===x.id)return 0;const o=await aaDecifrar(x.conteudo,k);if(!o||typeof o!=='object'||!o.resp||typeof o.resp!=='object')return 0;
  const ids=new Set((e.qs||[]).map(q=>q.id));e.resp=e.resp||{};Object.keys(o.resp).forEach(q=>{if(ids.has(q))e.resp[q]=esTxtOk(o.resp[q],4000)});if(o.quem&&!e.quem)e.quem=esTxtOk(o.quem,80);
  e.rid=x.id;e.recebida=Date.now();if(e.estado==='rascunho'||!e.estado)e.estado='recebida';save();return 1}
async function entVerTodos(){if(!window.__esPronto||!S.jornal||typeof jnOn!=='function'||!jnOn())return;let L;try{L=ENT().L}catch(_){return}for(const e of L){if(!e.portal)continue;try{if(await entPortalImportar(e)){toast('Respostas recebidas · '+(e.quem||e.titulo),'ok');if(UI.jnTab==='entrevistas'&&$('#jn-c'))jnEntrevistas()}if(Date.now()>e.portal.expira)await entPortalFechar(e)}catch(er){console.warn('[EduSpruce] entrevistas:',er.message)}}}
setTimeout(function entCiclo(){entVerTodos().finally(()=>setTimeout(entCiclo,120000))},30000);
const ENT_EST=[['rascunho','Por responder','#6e6e73'],['recebida','Respostas recebidas','#d98b00'],['revista','Revista','#2f7fd0'],['autorizada','Publicação autorizada','#1a7f37']];
function jnEntrevistas(){const {G,L}=ENT();const c=$('#jn-c');
  c.innerHTML=`<div class="card"><div class="row" style="gap:8px"><button class="btn pri" id="en-n">${ic('plus',15)} Nova Entrevista</button><button class="btn" id="en-g">${ic('list',15)} Guiões (${G.length})</button><span class="sp1"></span><span class="mut">${L.length} entrevista(s)</span></div>
   <p class="hint" style="margin:8px 0 0">Cada entrevista segue um guião. Pode escrever as respostas aqui ou dar ao aluno uma ligação privada para responder no telemóvel; as respostas chegam sozinhas. Tudo vai cifrado e nada fica no aparelho do aluno. A publicação deve ser autorizada de acordo com os procedimentos da escola.</p></div>
   ${L.length?`<div class="en-grid">${L.slice().sort((a,b)=>(b.criada||0)-(a.criada||0)).map(e=>{const n=entFeitas(e),t=entTot(e),st=ENT_EST.find(x=>x[0]===e.estado)||ENT_EST[0];
     return `<div class="card en-c" data-en="${e.id}" tabindex="0" role="button"><div class="row" style="gap:6px"><span class="tag" style="--ac:${st[2]};border-color:${st[2]};color:${st[2]}">${st[1]}</span>${e.portal?`<span class="tag" title="Ligação ativa até ${esc(new Date(e.portal.expira).toLocaleDateString('pt-PT'))}">${ic('send',11)} Ligação</span>`:''}${e.peca?`<span class="tag">${ic('pen',11)} Peça</span>`:''}</div>
       <b style="display:block;margin-top:8px">${esc(e.titulo)}</b><span class="mut">${esc(e.quem||'Entrevistado/a por indicar')}${e.turma?' · '+esc(e.turma):''}</span>
       <div class="en-bar" aria-label="${n} de ${t} respostas"><i style="width:${t?n/t*100:0}%"></i></div><span class="mut" style="font-size:12px">${n} de ${t} respostas</span></div>`}).join('')}</div>`
   :`<div class="card empty">${ic('mic',30)}<br><b>Ainda não há entrevistas</b><br><span class="mut">Comece pelo guião «À conversa com um(a) aluno/a do PROFIJ» ou crie o seu.</span><br><br><button class="btn pri" data-enn>${ic('plus',15)} Nova Entrevista</button></div>`}`;
  $('#en-n').onclick=entNovaDlg;$$('[data-enn]').forEach(b=>b.onclick=entNovaDlg);$('#en-g').onclick=entGuioesDlg;
  $$('[data-en]').forEach(el=>{const f=()=>entAbrir(el.dataset.en);el.onclick=f;el.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();f()}}})}
function entNovaDlg(){const {G}=ENT();if(!G.length){toast('Crie primeiro um guião.');return entGuiaoDlg(null)}
  openDrawer('Nova Entrevista',`<div class="ed"><label>Guião</label><select id="enn-g">${G.map(g=>`<option value="${g.id}">${esc(g.titulo)}</option>`).join('')}</select>
   <label>Entrevistado/a <span class="mut">(nome ou pseudónimo a apresentar no jornal — opcional)</span></label><input id="enn-q" maxlength="80" autocomplete="off">
   <label>Turma / curso <span class="mut">(opcional)</span></label><input id="enn-t" maxlength="80" autocomplete="off">
   <div class="row" style="margin-top:12px"><span class="sp1"></span><button class="btn pri" id="enn-ok">${ic('check',15)} Criar</button></div></div>`);
  $('#enn-ok').onclick=()=>{const {G,L}=ENT();const g=G.find(x=>x.id===$('#enn-g').value);if(!g)return;
    const e={id:uid(),gid:g.id,titulo:g.titulo,tag:g.tag||'',eyebrow:g.eyebrow||'',intro:g.intro||'',grupos:(g.grupos||[]).map(x=>({t:x.t,s:x.s||''})),rapidaT:g.rapidaT||'Ronda rápida',qs:entPergs(g),resp:{},quem:$('#enn-q').value.trim(),turma:$('#enn-t').value.trim(),estado:'rascunho',criada:Date.now()};
    L.push(e);save();closeDrawer();entAbrir(e.id)}}
function entAbrir(id){const {L}=ENT();const e=L.find(x=>x.id===id);if(!e)return;const R=e.resp=e.resp||{};
  const campo=q=>`<div class="en-q"><label for="enq-${q.id}">${esc(q.q)}</label>${q.rap?`<input id="enq-${q.id}" data-enq="${q.id}" maxlength="400" value="${esc(R[q.id]||'')}">`:`<textarea id="enq-${q.id}" data-enq="${q.id}" rows="3" maxlength="4000">${esc(R[q.id]||'')}</textarea>`}</div>`;
  let h='',gAnt=-1,rap=false,n=0;(e.qs||[]).forEach(q=>{if(q.rap){if(!rap){rap=true;h+=`<h4 class="en-h">${esc(e.rapidaT||'Ronda rápida')}</h4><div class="en-rap">`}h+=campo(q);return}
    if(q.g!==gAnt){gAnt=q.g;const gr=(e.grupos||[])[q.g]||{};h+=`<h4 class="en-h">Parte ${String(q.g+1).padStart(2,'0')} · ${esc(gr.t||'')}</h4>`}n++;h+=campo(Object.assign({},q,{q:String(n).padStart(2,'0')+'. '+q.q}))});if(rap)h+='</div>';
  const p=e.portal;
  openDrawer(e.titulo,`<div class="ed">${e.tag?`<p class="mut" style="margin-top:0">${esc(e.tag)}</p>`:''}
   <div class="jn-g2"><div><label>Entrevistado/a</label><input id="en-quem" maxlength="80" value="${esc(e.quem||'')}"></div><div><label>Turma / curso</label><input id="en-tur" maxlength="80" value="${esc(e.turma||'')}"></div></div>
   <label>Estado</label><select id="en-est">${ENT_EST.map(([k,l])=>`<option value="${k}" ${e.estado===k?'selected':''}>${l}</option>`).join('')}</select>
   <div class="card en-lig"><b>${ic('send',14)} Responder no telemóvel</b>${p?`<p class="mut" style="margin:6px 0">Ligação ativa até ${esc(new Date(p.expira).toLocaleDateString('pt-PT'))}. As respostas chegam sozinhas (de 2 em 2 minutos).</p>
     <div class="en-qr" id="en-qr"></div><input id="en-url" readonly value="${esc(entUrl(p.code))}" style="width:100%"><div class="row" style="gap:6px;margin-top:6px"><button class="btn sm" id="en-cp">${ic('copy',13)} Copiar ligação</button><button class="btn sm" id="en-rx">${ic('download',13)} Receber agora</button><button class="btn sm" id="en-up">${ic('refresh',13)} Atualizar perguntas</button><button class="btn sm dng" id="en-fx">Retirar ligação</button></div>`
     :`<p class="mut" style="margin:6px 0">O aluno abre uma página só dele, responde e envia. A ligação deixa de funcionar ao fim do prazo ou quando a retirar.</p><div class="row" style="gap:6px"><select id="en-d" style="max-width:140px"><option value="7">7 dias</option><option value="14" selected>14 dias</option><option value="30">30 dias</option></select><button class="btn sm pri" id="en-ab">${ic('send',13)} Criar ligação</button></div>`}</div>
   <div id="en-qs">${h}</div>
   <div class="row" style="gap:6px;margin-top:12px;flex-wrap:wrap"><button class="btn" id="en-cop">${ic('copy',14)} Copiar</button><button class="btn" id="en-txt">${ic('download',14)} Guardar (.txt)</button><button class="btn" id="en-pc">${ic('pen',14)} ${e.peca?'Abrir peça':'Criar peça no jornal'}</button><button class="btn dng" id="en-x">${ic('trash',14)}</button><span class="sp1"></span><button class="btn pri" id="en-ok">${ic('check',15)} Guardar</button></div></div>`);
  const ler=()=>{e.quem=$('#en-quem').value.trim();e.turma=$('#en-tur').value.trim();e.estado=$('#en-est').value;$$('[data-enq]').forEach(i=>{const v=i.value;if(v.trim())R[i.dataset.enq]=v;else delete R[i.dataset.enq]});save()};
  const volta=()=>{if(UI.jnTab==='entrevistas'&&$('#jn-c'))jnEntrevistas()};
  $('#en-ok').onclick=()=>{ler();closeDrawer();volta()};
  $('#en-cop').onclick=async()=>{ler();try{await navigator.clipboard.writeText(entTexto(e));toast('Entrevista copiada','ok')}catch(_){prompt('Copie o texto:',entTexto(e))}};
  $('#en-txt').onclick=()=>{ler();download('entrevista-'+(e.quem||'aluno').toLowerCase().replace(/[^a-z0-9à-ú]+/gi,'-')+'.txt','﻿'+entTexto(e),'text/plain;charset=utf-8')};
  $('#en-pc').onclick=()=>{ler();const {y}=JN();let pc=e.peca&&y.pecas.find(x=>x.id===e.peca);if(pc){closeDrawer();return jnPecaDlg(pc)}
    pc={id:uid(),titulo:e.titulo+(e.quem?' — '+e.quem:''),tipo:'Entrevista',estado:entFeitas(e)?'escrita':'ideia',autor:'',foto:'',prazo:'',edicao:jnEdicaoPara(''),notas:entTexto(e),criada:Date.now(),fotosOk:false};
    y.pecas.push(pc);e.peca=pc.id;save();toast('Peça criada em Peças','ok');closeDrawer();volta()};
  $('#en-x').onclick=async()=>{if(!confirm('Apagar esta entrevista e as respostas?'))return;if(e.portal){try{await entPortalFechar(e)}catch(_){}}const {y}=JN();y.ent=y.ent.filter(x=>x!==e);save();closeDrawer();volta()};
  if(p){aaQrLib().then(()=>{const q=$('#en-qr');if(q)q.innerHTML=aaQR(entUrl(p.code))}).catch(()=>{});
    $('#en-cp').onclick=async()=>{try{await navigator.clipboard.writeText(entUrl(p.code));toast('Ligação copiada','ok')}catch(_){$('#en-url').select()}};
    $('#en-rx').onclick=async()=>{ler();try{const n=await entPortalImportar(e);toast(n?'Respostas recebidas':'Ainda sem respostas novas',n?'ok':'');if(n)entAbrir(e.id)}catch(er){toast(er.message,'erro')}};
    $('#en-up').onclick=async()=>{ler();try{await entPortalImportar(e);const d=Math.max(1,Math.round((p.expira-Date.now())/864e5));await entPortalAbrir(e,d);toast('Ligação nova criada com as respostas atuais','ok');entAbrir(e.id)}catch(er){toast(er.message,'erro')}};
    $('#en-fx').onclick=async()=>{if(!confirm('Retirar a ligação do aluno? As respostas já enviadas são recebidas antes.'))return;ler();try{await entPortalFechar(e);entAbrir(e.id)}catch(er){toast(er.message,'erro')}}}
  else $('#en-ab').onclick=async ev=>{ev.currentTarget.disabled=true;ler();try{await entPortalAbrir(e,+$('#en-d').value);entAbrir(e.id)}catch(er){toast(er.message,'erro');ev.currentTarget.disabled=false}}}
function entGuioesDlg(){const {G}=ENT();openDrawer('Guiões de Entrevista',`<div class="ed"><p class="hint" style="margin-top:0">Os guiões servem para todos os anos letivos. Mudar um guião não altera as entrevistas já criadas.</p>
  ${G.map(g=>`<div class="row en-gl" style="gap:6px"><b style="flex:1">${esc(g.titulo)}</b><span class="mut">${entPergs(g).length} perguntas</span><button class="btn sm" data-eng="${g.id}">${ic('pen',13)} Editar</button><button class="btn sm" data-enc="${g.id}" title="Duplicar">${ic('copy',13)}</button></div>`).join('')||'<p class="mut">Sem guiões.</p>'}
  <div class="row" style="gap:6px;margin-top:12px"><button class="btn pri" id="eng-n">${ic('plus',14)} Novo Guião</button><button class="btn" id="eng-m">${ic('plus',14)} Juntar o modelo PROFIJ</button></div></div>`);
  $$('[data-eng]').forEach(b=>b.onclick=()=>entGuiaoDlg(G.find(g=>g.id===b.dataset.eng)));
  $$('[data-enc]').forEach(b=>b.onclick=()=>{const g=G.find(x=>x.id===b.dataset.enc);if(!g)return;G.push(Object.assign(JSON.parse(JSON.stringify(g)),{id:uid(),titulo:g.titulo+' (cópia)',modelo:false}));save();entGuioesDlg()});
  $('#eng-n').onclick=()=>entGuiaoDlg(null);$('#eng-m').onclick=()=>{G.push(ENT_MODELO());save();entGuioesDlg()}}
function entGuiaoDlg(g){const {G}=ENT();const novo=!g;if(novo)g={id:uid(),titulo:'',tag:'',eyebrow:'',intro:'',grupos:[],rapida:[],rapidaT:'Ronda rápida'};
  openDrawer(novo?'Novo Guião':'Editar Guião',`<div class="ed"><label>Título</label><input id="eg-t" maxlength="120" value="${esc(g.titulo)}" placeholder="Ex.: À conversa com um(a) aluno/a do PROFIJ">
   <div class="jn-g2"><div><label>Etiqueta</label><input id="eg-tag" maxlength="80" value="${esc(g.tag||'')}" placeholder="Ex.: PROFIJ II · Operador/a de Logística"></div><div><label>Antetítulo</label><input id="eg-ey" maxlength="60" value="${esc(g.eyebrow||'')}" placeholder="Ex.: A voz dos alunos"></div></div>
   <label>Introdução para o aluno</label><textarea id="eg-i" rows="2" maxlength="400">${esc(g.intro||'')}</textarea>
   <label>Perguntas</label><textarea id="eg-q" rows="16" style="font-family:ui-monospace,monospace;font-size:13px">${esc(entGuiaoTxt(g))}</textarea>
   <p class="hint"><b># Título</b> começa uma parte · <b>&gt; texto</b> é o subtítulo da parte · <b>- pergunta</b> é uma pergunta · <b>## Título</b> começa a ronda rápida (respostas curtas).</p>
   <div class="row" style="margin-top:8px">${novo?'':`<button class="btn dng" id="eg-x">${ic('trash',14)} Apagar</button>`}<span class="sp1"></span><button class="btn pri" id="eg-ok">${ic('check',15)} Guardar</button></div></div>`);
  $('#eg-ok').onclick=()=>{const t=$('#eg-t').value.trim();if(!t){alert('Indique o título.');return}const P=entGuiaoLer($('#eg-q').value);if(!P.grupos.length&&!P.rapida.length){alert('Escreva pelo menos uma pergunta.');return}
    Object.assign(g,{titulo:t,tag:$('#eg-tag').value.trim(),eyebrow:$('#eg-ey').value.trim(),intro:$('#eg-i').value.trim()},P);if(novo)G.push(g);save();entGuioesDlg()};
  if($('#eg-x'))$('#eg-x').onclick=()=>{if(!confirm('Apagar o guião «'+g.titulo+'»? As entrevistas já feitas mantêm-se.'))return;const i=G.indexOf(g);if(i>=0)G.splice(i,1);save();entGuioesDlg()}}
/* separador «Entrevistas» no Jornal (o original desenha o Painel por baixo e este troca o conteúdo) */
{const _v=vJornal;vJornal=function(){const ent=UI.jnTab==='entrevistas';if(ent)UI.jnTab='painel';try{_v.apply(this,arguments)}finally{if(ent)UI.jnTab='entrevistas'}
  const tb=$('.jn-tabs');if(!tb||!jnOn())return;let b=tb.querySelector('[data-jt="entrevistas"]');
  if(!b){b=document.createElement('button');b.dataset.jt='entrevistas';b.innerHTML=ic('mic',15)+' Entrevistas';tb.insertBefore(b,tb.querySelector('[data-jt="equipa"]'));b.onclick=()=>{UI.jnTab='entrevistas';vJornal()}}
  if(ent){tb.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));jnEntrevistas()}};}
{const st=document.createElement('style');st.id='entrevistas-css';st.textContent=`
html body .en-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
html body .en-c{cursor:pointer;margin:0}html body .en-c:hover{border-color:var(--acc,#14685d)}
html body .en-bar{height:6px;background:var(--line,#e5e5ea);border-radius:99px;overflow:hidden;margin:10px 0 4px}html body .en-bar>i{display:block;height:100%;background:var(--acc,#14685d)}
html body .en-h{margin:18px 0 6px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--acc,#14685d)}
html body .en-q{margin:8px 0}html body .en-q label{font-weight:600}html body .en-q textarea,html body .en-q input{width:100%}
html body .en-rap{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}@media(max-width:600px){html body .en-rap{grid-template-columns:1fr}}
html body .en-lig{margin:12px 0;padding:12px}html body .en-qr svg{width:140px;height:140px;display:block;margin:6px 0}
html body .en-gl{padding:8px 0;border-top:1px solid var(--line,#e5e5ea)}
html body.est-sge .en-bar,html body.est-sge .en-bar>i,html body.est-sge .en-c{border-radius:0}`;document.head.appendChild(st)}
