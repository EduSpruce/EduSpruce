/* ---------- Grelhas: desenho da folha igual ao Excel (geometria, estilos, formatação condicional, imagens) e páginas para PDF ---------- */
const GR={MDW:7,EMU:9525};
GR.colPx=(S,c)=>{const k=S.cols[c];let w=k&&k.w!=null?k.w:(S.defColW!=null?S.defColW:null);if(w==null){const b=S.baseColW||8;w=Math.trunc((b*GR.MDW+5)/GR.MDW*256)/256}return Math.trunc(((256*w+Math.trunc(128/GR.MDW))/256)*GR.MDW)};
GR.rowPx=(S,r)=>{const k=S.rows[r];const pt=k&&k.h!=null?k.h:S.defRowH;return Math.round(pt*96/72)};
GR.geo=function(W,S,rows,cols){const g={x:{},w:{},y:{},h:{},rows,cols};let x=0;for(const c of cols){g.x[c]=x;g.w[c]=W.colH(S,c)?0:GR.colPx(S,c);x+=g.w[c]}g.W=x;let y=0;for(const r of rows){g.y[r]=y;g.h[r]=W.rowH(S,r)?0:GR.rowPx(S,r);y+=g.h[r]}g.H=y;
  const nxt=(L,k)=>{let lo=0,hi=L.length;while(lo<hi){const m=(lo+hi)>>1;if(L[m]<k)lo=m+1;else hi=m}return lo<L.length?L[lo]:null};
  g.X=c=>{if(g.x[c]!=null)return g.x[c];const n=nxt(cols,c);return n==null?g.W:g.x[n]};g.Y=r=>{if(g.y[r]!=null)return g.y[r];const n=nxt(rows,r);return n==null?g.H:g.y[n]};return g};
GR.range=(a,b)=>{const o=[];for(let i=a;i<=b;i++)o.push(i);return o};
/* área visível de uma folha (para editar): linhas e colunas não ocultas até ao último conteúdo, no mínimo a área de impressão */
GR.usado=function(W,S){let r2=1,c2=1;const st=W.M.styles;for(const a in S.cells){const x=S.cells[a];if(x.v==null&&x.f==null){const xf=st.xf[x.s||0]||{};const bd=st.borders[xf.b]||{};if(!st.fills[xf.fi]&&!Object.keys(bd).length)continue}const p=GX.ref(a);if(W.rowH(S,p.r)||W.colH(S,p.c))continue;if(p.r>r2)r2=p.r;if(p.c>c2)c2=p.c}for(const P of S.pics){if(P.print&&P.to){r2=Math.max(r2,P.to[2]);c2=Math.max(c2,P.to[0])}}return {r1:1,c1:1,r2:Math.min(r2,1000),c2:Math.min(c2,80)}};
GR.area=function(W,S,print){const P=S.print||(print?GR.usado(W,S):null);let r2=P?P.r2:1,c2=P?P.c2:1,r1=P&&print?P.r1:1,c1=P&&print?P.c1:1;
  if(!print){for(const a in S.cells){const p=GX.ref(a);if(p.r>600||p.c>60)continue;if(W.rowH(S,p.r)||W.colH(S,p.c))continue;const x=S.cells[a];const xf=W.xf(x.s);if(x.v==null&&x.f==null&&xf.lk)continue;if(p.r>r2)r2=p.r;if(P?false:p.c>c2)c2=p.c}
    for(const d of S.dv)for(const g of d.sq){if(g.r2<=600&&!W.rowH(S,g.r2)&&g.r2>r2)r2=Math.min(600,g.r2)}if(!P){c2=Math.min(c2,40)}}
  return {rows:GR.range(r1,r2).filter(r=>!W.rowH(S,r)),cols:GR.range(c1,c2).filter(c=>!W.colH(S,c))}};
GR.merges=S=>{if(S._mm)return S._mm;const m={};for(const g of S.merges){for(let r=g.r1;r<=g.r2;r++)for(let c=g.c1;c<=g.c2;c++)m[r+':'+c]=g}S._mm=m;return m};
GR.fontCss=(f,zoom)=>{const fam=String(f.n||'Calibri');const fb=/calibri/i.test(fam)?"'Calibri','Carlito',":/cambria/i.test(fam)?"'Cambria','Caladea',":"";
  return `font-family:${fb}'${fam.replace(/'/g,'')}',Carlito,Arial,sans-serif;font-size:${(f.sz||11)*96/72}px;${f.b?'font-weight:700;':''}${f.i?'font-style:italic;':''}${f.u||f.s?'text-decoration:'+(f.u?'underline ':'')+(f.s?'line-through':'')+';':''}color:#${f.c||'000000'};`};
