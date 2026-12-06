/* ---------- Grelhas: regras das macros (VBA) das grelhas da escola, refeitas em JavaScript ----------
   Grelha de Avaliação (folha «Avaliação Final Modular»):
   E49 n.º de elementos de avaliação (2–10) → mostra/oculta as colunas I:P e as linhas 40:47 (Macro5);
   E50 «Sim» → folha «Avaliação - Teste Escrito» visível e R9:R33 = AE9:AE33 (macroteste); «Não» → oculta e R editável;
   E457 «Sim» → folha «Trabalho Prático» visível e Q9:Q33 = AG9:AG33 (macrotestepratrico); «Não» → oculta;
   F4 (curso) → pergunta se apaga as avaliações (continue/clearcontents) e acerta as caixas de estado (boxes);
   Teste Escrito E370 n.º de perguntas (12–30) → colunas de perguntas visíveis (E…).
   Mecanismo de Recuperação: só fórmulas e listas (sem regras de VBA que mudem o conteúdo). */
const GRG={};
GRG.AFM='Avaliação Final Modular';GRG.TE='Avaliação - Teste Escrito';GRG.TP='Trabalho Prático';GRG.QD='Quadro - Atitudes e Valores';GRG.MRA='Mecanismo de Recup. de Faltas';
GRG.tipo=M=>M.sheets.some(s=>s.name===GRG.AFM)?'grelha':M.sheets.some(s=>s.name===GRG.MRA)?'mra':'livro';
/* folhas dos formandos: a linha da «Avaliação Final Modular» de que cada folha depende (D11) */
GRG.alunos=function(W){const L=[];for(const S of W.M.sheets){if(S.name===GRG.QD||S.name===GRG.AFM)continue;const x=S.cells.D11,k=S.cells.K11;const m=x&&x.f&&/Avalia[çc][ãa]o Final Modular'?!\$?D\$?(\d+)$/.exec(x.f);const mk=k&&k.f&&/Avalia[çc][ãa]o Final Modular'?!\$?C\$?(\d+)$/.exec(k.f);if(m&&mk&&m[1]===mk[1])L.push({S,row:+m[1]})}
  const by={};for(const o of L.filter(o=>o.row>=9&&o.row<=33)){const p=by[o.row];if(!p||(!W.vis(p.S)&&W.vis(o.S)))by[o.row]=o}return Object.values(by).sort((a,b)=>a.row-b.row)};
GRG.str=v=>v==null?'':GF.str(v).trim();
GRG.temAluno=(W,r)=>{const v=W.get(GRG.AFM,r,4);return GRG.str(v)!==''&&!GF.isE(v)};
/* folhas a mostrar (por ordem) */
GRG.folhas=function(W){const t=GRG.tipo(W.M);if(t==='mra')return [{k:GRG.MRA,n:'Mecanismo de Recuperação'}];
  if(t!=='grelha')return W.M.sheets.filter(S=>W.vis(S)).map(S=>({k:S.name,n:S.name}));
  const o=[{k:GRG.AFM,n:'Avaliação Final'}];const e50=GRG.str(W.get(GRG.AFM,50,5)),e457=GRG.str(W.get(GRG.AFM,457,5));
  if(e457==='Sim'&&W.S(GRG.TP))o.push({k:GRG.TP,n:'Trabalho Prático'});if(e50==='Sim'&&W.S(GRG.TE))o.push({k:GRG.TE,n:'Teste Escrito'});
  if(W.S(GRG.QD))o.push({k:GRG.QD,n:'Atitudes e Valores'});
  const A=GRG.alunos(W).filter(a=>GRG.temAluno(W,a.row));if(A.length)o.push({k:'@alunos',n:'Formandos ('+A.length+')',alunos:A});return o};
GRG.limparRange=(W,sn,ref)=>{const g=GX.rng(ref);if(!g)return;for(let r=g.r1;r<=g.r2;r++)for(let c=g.c1;c<=g.c2;c++){const a=GX.addr(r,c);const S=W.S(sn);const x=S&&S.cells[a];if(x&&x.f!=null&&!(W.doc.v[sn]&&a in W.doc.v[sn]))continue;W.dv(sn)[a]=null}W.limpar()};
/* apagar todas as avaliações (como o «clearcontents» do Excel) */
GRG.apagarAval=function(W){if(GRG.tipo(W.M)==='grelha'){if(W.S(GRG.TP))GRG.limparRange(W,GRG.TP,'E9:N33');if(W.S(GRG.TE))GRG.limparRange(W,GRG.TE,'E9:S33');
    for(const a of GRG.alunos(W))['D18:E25','D27:E29','D31:E34','D36:E38'].forEach(r=>GRG.limparRange(W,a.S.name,r));
    GRG.limparRange(W,GRG.AFM,'I9:P33');GRG.limparRange(W,GRG.AFM,'S9:S33');if(GRG.str(W.get(GRG.AFM,457,5))!=='Sim')GRG.limparRange(W,GRG.AFM,'Q9:Q33');if(GRG.str(W.get(GRG.AFM,50,5))!=='Sim')GRG.limparRange(W,GRG.AFM,'R9:R33');GRG.limparRange(W,GRG.AFM,'W9:W33')}
  else if(GRG.tipo(W.M)==='mra'){['D9','P9','B13:B62','H13:H62','M13:M62','P13:P62'].forEach(r=>GRG.limparRange(W,GRG.MRA,r))}};
