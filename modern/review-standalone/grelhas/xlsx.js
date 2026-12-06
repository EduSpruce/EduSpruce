/* ---------- Grelhas: leitura de um livro Excel (.xlsx/.xlsm) no navegador ----------
   Lê células, fórmulas (incl. partilhadas), estilos, tema, células unidas, larguras/alturas, linhas e colunas ocultas,
   formatação condicional, validação de dados (listas), imagens, caixas de verificação, nomes definidos e configuração da página.
   Nada é enviado para fora do navegador. As macros (VBA) não são lidas: as regras delas estão em grelhas-regras.js. */
const GX={};
GX.colN=s=>{let n=0;for(const ch of s.toUpperCase())n=n*26+ch.charCodeAt(0)-64;return n};
GX.colL=n=>{let s='';while(n>0){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=(n-m-1)/26}return s};
GX.ref=a=>{const m=/^\$?([A-Z]{1,3})\$?(\d+)$/i.exec(a);return m?{c:GX.colN(m[1]),r:+m[2]}:null};
GX.addr=(r,c)=>GX.colL(c)+r;
GX.rng=s=>{const p=String(s).replace(/\$/g,'').split(':');const a=GX.ref(p[0]),b=GX.ref(p[1]||p[0]);if(!a||!b)return null;return {r1:Math.min(a.r,b.r),c1:Math.min(a.c,b.c),r2:Math.max(a.r,b.r),c2:Math.max(a.c,b.c)}};
GX.sq=s=>String(s||'').trim().split(/\s+/).map(GX.rng).filter(Boolean);
GX.INDEX=['000000','FFFFFF','FF0000','00FF00','0000FF','FFFF00','FF00FF','00FFFF','000000','FFFFFF','FF0000','00FF00','0000FF','FFFF00','FF00FF','00FFFF','800000','008000','000080','808000','800080','008080','C0C0C0','808080','9999FF','993366','FFFFCC','CCFFFF','660066','FF8080','0066CC','CCCCFF','000080','FF00FF','FFFF00','00FFFF','800080','800000','008080','0000FF','00CCFF','CCFFFF','CCFFCC','FFFF99','99CCFF','FF99CC','CC99FF','FFCC99','3366FF','33CCCC','99CC00','FFCC00','FF9900','FF6600','666699','969696','003366','339966','003300','333300','993300','993366','333399','333333'];
GX.ler=function(buf){
  const files=fflate.unzipSync(new Uint8Array(buf),{filter:f=>!/vbaProject|printerSettings|customUI|\.bin$/i.test(f.name)});
  const td=new TextDecoder();const T=p=>{p=p.replace(/^\/+/,'');return files[p]?td.decode(files[p]):null};
  const X=p=>{const t=T(p);return t?new DOMParser().parseFromString(t,'application/xml'):null};
  const all=(el,n)=>el?[...el.getElementsByTagNameNS('*',n)]:[];
  const one=(el,n)=>all(el,n)[0]||null;
  const kids=(el,n)=>el?[...el.children].filter(k=>k.localName===n):[];
  const kid=(el,n)=>kids(el,n)[0]||null;
  const at=(el,n)=>el?el.getAttribute(n):null;
  const atr=(el,n)=>{if(!el)return null;for(const a of el.attributes)if(a.localName===n)return a.value;return null};
  const dir=p=>p.replace(/[^/]*$/,'');
  const resolve=(base,t)=>{if(t.startsWith('/'))return t.slice(1);const parts=(dir(base)+t).split('/');const o=[];for(const s of parts){if(s==='..')o.pop();else if(s!=='.')o.push(s)}return o.join('/')};
  const rels=p=>{const r={};const x=X(dir(p)+'_rels/'+p.split('/').pop()+'.rels');all(x,'Relationship').forEach(e=>{r[at(e,'Id')]={t:resolve(p,at(e,'Target')),type:at(e,'Type'),ext:at(e,'TargetMode')==='External'}});return r};
  /* tema */
  const theme=[];{const wr=rels('xl/workbook.xml');const tp=Object.values(wr).find(x=>/theme$/.test(x.type));const tx=tp&&X(tp.t);const cs=one(tx,'clrScheme');
    if(cs){const m={};[...cs.children].forEach(k=>{const s=one(k,'srgbClr'),y=one(k,'sysClr');m[k.localName]=(s?at(s,'val'):y?(at(y,'lastClr')||at(y,'val')==='window'&&'FFFFFF'||'000000'):'000000').toUpperCase()});
      ['lt1','dk1','lt2','dk2','accent1','accent2','accent3','accent4','accent5','accent6','hlink','folHlink'].forEach(k=>theme.push(m[k]||'000000'))}}
  const tint=(hex,t)=>{if(!t)return hex;let r=parseInt(hex.slice(0,2),16)/255,g=parseInt(hex.slice(2,4),16)/255,b=parseInt(hex.slice(4,6),16)/255;
    const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0,l=(mx+mn)/2;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6}
    l=t<0?l*(1+t):l*(1-t)+t;const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;const f=x=>{x<0&&(x+=1);x>1&&(x-=1);return x<1/6?p+(q-p)*6*x:x<1/2?q:x<2/3?p+(q-p)*(2/3-x)*6:p};
    const to=x=>Math.round(Math.min(1,Math.max(0,x))*255).toString(16).padStart(2,'0');return (s===0?to(l)+to(l)+to(l):to(f(h+1/3))+to(f(h))+to(f(h-1/3))).toUpperCase()};
  let indexed=GX.INDEX.slice();
  const cor=el=>{if(!el)return null;if(at(el,'auto')==='1')return null;const t=+(at(el,'tint')||0);let h=null;
    if(at(el,'rgb')){h=at(el,'rgb').toUpperCase();if(h.length===8)h=h.slice(2)}else if(at(el,'theme')!=null)h=theme[+at(el,'theme')]||'000000';else if(at(el,'indexed')!=null){const i=+at(el,'indexed');h=i===64?null:(indexed[i]||null)}
    return h?tint(h,t):null};
  /* estilos */
  const sx=X('xl/styles.xml');const st={fmt:{},fonts:[],fills:[],borders:[],xf:[],dxf:[]};
  if(sx){const ic=one(sx,'indexedColors');if(ic){indexed=all(ic,'rgbColor').map(e=>at(e,'rgb').slice(2).toUpperCase())}
    all(one(sx,'numFmts'),'numFmt').forEach(e=>st.fmt[at(e,'numFmtId')]=at(e,'formatCode'));
    const font=e=>{if(!e)return {};const v=n=>{const k=kid(e,n);return k?(at(k,'val')==null?true:at(k,'val')):null};return {n:v('name')||v('rFont'),sz:+(v('sz')||11),b:v('b')!=null&&v('b')!=='0'&&v('b')!=='false',i:v('i')!=null&&v('i')!=='0'&&v('i')!=='false',u:v('u')&&v('u')!=='none'?(v('u')===true?'single':v('u')):null,s:v('strike')!=null&&v('strike')!=='0',c:cor(kid(e,'color')),va:v('vertAlign')}};
    const fill=e=>{if(!e)return null;const p=kid(e,'patternFill');if(p){const t=at(p,'patternType');if(!t||t==='none')return null;const fg=cor(kid(p,'fgColor')),bg=cor(kid(p,'bgColor'));return t==='solid'?(fg||bg||null):(fg||bg||null)}
      const g=kid(e,'gradientFill');if(g){const s=all(g,'stop').map(x=>cor(one(x,'color')));return s[0]||null}return null};
    const bord=e=>{if(!e)return {};const o={};['left','right','top','bottom'].forEach(k=>{const b=kid(e,k);if(b&&at(b,'style')&&at(b,'style')!=='none')o[k[0]]=[at(b,'style'),cor(kid(b,'color'))||'000000']});return o};
    kids(one(sx,'fonts'),'font').forEach(e=>st.fonts.push(font(e)));
    kids(one(sx,'fills'),'fill').forEach(e=>st.fills.push(fill(e)));
    kids(one(sx,'borders'),'border').forEach(e=>st.borders.push(bord(e)));
    kids(one(sx,'cellXfs'),'xf').forEach(e=>{const a=kid(e,'alignment'),p=kid(e,'protection');
      st.xf.push({nf:+(at(e,'numFmtId')||0),f:+(at(e,'fontId')||0),fi:+(at(e,'fillId')||0),b:+(at(e,'borderId')||0),
        ha:a&&at(a,'horizontal'),va:a&&at(a,'vertical'),w:a&&at(a,'wrapText')==='1',rot:a?+(at(a,'textRotation')||0):0,ind:a?+(at(a,'indent')||0):0,shr:a&&at(a,'shrinkToFit')==='1',
        lk:!(p&&at(p,'locked')==='0')})});
    kids(one(sx,'dxfs'),'dxf').forEach(e=>{const f=kid(e,'font'),fi=kid(e,'fill'),b=kid(e,'border'),n=kid(e,'numFmt');const o={};
      if(f){const ff=font(f);if(kid(f,'b'))o.b=ff.b;if(kid(f,'i'))o.i=ff.i;if(kid(f,'color'))o.c=ff.c;if(kid(f,'strike'))o.s=ff.s;if(kid(f,'u'))o.u=ff.u}
      if(fi){const p=kid(fi,'patternFill');if(p){const bg=cor(kid(p,'bgColor')),fg=cor(kid(p,'fgColor'));if(at(p,'patternType')==='none')o.bg='none';else if(bg||fg)o.bg=bg||fg}}
      if(b){const bb=bord(b);if(Object.keys(bb).length)o.bd=bb}if(n)o.nf=at(n,'formatCode');st.dxf.push(o)})}
  /* textos partilhados */
  const ss=[];{const x=X('xl/sharedStrings.xml');kids(one(x,'sst'),'si').forEach(si=>{const rs=kids(si,'r');
    if(rs.length){const runs=rs.map(r=>{const t=one(r,'t');const rp=kid(r,'rPr');const f=rp?{n:(kid(rp,'rFont')&&at(kid(rp,'rFont'),'val')),sz:kid(rp,'sz')?+at(kid(rp,'sz'),'val'):null,b:!!kid(rp,'b')&&at(kid(rp,'b'),'val')!=='0',i:!!kid(rp,'i')&&at(kid(rp,'i'),'val')!=='0',c:cor(kid(rp,'color')),u:kid(rp,'u')?'single':null}:null;return {t:t?t.textContent:'',f}});
      ss.push(runs.length>1?{rich:runs,t:runs.map(r=>r.t).join('')}:runs[0].t)}else{const t=kid(si,'t');ss.push(t?t.textContent:'')}})}
  /* livro */
  const wx=X('xl/workbook.xml');const wr=rels('xl/workbook.xml');
  const sheets=kids(one(wx,'sheets'),'sheet').map((e,i)=>({i,name:at(e,'name'),state:at(e,'state')||'visible',path:wr[atr(e,'id')]&&wr[atr(e,'id')].t}));
  const names={};all(one(wx,'definedNames'),'definedName').forEach(e=>{const ls=at(e,'localSheetId');const k=(ls!=null?(sheets[+ls]||{}).name+'!':'')+at(e,'name');names[k]=e.textContent});
  const media={};let nm=0;
  const out={sheets:[],styles:{xf:st.xf,fonts:st.fonts,fills:st.fills,borders:st.borders,fmt:st.fmt},dxf:st.dxf,names,media,date1904:!!(one(wx,'workbookPr')&&at(one(wx,'workbookPr'),'date1904')==='1')};
  for(const sh of sheets){if(!sh.path||!files[sh.path])continue;const x=X(sh.path);const sr=rels(sh.path);const S={name:sh.name,state:sh.state,cols:{},rows:{},cells:{},merges:[],cf:[],dv:[],pics:[],ctrls:[],page:{}};
    const fp=one(x,'sheetFormatPr');S.defRowH=+(at(fp,'defaultRowHeight')||15);S.defColW=at(fp,'defaultColWidth')!=null?+at(fp,'defaultColWidth'):null;S.baseColW=+(at(fp,'baseColWidth')||8);
    const sv=one(x,'sheetView');S.grid=!(sv&&at(sv,'showGridLines')==='0');S.prot=!!one(x,'sheetProtection')&&at(one(x,'sheetProtection'),'sheet')!=='0';
    const pr=one(x,'sheetPr');S.code=pr&&at(pr,'codeName');const psp=one(pr,'pageSetUpPr');S.page.fit=!!(psp&&at(psp,'fitToPage')==='1');
    kids(one(x,'cols'),'col').forEach(e=>{const a=+at(e,'min'),b=+at(e,'max');for(let c=a;c<=Math.min(b,a+400);c++)S.cols[c]={w:at(e,'width')!=null?+at(e,'width'):null,h:at(e,'hidden')==='1'||at(e,'hidden')==='true',s:at(e,'style')!=null?+at(e,'style'):null}});
    const shared={};
    for(const row of kids(one(x,'sheetData'),'row')){const r=+at(row,'r');S.rows[r]={h:at(row,'ht')!=null?+at(row,'ht'):null,hd:at(row,'hidden')==='1'||at(row,'hidden')==='true',s:at(row,'customFormat')==='1'?+at(row,'s'):null};
      for(const c of kids(row,'c')){const a=at(c,'r');const t=at(c,'t');const s=+(at(c,'s')||0);const ve=kid(c,'v'),fe=kid(c,'f');let v=null;
        if(t==='s')v=ve?ss[+ve.textContent]:null;else if(t==='inlineStr'){const is=kid(c,'is');v=is?all(is,'t').map(z=>z.textContent).join(''):''}
        else if(t==='b')v=ve?ve.textContent==='1':null;else if(t==='str'||t==='e')v=ve?ve.textContent:'';else v=ve?+ve.textContent:null;
        if(t==='e'&&v!=null)v={err:v};
        let f=null;if(fe){const ft=at(fe,'t');const txt=fe.textContent;if(ft==='shared'){const si=at(fe,'si');if(txt){shared[si]={f:txt,base:GX.ref(a)};f=txt}else if(shared[si]){const b=shared[si].base,p=GX.ref(a);f=GX.shift(shared[si].f,p.r-b.r,p.c-b.c)}}else f=txt||null}
        const o={};if(v!=null&&v!=='')o.v=v;if(f)o.f=f;if(s)o.s=s;if(Object.keys(o).length)S.cells[a]=o}}
    kids(one(x,'mergeCells'),'mergeCell').forEach(e=>{const g=GX.rng(at(e,'ref'));if(g)S.merges.push(g)});
    kids(x.documentElement,'conditionalFormatting').forEach(e=>{const sq=GX.sq(at(e,'sqref'));kids(e,'cfRule').forEach(r=>S.cf.push({sq,t:at(r,'type'),op:at(r,'operator'),dxf:at(r,'dxfId')!=null?+at(r,'dxfId'):null,pr:+(at(r,'priority')||0),stop:at(r,'stopIfTrue')==='1',text:at(r,'text'),f:kids(r,'formula').map(z=>z.textContent)}))});
    kids(one(x,'dataValidations'),'dataValidation').forEach(e=>S.dv.push({sq:GX.sq(at(e,'sqref')),t:at(e,'type'),op:at(e,'operator'),f1:(kid(e,'formula1')||{}).textContent||null,f2:(kid(e,'formula2')||{}).textContent||null,blank:at(e,'allowBlank')==='1',nodrop:at(e,'showDropDown')==='1',msg:at(e,'error')}));
    all(x,'dataValidation').filter(e=>e.namespaceURI&&/2009\/9\/main/.test(e.namespaceURI)).forEach(e=>{const sq=one(e,'sqref');const f1=one(e,'formula1');S.dv.push({sq:GX.sq(sq?sq.textContent:''),t:at(e,'type'),op:at(e,'operator'),f1:f1?(one(f1,'f')||f1).textContent:null,f2:null,blank:at(e,'allowBlank')==='1',nodrop:at(e,'showDropDown')==='1'})});
    const pm=one(x,'pageMargins');S.page.m=pm?{l:+at(pm,'left'),r:+at(pm,'right'),t:+at(pm,'top'),b:+at(pm,'bottom'),h:+at(pm,'header'),f:+at(pm,'footer')}:{l:.7,r:.7,t:.75,b:.75,h:.3,f:.3};
    const ps=one(x,'pageSetup');Object.assign(S.page,{o:(ps&&at(ps,'orientation'))||'portrait',paper:+((ps&&at(ps,'paperSize'))||9),scale:+((ps&&at(ps,'scale'))||100),fw:ps&&at(ps,'fitToWidth')!=null?+at(ps,'fitToWidth'):1,fh:ps&&at(ps,'fitToHeight')!=null?+at(ps,'fitToHeight'):1});
    const po=one(x,'printOptions');S.page.hc=!!(po&&at(po,'horizontalCentered')==='1');S.page.vc=!!(po&&at(po,'verticalCentered')==='1');
    const hf=one(x,'headerFooter');S.page.hd=hf&&kid(hf,'oddHeader')?kid(hf,'oddHeader').textContent:'';S.page.ft=hf&&kid(hf,'oddFooter')?kid(hf,'oddFooter').textContent:'';
    S.page.rb=all(one(x,'rowBreaks'),'brk').map(e=>+at(e,'id'));S.page.cb=all(one(x,'colBreaks'),'brk').map(e=>+at(e,'id'));
    const pa=names[sh.name+'!_xlnm.Print_Area'];if(pa){const g=GX.rng(pa.split(',')[0].replace(/^.*!/,''));if(g)S.print=g}
    /* imagens */
    const dr=one(x,'drawing');if(dr){const d=sr[atr(dr,'id')];const dx=d&&X(d.t);const drr=d?rels(d.t):{};
      [...(dx?dx.documentElement.children:[])].forEach(an=>{const ty=an.localName;if(!/Anchor$/.test(ty))return;const pt=n=>{const e=kid(an,n);if(!e)return null;const g=k=>+(one(e,k)||{}).textContent||0;return [g('col')+1,g('colOff'),g('row')+1,g('rowOff')]};
        const ext=kid(an,'ext');const cd=kid(an,'clientData');const pr=!(cd&&at(cd,'fPrintsWithSheet')==='0');
        const pic=one(an,'pic');if(pic){const nv=one(pic,'cNvPr');if(nv&&at(nv,'hidden')==='1')return;const bl=one(pic,'blip');const id=bl&&atr(bl,'embed');const m=id&&drr[id];if(!m||!files[m.t])return;
          const ext2=(m.t.split('.').pop()||'').toLowerCase();if(!/^(png|jpe?g|gif|bmp|svg|webp)$/.test(ext2))return;
          let k=Object.keys(media).find(z=>media[z].p===m.t);if(!k){k='m'+(nm++);media[k]={p:m.t,u:'data:image/'+(ext2==='jpg'?'jpeg':ext2==='svg'?'svg+xml':ext2)+';base64,'+GX.b64(files[m.t])}}
          const xf=one(pic,'xfrm');const ex=xf&&one(xf,'ext');
          S.pics.push({m:k,name:nv&&at(nv,'name'),from:pt('from'),to:ty==='twoCellAnchor'?pt('to'):null,ext:ext?[+at(ext,'cx'),+at(ext,'cy')]:ex?[+at(ex,'cx'),+at(ex,'cy')]:null,macro:at(pic,'macro')||'',print:pr})}})}
    /* caixas de verificação (controlos de formulário) */
    all(x,'control').forEach(e=>{const rid=atr(e,'id');const cp=sr[rid];const cx=cp&&X(cp.t);const fp=cx&&one(cx,'formControlPr');if(!fp||at(fp,'objectType')!=='CheckBox')return;
      const an=one(e,'anchor');if(!an)return;const pt=n=>{const z=one(an,n);if(!z)return null;const g=k=>+(one(z,k)||{}).textContent||0;return [g('col')+1,g('colOff'),g('row')+1,g('rowOff')]};
      const cpr=one(e,'controlPr');S.ctrls.push({name:at(e,'name'),link:(at(fp,'fmlaLink')||'').replace(/\$/g,''),checked:at(fp,'checked')==='Checked',from:pt('from'),to:pt('to'),print:!(cpr&&at(cpr,'print')==='0'),text:''})});
    out.sheets.push(S)}
  return out};