GR.bw=s=>s==='medium'||s==='mediumDashed'||s==='mediumDashDot'||s==='mediumDashDotDot'||s==='slantDashDot'?2:s==='thick'||s==='double'?3:1;
GR.bs=s=>/dash/i.test(s)?'dashed':s==='dotted'||s==='hair'?'dotted':s==='double'?'double':'solid';
/* formatação condicional de uma célula: {bg,c,b,i,s,u,bd} */
GR.cf=function(W,S,r,c){if(!S.cf.length)return null;let out=null;const done={};
  const rules=S._cfs||(S._cfs=S.cf.slice().sort((a,b)=>a.pr-b.pr));
  for(const R of rules){const g=R.sq.find(q=>r>=q.r1&&r<=q.r2&&c>=q.c1&&c<=q.c2);if(!g)continue;const base=R.sq[0];let ok=false;
    const ev=f=>{const x=GX.shift(f,r-base.r1,c-base.c1);return W.calc(S,r,c,x)};
    try{const v=W.get(S.name,r,c);
      switch(R.t){case 'expression':{const x=ev(R.f[0]);ok=GF.bool(GF.isE(x)?false:x)===true;break}
        case 'cellIs':{if(GF.isE(v))break;const a=ev(R.f[0]);const b=R.f[1]!=null?ev(R.f[1]):null;const cm=(x,y)=>GF.cmpv(x,y);
          const vv=v==null?(typeof a==='string'?'':0):v;
          switch(R.op){case 'equal':ok=cm(vv,a)===0;break;case 'notEqual':ok=cm(vv,a)!==0;break;case 'greaterThan':ok=cm(vv,a)>0;break;case 'lessThan':ok=cm(vv,a)<0;break;case 'greaterThanOrEqual':ok=cm(vv,a)>=0;break;case 'lessThanOrEqual':ok=cm(vv,a)<=0;break;
            case 'between':ok=cm(vv,a)>=0&&cm(vv,b)<=0;break;case 'notBetween':ok=!(cm(vv,a)>=0&&cm(vv,b)<=0);break}break}
        case 'containsText':ok=GF.str(v).toLowerCase().includes(String(R.text||'').toLowerCase());break;
        case 'notContainsText':ok=!GF.str(v).toLowerCase().includes(String(R.text||'').toLowerCase());break;
        case 'beginsWith':ok=GF.str(v).toLowerCase().startsWith(String(R.text||'').toLowerCase());break;
        case 'endsWith':ok=GF.str(v).toLowerCase().endsWith(String(R.text||'').toLowerCase());break;
        case 'containsBlanks':ok=v==null||GF.str(v).trim()==='';break;case 'notContainsBlanks':ok=!(v==null||GF.str(v).trim()==='');break;
        case 'containsErrors':ok=GF.isE(v);break;case 'notContainsErrors':ok=!GF.isE(v);break}
    }catch(_){ok=false}
    if(ok){const d=R.dxf!=null?W.M.dxf[R.dxf]:null;if(d){out=out||{};for(const k of ['bg','c','b','i','s','u','nf'])if(d[k]!==undefined&&!done[k]){out[k]=d[k];done[k]=1}if(d.bd&&!done.bd){out.bd=d.bd;done.bd=1}}if(R.stop)break}}
  return out};
