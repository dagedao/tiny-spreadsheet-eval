import{readFileSync as rf,readdirSync as rd,mkdirSync as mk,writeFileSync as wr}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const ER=c=>({e:c}),isE=v=>typeof v?.e=='string';
const VE=ER('#VALUE!'),DE=ER('#DIV/0!'),RE=ER('#REF!'),NE=ER('#NAME?'),NA=ER('#N/A'),NU=ER('#NUM!'),CI=ER('#CIRC!');
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const E0=Date.UTC(1899,11,30);
function ps(s){
 const t=[...s.matchAll(TK)];let i=0;
 const op=v=>t[i]&&t[i][5]===v;
 const bin=(nx,ops)=>()=>{let a=nx();while(t[i]&&ops.includes(t[i][5]))a=['B',t[i++][5],a,nx()];return a};
 const prim=()=>{
  const x=t[i++];
  if(x[1])return['L',+x[1]];
  if(x[2])return['L',x[2].slice(1,-1).replaceAll('""','"')];
  if(x[3]){const[a,b]=x[3].replaceAll('$','').split(':').map(z=>[z.charCodeAt(0)-64,+z.slice(1)]),u=b||a;return['G',Math.min(a[0],u[0]),Math.min(a[1],u[1]),Math.max(a[0],u[0]),Math.max(a[1],u[1])]}
  if(x[4]){const w=x[4].toUpperCase();if(!op('('))return{TRUE:['L',true],FALSE:['L',false]}[w]||['N',w];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['F',w,a]}
  const e=cm();i++;return e;
 };
 const un=()=>op('-')||op('+')?['U',t[i++][5],un()]:prim();
 const pc=()=>{let a=un();while(op('%'))i++,a=['P',a];return a};
 const cm=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<> < > <= >=');
 return cm();
}
function wb(text){
 const M=[],o=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,ref};
  if(s[0]==='='){x.a=ps(s.slice(1));o.push(x)}
  else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  M[r*32+c]=x;
 }
 const fs=M.filter(x=>x&&x.a);
 const k=new Set();
 for(const f of fs){
  const sn=new Set(),st=[];
  const w=m=>{
   if(m[0]==='G'){for(const g of fs)if(g.c>=m[1]&&g.c<=m[3]&&g.r>=m[2]&&g.r<=m[4])st.push(g)}
   else if(m[0]==='B'){w(m[2]);w(m[3])}
   else if(m[0]==='U')w(m[2]);
   else if(m[0]==='P')w(m[1]);
   else if(m[0]==='F')for(const a of m[2])w(a);
  };
  w(f.a);
  while(st.length){const g=st.pop();if(g===f){k.add(f);break}if(sn.has(g))continue;sn.add(g);w(g.a)}
 }
 const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const N=v=>{
  if(typeof v=='number')return v;
  if(v===null)return 0;
  if(isE(v))return v;
  if(typeof v=='boolean')return v?1:0;
  const m=NT.exec(v);
  return m?+m[1]/(m[2]?100:1):VE;
 };
 const S=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
 const Y=v=>{
  if(typeof v=='boolean')return v;
  if(isE(v))return v;
  if(v===null)return false;
  if(typeof v=='number')return v!==0;
  return{TRUE:true,FALSE:false}[v.toUpperCase()]??VE;
 };
 const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
 const bl=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
 const cp=(a,b)=>{
  a=bl(a,b);b=bl(b,a);
  const x=rk(a),y=rk(b);
  if(x!==y)return x<y?-1:1;
  if(x===1){a=a.toLowerCase();b=b.toLowerCase()}
  return a<b?-1:a>b?1:0;
 };
 const lk=(v,l,t)=>{
  let f=-1;
  for(let q=0;q<l.length;q++){
   const x=l[q];
   if(x===null||isE(x)||rk(x)!==rk(v))continue;
   const o=cp(x,v);
   if(t===0){if(o===0)return q}
   else if(t===1?o<=0:o>=0)f=q;
   else break;
  }
  return f;
 };
 const R=n=>n[0]==='G'?n:null;
 const cf=(q,e=q[3])=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=e;c++)o.push(val(c,r));return o};
 const ns=a=>{
  const o=[];
  for(const x of a){const q=R(x);for(const v of q?cf(q):[N(ev(x))]){if(isE(v))return v;if(typeof v=='number')o.push(v)}}
  return o;
 };
 const cnt=(a,l,h)=>a.length>=l&&a.length<=h,fin=x=>isFinite(x)?x:NU,gi=a=>{const v=N(ev(a));return isE(v)?v:Math.trunc(v)};
 const pr=(a,l,h)=>{
  if(!cnt(a,l,h))return VE;
  const v=ev(a[0]);if(isE(v))return v;if(v===null)return NA;
  const q=R(a[1]);if(!q)return VE;
  return{v,q};
 };
 const N2=(a,f)=>{const x=ns(a);return isE(x)?x:f(x)},ss=a=>a.reduce((s,y)=>s+y,0);
 const F={
  SUM:a=>N2(a,x=>fin(ss(x))),
  AVERAGE:a=>N2(a,x=>x.length?fin(ss(x)/x.length):DE),
  MIN:a=>N2(a,x=>x.length?Math.min(...x):0),
  MAX:a=>N2(a,x=>x.length?Math.max(...x):0),
  COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of cf(q))if(typeof v=='number')n++;continue}const v=ev(x);if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!isE(N(v))))n++}return n},
  IF:a=>{if(!cnt(a,2,3))return VE;const c=Y(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
  VLOOKUP:a=>{const r=pr(a,3,4);if(isE(r))return r;const v=r.v,q=r.q,col=gi(a[2]);if(isE(col))return col;const ap=a.length===4?Y(ev(a[3])):true;if(isE(ap))return ap;if(col<1)return VE;if(col>q[3]-q[1]+1)return RE;const z=lk(v,cf(q,q[1]),ap?1:0);return z<0?NA:val(q[1]+col-1,q[2]+z)},
  INDEX:a=>{if(!cnt(a,2,3))return VE;const q=R(a[0]);if(!q)return VE;let r=gi(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=gi(a[2]);if(isE(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RE;return val(q[1]+c-1,q[2]+r-1)},
  MATCH:a=>{const r=pr(a,2,3);if(isE(r))return r;const v=r.v,q=r.q;let t=1;if(a.length===3){t=gi(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return NA;const z=lk(v,cf(q),t);return z<0?NA:z+1},
  CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?cf(q):[ev(x)]){const t=S(v);if(isE(t))return t;s+=t}}return s},
  LEFT:a=>sd(a,1),
  RIGHT:a=>sd(a,0),
  LEN:a=>{if(!cnt(a,1,1))return VE;const t=S(ev(a[0]));return isE(t)?t:t.length},
  DATE:a=>{if(!cnt(a,3,3))return VE;const p=a.map(gi);for(const v of p)if(isE(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return NU;const s=(Date.UTC(y,m-1,d)-E0)/864e5;return s>=61&&s<=2958465?s:NU},
  YEAR:a=>pt(a,0),
  MONTH:a=>pt(a,1),
  DAY:a=>pt(a,2),
 };
 function sd(a,l){if(!cnt(a,1,2))return VE;const t=S(ev(a[0]));if(isE(t))return t;const n=a.length===2?gi(a[1]):1;if(isE(n))return n;if(n<0)return VE;return l?t.slice(0,n):n===0?'':t.slice(-n)}
 function pt(a,k){if(!cnt(a,1,1))return VE;let n=N(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NU;const d=new Date(E0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
 function ev(n){
  switch(n[0]){
   case 'L':return n[1];
   case 'G':return n[1]===n[3]&&n[2]===n[4]?val(n[1],n[2]):VE;
   case 'N':return NE;
   case 'U':const v=ev(n[2]);if(n[1]==='+')return v;const z=N(v);return isE(z)?z:z===0?0:-z
   case 'P':const x=N(ev(n[1]));return isE(x)?x:x/100
   case 'F':return Object.hasOwn(F,n[1])?F[n[1]](n[2]):NE;
   case 'B':return bin(n[1],ev(n[2]),ev(n[3]));
  }
 }
 function bin(op,a,b){
  if(op==='&'){const s=S(a),t=isE(s)?s:S(b);return isE(t)?t:s+t}
  if('=<> <= >='.includes(op)){
   if(isE(a))return a;if(isE(b))return b;
   const o=cp(a,b);
   return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0;
  }
  const x=N(a);if(isE(x))return x;
  const y=N(b);if(isE(y))return y;
  if(op==='^'){if(x===0&&y===0)return NU;if(x===0&&y<0)return DE;const p=Math.pow(x,y);return Number.isNaN(p)?NU:fin(p)}
  return op==='+'?fin(x+y):op==='-'?fin(x-y):op==='*'?fin(x*y):y===0?DE:fin(x/y);
 }
 const val=(c,r)=>{
  const x=M[r*32+c];
  if(!x)return null;
  if(!x.a)return x.v;
  if(k.has(x))return CI;
  if(x.v===undefined){const v=ev(x.a);x.v=v??0}
  return x.v;
 };
 const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v===0?0:v);
 return o.map(x=>x.ref+'\t'+fmt(val(x.c,x.r))+'\n').join('');
}
for(const id of rd(I)){
 mk(O+'/'+id,{recursive:true});
 wr(O+'/'+id+'/values.txt',wb(rf(I+'/'+id+'/workbook.txt','utf8')));
}
