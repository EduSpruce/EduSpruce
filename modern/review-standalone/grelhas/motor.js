/* ---------- Grelhas: livro em memória (modelo do Excel + valores do professor) e formatos de número ---------- */
const GN={};
GN.BUILTIN={0:'General',1:'0',2:'0.00',3:'#,##0',4:'#,##0.00',9:'0%',10:'0.00%',11:'0.00E+00',12:'# ?/?',13:'# ??/??',14:'dd/mm/yyyy',15:'d-mmm-yy',16:'d-mmm',17:'mmm-yy',18:'h:mm AM/PM',19:'h:mm:ss AM/PM',20:'h:mm',21:'h:mm:ss',22:'dd/mm/yyyy h:mm',37:'#,##0 ;(#,##0)',38:'#,##0 ;[Red](#,##0)',39:'#,##0.00;(#,##0.00)',40:'#,##0.00;[Red](#,##0.00)',45:'mm:ss',46:'[h]:mm:ss',47:'mmss.0',48:'##0.0E+0',49:'@'};
GN.DIAS=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];GN.MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
GN.CORES={black:'000000',red:'FF0000',green:'00FF00',blue:'0000FF',yellow:'FFFF00',magenta:'FF00FF',cyan:'00FFFF',white:'FFFFFF'};
GN.general=v=>{if(typeof v!=='number')return GF.str(v);if(v===0)return '0';const a=Math.abs(v);let s;
  if(a>=1e11||a<1e-9){s=v.toExponential(5).replace(/\.?0+e/,'e').replace('e','E').replace(/E([+-])(\d)$/,'E$10$2')}else{const ip=Math.floor(a).toString().length;s=String(+v.toFixed(Math.max(0,Math.min(10,10-ip+(a<1?1:0)))));if(/e/.test(s))s=String(+v.toPrecision(10))}
  return s.replace('.',',')};