GR.txt=(s)=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* desenha a folha; opt: {rows,cols,print,edit,zoom} → HTML */
GR.html=function(W,S,opt){const cfc={};const CF=(r,c)=>{const k=r+':'+c;return k in cfc?cfc[k]:(cfc[k]=GR.cf(W,S,r,c))};const g=GR.geo(W,S,opt.rows,opt.cols);const MM=GR.merges(S);const st=W.M.styles;const out=[];const lines=[];const R0=opt.rows[0],C0=opt.cols[0],R1=opt.rows[opt.rows.length-1],C1=opt.cols[opt.cols.length-1];
  const rowSet=new Set(opt.rows),colSet=new Set(opt.cols);
  const has=(r,c)=>{const a=GX.addr(r,c);const x=W.raw(S,a);if(!x)return false;if(x.f!=null){const v=W.get(S.name,r,c);return !(v==null||v==='')}return !(x.v==null||x.v==='')};
  const isEd=(xf)=>!S.prot||!xf.lk;
  for(const r of opt.rows){if(!g.h[r])continue;
    for(const c of opt.cols){if(!g.w[c])continue;const mg=MM[r+':'+c];
      if(mg&&(mg.r1!==r||mg.c1!==c)){/* só se desenha na primeira célula visível da união (a âncora pode estar oculta ou fora da área) */
        const fr=opt.rows.find(z=>z>=mg.r1&&g.h[z]),fc=opt.cols.find(z=>z>=mg.c1&&g.w[z]);if(fr!==r||fc!==c)continue}
      const a=mg?GX.addr(mg.r1,mg.c1):GX.addr(r,c);const x=W.raw(S,a);const s=x&&x.s!=null?x.s:((S.rows[r]&&S.rows[r].s!=null)?S.rows[r].s:(S.cols[c]&&S.cols[c].s!=null?S.cols[c].s:0));const xf=st.xf[s]||st.xf[0];
      let X0=g.X(c),Y0=g.Y(r),Wd=g.w[c],Hd=g.h[r];if(mg){X0=g.X(mg.c1);Y0=g.Y(mg.r1);Wd=(mg.c2>=C1?g.W:g.X(mg.c2+1))-X0;Hd=(mg.r2>=R1?g.H:g.Y(mg.r2+1))-Y0}
      if(Wd<=0||Hd<=0)continue;
      const cf=CF(GX.ref(a).r,GX.ref(a).c);const f=Object.assign({},st.fonts[xf.f]||{});if(cf){if(cf.c)f.c=cf.c;if(cf.b!=null)f.b=cf.b;if(cf.i!=null)f.i=cf.i;if(cf.s!=null)f.s=cf.s;if(cf.u)f.u=cf.u}
      let bg=st.fills[xf.fi];if(cf&&cf.bg)bg=cf.bg==='none'?null:cf.bg;
      const pa=GX.ref(a);const v=x?W.get(S.name,pa.r,pa.c):null;const code=cf&&cf.nf?cf.nf:W.fmtCode(xf);let fm=GN.fmt(v,code);if(fm.c)f.c=fm.c;let t=fm.t;
      const ed=opt.edit&&!opt.print&&(opt.edFn?opt.edFn(a):isEd(xf));
      if(bg)out.push(`<div class="gx-bg" style="left:${X0}px;top:${Y0}px;width:${Wd}px;height:${Hd}px;background:#${bg}"></div>`);
      /* bordas: das células da união que ficam no contorno */
      const B=(rr,cc,side)=>{const xx=W.raw(S,GX.addr(rr,cc));const ss=xx&&xx.s!=null?xx.s:0;const bb=st.borders[(st.xf[ss]||st.xf[0]).b]||{};const cfb=CF(rr,cc);if(cfb&&cfb.bd&&cfb.bd[side])return cfb.bd[side];return bb[side]};
      const cells=mg?{r1:mg.r1,r2:mg.r2,c1:mg.c1,c2:mg.c2}:{r1:r,r2:r,c1:c,c2:c};
      for(let cc=cells.c1;cc<=cells.c2;cc++){if(!colSet.has(cc)||!g.w[cc])continue;const bt=B(cells.r1,cc,'t'),bb=B(cells.r2,cc,'b');if(bt)lines.push(['h',g.X(cc),Y0,g.w[cc],bt]);if(bb)lines.push(['h',g.X(cc),Y0+Hd,g.w[cc],bb])}
      for(let rr=cells.r1;rr<=cells.r2;rr++){if(!rowSet.has(rr)||!g.h[rr])continue;const bl=B(rr,cells.c1,'l'),br=B(rr,cells.c2,'r');if(bl)lines.push(['v',X0,g.Y(rr),g.h[rr],bl]);if(br)lines.push(['v',X0+Wd,g.Y(rr),g.h[rr],br])}
      const empty=t===''||t==null;if(empty&&!ed)continue;
      let ha=xf.ha||'general';if(ha==='general')ha=typeof v==='number'?'right':typeof v==='boolean'||GF.isE(v)?'center':'left';if(ha==='centerContinuous')ha='center';if(ha==='fill'||ha==='distributed')ha=ha==='fill'?'left':'center';
      const va=xf.va||'bottom';const wrap=xf.w||ha==='justify'||va==='justify';
      /* texto que transborda para as células vazias ao lado (como no Excel) */
      let tx=X0,tw=Wd;if(!wrap&&!mg&&!empty&&typeof v!=='number'&&!xf.rot&&!xf.shr){
        if(ha==='left'||ha==='center'){let cc=c+1;while(cc<=C1&&!has(r,cc)&&!MM[r+':'+cc]){tw+=g.w[cc]||0;cc++;if(tw>Wd+2000)break}}
        if(ha==='right'||ha==='center'){let cc=c-1;let add=0;while(cc>=C0&&!has(r,cc)&&!MM[r+':'+cc]){add+=g.w[cc]||0;cc--;if(add>2000)break}if(ha==='right'){tx-=add;tw+=add}else{const ex=Math.min(add,tw-Wd);tx-=ex;tw+=ex}}}
      const jc=ha==='right'?'flex-end':ha==='center'?'center':ha==='justify'?'stretch':'flex-start';const ai=va==='top'?'flex-start':va==='center'?'center':va==='bottom'?'flex-end':'center';
      const ind=xf.ind?xf.ind*3*GR.MDW:0;
      let rot='';if(xf.rot===255)rot='writing-mode:vertical-lr;text-orientation:upright;';else if(xf.rot>0&&xf.rot<=90)rot=xf.rot===90?'writing-mode:vertical-rl;transform:rotate(180deg);':`transform:rotate(-${xf.rot}deg);`;else if(xf.rot>90&&xf.rot<=180)rot=xf.rot===180?'writing-mode:vertical-rl;':`transform:rotate(${xf.rot-90}deg);`;
      let inner;const rich=x&&x.f==null&&x.v&&typeof x.v==='object'&&x.v.rich;
      if(rich&&!(W.doc.v[S.name]&&a in W.doc.v[S.name]))inner=x.v.rich.map(run=>{const ff=Object.assign({},f,Object.fromEntries(Object.entries(run.f||{}).filter(([k,z])=>z!=null&&z!==false||k==='b'||k==='i')));return `<span style="${GR.fontCss(ff)}">${GR.txt(run.t).replace(/\n/g,'<br>')}</span>`}).join('');
      else{inner=GR.txt(t==null?'':t);if(wrap)inner=inner.replace(/\n/g,'<br>');else inner=inner.replace(/\n/g,' ')}
      if(typeof v==='number'&&!wrap&&!xf.shr&&!opt.semCardinal){const est=String(t).length*(f.sz||11)*96/72*0.52;if(est>Wd-3&&Wd>0)inner=GR.txt('#'.repeat(Math.max(1,Math.floor((Wd-3)/((f.sz||11)*0.7)))))}
      const pad=ha==='left'?`padding-left:${2+ind}px;`:ha==='right'?`padding-right:${2+ind}px;`:'padding:0 1px;';
      const fs=xf.shr?'font-size:'+Math.max(6,Math.min((f.sz||11)*96/72,Wd/Math.max(1,String(t).length)*1.8))+'px;':'';
      out.push(`<div class="gx-c${ed?' gx-ed':''}" ${ed?`data-a="${a}"`:''} style="left:${tx}px;top:${Y0}px;width:${tw}px;height:${Hd}px;justify-content:${ai};align-items:${jc};${pad}${GR.fontCss(f)}${fs}${wrap?'white-space:normal;text-align:'+(ha==='justify'?'justify':ha)+';':''}"><span style="${rot}${wrap?'width:100%;':''}">${inner}</span></div>`)}}
  for(const [k,x0,y0,len,[sty,col]] of lines){const w=GR.bw(sty),bs=GR.bs(sty);const off=Math.floor(w/2);
    out.push(k==='h'?`<div class="gx-l" style="left:${x0}px;top:${y0-off}px;width:${len+(w>1?1:1)}px;border-top:${w}px ${bs} #${col}"></div>`:`<div class="gx-l" style="left:${x0-off}px;top:${y0}px;height:${len+1}px;border-left:${w}px ${bs} #${col}"></div>`)}
  /* imagens e caixas de verificação */
  const pos=p=>p?[g.X(p[0])+(colSet.has(p[0])?Math.min(p[1]/GR.EMU,g.w[p[0]]||0):0),g.Y(p[2])+(rowSet.has(p[2])?Math.min(p[3]/GR.EMU,g.h[p[2]]||0):0)]:null;
  const inA=p=>p&&p[2]>=R0&&p[2]<=R1+1&&p[0]>=C0&&p[0]<=C1+1;
  for(const P of S.pics){if(opt.print&&!P.print)continue;if(!inA(P.from))continue;const a=pos(P.from);let b=P.to?pos(P.to):null;if(!b&&P.ext)b=[a[0]+P.ext[0]/GR.EMU,a[1]+P.ext[1]/GR.EMU];if(!b)continue;const w=b[0]-a[0],h=b[1]-a[1];if(w<=1||h<=1)continue;
    const m=W.M.media[P.m];if(!m)continue;out.push(`<img class="gx-img${P.macro&&!opt.print?' gx-btn':''}" ${P.macro&&!opt.print?`data-macro="${GR.txt(P.macro)}" title="${GR.txt(P.macro)}"`:''} src="${m.u}" style="left:${a[0]}px;top:${a[1]}px;width:${w}px;height:${h}px" alt="">`)}
  for(const K of S.ctrls){if(opt.print&&!K.print)continue;if(!inA(K.from))continue;const a=pos(K.from),b=pos(K.to);if(!a||!b)continue;const w=b[0]-a[0],h=b[1]-a[1];if(w<4||h<4)continue;
    const L=K.link&&GX.ref(K.link);if(L&&W.rowH(S,L.r)&&!opt.semOcultar)continue;const val=L?W.get(S.name,L.r,L.c):K.checked;const on=val===true||val===1;const mixed=GF.isE(val);
    out.push(`<div class="gx-cb${opt.print?'':' gx-cbe'}" ${K.link&&!opt.print?`data-cb="${K.link}"`:''} style="left:${a[0]}px;top:${a[1]}px;width:${w}px;height:${h}px"><i class="${on?'on':mixed?'mx':''}"></i></div>`)}
  return {html:out.join(''),g}};
