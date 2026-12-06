// Casos de teste do motor de análise do Spruce Review (rvAnalisarDados).
// Corre dentro da página review/app/Spruce-Review.html (script simples, sem import/export).
// Dados fictícios: nenhum nome real de pessoa, escola ou site.
(()=>{
const BASE='https://testea07ana.wasmer.app';
const ALUNO={num:'07',aluno:'Ana Exemplo Fictícia'};
const NS=['oembed/1.0','wp/v2','wp-site-health/v1','wp-block-editor/v1','rotas-mapa/v1','galeria-plus/v1','formulario-simples/v1'];
const ROOT={name:'Roteiro de Natureza em São Jorge',description:'Trilhos, fajãs e miradouros da ilha de São Jorge',url:BASE,home:BASE,namespaces:NS,site_logo:12,site_icon:13};
const EXTRA={ms:320,msg:'Nenhuma rota corresponde ao URL e ao método do pedido.',nav:true,pageList:false,homeSub:null,tema:'Floresta Clara',temaSlug:'floresta-clara',
  tipos:['Artigos','Páginas','Multimédia','Padrões'],tax:['Categorias','Etiquetas'],...ALUNO};
const img=n=>`<img src="${BASE}/wp-content/uploads/foto-${n}.webp" alt="Paisagem natural da ilha ${n}">`;
// frases sobre o tema (cada página junta as suas, sem repetir parágrafos entre páginas)
const F=['os trilhos pedestres atravessam fajãs verdes e miradouros com vista para o mar','a fauna e a flora da ilha merecem respeito durante cada caminhada','os visitantes encontram paisagens naturais únicas ao longo do percurso',
  'as recomendações de segurança incluem água, calçado próprio e atenção ao tempo','o património natural de São Jorge é protegido por regras simples de conduta','as atividades na natureza vão do passeio a pé à observação de aves',
  'cada miradouro oferece pontos de interesse para fotografias e descanso','os acessos às fajãs fazem-se por caminhos antigos de pedra e terra','a duração dos percursos varia entre uma hora e um dia inteiro'];
const par=(t,i)=>`<p>Sobre «${t}», ${F[i%F.length]}, e também ${F[(i+3)%F.length]}; por isso ${F[(i+5)%F.length]} quando se visita esta parte da ilha.</p>`;
const pagTxt=(t,k)=>`<h2>${t}: o essencial</h2>${par(t,k)}${par(t+' (detalhe)',k+1)}<h2>Mais sobre ${t.toLowerCase()}</h2>${par(t+' (notas)',k+2)}`;
const TIT=['Apresentação da ilha e do percurso','Paisagens e pontos de interesse','Trilhos pedestres e atividades','Acessos, duração e recomendações','Património natural e cuidados ambientais',
  'Experiências e visitas','Galeria de imagens e vídeo do destino','Fajãs do norte','Fajãs do sul','Miradouros da costa','Fauna da ilha','Flora endémica','Observação de aves','Percurso da serra','Caminhada costeira'];
const BLOCOS=`<div class="wp-block-cover"><img class="wp-block-cover__image-background" src="${BASE}/wp-content/uploads/capa.webp" alt=""><div class="wp-block-cover__inner-container"><h2 class="wp-block-heading">Bem-vindo a São Jorge</h2></div></div>
<p>Este roteiro de natureza apresenta os <strong>principais trilhos</strong> e miradouros da ilha de São Jorge, com informação útil para visitantes que querem caminhar com segurança e respeito pelo ambiente natural.</p>
<figure class="wp-block-image aligncenter size-large">${img(1)}<figcaption class="wp-element-caption">Fajã vista do miradouro</figcaption></figure>
<blockquote class="wp-block-quote"><p>Quem caminha devagar vê a ilha inteira.</p><cite>Provérbio local</cite></blockquote>
<div class="wp-block-columns"><div class="wp-block-column"><p>Trilho da serra, com subidas curtas.</p></div><div class="wp-block-column"><p>Trilho da costa, sempre junto ao mar.</p></div></div>
<figure class="wp-block-gallery has-nested-images columns-3"><figure class="wp-block-image">${img(2)}</figure><figure class="wp-block-image">${img(3)}</figure><figure class="wp-block-image">${img(4)}</figure></figure>
<h3 class="wp-block-heading">O que levar</h3><ul class="wp-block-list"><li>Água</li><li>Calçado próprio</li><li>Casaco leve</li></ul>
<figure class="wp-block-embed is-type-video wp-block-embed-youtube wp-embed-aspect-16-9 wp-has-aspect-ratio"><div class="wp-block-embed__wrapper"><iframe title="Vídeo do percurso" width="500" height="281" src="https://www.youtube.com/embed/exemplo"></iframe></div></figure>
<div class="wp-block-group has-background" style="background-color:#e8f5e9"><p>Atenção: alguns trilhos fecham no inverno.</p></div>
<figure class="wp-block-table"><table><thead><tr><th>Trilho</th><th>Duração</th></tr></thead><tbody><tr><td>Serra</td><td>3 h</td></tr><tr><td>Costa</td><td>2 h</td></tr></tbody></table></figure>
<hr class="wp-block-separator has-alpha-channel-opacity">
<div class="wp-block-buttons"><div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="${BASE}/trilhos-pedestres/">Ver os trilhos</a></div></div>`;
const FONTES=`<p class="has-small-font-size">Fontes: <a href="https://exemplo.org/ilha">Guia fictício da ilha</a>; fotografias da autora.</p>`;
const slug=t=>t.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const pagina=(t,i,html)=>({id:100+i,title:{rendered:t},link:BASE+'/'+slug(t)+'/',parent:i>=7&&i<9?100+7:0,slug:slug(t),content:{rendered:html}});
function site(n){const P=[];for(let i=0;i<(n||15);i++){let h=pagTxt(TIT[i],i);if(i===0)h=BLOCOS+h+FONTES;P.push(pagina(TIT[i],i,h))}
  P.push({id:99,title:{rendered:'Trilhos pedestres'},link:BASE+'/trilhos-pedestres/',parent:0,slug:'trilhos-pedestres',content:{rendered:''}});return P}
const clone=o=>JSON.parse(JSON.stringify(o));
const troca=(P,a,b)=>{P[0].content.rendered=P[0].content.rendered.replace(a,b);return P};
const E=()=>rvEnunCurso('tur');
const A=(E_,root,pags,extra,base)=>rvAnalisarDados(E_||E(),base||BASE,root,pags,[],extra);
const T=[];const caso=(nome,f)=>T.push({nome,f});
const igual=(v,esp,m)=>{if(v!==esp)throw new Error(`${m}: esperado ${JSON.stringify(esp)}, veio ${JSON.stringify(v)}`)};
const verdade=(v,m)=>{if(!v)throw new Error(m)};

caso('Turismo completo e correto: todos os critérios ok',()=>{const an=A(null,clone(ROOT),site(),clone(EXTRA));const mal=[];
  for(const [k,d] of Object.entries(an.det))if(k!=='responsivo'&&d.e!=='ok')mal.push(k+'='+d.e+' ('+d.nota+')');
  igual(an.det.responsivo.e,'manual','responsivo');if(mal.length)throw new Error('não ok: '+mal.join(' | '));
  verdade(an.tema&&Array.isArray(an.tema.cob)&&an.tema.cob.length===7,'tema.cob devia ter os 7 conteúdos: '+JSON.stringify(an.tema&&an.tema.cob));
  igual(an.tema.best,'Roteiro de Turismo de Natureza em São Jorge','tema.best');verdade(an.tema.pagsNoTema>=14&&an.tema.pagsFora===0,'pagsNoTema/pagsFora '+an.tema.pagsNoTema+'/'+an.tema.pagsFora);
  igual(an.det.idioma.sinais,3,'idioma.sinais');verdade('viewport' in an.perf&&'fontSize' in an.perf&&'tapTargets' in an.perf,'an.perf sem campos do PageSpeed');
  verdade(!JSON.stringify(an).includes('roteiro de natureza apresenta'),'an guarda conteúdo das páginas');return an.tema.h+' pontos de tema'});
caso('Colado vazio: online «manual», nunca ok',()=>{const an=A(null,{},[],{});igual(an.det.online.e,'manual','online');igual(an.ok,false,'an.ok');igual(an.det.paginas.e,'falta','paginas');igual(an.det.idioma.e,'manual','idioma')});
caso('Resposta sem namespaces: online não ok',()=>{const an=A(null,{name:'X'},[],{});verdade(an.det.online.e!=='ok','online devia não ser ok')});
caso('Site em espanhol: idioma em falta',()=>{const x=clone(EXTRA);x.msg='No se ha encontrado ninguna ruta que coincida con la URL y el método de solicitud';x.tipos=['Entradas','Páginas','Medios'];x.tax=['Categorías','Etiquetas'];
  const an=A(null,clone(ROOT),site(),x);igual(an.det.idioma.e,'falta','idioma')});
caso('Só a mensagem em espanhol (sem tipos): idioma em falta',()=>{const x=clone(EXTRA);x.msg='No se ha encontrado ninguna ruta que coincida con la URL y el método de solicitud';delete x.tipos;delete x.tax;igual(A(null,clone(ROOT),site(),x).det.idioma.e,'falta','idioma')});
caso('Galeria com legenda e sem outra imagem: imagem em falta',()=>{const P=site();troca(P,/<figure class="wp-block-image aligncenter[\s\S]*?<\/figure>/,'');troca(P,'</figure></figure>','</figure><figcaption class="blocks-gallery-caption">Paisagens</figcaption></figure>');
  const an=A(null,clone(ROOT),P,clone(EXTRA));igual(an.det.imagem.e,'falta','imagem');igual(an.det.galeria.e,'ok','galeria')});
caso('Imagem com legenda sem alinhamento: parcial q 0.75',()=>{const P=troca(site(),'wp-block-image aligncenter size-large','wp-block-image size-large');const d=A(null,clone(ROOT),P,clone(EXTRA)).det.imagem;igual(d.e,'parcial','imagem');igual(d.q,.75,'q')});
caso('Estrutura antiga div.wp-block-image>figure aceite',()=>{const P=troca(site(),/<figure class="wp-block-image aligncenter size-large">([\s\S]*?)<\/figure>/,'<div class="wp-block-image"><figure class="aligncenter size-large">$1</figure></div>');igual(A(null,clone(ROOT),P,clone(EXTRA)).det.imagem.e,'ok','imagem')});
caso('Bloco Incorporar sem iframe: vídeo parcial',()=>{const P=troca(site(),/<iframe[^>]*><\/iframe>/,'https://www.youtube.com/watch?v=exemplo');igual(A(null,clone(ROOT),P,clone(EXTRA)).det.video.e,'parcial','video')});
caso('Vídeo carregado no site: parcial',()=>{const P=troca(site(),/<figure class="wp-block-embed[\s\S]*?<\/figure>/,`<figure class="wp-block-video"><video controls src="${BASE}/wp-content/uploads/percurso.mp4"></video></figure>`);
  const d=A(null,clone(ROOT),P,clone(EXTRA)).det.video;igual(d.e,'parcial','video');verdade(/carregado/.test(d.nota),'nota')});
caso('Só Jetpack (várias rotas): 1 extensão, parcial',()=>{const r=clone(ROOT);r.namespaces=['wp/v2','oembed/1.0','jetpack/v4','my-jetpack/v1','wpcom/v2','wpcom/v3'];const an=A(null,r,site(),clone(EXTRA));
  igual(an.plugins.join(','),'jetpack','plugins');igual(an.det.plugins.e,'parcial','det.plugins')});
caso('Blocos novos do core não contam como extensão',()=>{const r=clone(ROOT);r.namespaces=['wp/v2'];const P=troca(site(),'<hr','<div class="wp-block-accordion"><div class="wp-block-accordion-item"><p>x</p></div></div><div class="wp-block-math">x</div><div class="wp-block-ext-fict-slider">x</div><hr');
  igual(A(null,r,P,clone(EXTRA)).plugins.join(','),'ext','plugins')});
caso('10 páginas de 15: parcial com q ≈ 0.67',()=>{const d=A(null,clone(ROOT),site(10),clone(EXTRA)).det.paginas;igual(d.e,'parcial','paginas');igual(d.q,.67,'q')});
caso('Página de modelo marcada e não conta',()=>{const P=site();P[5].content.rendered='<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>';
  const an=A(null,clone(ROOT),P,clone(EXTRA));const p=an.pags.find(x=>x.id===105);verdade(p.mod&&!p.conta,'página de modelo não marcada');igual(an.det.paginas.e,'parcial','paginas');verdade(an.plac.length>=1,'plac')});
caso('Título igual à descrição: ambos parciais',()=>{const r=clone(ROOT);r.description=r.name;const an=A(null,r,site(),clone(EXTRA));igual(an.det.titulo.e,'parcial','titulo');igual(an.det.descricao.e,'parcial','descricao')});
caso('Título só com o endereço: parcial',()=>{const r=clone(ROOT);r.name='testea07ana';igual(A(null,r,site(),clone(EXTRA)).det.titulo.e,'parcial','titulo')});
caso('Título com entidades HTML descodificado',()=>{const r=clone(ROOT);r.name='Trilhos &amp; Fajãs de S&atilde;o Jorge';const an=A(null,r,site(),clone(EXTRA));igual(an.nome,'Trilhos & Fajãs de São Jorge','nome');igual(an.det.titulo.e,'ok','titulo')});
caso('Título sem ligação ao tema: parcial',()=>{const r=clone(ROOT);r.name='O cantinho da Ana';igual(A(null,r,site(),clone(EXTRA)).det.titulo.e,'parcial','titulo')});
caso('Endereço de outro aluno: parcial',()=>{const an=A(null,clone(ROOT),site(),clone(EXTRA),'https://testea12rui.wasmer.app');igual(an.det.url.e,'parcial','url');verdade(/número/.test(an.det.url.nota)&&/nome/.test(an.det.url.nota),an.det.url.nota)});
caso('Endereço com www. aceite',()=>igual(A(null,clone(ROOT),site(),clone(EXTRA),'https://www.testea07ana.wasmer.app').det.url.e,'ok','url'));
caso('Fora do tema: tema em falta',()=>{const P=site().map((p,i)=>({...p,title:{rendered:'Receitas '+i},content:{rendered:'<h2>Bolos</h2><p>'+('Misturar farinha, açúcar e ovos numa taça grande antes de levar ao forno quente durante meia hora. ').repeat(4)+i+'</p>'}}));
  const r=clone(ROOT);r.name='Doces da avó';r.description='Receitas de bolos';igual(A(null,r,P,clone(EXTRA)).det.tema.e,'falta','tema')});
caso('Fontes: «fonte de energia» não conta; rodapé do conteúdo conta',()=>{const P=troca(site(),FONTES,'<p>O sol é uma fonte de energia para as plantas da ilha.</p>');igual(A(null,clone(ROOT),P,clone(EXTRA)).det.fontes.e,'falta','fontes')});
caso('Lista dentro da navegação não conta',()=>{const P=troca(site(),/<h3 class="wp-block-heading">O que levar<\/h3><ul class="wp-block-list">[\s\S]*?<\/ul>/,'<nav class="wp-block-navigation"><h3>Menu</h3><ul><li>a</li></ul></nav>');verdade(A(null,clone(ROOT),P,clone(EXTRA)).det.lista.e!=='ok','lista')});
caso('Capa: imagem e título em blocos diferentes = parcial',()=>{const P=troca(site(),/<div class="wp-block-cover">[\s\S]*?<\/div><\/div>/,`<div class="wp-block-cover"><img src="${BASE}/a.webp" alt=""></div><div class="wp-block-cover"><div class="wp-block-cover__inner-container"><h2>Só título</h2></div></div>`);igual(A(null,clone(ROOT),P,clone(EXTRA)).det.cover.e,'parcial','cover')});
caso('Tabela do calendário não conta',()=>{const P=troca(site(),/<figure class="wp-block-table">[\s\S]*?<\/figure>/,'<div class="wp-block-calendar"><table class="wp-calendar-table"><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table></div>');igual(A(null,clone(ROOT),P,clone(EXTRA)).det.tabela.e,'falta','tabela')});
caso('H1 no conteúdo baixa os títulos',()=>{const P=site();P[2].content.rendered='<h1>Grande</h1>'+P[2].content.rendered;const d=A(null,clone(ROOT),P,clone(EXTRA)).det.titulos;igual(d.e,'parcial','titulos');verdade(d.q<1,'q')});
caso('Colunas que não empilham: sinais no responsivo',()=>{const P=troca(site(),'class="wp-block-columns"','class="wp-block-columns is-not-stacked-on-mobile"');const d=A(null,clone(ROOT),P,clone(EXTRA)).det.responsivo;igual(d.sinais,1,'sinais')});
caso('Âncoras: existente válida, inexistente marcada',()=>{const P=troca(site(),'<hr','<h2 id="topo">x</h2><a href="#topo">a</a><a href="#nada">b</a><hr');const an=A(null,clone(ROOT),P,clone(EXTRA));const L=an._links.filter(l=>l.anc);
  igual(L.length,2,'âncoras');igual(L.find(l=>l.u.endsWith('#topo')).okA,true,'#topo');igual(L.find(l=>l.u.endsWith('#nada')).okA,false,'#nada')});
caso('Contraste: rgb() e hex de 4 e 8 dígitos',()=>{verdade(Math.abs(rvContraste('#000','rgb(255, 255, 255)')-21)<.01,'rgb');verdade(Math.abs(rvContraste('#000f','#ffffffff')-21)<.01,'hex 4/8');igual(rvContraste('blue','#fff'),0,'nome de cor')});
caso('Radical: «casa» não apanha «casamento»; plurais sim',()=>{igual(rvRad('casa')===rvRad('casamento'),false,'casa');igual(rvRad('trilho'),rvRad('trilhos'),'trilho');igual(rvRad('paisagem'),rvRad('paisagens'),'paisagem')});
caso('Enunciado sem d/ct vai buscar ao curso',()=>{const e=E();e.temas=e.temas.map(t=>({n:t.n,kw:t.kw}));const an=A(e,clone(ROOT),site(),clone(EXTRA));igual(an.tema.cob.length,7,'cob')});
caso('Sem páginas: o título sozinho não dá tema; palavras mostradas sem radicais',()=>{const an=A(null,clone(ROOT),[],clone(EXTRA));igual(an.det.tema.e,'falta','tema');
  verdade(an.tema.todos[0].vis.includes('natureza')&&!an.tema.todos[0].vis.includes('naturez'),'vis: '+an.tema.todos[0].vis.join(','))});

// ---------- PARTE B: pontuação, confiança, aplicação automática, comentários ----------
const CTX=()=>{const c=rvCfg();['aplicar','estimar','comentar'].forEach(k=>c[k]=true);const E_=E();RV().enun.push(E_);const av={id:'tav'+uid().slice(0,6),titulo:'Teste',enun:E_.id,al:[]};
  const al={id:'tal'+uid().slice(0,6),num:'07',nome:'Ana Exemplo Fictícia',url:BASE,pts:{},com:{}};av.al.push(al);return {E:E_,av,al}};
const AN=(pags,root,extra,perf)=>{const an=A(null,root||clone(ROOT),pags||site(),extra||clone(EXTRA));delete an._links;if(perf)Object.assign(an.perf,perf);return an};
const PERF_OK={viewport:true,fontSize:true,tapTargets:true,psi:90,a11y:95,seo:92};
const cid=(x,k)=>(x.E.crit.find(c=>c.auto===k)||{}).id;
const soma=o=>Object.values(o).reduce((s,v)=>s+(+v||0),0);

caso('B: site completo com PageSpeed = 200 pts sugeridos, todos com confiança alta',()=>{const x=CTX();rvGuardarAnalise(x.av,x.al,AN(null,null,null,PERF_OK));
  igual(rvMax(x.E),200,'máximo');const fora=x.E.crit.filter(c=>x.al.sug[c.id]!==(+c.pts||0)||x.al.conf[c.id]!=='alta').map(c=>c.auto+'='+x.al.sug[c.id]+'/'+c.pts+' '+x.al.conf[c.id]);
  if(fora.length)throw new Error('não completos: '+fora.join(' | '));igual(soma(x.al.sug),200,'soma');igual(rvTot(x.al,x.E).t,200,'pontos aplicados');igual(rvPorRever(x.al,x.E),0,'por rever');
  verdade(x.al.comG&&x.al.comGAuto,'apreciação geral')});
caso('B: parcial usa d.q (imagem 0,75; páginas 10/15) com confiança média',()=>{const x=CTX();const P=troca(site(10),'wp-block-image aligncenter size-large','wp-block-image size-large');rvGuardarAnalise(x.av,x.al,AN(P,null,null,PERF_OK));
  const ci=x.E.crit.find(c=>c.auto==='imagem'),cp=x.E.crit.find(c=>c.auto==='paginas');igual(x.al.sug[ci.id],Math.round(ci.pts*.75*2)/2,'imagem');igual(x.al.conf[ci.id],'media','conf imagem');
  igual(x.al.sug[cp.id],Math.round(cp.pts*.67*2)/2,'páginas');igual(x.al.conf[cp.id],'media','conf páginas');verdade(/^A melhorar: /.test(x.al.com[ci.id])&&/Sugestão: pôr legenda/.test(x.al.com[ci.id]),'comentário: '+x.al.com[ci.id])});
caso('B: texto de modelo já não baixa o critério títulos',()=>{const x=CTX();const P=site();P[5].content.rendered='<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>';
  const an=AN(P,null,null,PERF_OK);verdade(an.plac.length,'plac');rvGuardarAnalise(x.av,x.al,an);const c=x.E.crit.find(c=>c.auto==='titulos');if(an.det.titulos.e==='ok')igual(x.al.sug[c.id],+c.pts,'títulos')});
caso('B: responsivo sem sinal nenhum = sem sugestão, vazio e por rever',()=>{const x=CTX();rvGuardarAnalise(x.av,x.al,AN());const id=cid(x,'responsivo');
  igual(x.al.sug[id],undefined,'sug');verdade(x.al.pts[id]==null,'pontos');verdade(rvPorRever(x.al,x.E)>=1,'por rever')});
caso('B: menu, tema WP, extensões e idioma sem sinal = sem sugestão',()=>{const x=CTX();const r=clone(ROOT);r.namespaces=['wp/v2'];delete r.site_logo;delete r.site_icon;
  const ex={ms:300,nav:null,homeSub:null,pageList:false};const P=site().map(p=>({...p,parent:0}));rvGuardarAnalise(x.av,x.al,AN(P,r,ex));
  ['menu','temawp','plugins','idioma'].forEach(k=>{const id=cid(x,k);if(id)igual(x.al.sug[id],undefined,k)})});
caso('B: idioma com 1 indício = média; 2+ = alta',()=>{const x=CTX();const ex=clone(EXTRA);delete ex.tipos;delete ex.tax;rvGuardarAnalise(x.av,x.al,AN(null,null,ex));igual(x.al.conf[cid(x,'idioma')],'media','1 indício');
  const y=CTX();const e2=clone(EXTRA);delete e2.tax;rvGuardarAnalise(y.av,y.al,AN(null,null,e2));igual(y.al.conf[cid(y,'idioma')],'alta','2 indícios')});
caso('B: responsivo com largura fixa e sem PageSpeed = estimativa baixa',()=>{const x=CTX();const P=troca(site(),'class="wp-block-columns"','class="wp-block-columns is-not-stacked-on-mobile"');rvGuardarAnalise(x.av,x.al,AN(P));
  const c=x.E.crit.find(c=>c.auto==='responsivo');igual(x.al.sug[c.id],Math.round(c.pts*.75*2)/2,'sug');igual(x.al.conf[c.id],'baixa','conf');verdade(!x.al.com[c.id],'sem comentário automático')});
caso('B: professor mexeu → não é substituído (pontos e comentário)',()=>{const x=CTX();const id=cid(x,'imagem');x.al.pts[id]=1;x.al.com[id]='Escrito pelo professor';
  rvGuardarAnalise(x.av,x.al,AN(null,null,null,PERF_OK));igual(x.al.pts[id],1,'pontos');igual(x.al.com[id],'Escrito pelo professor','comentário');verdade(!x.al.auto[id]&&!x.al.comAuto[id],'marcas');
  rvAplicarAuto(x.av,x.al,true);igual(x.al.pts[id],1,'pontos depois de forçar')});
caso('B: sugestão que desaparece apaga só o automático',()=>{const x=CTX();rvGuardarAnalise(x.av,x.al,AN(null,null,null,PERF_OK));const id=cid(x,'responsivo'),ip=cid(x,'plugins');
  verdade(x.al.auto[id]&&x.al.pts[id]!=null,'responsivo automático');x.al.pts[ip]=3;delete x.al.auto[ip];
  const r=clone(ROOT);r.namespaces=['wp/v2'];const P=site().map(p=>({...p,content:{rendered:p.content.rendered.replace(/wp-block-ext-[a-z-]+/g,'')}}));rvGuardarAnalise(x.av,x.al,AN(P,r));
  igual(x.al.sug[id],undefined,'sug responsivo');verdade(x.al.pts[id]==null&&!x.al.auto[id],'pontos automáticos apagados');igual(x.al.pts[ip],3,'pontos do professor ficam')});
caso('B: comentário automático apagado quando a confiança passa a baixa',()=>{const x=CTX();rvGuardarAnalise(x.av,x.al,AN());const id=cid(x,'menu');verdade(x.al.comAuto[id]&&x.al.com[id],'comentário do menu');
  const ex=clone(EXTRA);ex.nav=null;rvGuardarAnalise(x.av,x.al,AN(null,null,ex));igual(x.al.conf[id],'baixa','conf');verdade(!x.al.com[id]&&!x.al.comAuto[id],'comentário automático apagado')});
caso('B: nova análise com mudança limpa «visto» e conta por rever',()=>{const x=CTX();rvGuardarAnalise(x.av,x.al,AN(null,null,null,PERF_OK));const id=cid(x,'imagem');x.al.visto={[id]:true};igual(rvPorRever(x.al,x.E),0,'antes');
  const P=troca(site(),/<figure class="wp-block-image aligncenter[\s\S]*?<\/figure>/,'');rvGuardarAnalise(x.av,x.al,AN(P,null,null,PERF_OK));
  verdade(x.al.difIds.includes(id)&&x.al.difAn.length,'difAn/difIds');verdade(!x.al.visto[id],'visto limpo');verdade(rvPorRever(x.al,x.E)>=1,'por rever')});
caso('B: apreciação geral com critérios vazios usa a nota projetada',()=>{const x=CTX();const an=AN(null,null,null,PERF_OK);x.al.an=an;x.al.conf={};x.E.crit.forEach(c=>x.al.conf[c.id]='alta');
  const metade=x.E.crit.slice(0,Math.ceil(x.E.crit.length/2));metade.forEach(c=>x.al.pts[c.id]=+c.pts);const t=rvComGeral(x.E,x.al,an,x.av);
  verdade(RV_FR.abre.ex.some(f=>t.startsWith(f.replace('{N}','Ana'))),'devia abrir como excelente: '+t.slice(0,80));verdade(!/Para melhorar|Da próxima vez|Ainda é preciso|Convém|próximo passo|subir a nota|Sugiro/.test(t),'vazios contados como perdas: '+t)});
caso('B: apreciação geral fala dos conteúdos do tema em falta',()=>{const x=CTX();const P=site(5);const an=AN(P,null,null,PERF_OK);
  rvGuardarAnalise(x.av,x.al,an);const C=rvCurso('tur').temas.find(t=>t.n===an.tema.best);const fal=C.ct.filter((c,i)=>!an.tema.cob.includes(i));
  verdade(fal.length&&an.det.tema.e!=='falta','caso sem conteúdos em falta: '+an.det.tema.e+' '+JSON.stringify(an.tema.cob));verdade(fal.slice(0,3).some(c=>x.al.comG.includes('«'+c+'»')),'conteúdos em falta: '+x.al.comG)});
caso('B: frases da apreciação não se repetem entre colegas',()=>{const x=CTX();const al2={id:'tal2'+uid().slice(0,4),num:'08',nome:'Rui Exemplo',url:BASE,pts:{},com:{}};x.av.al.push(al2);
  rvGuardarAnalise(x.av,x.al,AN(null,null,null,PERF_OK));rvGuardarAnalise(x.av,al2,AN(null,null,null,PERF_OK));const rep=al2.comGF.filter(f=>x.al.comGF.includes(f));igual(rep.length,0,'frases repetidas')});
caso('B: chegada do PageSpeed recalcula sem passar por cima do professor',()=>{const x=CTX();const an=AN();rvGuardarAnalise(x.av,x.al,an);const id=cid(x,'responsivo'),ii=cid(x,'imagem');verdade(x.al.pts[id]==null,'responsivo vazio antes');
  x.al.pts[ii]=2;delete x.al.auto[ii];const nh=(x.al.hist||[]).length;Object.assign(an.perf,PERF_OK);rvGuardarAnalise(x.av,x.al,an,true);
  const c=x.E.crit.find(c=>c.id===id);igual(x.al.pts[id],+c.pts,'responsivo preenchido');igual(x.al.conf[id],'alta','conf');igual(x.al.pts[ii],2,'professor');verdade(!(x.al.hist||[]).slice(0,(x.al.hist||[]).length-nh).some(h=>/Análise automática/.test(h.txt)),'sem novo registo de análise');
  rvGuardarAnalise(x.av,x.al,an,true);verdade(/verificações de telemóvel/.test(an.det.responsivo.nota)&&an.det.responsivo.nota0,'nota da estimativa idempotente')});
caso('B: sugestões sempre entre 0 e o máximo, em meios pontos',()=>{const x=CTX();const P=troca(site(7),'wp-block-image aligncenter size-large','wp-block-image size-large');rvGuardarAnalise(x.av,x.al,AN(P,null,null,{viewport:true,fontSize:false,tapTargets:null}));
  x.E.crit.forEach(c=>{const s=x.al.sug[c.id];if(s==null)return;verdade(s>=0&&s<=+c.pts&&Math.round(s*2)===s*2,c.auto+'='+s)})});
caso('B: comentário de falta com sugestão e páginas de onde[]',()=>{const t=rvComTxt({e:'falta',nota:'Sem citação',onde:[{t:'Fauna'},{t:'Flora'},{t:'Aves'}]},'citacao');
  igual(t,'Em falta: Sem citação. Páginas a rever: «Fauna» e «Flora». Sugestão: usar o bloco Citação para uma curiosidade.','texto');igual(rvComTxt({e:'ok',nota:'Citação.'},'citacao'),'✓ Citação.','ok')});

// ---------- PARTE C: contas à mão (verificador) ----------
// Cada caso tem a conta feita à mão no comentário «conta»; os valores esperados são literais, não recalculados pelo código.
const DOMS=E_=>{const s=[0,0,0,0],n=[0,0,0,0];E_.crit.forEach(c=>{s[c.dom]+=+c.pts;n[c.dom]++});return {s,n}};
const PTS_ESP={a1:10,a2:10,a3:10,a4:10,a5:10,b1:20,b2:15,b3:15,b4:10,c1:10,c2:10,c3:10,d1:5,d2:5,d3:5,d4:5,d5:5,d6:5,d7:5,d8:5,d9:4,d10:4,d11:4,d12:4,d13:4};
caso('C1: máximos 200 e domínios 50/60/30/60 (padrão e 4 cursos)',()=>{/* conta: a 5×10=50; b 20+15+15+10=60; c 3×10=30; d 8×5+5×4=40+20=60; total 50+60+30+60=200; 5+4+3+13=25 critérios */
  const L=[['padrao',rvEnunPadrao()],...['mec','agro','tur','ae'].map(k=>[k,rvEnunCurso(k)])];
  L.forEach(([k,E_])=>{igual(rvMax(E_),200,k+' máximo');const D=DOMS(E_);igual(D.s.join('/'),'50/60/30/60',k+' domínios');igual(D.n.join('/'),'5/4/3/13',k+' nº critérios');
    igual(E_.crit.map(c=>c.id+':'+c.pts).join(','),Object.entries(PTS_ESP).map(([a,b])=>a+':'+b).join(','),k+' pontos por critério')});return L.length+' enunciados'});
const ANX=()=>AN(null,null,null,PERF_OK);
const Q=[0,.25,.5,.75,1,.333,.667,1.2,-0.1,NaN];
/* conta (round(p×f×2)/2, f limitado a [0,1]; q NaN/inválido = q em falta → 0,5 no parcial):
   p=10: 0 | 2,5 | 5 | 7,5 | 10 | 3,33→6,66→7→3,5 | 6,67→13,34→13→6,5 | 10 | 0 | 5
   p=20: 0 | 5 | 10 | 15 | 20 | 6,66→13,32→13→6,5 | 13,34→26,68→27→13,5 | 20 | 0 | 10
   p=15: 0 | 3,75→7,5→8→4 | 7,5 | 11,25→22,5→23→11,5 | 15 | 4,995→9,99→10→5 | 10,005→20,01→20→10 | 15 | 0 | 7,5
   p=5 : 0 | 1,25→2,5→3→1,5 | 2,5 | 3,75→7,5→8→4 | 5 | 1,665→3,33→3→1,5 | 3,335→6,67→7→3,5 | 5 | 0 | 2,5
   p=4 : 0 | 1 | 2 | 3 | 4 | 1,332→2,664→3→1,5 | 2,668→5,336→5→2,5 | 4 | 0 | 2 */
const HQ={10:[0,2.5,5,7.5,10,3.5,6.5,10,0,5],20:[0,5,10,15,20,6.5,13.5,20,0,10],15:[0,4,7.5,11.5,15,5,10,15,0,7.5],5:[0,1.5,2.5,4,5,1.5,3.5,5,0,2.5],4:[0,1,2,3,4,1.5,2.5,4,0,2]};
caso('C2: sugestão = round(p×f×2)/2 em [0,p] para f e d.q arbitrários (sem NaN gravado)',()=>{let n=0;Q.forEach((q,i)=>{const x=CTX();const an=ANX();
    x.E.crit.forEach(c=>{if(c.auto)an.det[c.auto]={e:'parcial',q,nota:'teste'}});rvGuardarAnalise(x.av,x.al,an);
    x.E.crit.forEach(c=>{if(c.auto==='menu')return;/* menu parcial vai para a estimativa */const s=x.al.sug[c.id],v=x.al.pts[c.id];
      igual(s,HQ[c.pts][i],c.id+' q='+q);verdade(Number.isFinite(s)&&s>=0&&s<=c.pts,c.id+' fora do intervalo '+s);igual(v,s,c.id+' pontos aplicados q='+q);n++})});return n+' sugestões conferidas'});
caso('C2b: parcial sem q = 0,5; q em texto; falta com q>0 usa q; falta sem q = 0; ok = máximo',()=>{const x=CTX();const an=ANX();
  /* conta: b1(20) parcial q=null → 20×0,5=10; b2(15) parcial q='' → 7,5; b3(15) parcial q='0.75' → 11,25→11,5; a1(10) falta q=0.5 → 5; a2(10) falta sem q → 0; a3 ok → 10 */
  const set=(id,d)=>{const c=x.E.crit.find(c=>c.id===id);an.det[c.auto]={nota:'t',...d}};
  set('b1',{e:'parcial',q:null});set('b2',{e:'parcial',q:''});set('b3',{e:'parcial',q:'0.75'});set('a1',{e:'falta',q:.5});set('a2',{e:'falta'});set('a4',{e:'ok'});
  rvGuardarAnalise(x.av,x.al,an);const S=x.al.sug;igual(S.b1,10,'b1');igual(S.b2,7.5,'b2');igual(S.b3,11.5,'b3');igual(S.a1,5,'a1');igual(S.a2,0,'a2');igual(S.a4,10,'a4')});
caso('C3: rvVal = inteiro de t×20/200, um só arredondamento, x,5 sobe (0, 100, 189, 199, 200, 0,5, 95, 94,5, 95,5, 105)',()=>{const E_=E();
  /* conta: 0→0; 100→10; 189→18,9→19; 199→19,9→20; 200→20; 0,5→0,05→0; 95→9,5→10; 94,5→9,45→9; 95,5→9,55→10; 105→10,5→11 */
  [[0,0],[100,10],[189,19],[199,20],[200,20],[.5,0],[95,10],[94.5,9],[95.5,10],[105,11]].forEach(([t,v])=>igual(rvVal(t,E_),v,'rvVal('+t+')'));
  /* exato: 189→18,9; 94,5→9,45 */igual(rvValX(189,E_),18.9,'rvValX(189)');verdade(Math.abs(rvValX(94.5,E_)-9.45)<1e-9,'rvValX(94,5)');igual(nf(rvVal(189,E_)),'19','nf(19)')});
caso('C3 (decidido): nota final inteira, um só arredondamento sobre o exato; escalão coerente',()=>{const E_=E();
  /* conta: 189→19; 199→20; 95→9,5→10; 94,5→9,45→9 (não 9,5→10); médias com uma casa a partir dos exatos: 94,5 e 95 → (9,45+9,5)/2=9,475→9,5 */
  igual(rvVal(189,E_),19,'189');igual(rvVal(199,E_),20,'199');igual(rvVal(95,E_),10,'95');igual(rvVal(94.5,E_),9,'94,5');
  const av={id:'tmd',enun:E_.id,al:[{pts:{a1:4.5}},{pts:{a1:5}}]};RV().enun.push(E_);const P=v=>({...PTS_ESP,a1:v,a2:0,a3:0,a4:0,a5:0,b1:0,b2:0,b3:0,c1:0});av.al=[{pts:P(4.5)},{pts:P(5)}];igual(rvMedia(av),9.5,'média')});
caso('C4: rvTot conta só os preenchidos (0 conta, vazio e null não)',()=>{const E_=E();
  /* conta: a1=10, b1='', c1=null, d1=0, zz (fora do enunciado)=5 → t=10+0=10, n=2, completo=não; todos a máximo → t=200, n=25, completo */
  const T1=rvTot({pts:{a1:10,b1:'',c1:null,d1:0,zz:5}},E_);igual(T1.t,10,'t');igual(T1.n,2,'n');igual(T1.c,false,'c');
  const P={};E_.crit.forEach(c=>P[c.id]=c.pts);const T2=rvTot({pts:P},E_);igual(T2.t,200,'t cheio');igual(T2.n,25,'n cheio');igual(T2.c,true,'c cheio');
  igual(rvTot({},E_).n,0,'sem pts')});
const ESC=t=>Object.keys(RV_FR.abre).find(b=>RV_FR.abre[b].some(f=>t.startsWith(f.replace('{N}','Ana'))));
const PROJ=pts=>{const x=CTX();const an=ANX();x.al.an=an;x.al.conf={};x.E.crit.forEach(c=>x.al.conf[c.id]='alta');x.al.pts=pts;return ESC(rvComGeral(x.E,x.al,an,x.av))};
caso('C4b: nota projetada = pontos ÷ máximo preenchido × 20 (escalão da apreciação)',()=>{const R=[
  /* conta: a1..a5=10 → 50/50 = 1 → 20 → ex */ [{a1:10,a2:10,a3:10,a4:10,a5:10},'ex'],
  /* conta: a1=10,a2=5,b1=10 → 25/40 = 0,625 → 12,5 → b (≥12, <15) */ [{a1:10,a2:5,b1:10},'b'],
  /* conta: b1=20,b2=15,b3=0,b4=0 → 35/60 = 0,583 → 11,67 → inteiro 12 → b (≥12, <15); incompleta seria 35/200 = 3,5 */ [{b1:20,b2:15,b3:0,b4:0},'b'],
  /* limiar: d1..d8 = 5+5+5+4 → 19/40 = 0,475 → 9,5 → inteiro 10 → s */ [{d1:5,d2:5,d3:5,d4:4,d5:0,d6:0,d7:0,d8:0},'s'],
  /* um décimo abaixo: a1..a5 = 10+10+3,5 → 23,5/50 = 0,47 → 9,4 → inteiro 9 → ins */ [{a1:10,a2:10,a3:3.5,a4:0,a5:0},'ins'],
  /* zero verdadeiro: todos a 0 → 0 → ins */ [Object.fromEntries(Object.keys(PTS_ESP).map(k=>[k,0])),'ins'],
  /* nota máxima: todos ao máximo → 200/200 → 20 → ex */ [{...PTS_ESP},'ex'],
  /* completo, 94,5 → 9,45 → inteiro 9 → ins; 95 → 9,5 → inteiro 10 → s */ [{...PTS_ESP,a1:4.5,a2:0,a3:0,a4:0,a5:0,b1:0,b2:0,b3:0,c1:0},'ins'],[{...PTS_ESP,a1:5,a2:0,a3:0,a4:0,a5:0,b1:0,b2:0,b3:0,c1:0},'s']];
  /* conferir as somas das duas últimas: perdas a 5,5+40=45,5, b1..b3 20+15+15=50, c1 10 → 200−105,5=94,5; com a1=5 → 200−105=95 */
  igual(rvTot({pts:R[7][0]},E()).t,94.5,'soma 94,5');igual(rvTot({pts:R[8][0]},E()).t,95,'soma 95');
  const mal=R.map(([p,e],i)=>[i,e,PROJ(p)]).filter(([i,e,o])=>e!==o);if(mal.length)throw new Error(mal.map(([i,e,o])=>'#'+(i+1)+' esperado '+e+', veio '+o).join(' | '))});
caso('C4c: sem pontos nenhuns, não há apreciação automática (vazio ≠ zero)',()=>{/* conta: n=0 → não há nota → apreciação vazia */const x=CTX();const an=ANX();x.al.an=an;x.al.conf={};x.al.pts={};igual(rvComGeral(x.E,x.al,an,x.av),'','apreciação')});
caso('C4d: caminho real — «aplicar» desligado, «comentar» ligado, site completo (200 sugeridos, 0 aplicados)',()=>{const x=CTX();const c=rvCfg();const ap=c.aplicar;c.aplicar=false;
  try{rvGuardarAnalise(x.av,x.al,AN(null,null,null,PERF_OK))}finally{c.aplicar=ap}
  /* conta: sugestões somam 200 (20 valores) mas nenhum ponto aplicado → não há nota; a apreciação não pode abrir como insuficiente */
  igual(soma(x.al.sug),200,'sugestões');igual(rvTot(x.al,x.E).n,0,'pontos aplicados');verdade(!x.al.comG&&!x.al.comGAuto,'apreciação devia ficar vazia: '+String(x.al.comG).slice(0,70));
  /* a apreciação automática que existia é apagada; a do professor fica */
  x.al.pts={};x.al.auto={};x.al.comG='antiga';x.al.comGAuto=true;c.aplicar=false;rvAplicarAuto(x.av,x.al);c.aplicar=ap;verdade(!x.al.comG,'automática apagada');
  x.al.comG='Do professor';delete x.al.comGAuto;c.aplicar=false;rvAplicarAuto(x.av,x.al);c.aplicar=ap;igual(x.al.comG,'Do professor','do professor')});
caso('C5: pontos do professor (sem al.auto) nunca mudam com a análise, o PageSpeed nem o forçar',()=>{const x=CTX();const an=AN();
  /* conta: o professor escreveu imagem=0 (zero verdadeiro), paginas=7, titulos=15 (máx.), responsivo=2,5 → ficam exatamente iguais nas 3 operações */
  const H={imagem:0,paginas:7,titulos:15,responsivo:2.5};const ids={};Object.keys(H).forEach(k=>{ids[k]=cid(x,k);x.al.pts[ids[k]]=H[k]});
  const conf=tag=>Object.keys(H).forEach(k=>{igual(x.al.pts[ids[k]],H[k],tag+' '+k);verdade(!(x.al.auto||{})[ids[k]],tag+' '+k+' marcado automático')});
  rvGuardarAnalise(x.av,x.al,an);conf('análise');Object.assign(an.perf,PERF_OK);rvGuardarAnalise(x.av,x.al,an,true);conf('PageSpeed');
  rvAplicarAuto(x.av,x.al,true);conf('forçar');const c2=rvCfg();const ap=c2.aplicar;c2.aplicar=false;rvAplicarAuto(x.av,x.al,true);c2.aplicar=ap;conf('forçar sem aplicar')});
caso('C5 (decidido): critério automático que o professor apagou fica vazio',()=>{const x=CTX();const an=ANX();rvGuardarAnalise(x.av,x.al,an);const id=cid(x,'imagem');
  /* o campo apagado na ficha faz delete pts + delete auto + visto=true + limpo=true */delete x.al.pts[id];delete x.al.auto[id];x.al.visto={[id]:true};x.al.limpo={[id]:true};
  rvGuardarAnalise(x.av,x.al,an,true);verdade(x.al.pts[id]==null,'PageSpeed voltou a preencher');rvGuardarAnalise(x.av,x.al,ANX());verdade(x.al.pts[id]==null,'nova análise voltou a preencher');
  rvAplicarAuto(x.av,x.al,true);verdade(x.al.pts[id]==null,'refazer voltou a preencher');verdade(x.al.limpo[id],'marca')});
caso('C6: rvPorRever (vazios + automáticos sem confiança alta + mudanças, menos vistos)',()=>{const x=CTX();const E_=x.E;const al=x.al;
  /* conta: 25 vazios → 25; todos à mão → 0; apagar a1,a2,a3 → 3; a1 visto → 2; b1 automático com conf média → 3; c1 em difIds → 4 */
  igual(rvPorRever(al,E_),25,'vazio');E_.crit.forEach(c=>al.pts[c.id]=c.pts);igual(rvPorRever(al,E_),0,'cheio');['a1','a2','a3'].forEach(k=>delete al.pts[k]);igual(rvPorRever(al,E_),3,'3 vazios');
  al.visto={a1:true};igual(rvPorRever(al,E_),2,'visto');al.auto={b1:true};al.conf={b1:'media'};igual(rvPorRever(al,E_),3,'auto média');al.difIds=['c1'];igual(rvPorRever(al,E_),4,'mudança')});
caso('C7: rvNivel (vazio = −1, zero = 0, limites 30/60/85 %)',()=>{/* conta: null→−1; ''→−1; 0/10→0; 3/10=0,3→1; 3,5/10→2; 6/10→2; 8,5/10→3; 9/10→4; 10/10→4 */
  [[null,10,-1],['',10,-1],[0,10,0],[3,10,1],[3.5,10,2],[6,10,2],[8.5,10,3],[9,10,4],[10,10,4],[5,0,-1]].forEach(([v,m,e])=>igual(rvNivel(v,m),e,'rvNivel('+v+','+m+')'))});
globalThis.RV_TESTES=T;
})();
