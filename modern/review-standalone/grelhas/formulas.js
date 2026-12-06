/* ---------- Grelhas: motor de fórmulas (subconjunto do Excel usado nas grelhas da escola) ---------- */
const GF={};
GF.E=k=>({err:k});GF.isE=v=>!!v&&typeof v==='object'&&'err' in v;
GF.FN={};
/* --- análise --- */
GF.tok=function(s){const T=[];let i=0;const n=s.length;
  while(i<n){const ch=s[i];
    if(ch===' '||ch==='\n'||ch==='\r'||ch==='\t'){i++;continue}
    if(ch==='"'){let j=i+1,v='';while(j<n){if(s[j]==='"'){if(s[j+1]==='"'){v+='"';j+=2;continue}break}v+=s[j++]}T.push({t:'str',v});i=j+1;continue}
    if(ch==="'"){let j=i+1,v='';while(j<n){if(s[j]==="'"){if(s[j+1]==="'"){v+="'";j+=2;continue}break}v+=s[j++]}i=j+1;if(s[i]==='!'){i++;T.push({t:'sheet',v})}else T.push({t:'name',v});continue}
    if(ch==='#'){const m=/^#(NULL!|DIV\/0!|VALUE!|REF!|NAME\?|NUM!|N\/A|GETTING_DATA)/.exec(s.slice(i));if(m){T.push({t:'err',v:m[0]});i+=m[0].length;continue}}
    if(/[0-9.]/.test(ch)){const m=/^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(s.slice(i));if(m){
        /* linha inteira 1:1 */const rr=/^(\$?\d+):(\$?\d+)/.exec(s.slice(i));if(rr&&!/[.eE]/.test(m[0])){T.push({t:'rows',a:+rr[1].replace('$',''),b:+rr[2].replace('$','')});i+=rr[0].length;continue}
        T.push({t:'num',v:+m[0]});i+=m[0].length;continue}}
    if(ch==='$'||/[A-Za-z_\\]/.test(ch)){const rest=s.slice(i);
      const sh=/^([A-Za-z_\\][\w.]*|\d[\w.]*)!/.exec(rest);if(sh){T.push({t:'sheet',v:sh[1]});i+=sh[0].length;continue}
      const cr=/^\$?([A-Za-z]{1,3})\$?(\d+)(?::\$?([A-Za-z]{1,3})\$?(\d+))?(?![\w(])/.exec(rest);if(cr&&GX.colN(cr[1])<=16384){T.push({t:'ref',a:cr[1].toUpperCase()+cr[2],b:cr[3]?cr[3].toUpperCase()+cr[4]:null});i+=cr[0].length;continue}
      const cc=/^\$?([A-Za-z]{1,3}):\$?([A-Za-z]{1,3})(?![\w(])/.exec(rest);if(cc){T.push({t:'cols',a:GX.colN(cc[1]),b:GX.colN(cc[2])});i+=cc[0].length;continue}
      const w=/^[A-Za-z_\\][\w.]*/.exec(rest);if(w){const v=w[0];i+=v.length;let j=i;while(s[j]===' ')j++;
        if(s[j]==='('){T.push({t:'fn',v:v.toUpperCase().replace(/^_XLFN\.|^_XLWS\./,'')});i=j+1;continue}
        const u=v.toUpperCase();if(u==='TRUE'||u==='FALSE'){T.push({t:'bool',v:u==='TRUE'});continue}
        T.push({t:'name',v});continue}}
    if(ch==='['){const j=s.indexOf(']',i);i=j<0?n:j+1;T.push({t:'ext'});continue}
    const two=s.slice(i,i+2);if(two==='<='||two==='>='||two==='<>'){T.push({t:'op',v:two});i+=2;continue}
    if('+-*/^&=<>%'.includes(ch)){T.push({t:'op',v:ch});i++;continue}
    if(ch==='('||ch===')'||ch===','||ch===';'||ch==='{'||ch==='}'||ch===':'){T.push({t:ch===';'?',':ch});i++;continue}
    i++}
  return T};
GF.parse=function(src){const T=GF.tok(src.replace(/^=/,''));let p=0;const pk=()=>T[p],nx=()=>T[p++];
  const isOp=(v)=>{const t=pk();return t&&t.t==='op'&&v.includes(t.v)};
  function cmp(){let a=cat();while(isOp(['=','<>','<','>','<=','>='])){const o=nx().v;a={k:'bin',o,a,b:cat()}}return a}
  function cat(){let a=add();while(isOp(['&'])){nx();a={k:'bin',o:'&',a,b:add()}}return a}
  function add(){let a=mul();while(isOp(['+','-'])){const o=nx().v;a={k:'bin',o,a,b:mul()}}return a}
  function mul(){let a=pw();while(isOp(['*','/'])){const o=nx().v;a={k:'bin',o,a,b:pw()}}return a}
  function pw(){let a=un();while(isOp(['^'])){nx();a={k:'bin',o:'^',a,b:un()}}return a}
  function un(){if(isOp(['-'])){nx();return {k:'neg',a:un()}}if(isOp(['+'])){nx();return un()}let a=post();return a}
  function post(){let a=prim();while(isOp(['%'])){nx();a={k:'pct',a}}return a}
  function prim(){const t=nx();if(!t)return {k:'lit',v:null};
    if(t.t==='num'||t.t==='str'||t.t==='bool')return {k:'lit',v:t.v};
    if(t.t==='err')return {k:'lit',v:GF.E(t.v)};
    if(t.t==='(' ){const e=cmp();if(pk()&&pk().t===')')nx();return e}
    if(t.t==='ext'){const n=pk();if(n&&n.t==='sheet'){nx()}const r=pk();if(r&&(r.t==='ref'||r.t==='name'))nx();return {k:'lit',v:GF.E('#REF!')}}
    if(t.t==='sheet'){const r=nx();if(!r)return {k:'lit',v:GF.E('#REF!')};if(r.t==='err')return {k:'lit',v:GF.E('#REF!')};return refN(r,t.v)}
    if(t.t==='ref'||t.t==='cols'||t.t==='rows')return refN(t,null);
    if(t.t==='name')return {k:'name',v:t.v};
    if(t.t==='fn'){const args=[];if(pk()&&pk().t===')'){nx();return {k:'fn',f:t.v,args}}
      while(true){if(pk()&&(pk().t===','||pk().t===')'))args.push({k:'lit',v:null,miss:true});else args.push(cmp());const z=nx();if(!z||z.t===')')break}return {k:'fn',f:t.v,args}}
    if(t.t==='{'){const rows=[[]];while(pk()&&pk().t!=='}'){const z=nx();if(z.t===','){continue}if(z.t==='op'&&z.v==='-'){const q=nx();rows[rows.length-1].push(-q.v);continue}if(z.t==='num'||z.t==='str'||z.t==='bool')rows[rows.length-1].push(z.v)}nx();return {k:'arr',v:rows}}
    return {k:'lit',v:GF.E('#NAME?')}}
  function refN(t,sh){if(t.t==='ref'){const a=GX.ref(t.a),b=t.b?GX.ref(t.b):a;let n={k:'ref',sh,r1:Math.min(a.r,b.r),c1:Math.min(a.c,b.c),r2:Math.max(a.r,b.r),c2:Math.max(a.c,b.c)};
      /* A1:B2 com ":" separado */ if(!t.b&&pk()&&pk().t===':'){nx();const z=nx();if(z&&z.t==='ref'){const b2=GX.ref(z.a);n={k:'ref',sh,r1:Math.min(a.r,b2.r),c1:Math.min(a.c,b2.c),r2:Math.max(a.r,b2.r),c2:Math.max(a.c,b2.c)}}}return n}
    if(t.t==='cols')return {k:'ref',sh,r1:1,c1:Math.min(t.a,t.b),r2:1048576,c2:Math.max(t.a,t.b)};
    if(t.t==='rows')return {k:'ref',sh,r1:Math.min(t.a,t.b),c1:1,r2:Math.max(t.a,t.b),c2:16384};
    if(t.t==='name')return {k:'name',v:t.v,sh};return {k:'lit',v:GF.E('#REF!')}}
  const e=cmp();return e};
/* --- avaliação --- */
GF.num=v=>{if(GF.isE(v))return v;if(v==null||v==='')return 0;if(typeof v==='number')return v;if(typeof v==='boolean')return v?1:0;if(typeof v==='object'&&v.rich)v=v.t;const s=String(v).trim().replace(/\s/g,'');if(s==='')return GF.E('#VALUE!');const n=Number(s.replace(',','.'));if(isFinite(n)&&/^[-+]?(\d+[.,]?\d*|[.,]\d+)(e[-+]?\d+)?%?$/i.test(s.replace('%','')+'')&&!/^0x/i.test(s))return s.endsWith('%')?n/100:n;
  const p=/^([-+]?\d*[.,]?\d+)%$/.exec(s);if(p)return +p[1].replace(',','.')/100;return GF.E('#VALUE!')};
GF.str=v=>{if(v==null)return '';if(typeof v==='object'&&v.rich)return v.t;if(typeof v==='boolean')return v?'TRUE':'FALSE';if(typeof v==='number'){if(!isFinite(v))return '#NUM!';let s=String(+v.toPrecision(15));if(/e/.test(s))s=v.toExponential(5).replace(/\.?0+e/,'E');return s}if(GF.isE(v))return v.err;return String(v)};
GF.bool=v=>{if(GF.isE(v))return v;if(typeof v==='boolean')return v;if(v==null||v==='')return false;if(typeof v==='number')return v!==0;const s=String(v).toUpperCase();if(s==='TRUE'||s==='VERDADEIRO')return true;if(s==='FALSE'||s==='FALSO')return false;return GF.E('#VALUE!')};
GF.cmpv=(a,b)=>{const rk=v=>v==null?-1:typeof v==='number'?0:typeof v==='string'?1:typeof v==='boolean'?2:1;
  if(a==null)a=typeof b==='string'?'':typeof b==='boolean'?false:0;if(b==null)b=typeof a==='string'?'':typeof a==='boolean'?false:0;
  if(typeof a==='object'&&a&&a.rich)a=a.t;if(typeof b==='object'&&b&&b.rich)b=b.t;
  const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(typeof a==='string'){const r=GF.col.compare(a,b);return r<0?-1:r>0?1:0}return a<b?-1:a>b?1:0};
GF.col=new Intl.Collator('pt-PT',{sensitivity:'accent'});
GF.ev=function(n,ctx){switch(n.k){
  case 'lit':return n.v;
  case 'arr':return n.v[0]&&n.v[0][0]!==undefined?n.v[0][0]:null;
  case 'ref':return ctx.rref(n);
  case 'name':return ctx.name(n);
  case 'neg':{const v=GF.num(GF.val(GF.ev(n.a,ctx),ctx));return GF.isE(v)?v:-v}
  case 'pct':{const v=GF.num(GF.val(GF.ev(n.a,ctx),ctx));return GF.isE(v)?v:v/100}
  case 'bin':{const a=GF.val(GF.ev(n.a,ctx),ctx),b=GF.val(GF.ev(n.b,ctx),ctx);
    if(n.o==='&'){if(GF.isE(a))return a;if(GF.isE(b))return b;return GF.str(a)+GF.str(b)}
    if(['=','<>','<','>','<=','>='].includes(n.o)){if(GF.isE(a))return a;if(GF.isE(b))return b;const c=GF.cmpv(a,b);return n.o==='='?c===0:n.o==='<>'?c!==0:n.o==='<'?c<0:n.o==='>'?c>0:n.o==='<='?c<=0:c>=0}
    const x=GF.num(a),y=GF.num(b);if(GF.isE(x))return x;if(GF.isE(y))return y;
    switch(n.o){case '+':return x+y;case '-':return x-y;case '*':return x*y;case '/':return y===0?GF.E('#DIV/0!'):x/y;case '^':return Math.pow(x,y)}return GF.E('#VALUE!')}
  case 'fn':{const f=GF.FN[n.f];if(!f)return GF.E('#NAME?');return f(n.args,ctx)}}
  return null};
/* valor escalar de um resultado (intervalo → célula da mesma linha/coluna ou a primeira) */
GF.val=(v,ctx)=>{if(v&&v.rg){const g=v.rg;if(g.r1===g.r2&&g.c1===g.c2)return ctx.get(g.sh,g.r1,g.c1);
  if(ctx.cur&&g.c1===g.c2&&ctx.cur.r>=g.r1&&ctx.cur.r<=g.r2)return ctx.get(g.sh,ctx.cur.r,g.c1);if(ctx.cur&&g.r1===g.r2&&ctx.cur.c>=g.c1&&ctx.cur.c<=g.c2)return ctx.get(g.sh,g.r1,ctx.cur.c);return GF.E('#VALUE!')}return v};
GF.flat=function(args,ctx,cb){for(const a of args){const v=GF.ev(a,ctx);if(v&&v.rg){ctx.each(v.rg,(x)=>cb(x,true))}else cb(v,false)}};
GF.arg=(a,ctx)=>GF.val(GF.ev(a,ctx),ctx);
const GFF=GF.FN;
GFF.IF=(a,c)=>{const t=GF.bool(GF.arg(a[0],c));if(GF.isE(t))return t;if(t)return a.length>1?(a[1].miss?0:GF.ev(a[1],c)):true;return a.length>2?(a[2].miss?0:GF.ev(a[2],c)):false};
GFF.IFERROR=(a,c)=>{const v=GF.arg(a[0],c);return GF.isE(v)?GF.ev(a[1],c):GF.ev(a[0],c)};
GFF.IFNA=(a,c)=>{const v=GF.arg(a[0],c);return GF.isE(v)&&v.err==='#N/A'?GF.ev(a[1],c):GF.ev(a[0],c)};
GFF.AND=(a,c)=>{let r=true,e=null;GF.flat(a,c,(v,rg)=>{if(rg&&(v==null||typeof v==='string'))return;const b=GF.bool(v);if(GF.isE(b))e=e||b;else if(!b)r=false});return e||r};
GFF.OR=(a,c)=>{let r=false,e=null;GF.flat(a,c,(v,rg)=>{if(rg&&(v==null||typeof v==='string'))return;const b=GF.bool(v);if(GF.isE(b))e=e||b;else if(b)r=true});return e||r};
GFF.NOT=(a,c)=>{const b=GF.bool(GF.arg(a[0],c));return GF.isE(b)?b:!b};
GFF.TRUE=()=>true;GFF.FALSE=()=>false;
const nums=(a,c)=>{const L=[];let e=null;GF.flat(a,c,(v,rg)=>{if(GF.isE(v)){e=e||v;return}if(rg){if(typeof v==='number')L.push(v)}else{const n=GF.num(v);if(GF.isE(n))e=e||n;else L.push(n)}});return e||L};
GFF.SUM=(a,c)=>{const L=nums(a,c);return GF.isE(L)?L:L.reduce((s,x)=>s+x,0)};
GFF.AVERAGE=(a,c)=>{const L=nums(a,c);if(GF.isE(L))return L;return L.length?L.reduce((s,x)=>s+x,0)/L.length:GF.E('#DIV/0!')};
GFF.MAX=(a,c)=>{const L=nums(a,c);return GF.isE(L)?L:L.length?Math.max(...L):0};
GFF.MIN=(a,c)=>{const L=nums(a,c);return GF.isE(L)?L:L.length?Math.min(...L):0};
GFF.COUNT=(a,c)=>{let n=0;GF.flat(a,c,(v,rg)=>{if(typeof v==='number')n++;else if(!rg&&!GF.isE(GF.num(v))&&v!=null&&typeof v!=='boolean')n++});return n};
GFF.COUNTA=(a,c)=>{let n=0;GF.flat(a,c,(v,rg)=>{if(!(v==null||(rg&&v==='')&&false)&&v!=null)n++});return n};
GFF.COUNTBLANK=(a,c)=>{let n=0;GF.flat(a,c,(v)=>{if(v==null||v==='')n++});return n};
GF.ERRS={'#N/D':'#N/A','#N/A':'#N/A','#DIV/0!':'#DIV/0!','#VALOR!':'#VALUE!','#VALUE!':'#VALUE!','#REF!':'#REF!','#NOME?':'#NAME?','#NAME?':'#NAME?','#NÚM!':'#NUM!','#NUM!':'#NUM!','#NULO!':'#NULL!','#NULL!':'#NULL!'};
GF.crit=function(cr){if(GF.isE(cr))return ()=>false;let op='=',val=cr;
  if(typeof cr==='string'){const m0=/^(=|<>)?(#[A-ZÚ\/0!?]+)$/i.exec(cr.trim());if(m0&&GF.ERRS[m0[2].toUpperCase()]){const E=GF.ERRS[m0[2].toUpperCase()],ne=m0[1]==='<>';return v=>{const is=GF.isE(v)&&v.err===E;return ne?!is:is}}}
  if(typeof cr==='string'){const m=/^(<=|>=|<>|=|<|>)(.*)$/s.exec(cr);if(m){op=m[1];val=m[2]}const nv=GF.num(val);if(val!==''&&!GF.isE(nv)&&typeof val==='string'&&/^[-+]?[\d.,]+%?$/.test(val.trim()))val=nv;
    else if(typeof val==='string'&&/^(TRUE|FALSE)$/i.test(val))val=/^TRUE$/i.test(val)}
  if(typeof val==='string'&&(op==='='||op==='<>')&&/[*?]/.test(val)){const re=new RegExp('^'+val.replace(/[.+^${}()|[\]\\]/g,'\\$&').replace(/~\*/g,'\u0001').replace(/~\?/g,'\u0002').replace(/\*/g,'.*').replace(/\?/g,'.').replace(/\u0001/g,'\\*').replace(/\u0002/g,'\\?')+'$','is');return v=>{const ok=typeof v==='string'&&re.test(v)||(v!=null&&typeof v!=='string'&&re.test(GF.str(v)));return op==='='?ok:!ok}}
  return v=>{if(v&&typeof v==='object'&&v.rich)v=v.t;
    if(op==='='){if(val===''||val==null)return v==null||v==='';if(typeof val==='number')return typeof v==='number'?v===val:(typeof v==='string'&&v!==''&&!GF.isE(GF.num(v))&&GF.num(v)===val);if(typeof val==='boolean')return v===val;return typeof v==='string'&&GF.col.compare(v,String(val))===0}
    if(op==='<>'){if(val===''||val==null)return !(v==null||v==='');if(typeof val==='number')return !(typeof v==='number'&&v===val);return !(typeof v==='string'&&v.toLowerCase()===String(val).toLowerCase())}
    if(typeof val==='number'){if(typeof v!=='number')return false;return op==='<'?v<val:op==='>'?v>val:op==='<='?v<=val:v>=val}
    if(typeof v!=='string')return false;const x=v.toLowerCase(),y=String(val).toLowerCase();return op==='<'?x<y:op==='>'?x>y:op==='<='?x<=y:x>=y}};
GF.rgOf=(a,c)=>{const v=GF.ev(a,c);return v&&v.rg?v.rg:null};
GFF.COUNTIF=(a,c)=>{const g=GF.rgOf(a[0],c);if(!g)return GF.E('#VALUE!');const t=GF.crit(GF.arg(a[1],c));let n=0;c.each(g,v=>{if(t(v))n++});return n};
GFF.COUNTIFS=(a,c)=>{const P=[];for(let i=0;i<a.length;i+=2){const g=GF.rgOf(a[i],c);if(!g)return GF.E('#VALUE!');P.push([g,GF.crit(GF.arg(a[i+1],c))])}
  const g0=P[0][0];let n=0;for(let r=0;r<=g0.r2-g0.r1;r++)for(let k=0;k<=g0.c2-g0.c1;k++){if(P.every(([g,t])=>t(c.get(g.sh,g.r1+r,g.c1+k))))n++}return n};
GFF.SUMIF=(a,c)=>{const g=GF.rgOf(a[0],c);if(!g)return GF.E('#VALUE!');const t=GF.crit(GF.arg(a[1],c));const s=a[2]?GF.rgOf(a[2],c):g;let n=0;
  for(let r=0;r<=g.r2-g.r1;r++)for(let k=0;k<=g.c2-g.c1;k++){if(t(c.get(g.sh,g.r1+r,g.c1+k))){const v=c.get(s.sh,s.r1+r,s.c1+k);if(typeof v==='number')n+=v}}return n};
GFF.AVERAGEIF=(a,c)=>{const g=GF.rgOf(a[0],c);if(!g)return GF.E('#VALUE!');const t=GF.crit(GF.arg(a[1],c));const s=a[2]?GF.rgOf(a[2],c):g;let n=0,k2=0;
  for(let r=0;r<=g.r2-g.r1;r++)for(let k=0;k<=g.c2-g.c1;k++){if(t(c.get(g.sh,g.r1+r,g.c1+k))){const v=c.get(s.sh,s.r1+r,s.c1+k);if(typeof v==='number'){n+=v;k2++}}}return k2?n/k2:GF.E('#DIV/0!')};
const n1=(a,c,i)=>GF.num(GF.arg(a[i],c));
const rnd=(x,d,m)=>{const p=Math.pow(10,d);const y=x*p;const e=1e-9*Math.max(1,Math.abs(y));let r;if(m==='u')r=y<0?-Math.ceil(-y-e):Math.ceil(y-e);else if(m==='d')r=y<0?-Math.floor(-y+e):Math.floor(y+e);else r=y<0?-Math.floor(-y+.5+e):Math.floor(y+.5+e);return r/p};
GFF.ROUND=(a,c)=>{const x=n1(a,c,0),d=a[1]?n1(a,c,1):0;if(GF.isE(x))return x;if(GF.isE(d))return d;return rnd(x,Math.trunc(d))};
GFF.ROUNDUP=(a,c)=>{const x=n1(a,c,0),d=a[1]?n1(a,c,1):0;if(GF.isE(x))return x;if(GF.isE(d))return d;return rnd(x,Math.trunc(d),'u')};
GFF.ROUNDDOWN=(a,c)=>{const x=n1(a,c,0),d=a[1]?n1(a,c,1):0;if(GF.isE(x))return x;if(GF.isE(d))return d;return rnd(x,Math.trunc(d),'d')};
GFF.INT=(a,c)=>{const x=n1(a,c,0);return GF.isE(x)?x:Math.floor(x)};GFF.ABS=(a,c)=>{const x=n1(a,c,0);return GF.isE(x)?x:Math.abs(x)};
GFF.TRUNC=(a,c)=>{const x=n1(a,c,0);const d=a[1]?n1(a,c,1):0;return GF.isE(x)?x:Math.trunc(x*Math.pow(10,d))/Math.pow(10,d)};
GFF.MOD=(a,c)=>{const x=n1(a,c,0),y=n1(a,c,1);if(GF.isE(x))return x;if(GF.isE(y))return y;return y===0?GF.E('#DIV/0!'):x-y*Math.floor(x/y)};
const s1=(a,c,i)=>{const v=GF.arg(a[i],c);return GF.isE(v)?v:GF.str(v)};
GFF.LEFT=(a,c)=>{const s=s1(a,c,0);if(GF.isE(s))return s;const k=a[1]&&!a[1].miss?n1(a,c,1):1;if(GF.isE(k))return k;return k<0?GF.E('#VALUE!'):s.slice(0,k)};
GFF.RIGHT=(a,c)=>{const s=s1(a,c,0);if(GF.isE(s))return s;const k=a[1]&&!a[1].miss?n1(a,c,1):1;if(GF.isE(k))return k;return k<0?GF.E('#VALUE!'):k===0?'':s.slice(-k)};
GFF.MID=(a,c)=>{const s=s1(a,c,0);if(GF.isE(s))return s;const p=n1(a,c,1),k=n1(a,c,2);if(GF.isE(p))return p;if(GF.isE(k))return k;if(p<1||k<0)return GF.E('#VALUE!');return s.substr(p-1,k)};
GFF.LEN=(a,c)=>{const s=s1(a,c,0);return GF.isE(s)?s:s.length};
GFF.SEARCH=(a,c)=>{const q=s1(a,c,0),s=s1(a,c,1);if(GF.isE(q))return q;if(GF.isE(s))return s;const st=a[2]?n1(a,c,2):1;
  const re=new RegExp(q.replace(/[.+^${}()|[\]\\]/g,'\\$&').replace(/~\*/g,'\u0001').replace(/~\?/g,'\u0002').replace(/\*/g,'.*').replace(/\?/g,'.').replace(/\u0001/g,'\\*').replace(/\u0002/g,'\\?'),'is');const m=re.exec(s.slice(st-1));return m?m.index+st:GF.E('#VALUE!')};
GFF.FIND=(a,c)=>{const q=s1(a,c,0),s=s1(a,c,1);if(GF.isE(q))return q;if(GF.isE(s))return s;const st=a[2]?n1(a,c,2):1;const i=s.indexOf(q,st-1);return i<0?GF.E('#VALUE!'):i+1};
GFF.SUBSTITUTE=(a,c)=>{const s=s1(a,c,0),o=s1(a,c,1),nw=s1(a,c,2);if(GF.isE(s))return s;if(o==='')return s;if(a[3]){const k=n1(a,c,3);let i=-1,n=0;while((i=s.indexOf(o,i+1))>=0){if(++n===k)return s.slice(0,i)+nw+s.slice(i+o.length)}return s}return s.split(o).join(nw)};
GFF.UPPER=(a,c)=>{const s=s1(a,c,0);return GF.isE(s)?s:s.toUpperCase()};GFF.LOWER=(a,c)=>{const s=s1(a,c,0);return GF.isE(s)?s:s.toLowerCase()};
GFF.PROPER=(a,c)=>{const s=s1(a,c,0);return GF.isE(s)?s:s.toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu,(m,x,y)=>x+y.toUpperCase())};
GFF.TRIM=(a,c)=>{const s=s1(a,c,0);return GF.isE(s)?s:s.replace(/ +/g,' ').trim()};
GFF.CONCATENATE=(a,c)=>{let o='';for(let i=0;i<a.length;i++){const s=s1(a,c,i);if(GF.isE(s))return s;o+=s}return o};GFF.CONCAT=GFF.CONCATENATE;
GFF.VALUE=(a,c)=>GF.num(GF.arg(a[0],c));GFF.N=(a,c)=>{const v=GF.arg(a[0],c);return typeof v==='number'?v:typeof v==='boolean'?(v?1:0):0};GFF.T=(a,c)=>{const v=GF.arg(a[0],c);return typeof v==='string'?v:''};
GFF.TEXT=(a,c)=>{const v=GF.arg(a[0],c);const f=s1(a,c,1);if(GF.isE(v))return v;return GN.fmt(v,f).t};
GFF.ISNUMBER=(a,c)=>typeof GF.arg(a[0],c)==='number';GFF.ISTEXT=(a,c)=>typeof GF.arg(a[0],c)==='string';GFF.ISBLANK=(a,c)=>GF.arg(a[0],c)==null;
GFF.ISERROR=(a,c)=>GF.isE(GF.arg(a[0],c));GFF.ISERR=(a,c)=>{const v=GF.arg(a[0],c);return GF.isE(v)&&v.err!=='#N/A'};GFF.ISNA=(a,c)=>{const v=GF.arg(a[0],c);return GF.isE(v)&&v.err==='#N/A'};GFF.NA=()=>GF.E('#N/A');
GFF.ISLOGICAL=(a,c)=>typeof GF.arg(a[0],c)==='boolean';
const serial=d=>Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(1899,11,30))/864e5);
GF.dt=s=>{const d=new Date(Date.UTC(1899,11,30)+Math.round(s*864e5));return d};
GFF.TODAY=(a,c)=>serial(c.hoje?c.hoje():new Date());GFF.NOW=(a,c)=>{const d=c.hoje?c.hoje():new Date();return serial(d)+(d.getHours()*3600+d.getMinutes()*60+d.getSeconds())/86400};
GFF.YEAR=(a,c)=>{const x=n1(a,c,0);return GF.isE(x)?x:GF.dt(x).getUTCFullYear()};GFF.MONTH=(a,c)=>{const x=n1(a,c,0);return GF.isE(x)?x:GF.dt(x).getUTCMonth()+1};GFF.DAY=(a,c)=>{const x=n1(a,c,0);return GF.isE(x)?x:GF.dt(x).getUTCDate()};
GFF.DATE=(a,c)=>{const y=n1(a,c,0),m=n1(a,c,1),d=n1(a,c,2);return Math.round((Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5)};
GFF.WEEKDAY=(a,c)=>{const x=n1(a,c,0);return GF.isE(x)?x:GF.dt(x).getUTCDay()+1};
GFF.INFO=(a,c)=>{const s=String(s1(a,c,0)).toLowerCase();return s==='system'||s==='sistema'?'pcdos':s==='osversion'||s==='versãoso'||s==='versaoso'?'Windows (64-bit) NT 10.00':GF.E('#N/A')};
GFF.CHOOSE=(a,c)=>{const k=n1(a,c,0);if(GF.isE(k))return k;return a[k]?GF.ev(a[k],c):GF.E('#VALUE!')};
GFF.ROW=(a,c)=>{if(!a.length||a[0].miss)return c.cur?c.cur.r:1;const g=GF.rgOf(a[0],c);return g?g.r1:GF.E('#VALUE!')};GFF.COLUMN=(a,c)=>{if(!a.length||a[0].miss)return c.cur?c.cur.c:1;const g=GF.rgOf(a[0],c);return g?g.c1:GF.E('#VALUE!')};
GFF.ROWS=(a,c)=>{const g=GF.rgOf(a[0],c);return g?g.r2-g.r1+1:1};GFF.COLUMNS=(a,c)=>{const g=GF.rgOf(a[0],c);return g?g.c2-g.c1+1:1};
GFF.INDIRECT=(a,c)=>{const s=s1(a,c,0);if(GF.isE(s))return s;try{const n=GF.parse(s);if(n.k==='ref'||n.k==='name'){const v=GF.ev(n,c);return v}}catch(_){}return GF.E('#REF!')};
GFF.VLOOKUP=(a,c)=>{const q=GF.arg(a[0],c);if(GF.isE(q))return q;const g=GF.rgOf(a[1],c);if(!g)return GF.E('#N/A');const k=n1(a,c,2);if(GF.isE(k))return k;
  const ap=a[3]&&!a[3].miss?GF.bool(GF.arg(a[3],c)):true;const r2=Math.min(g.r2,c.lastRow(g.sh,g.c1));if(k<1||k>g.c2-g.c1+1)return GF.E('#REF!');
  if(ap!==true){const t=GF.crit(typeof q==='string'?q.replace(/^([<>=])/,'=$1'):q);for(let r=g.r1;r<=r2;r++){const v=c.get(g.sh,r,g.c1);if(typeof q==='string'?(typeof v==='string'&&(/[*?]/.test(q)?t(v):v.toLowerCase()===q.toLowerCase())):GF.cmpv(v,q)===0&&v!=null)return c.get(g.sh,r,g.c1+k-1)}return GF.E('#N/A')}
  /* aproximada: pesquisa binária como o Excel */let lo=g.r1,hi=r2,best=-1;while(lo<=hi){const mid=(lo+hi)>>1;let v=c.get(g.sh,mid,g.c1);let m=mid;
    while(v==null&&m<hi){m++;v=c.get(g.sh,m,g.c1)}if(v==null){hi=mid-1;continue}const cm=GF.cmpv(v,q);if(cm<=0&&!(typeof v!==typeof q&&!(typeof v==='number'&&typeof q==='number'))){best=m;lo=m+1}else if(cm<=0){lo=m+1}else hi=mid-1}
  return best<0?GF.E('#N/A'):c.get(g.sh,best,g.c1+k-1)};
GFF.HLOOKUP=(a,c)=>{const q=GF.arg(a[0],c);const g=GF.rgOf(a[1],c);const k=n1(a,c,2);if(!g)return GF.E('#N/A');for(let cc=g.c1;cc<=g.c2;cc++){const v=c.get(g.sh,g.r1,cc);if(GF.cmpv(v,q)===0)return c.get(g.sh,g.r1+k-1,cc)}return GF.E('#N/A')};
GFF.MATCH=(a,c)=>{const q=GF.arg(a[0],c);const g=GF.rgOf(a[1],c);if(!g)return GF.E('#N/A');const t=a[2]&&!a[2].miss?n1(a,c,2):1;const L=[];c.each(g,v=>L.push(v));
  if(t===0){for(let i=0;i<L.length;i++)if(L[i]!=null&&GF.cmpv(L[i],q)===0)return i+1;return GF.E('#N/A')}let b=-1;for(let i=0;i<L.length;i++){if(L[i]==null)continue;const cm=GF.cmpv(L[i],q);if(t>0?cm<=0:cm>=0)b=i;else break}return b<0?GF.E('#N/A'):b+1};
GFF.INDEX=(a,c)=>{const g=GF.rgOf(a[0],c);if(!g)return GF.E('#REF!');let r=a[1]&&!a[1].miss?n1(a,c,1):0,k=a[2]&&!a[2].miss?n1(a,c,2):0;if(g.r1===g.r2&&!k){k=r;r=1}if(!k)k=1;if(!r)r=1;return c.get(g.sh,g.r1+r-1,g.c1+k-1)};
GFF.SUMPRODUCT=(a,c)=>{const G=a.map(x=>GF.rgOf(x,c));if(G.some(g=>!g))return GF.E('#VALUE!');const g0=G[0];let s=0;for(let r=0;r<=g0.r2-g0.r1;r++)for(let k=0;k<=g0.c2-g0.c1;k++){let p=1;for(const g of G){const v=c.get(g.sh,g.r1+r,g.c1+k);p*=typeof v==='number'?v:0}s+=p}return s};
GFF.EXACT=(a,c)=>s1(a,c,0)===s1(a,c,1);GFF.REPT=(a,c)=>s1(a,c,0).repeat(Math.max(0,n1(a,c,1)|0));GFF.CHAR=(a,c)=>String.fromCharCode(n1(a,c,0));
GFF.LARGE=(a,c)=>{const L=nums([a[0]],c);const k=n1(a,c,1);if(GF.isE(L))return L;L.sort((x,y)=>y-x);return L[k-1]!=null?L[k-1]:GF.E('#NUM!')};GFF.SMALL=(a,c)=>{const L=nums([a[0]],c);const k=n1(a,c,1);if(GF.isE(L))return L;L.sort((x,y)=>x-y);return L[k-1]!=null?L[k-1]:GF.E('#NUM!')};
GFF.MEDIAN=(a,c)=>{const L=nums(a,c);if(GF.isE(L)||!L.length)return GF.E('#NUM!');L.sort((x,y)=>x-y);const m=L.length>>1;return L.length%2?L[m]:(L[m-1]+L[m])/2};
GFF.ISEVEN=(a,c)=>Math.trunc(n1(a,c,0))%2===0;GFF.ISODD=(a,c)=>Math.abs(Math.trunc(n1(a,c,0))%2)===1;
GFF.HYPERLINK=(a,c)=>a[1]?GF.ev(a[1],c):GF.ev(a[0],c);