GR.css=`.gx-sheet{position:relative;background:#fff;color:#000;overflow:hidden}.gx-sheet *{box-sizing:border-box}
.gx-bg,.gx-c,.gx-l,.gx-img,.gx-cb{position:absolute}.gx-c{display:flex;flex-direction:column;overflow:hidden;white-space:nowrap;line-height:1.18;z-index:2}.gx-c>span{display:block;max-width:none}
.gx-l{z-index:3;pointer-events:none;height:0;width:0}.gx-l[style*="border-left"]{width:0}.gx-img{z-index:4;object-fit:fill}.gx-cb{z-index:5;display:flex;align-items:center;justify-content:flex-start;padding-left:2px}
.gx-cb i{width:11px;height:11px;border:1px solid #333;background:#fff;display:block;position:relative}.gx-cb i.on::after{content:'';position:absolute;left:3px;top:0;width:3px;height:7px;border:solid #000;border-width:0 2px 2px 0;transform:rotate(45deg)}.gx-cb i.mx{background:#bbb}
.gx-ed{cursor:cell}.gx-ed:hover{outline:2px solid rgba(194,65,12,.45);outline-offset:-2px}.gx-btn{cursor:pointer}.gx-btn:hover{filter:brightness(1.1) drop-shadow(0 0 2px #c2410c)}.gx-cbe{cursor:pointer}
.gx-sel{position:absolute;border:2px solid #217346;z-index:6;pointer-events:none}.gx-inp{position:absolute;z-index:7;border:2px solid #217346;outline:0;padding:0 2px;background:#fff;color:#000}`;
/* ---------- páginas: área de impressão, margens, escala/ajustar, cabeçalho e rodapé ---------- */
GR.PAPEL={1:[215.9,279.4],5:[215.9,355.6],8:[297,420],9:[210,297],11:[148,210]};
GR.hf=function(src,ctx){const out={L:'',C:'',R:''};let cur='C';let s=String(src||'');const map={};let i=0;let buf='';const flush=()=>{out[cur]+=buf;buf=''};
  while(i<s.length){const ch=s[i];if(ch==='&'){const n=s[i+1];if(n==='L'||n==='C'||n==='R'){flush();cur=n;i+=2;continue}
      if(n==='&'){buf+='&';i+=2;continue}if(n==='"'){const j=s.indexOf('"',i+2);i=j<0?s.length:j+1;continue}if(/\d/.test(n)){i+=2;while(/\d/.test(s[i]))i++;continue}
      if(n==='D'){buf+=ctx.data;i+=2;continue}if(n==='T'){buf+=ctx.hora;i+=2;continue}if(n==='P'){buf+=ctx.p;i+=2;continue}if(n==='N'){buf+=ctx.n;i+=2;continue}if(n==='A'){buf+=ctx.folha;i+=2;continue}if(n==='F'){buf+=ctx.fich;i+=2;continue}if(n==='Z'){i+=2;continue}
      i+=2;continue}buf+=ch;i++}flush();return out};