GN.secs=f=>{const o=[];let cur='',q=false;for(let i=0;i<f.length;i++){const ch=f[i];if(ch==='"')q=!q;if(ch==='\\'&&!q){cur+=ch+f[++i];continue}if(ch===';'&&!q){o.push(cur);cur='';continue}cur+=ch}o.push(cur);return o};
GN.fmt=function(v,code){if(v==null)return {t:''};if(GF.isE(v))return {t:v.err};if(typeof v==='object'&&v.rich)v=v.t;
  if(typeof v==='boolean')return {t:v?'VERDADEIRO':'FALSO'};
  code=code||'General';if(/^general$/i.test(code))return {t:typeof v==='number'?GN.general(v):String(v)};
  const S=GN.secs(code);let sec=S[0],neg=false;
  if(typeof v==='string'){const t=S[3]!=null?S[3]:(S.length===1&&/@/.test(S[0])?S[0]:null);if(t==null)return {t:v};return GN.lit(t.replace(/@/g,'\u0000'),v)}
  const cond=s=>{const m=/\[(<=|>=|<>|<|>|=)(-?[\d.]+)\]/.exec(s);return m?[m[1],+m[2]]:null};
  const c0=cond(S[0]);if(c0){const t=(op,x)=>op==='<'?v<x:op==='>'?v>x:op==='<='?v<=x:op==='>='?v>=x:op==='='?v===x:v!==x;if(t(c0[0],c0[1]))sec=S[0];else if(S[1]&&cond(S[1])&&t(...cond(S[1])))sec=S[1];else sec=S[2]!=null?S[2]:(S[1]||S[0]);}
  else if(v<0&&S.length>1){sec=S[1];neg=true}else if(v===0&&S.length>2)sec=S[2];
  let col=null;sec=sec.replace(/\[(Red|Black|Blue|Green|Yellow|Magenta|Cyan|White|Vermelho|Preto|Azul|Verde|Amarelo)\]/gi,(m,c)=>{const k={vermelho:'red',preto:'black',azul:'blue',verde:'green',amarelo:'yellow'}[c.toLowerCase()]||c.toLowerCase();col=GN.CORES[k];return ''}).replace(/\[Color ?\d+\]/gi,'').replace(/\[(<=|>=|<>|<|>|=)-?[\d.]+\]/g,'');
  const loc=/\[\$-([0-9A-F]+)\]/i.exec(sec);sec=sec.replace(/\[\$([^\]-]*)(-[0-9A-F]+)?\]/gi,(m,s)=>s?'"'+s+'"':'');
  if(loc&&/F800/i.test(loc[1])){const d=GF.dt(v);return {t:GN.DIAS[d.getUTCDay()]+', '+d.getUTCDate()+' de '+GN.MESES[d.getUTCMonth()]+' de '+d.getUTCFullYear(),c:col}}
  if(loc&&/F400/i.test(loc[1])){const d=GF.dt(v);return {t:[d.getUTCHours(),d.getUTCMinutes(),d.getUTCSeconds()].map(x=>String(x).padStart(2,'0')).join(':'),c:col}}
  const plain=sec.replace(/"[^"]*"|\\./g,'');
  if(/[dmyhs]/i.test(plain)&&!/[0#?]/.test(plain.replace(/\[[^\]]*\]/g,'')))return {t:GN.data(v,sec),c:col};
  if(sec.trim()==='')return {t:'',c:col};
  return {t:(v<0&&!neg?'-':'')+GN.numero(Math.abs(v),sec),c:col}};
GN.lit=(f,v)=>{let o='';for(let i=0;i<f.length;i++){const ch=f[i];if(ch==='"'){const j=f.indexOf('"',i+1);o+=f.slice(i+1,j<0?f.length:j);i=j<0?f.length:j;continue}if(ch==='\\'){o+=f[++i]||'';continue}if(ch==='_'){i++;o+=' ';continue}if(ch==='*'){i++;continue}if(ch==='\u0000'){o+=v;continue}o+=ch}return {t:o}};
GN.numero=function(a,sec){let pct=(sec.replace(/"[^"]*"|\\./g,'').match(/%/g)||[]).length;let x=a*Math.pow(100,pct);
  const m=/[0#?,. ]*[0#?][0#?,.]*(E[+-][0#]+)?/i.exec(sec.replace(/"[^"]*"/g,z=>'\u0001'.repeat(z.length)));if(!m)return GN.lit(sec,'').t;
  const pat=m[0];const pre=sec.slice(0,m.index),pos=sec.slice(m.index+pat.length);
  if(/E/i.test(pat)){const dp=(pat.split('.')[1]||'').replace(/E.*/i,'').length;return GN.lit(pre,'').t+x.toExponential(dp).replace('.',',').replace('e','E')+GN.lit(pos,'').t}
  const [ip,dpp='']=pat.split('.');let sc=0;let ipat=ip;while(/,$/.test(ipat)){ipat=ipat.slice(0,-1);sc++}x=x/Math.pow(1000,sc);
  const dmin=(dpp.match(/0/g)||[]).length,dmax=(dpp.match(/[0#?]/g)||[]).length;let s=x.toFixed(dmax);let [I,D='']=s.split('.');
  while(D.length>dmin&&D.endsWith('0'))D=D.slice(0,-1);const imin=(ipat.match(/0/g)||[]).length;if(I==='0'&&imin===0)I='';while(I.length<imin)I='0'+I;
  if(/,/.test(ipat))I=I.replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  return GN.lit(pre,'').t+I+(D.length||(dpp.length&&/\./.test(pat)&&dmin)?','+D:'')+(dpp===''&&/\.$/.test(pat)?',':'')+GN.lit(pos,'').t};
GN.data=function(v,sec){const d=GF.dt(v);const Y=d.getUTCFullYear(),M=d.getUTCMonth(),D=d.getUTCDate(),wd=d.getUTCDay();const fr=v-Math.floor(v);let secs=Math.round(fr*86400);const h=Math.floor(secs/3600),mi=Math.floor(secs%3600/60),ss=secs%60;
  const ampm=/AM\/PM|A\/P/i.test(sec);let o='';const s=sec.replace(/AM\/PM/gi,'\u0002').replace(/A\/P/gi,'\u0003');let i=0;let lastH=false;
  while(i<s.length){const ch=s[i];if(ch==='"'){const j=s.indexOf('"',i+1);o+=s.slice(i+1,j);i=j+1;continue}if(ch==='\\'){o+=s[i+1];i+=2;continue}
    const run=(c)=>{let j=i;while(j<s.length&&s[j].toLowerCase()===c)j++;const n=j-i;i=j;return n};const lc=ch.toLowerCase();
    if(lc==='y'){const n=run('y');o+=n<=2?String(Y).slice(-2):Y;continue}
    if(lc==='d'){const n=run('d');o+=n===1?D:n===2?String(D).padStart(2,'0'):n===3?GN.DIAS[wd].slice(0,3):GN.DIAS[wd];continue}
    if(lc==='m'){const n=run('m');const rest=s.slice(i);if(lastH||/^[^dmy]*s/i.test(rest)&&n<=2){o+=n===1?mi:String(mi).padStart(2,'0');lastH=false;continue}o+=n===1?M+1:n===2?String(M+1).padStart(2,'0'):n===3?GN.MESES[M].slice(0,3):n===5?GN.MESES[M][0]:GN.MESES[M];continue}
    if(lc==='h'){const n=run('h');const hh=ampm?((h%12)||12):h;o+=n===1?hh:String(hh).padStart(2,'0');lastH=true;continue}
    if(lc==='s'){const n=run('s');o+=n===1?ss:String(ss).padStart(2,'0');continue}
    if(ch==='\u0002'){o+=h<12?'AM':'PM';i++;continue}if(ch==='\u0003'){o+=h<12?'A':'P';i++;continue}
    if(ch==='['||ch===']'){i++;continue}if(ch==='_'){i+=2;o+=' ';continue}if(ch==='*'){i+=2;continue}
    o+=ch;i++}
  return o};
/* livro: modelo (lido do Excel) + documento (o que o professor escreveu) */
class GW{constructor(M,doc){this.M=M;this.doc=doc;this.si={};M.sheets.forEach((s,i)=>{this.si[s.name]=i;this.si[s.name.toLowerCase()]=i});this.memo=new Map();this.pc=new Map();this.busy=new Set();this.mx={};
    doc.v=doc.v||{};doc.hid=doc.hid||{};doc.st=doc.st||{}}
  S(n){if(n==null)return null;const i=this.si[n]!=null?this.si[n]:this.si[String(n).toLowerCase()];return i==null?null:this.M.sheets[i]}
  limpar(){this.memo.clear();this.mx={}}
  dv(sn){return this.doc.v[sn]||(this.doc.v[sn]={})}
  /* conteúdo de uma célula: valor do professor, senão o do modelo */
  raw(S,a){const d=this.doc.v[S.name];if(d&&a in d){const x=d[a];if(x&&typeof x==='object'&&'f' in x)return {f:x.f,s:(S.cells[a]||{}).s};return {v:x,s:(S.cells[a]||{}).s}}return S.cells[a]||null}
  set(sn,a,v){this.dv(sn)[a]=v;this.limpar()}
  get(sn,r,c){const S=this.S(sn);if(!S)return GF.E('#REF!');const a=GX.addr(r,c);const k=S.name+'!'+a;if(this.memo.has(k))return this.memo.get(k);
    const x=this.raw(S,a);let v=null;
    if(x){if(x.f!=null){if(this.busy.has(k))return 0;this.busy.add(k);try{v=this.calc(S,r,c,x.f)}catch(e){v=GF.E('#VALUE!')}this.busy.delete(k)}else{v=x.v;if(v&&typeof v==='object'&&v.rich)v=v.t;if(v===undefined)v=null}}
    if(v&&v.rg)v=GF.val(v,this.ctx(S,r,c));if(v===''&&x&&x.f==null)v=null;
    this.memo.set(k,v);return v}
  parse(f){let n=this.pc.get(f);if(!n){try{n=GF.parse(f)}catch(e){n={k:'lit',v:GF.E('#NAME?')}}this.pc.set(f,n)}return n}
  calc(S,r,c,f){const ctx=this.ctx(S,r,c);let v=GF.ev(this.parse(f),ctx);if(v&&v.rg)v=GF.val(v,ctx);return v==null?0:v}
  maxRow(sn){if(this.mx[sn])return this.mx[sn];const S=this.S(sn);let m=1,mc=1;for(const a in S.cells){const p=GX.ref(a);if(p.r>m)m=p.r;if(p.c>mc)mc=p.c}const d=this.doc.v[S.name]||{};for(const a in d){const p=GX.ref(a);if(p&&p.r>m)m=p.r;if(p&&p.c>mc)mc=p.c}return this.mx[sn]=[m,mc]}
  ctx(S,r,c){const W=this;return {cur:{sh:S.name,r,c},
    get:(sh,r2,c2)=>W.get(sh||S.name,r2,c2),
    rref:n=>{const sh=n.sh==null?S.name:n.sh;if(!W.S(sh))return GF.E('#REF!');return {rg:{sh:W.S(sh).name,r1:n.r1,c1:n.c1,r2:n.r2,c2:n.c2}}},
    name:n=>{const tx=W.M.names[(n.sh||S.name)+'!'+n.v]||W.M.names[S.name+'!'+n.v]||W.M.names[n.v]||Object.entries(W.M.names).find(([k])=>k.toLowerCase()===String(n.v).toLowerCase()||k.toLowerCase().endsWith('!'+String(n.v).toLowerCase()))?.[1];
      if(!tx)return GF.E('#NAME?');const p=W.parse(tx);if(p.k==='ref'){const sh=p.sh||S.name;if(!W.S(sh))return GF.E('#REF!');return {rg:{sh:W.S(sh).name,r1:p.r1,c1:p.c1,r2:p.r2,c2:p.c2}}}return GF.ev(p,W.ctx(S,r,c))},
    each:(g,cb)=>{const [mr,mc]=W.maxRow(g.sh);for(let rr=g.r1;rr<=Math.min(g.r2,mr);rr++)for(let cc=g.c1;cc<=Math.min(g.c2,mc);cc++)cb(W.get(g.sh,rr,cc))},
    lastRow:(sh)=>W.maxRow(sh)[0],hoje:()=>new Date()}}
  /* linhas/colunas ocultas: modelo, alterado pelas regras das macros */
  rowH(S,r){const o=(this.doc.hid[S.name]||{}).r;if(o&&r in o)return o[r];return !!(S.rows[r]&&S.rows[r].hd)}
  colH(S,c){const o=(this.doc.hid[S.name]||{}).c;if(o&&c in o)return o[c];return !!(S.cols[c]&&S.cols[c].h)}
  hide(sn,kind,i,h){const o=this.doc.hid[sn]||(this.doc.hid[sn]={r:{},c:{}});(o[kind]||(o[kind]={}))[i]=!!h}
  vis(S){const o=this.doc.st[S.name];return o!=null?o:S.state==='visible'}
  /* texto mostrado e estilo de uma célula */
  xf(s){return this.M.styles.xf[s||0]||this.M.styles.xf[0]}
  fmtCode(xf){return this.M.styles.fmt[xf.nf]||GN.BUILTIN[xf.nf]||'General'}
}
