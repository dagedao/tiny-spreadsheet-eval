import fs from'fs';const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const ER=c=>({e:c}),isE=v=>v?.e;const VE=ER('#VALUE!'),DE=ER('#DIV/0!'),RE=ER('#REF!'),NE=ER('#NAME?'),NA=ER('#N/A'),NU=ER('#NUM!'),CI=ER('#CIRC!');
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;const E0=-2209161600000,H=Math;
function ps(s){const t=[...s.matchAll(TK)];let i=0;const op=v=>t[i]?.[5]==v;
const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(t[i]?.[5]))a=['B',t[i++][5],a,nx()];return a};
const prim=()=>{const x=t[i++];if(x[1])return['L',+x[1]];if(x[2])return['L',x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]){const[a,b]=x[3].replace(/\$/g,'').split(':').map(z=>[z.charCodeAt()-64,+z.slice(1)]),u=b||a;return['G',H.min(a[0],u[0]),H.min(a[1],u[1]),H.max(a[0],u[0]),H.max(a[1],u[1])]}if(x[4]){const w=x[4].toUpperCase();if(!op('('))return{TRUE:['L',true],FALSE:['L',false]}[w]||['N',w];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['F',w,a]}const e=cm();return i++,e};
const un=()=>op('-')|op('+')?['U',t[i++][5],un()]:prim();const pc=()=>{let a=un();while(op('%'))i++,a=['P',a];return a};
const cm=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<> <= >=');
return cm()}
function wb(text){
const M=[],o=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),c=ref.charCodeAt()-64,r=+ref.slice(1),x={c,r,ref};if(s[0]==='='){x.a=ps(s.slice(1));o.push(x)}else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);M[r*32+c]=x}
const k=new Set();
for(const f of o){const sn=new Set(),st=[];const w=m=>{if(m[0]==='G'){for(const g of o)if(!(g.c<m[1]|g.c>m[3]|g.r<m[2]|g.r>m[4]))st.push(g)}else if(m[0]==='B'){w(m[2]);w(m[3])}else if(m[0]==='U')w(m[2]);else if(m[0]==='P')w(m[1]);else if(m[0]==='F')for(const a of m[2])w(a)};w(f.a);while(st.length){const g=st.pop();if(g===f){k.add(f);break}if(!sn.has(g)){sn.add(g);w(g.a)}}}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;const N=v=>v===+v?v:v==null?0:isE(v)?v:v===!0||v===!1?+v:(m=>m?+m[1]/(m[2]?100:1):VE)(NT.exec(v));
const S=v=>v===+v?''+ +v.toPrecision(15):v==null?'':isE(v)?v:v===!0||v===!1?v?'TRUE':'FALSE':v;const Y=v=>v===!0||v===!1?v:isE(v)?v:v==null?false:v===+v?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??VE;
const rk=v=>v===+v?0:typeof v=='string'?1:2;const bl=(v,w)=>v==null?[0,'',false][rk(w)]:v;
const cp=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};const lk=(v,l,t)=>{let f=-1;for(let q=0;q<l.length;q++){const x=l[q];if(x===null||isE(x)||rk(x)-rk(v))continue;const o=cp(x,v);if(!t){if(!o)return q}else if(t===1?o<=0:o>=0)f=q;else break}return f};
const R=n=>n[0]==='G'?n:null;const cf=(q,e=q[3])=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=e;c++)o.push(val(c,r));return o};
const ns=a=>{const o=[];for(const x of a){const q=R(x);for(const v of q?cf(q):[N(ev(x))]){if(isE(v))return v;if(v===+v)o.push(v)}}return o};const cnt=(a,l,h)=>a.length>=l&&a.length<=h,fin=x=>isFinite(x)?x:NU,gi=a=>{const v=N(ev(a));return isE(v)?v:H.trunc(v)};
const pr=(a,l,h)=>{if(!cnt(a,l,h))return VE;const v=ev(a[0]);if(isE(v))return v;if(v==null)return NA;const q=R(a[1]);if(!q)return VE;return{v,q}};const N2=(a,f)=>{const x=ns(a);return isE(x)?x:f(x)},ss=a=>a.reduce((s,y)=>s+y,0);
const F={
SUM:a=>N2(a,x=>fin(ss(x))),AVERAGE:a=>N2(a,x=>x.length?fin(ss(x)/x.length):DE),MIN:a=>N2(a,x=>x.length?H.min(...x):0),MAX:a=>N2(a,x=>x.length?H.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of cf(q))if(v===+v)n++;continue}const v=ev(x);if(v===+v||v===!0||v===!1||(typeof v=='string'&&!isE(N(v))))n++}return n},
IF:a=>{if(!cnt(a,2,3))return VE;const c=Y(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{const r=pr(a,3,4);if(isE(r))return r;const v=r.v,q=r.q,col=gi(a[2]);if(isE(col))return col;const ap=a[3]?Y(ev(a[3])):true;if(isE(ap))return ap;if(col<1)return VE;if(col>q[3]-q[1]+1)return RE;const z=lk(v,cf(q,q[1]),+ap);return z<0?NA:val(q[1]+col-1,q[2]+z)},
INDEX:a=>{if(!cnt(a,2,3))return VE;const q=R(a[0]);if(!q)return VE;let r=gi(a[1]);if(isE(r))return r;let c=1;if(a[2]){c=gi(a[2]);if(isE(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RE;return val(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const r=pr(a,2,3);if(isE(r))return r;const v=r.v,q=r.q;let t=1;if(a[2]){t=gi(a[2]);if(isE(t))return t;t=H.sign(t)}if(q[2]-q[4]&&q[1]-q[3])return NA;const z=lk(v,cf(q),t);return z<0?NA:z+1},
CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?cf(q):[ev(x)]){const t=S(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cnt(a,1,1))return VE;const t=S(ev(a[0]));return isE(t)?t:t.length},DATE:a=>{if(!cnt(a,3,3))return VE;const p=a.map(gi);const e=p.find(isE);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return NU;const s=(Date.UTC(y,m-1,d)-E0)/864e5;return s>=61&&s<=2958465?s:NU},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2),};
function sd(a,l){if(!cnt(a,1,2))return VE;const t=S(ev(a[0]));if(isE(t))return t;const n=a[1]?gi(a[1]):1;if(isE(n))return n;if(n<0)return VE;return l?t.slice(0,n):n?t.slice(-n):''}
function pt(a,k){if(!cnt(a,1,1))return VE;let n=N(ev(a[0]));if(isE(n))return n;n=H.floor(n);if(n<61||n>2958465)return NU;const d=new Date(E0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){switch(n[0]){
case 'L':return n[1];case 'G':return n[1]-n[3]||n[2]-n[4]?VE:val(n[1],n[2]);case 'N':return NE;
case 'U':const v=ev(n[2]);if(n[1]=='+')return v;const z=N(v);return isE(z)?z:-z
case 'P':const x=N(ev(n[1]));return isE(x)?x:x/100
case 'F':return F[n[1]]?F[n[1]](n[2]):NE;case 'B':return bin(n[1],ev(n[2]),ev(n[3]));
}}
function bin(op,a,b){if(op=='&'){const s=S(a),t=isE(s)?s:S(b);return isE(t)?t:s+t}
if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=cp(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;
if(op=='^'){if(!x&&!y)return NU;if(!x&&y<0)return DE;const p=H.pow(x,y);return p!==p?NU:fin(p)}return op=='+'?fin(x+y):op=='-'?fin(x-y):op=='*'?fin(x*y):!y?DE:fin(x/y)}
const val=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(k.has(x))return CI;return x.v??=ev(x.a)??0};
const fmt=v=>isE(v)?v.e:v===!0||v===!1?(v?'TRUE':'FALSE'):v===+v?''+v:JSON.stringify(v);return o.map(x=>x.ref+'\t'+fmt(val(x.c,x.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