GR.paginas=function(W,S,opt){opt=opt||{};const P=S.page;let [pw,ph]=GR.PAPEL[P.paper]||GR.PAPEL[9];if(P.o==='landscape')[pw,ph]=[ph,pw];const px=mm=>mm*96/25.4;const PW=px(pw),PH=px(ph);const m=P.m;const I=96;
  const A=GR.area(W,S,true);if(!A.rows.length||!A.cols.length)return [];const g=GR.geo(W,S,A.rows,A.cols);
  const aw=PW-(m.l+m.r)*I,ah=PH-(m.t+m.b)*I;let sc=(P.scale||100)/100;
  if(P.fit){const fw=P.fw==null?1:P.fw,fh=P.fh==null?1:P.fh;let s1=Infinity;if(fw>0)s1=Math.min(s1,aw*fw/g.W);if(fh>0)s1=Math.min(s1,ah*fh/g.H);sc=Math.min(1,s1===Infinity?1:s1);sc=Math.max(.1,Math.floor(sc*100)/100);
    /* o Excel guarda a escala que calculou: usa-se essa quando o conteúdo cabe nela (mesmas quebras de página do Excel) */if(P.scale&&P.scale<100&&P.scale/100<=sc)sc=P.scale/100}
  /* quebras de página (linhas e colunas) */
  const cut=(list,size,lim,brk)=>{const pg=[];let cur=[],acc=0;for(const k of list){const s=size[k]*sc;if(cur.length&&(acc+s>lim+0.5||brk.includes(k-1))){pg.push(cur);cur=[];acc=0}cur.push(k);acc+=s}if(cur.length)pg.push(cur);return pg};
  const RP=cut(A.rows,g.h,ah,P.rb||[]),CP=cut(A.cols,g.w,aw,P.cb||[]);const pages=[];for(const cp of CP)for(const rp of RP)pages.push({rows:rp,cols:cp});
  return pages.map((p,i)=>({...p,PW,PH,sc,m,i,n:pages.length,hd:P.hd,ft:P.ft}))};