GRG.lock=(W,sn,a,v)=>{const o=W.doc.lk||(W.doc.lk={});(o[sn]||(o[sn]={}))[a]=v};
/* aplica as regras depois de uma alteração (sn,a) — devolve mensagens para o professor */
GRG.depois=function(W,sn,a,ui){const msg=[];if(GRG.tipo(W.M)!=='grelha')return msg;const R=GX.ref(a);
  if(sn===GRG.AFM){
    if(a==='E49'||a==='*'){let n=Math.round(+W.get(GRG.AFM,49,5)||2);n=Math.max(2,Math.min(10,n));const k=n-2;const cols=['P','O','N','M','L','K','J','I'];
      cols.forEach((L,i)=>{const on=i<k;W.hide(GRG.AFM,'c',GX.colN(L),!on);if(!on&&a==='E49'){GRG.limparRange(W,GRG.AFM,L+'9:'+L+'33')}});
      for(let i=0;i<8;i++){const on=i<k;W.hide(GRG.AFM,'r',40+i,!on);if(!on&&a==='E49')GRG.limparRange(W,GRG.AFM,'E'+(40+i))}
      if(a==='E49'){const s=['E38','E39','E40','E41','E42','E43','E44','E45','E46','E47'].reduce((x,z)=>x+(+W.get(GRG.AFM,GX.ref(z).r,5)||0),0);if(Math.abs(s-0.7)>1e-6)msg.push('A soma das cotações dos elementos de avaliação tem de ser 70%.')}}
    if(a==='E50'||a==='*'){const sim=GRG.str(W.get(GRG.AFM,50,5))==='Sim';for(let r=9;r<=33;r++){const z='R'+r;if(sim){W.dv(GRG.AFM)[z]={f:'AE'+r};GRG.lock(W,GRG.AFM,z,true)}else{const cur=W.doc.v[GRG.AFM]&&W.doc.v[GRG.AFM][z];if(cur&&typeof cur==='object'&&'f' in cur)W.dv(GRG.AFM)[z]=null;GRG.lock(W,GRG.AFM,z,false)}}
      if(a==='E50'&&sim)msg.push('Quando utilizar a grelha do teste escrito, as notas do teste vêm dessa grelha (não se escrevem à mão na coluna do teste).')}
    if(a==='E457'||a==='*'){const sim=GRG.str(W.get(GRG.AFM,457,5))==='Sim';for(let r=9;r<=33;r++){const z='Q'+r;if(sim){W.dv(GRG.AFM)[z]={f:'AG'+r};GRG.lock(W,GRG.AFM,z,true)}else{const cur=W.doc.v[GRG.AFM]&&W.doc.v[GRG.AFM][z];if(cur&&typeof cur==='object'&&'f' in cur)W.dv(GRG.AFM)[z]=null;GRG.lock(W,GRG.AFM,z,false)}}}
    if(a==='F4'&&ui){/* curso mudou: caixas de estado (com aluno = ✓; sem aluno = cinzento) */W.limpar();for(let r=9;r<=33;r++){W.dv(GRG.AFM)['A'+r]=GRG.temAluno(W,r)?true:GF.E('#N/A')}}
    W.limpar()}
  if(sn===GRG.TE&&(a==='E370'||a==='*')){let n=Math.round(+W.get(GRG.TE,370,5)||14);n=Math.max(1,Math.min(30,n));for(let c=GX.colN('E');c<=GX.colN('AH');c++)W.hide(GRG.TE,'c',c,c>=GX.colN('E')+n);W.limpar()}
  return msg};
GRG.inicio=function(W){if(GRG.tipo(W.M)!=='grelha')return;['E49','E50','E457'].forEach(a=>GRG.depois(W,GRG.AFM,a==='E49'?'*':a,false));GRG.depois(W,GRG.TE,'*',false)};
/* nome do PDF (como nas macros) */
GRG.nomePdf=function(W,k,extra){const s=(v)=>GRG.str(v).replace(/[\\/:*?"<>|#&'%{}$!`=@+]/g,' ').replace(/\s+/g,' ').trim();const t=GRG.tipo(W.M);
  if(t==='mra'){const x=s(W.get(GRG.MRA,6,24));return (x||'Mecanismo de Recuperação')+'.pdf'}
  if(t!=='grelha')return s(k)+'.pdf';
  const turma=s(W.get(GRG.AFM,56,5)),mod=s(W.get(GRG.AFM,5,18)),disc=s(W.get(GRG.AFM,5,6)),q53=s(W.get(GRG.AFM,53,17))||'Módulo';
  const base=k===GRG.AFM?'Grelha de Avaliação':k===GRG.TP?'Trabalho Prático':k===GRG.TE?'Teste Escrito':k===GRG.QD?'Atitudes e Valores':k==='@tudo'?'Grelha de Avaliação completa':'Domínios de Aprendizagem';
  return [turma,base,k===GRG.AFM||k==='@tudo'?q53:null,extra,mod,disc].filter(Boolean).join(' - ').slice(0,180)+'.pdf'};