GX.b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
/* desloca as referências relativas de uma fórmula (fórmulas partilhadas) */
GX.shift=function(f,dr,dc){if(!dr&&!dc)return f;let out='',i=0;const n=f.length;
  while(i<n){const ch=f[i];if(ch==='"'){let j=i+1;while(j<n){if(f[j]==='"'){if(f[j+1]==='"'){j+=2;continue}break}j++}out+=f.slice(i,j+1);i=j+1;continue}
    if(ch==="'"){let j=i+1;while(j<n&&!(f[j]==="'"&&f[j+1]!=="'"))j+=f[j]==="'"?2:1;out+=f.slice(i,j+1);i=j+1;continue}
    const m=/^(\$?)([A-Z]{1,3})(\$?)(\d+)(?![\w(!])/.exec(f.slice(i));const prev=i?f[i-1]:'';
    if(m&&!/[\w.]/.test(prev)){let c=m[2],r=+m[4];if(!m[1])c=GX.colL(GX.colN(c)+dc);if(!m[3])r=r+dr;out+=m[1]+c+m[3]+r;i+=m[0].length;continue}
    const mc=/^(\$?)([A-Z]{1,3}):(\$?)([A-Z]{1,3})(?![\w(])/.exec(f.slice(i));if(mc&&!/[\w.]/.test(prev)){out+=mc[0];i+=mc[0].length;continue}
    const w=/^[A-Za-z_][\w.]*/.exec(f.slice(i));if(w){out+=w[0];i+=w[0].length;continue}
    out+=ch;i++}
  return out};