GR.pagHtml=function(W,S,pg,ctx){const I=96;const R=GR.html(W,S,{rows:pg.rows,cols:pg.cols,print:true});const w=R.g.W*pg.sc,h=R.g.H*pg.sc;const aw=pg.PW-(pg.m.l+pg.m.r)*I,ah=pg.PH-(pg.m.t+pg.m.b)*I;
  const x=pg.m.l*I+(S.page.hc?Math.max(0,(aw-w)/2):0),y=pg.m.t*I+(S.page.vc?Math.max(0,(ah-h)/2):0);
  const c={...ctx,p:pg.i+1,n:pg.n};const H=GR.hf(pg.hd,c),F=GR.hf(pg.ft,c);const hfs="font-family:'Calibri','Carlito',sans-serif;font-size:14.67px;color:#000;position:absolute;white-space:pre";
  const hf=(o,top)=>`${o.L?`<div style="${hfs};left:${pg.m.l*I}px;${top}">${GR.txt(o.L)}</div>`:''}${o.C?`<div style="${hfs};left:0;right:0;text-align:center;${top}">${GR.txt(o.C)}</div>`:''}${o.R?`<div style="${hfs};right:${pg.m.r*I}px;text-align:right;${top}">${GR.txt(o.R)}</div>`:''}`;
  return `<div class="gx-page" style="position:relative;width:${pg.PW}px;height:${pg.PH}px;background:#fff;overflow:hidden">${hf(H,`top:${pg.m.h*I}px`)}${hf(F,`bottom:${pg.m.f*I}px`)}
    <div class="gx-sheet" style="position:absolute;left:${x}px;top:${y}px;width:${R.g.W}px;height:${R.g.H}px;transform:scale(${pg.sc});transform-origin:0 0;overflow:visible">${R.html}</div></div>`};
