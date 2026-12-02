import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const A=process.env.MAKEFUN_INPUT_DIR??'/input',B=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=t=>{throw t},FI=v=>Number.isFinite(v)?v:E('#NUM!');
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TN=v=>v==null||typeof v=='number'?v||0:typeof v=='boolean'?+v:NT.exec(v)?+NT.exec(v)[1]/(NT.exec(v)[2]?100:1):E('#VALUE!')
const TT=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15)
const TB=v=>typeof v=='boolean'?v:v===null||typeof v=='number'?!!v:/^true$/i.test(v)?true:/^false$/i.test(v)?false:E('#VALUE!')
const RK=v=>typeof v=='number'?0:typeof v=='string'?1:2
function CV(a,b){if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const r=RK(a),q=RK(b);if(r!=q)return r-q;if(r==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
const D0=Date.UTC(1899,11,30);
const DS=(y,m,d)=>Math.round((Date.UTC(y,m-1,d)-D0)/864e5)
const DD=n=>{const d=new Date(D0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]}
const CO=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c
function W(text){
const C=[],K=new Map(),F=[];let Q=[];
function P(s){
s=s.replace(/"[^"]*"|[\s$]+/g,m=>m[0]=='"'?m:'');let i=0,J=0;const n=s.length;
const D=c=>c>='0'&&c<='9',L=c=>(c>='A'&&c<='Z')||(c>='a'&&c<='z'),WC=c=>L(c)||D(c)||c=='_'||c=='.';
const RM=/^([A-Z])([1-9]\d{0,2})(?::([A-Z])([1-9]\d{0,2}))?/;
const PS=[['<>','<=','>=','=','<','>'],['&'],['+','-'],['*','/'],['^'],[]];
const BI=(o,l,r)=>()=>AB(o,l(),r());
function rf(j){const m=RM.exec(s.slice(j));if(!m)return null;const e=j+m[0].length,q=s[e];if(q&&/[\w.(]/.test(q))return null;const a=m[1].charCodeAt(0)-64,b=+m[2];let f,r;if(m[3]===undefined){f=()=>V(a,b);r=[a,b,a,b]}else{const c=m[3].charCodeAt(0)-64,d=+m[4];f=()=>E('#VALUE!');r=[Math.min(a,c),Math.min(b,d),Math.max(a,c),Math.max(b,d)]}Q.push(r);f.r=r;J=e;return f}
function pr(){
const c=s[i];
if(D(c)){let j=i;while(j<n&&D(s[j]))j++;if(s[j]=='.'&&D(s[j+1])){j++;while(j<n&&D(s[j]))j++}const v=+s.slice(i,j);i=j;return()=>v}
if(c=='"'){let j=i+1,o='';for(;;){if(j>=n)throw 0;if(s[j]=='"'){if(s[j+1]=='"'){o+='"';j+=2;continue}j++;break}o+=s[j++]}i=j;return()=>o}
if(c>='A'&&c<='Z'){const r=rf(i);if(r){i=J;return r}}
if(L(c)||c=='_'){let j=i;while(j<n&&WC(s[j]))j++;const w=s.slice(i,j).toUpperCase();i=j;if(s[i]=='('){i++;const a=[];if(s[i]!=')'){a.push(ex(0));for(;;){if(s[i]!=',')break;i++;a.push(ex(0))}}if(s[i++]!=')')throw 0;if(!Object.hasOwn(FN,w))return()=>E('#NAME?');const r=AR[w];if(r&&(a.length<(r/10|0)||a.length>r%10))return()=>E('#VALUE!');return()=>FN[w](a)}if(w=='TRUE')return()=>true;if(w=='FALSE')return()=>false;return()=>E('#NAME?')}
if(c=='('){i++;const e=ex(0);if(s[i++]!=')')throw 0;return e}
throw 0;
}
function un(){if(s[i]=='-'||s[i]=='+'){const o=s[i++],u=un();if(o=='+')return u;return()=>-TN(u())||0}let a=pr();for(;;){if(s[i]=='%'){i++;const p=a;a=()=>TN(p())/100}else break}return a}
function oa(o){for(const q of o)if(s.startsWith(q,i)){i+=q.length;return q}return null}
function ex(d){let l=d<5?ex(d+1):un(),o;while(o=oa(PS[d]))l=BI(o,l,ex(d+1));return l}
const t=ex(0);if(i<n)throw 0;return t;
}
function V(c,r){const q=K.get(r*64+c);if(!q||!q.f)return q?q.v:null;if(Y.has(q))throw'#CIRC!';if(q.v===undefined)q.v=q.a()??0;return q.v}
function CR(q,s){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let v;try{v=V(c,r)}catch(e){if(!s||typeof e!='string')throw e;v={err:e}}o.push(v)}return o}
const WH=Math.trunc;
function LU(v,L,t){let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x===null||x&&x.err||RK(x)!=RK(v))continue;const o=CV(x,v);if(t==0){if(o==0)return k;continue}if((t==1?o:-o)<=0)f=k;else break}return f}
function ST(a,L){const t=TT(a[0]());const n=a.length==2?WH(TN(a[1]())):1;if(n<0)return E('#VALUE!');return t.slice(L?0:t.length-n,L?n:void 0)}
function DP(a,k){let n=TN(a[0]());n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');return DD(n)[k]}
function AG(a,op){const x=[];for(const q of a){const r=q.r;if(r){for(const v of CR(r))if(typeof v=='number')x.push(v)}else x.push(TN(q()))}if(op==1){if(!x.length)return E('#DIV/0!');let s=0;for(const v of x)s+=v;return FI(s/x.length)}let s=op==0?0:x.length?x[0]:0;for(const v of x){if(op==0)s+=v;else s=op==2?v<s?v:s:v>s?v:s}return op==0?FI(s):s}
const AR={IF:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11,VLOOKUP:34,INDEX:23,MATCH:23};
const FN={
COUNT(a){let n=0;for(const q of a){const r=q.r;if(r){for(const v of CR(r,1))if(typeof v=='number')n++;continue}const v=q();if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NT.test(v))n++}return n},
IF(a){const c=TB(a[0]());if(c)return a[1]();return a.length==3?a[2]():false},
VLOOKUP(a){const v=a[0]();if(v===null)return E('#N/A');const q=a[1].r;if(!q)return E('#VALUE!');const c=WH(TN(a[2]()));const p=a.length==4?TB(a[3]()):true;if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');const k=LU(v,CR([q[0],q[1],q[0],q[3]],1),p?1:0);if(k<0)return E('#N/A');return V(q[0]+c-1,q[1]+k)},
INDEX(a){const q=a[0].r;if(!q)return E('#VALUE!');let r=WH(TN(a[1]()));let c=1;if(a.length==3){c=WH(TN(a[2]()))}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return V(q[0]+c-1,q[1]+r-1)},
MATCH(a){const v=a[0]();if(v===null)return E('#N/A');const q=a[1].r;if(!q)return E('#VALUE!');let t=1;if(a.length==3)t=Math.sign(WH(TN(a[2]())));if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');const k=LU(v,CR(q,1),t);return k<0?E('#N/A'):k+1},
CONCAT(a){let s='';for(const q of a){const r=q.r;for(const v of r?CR(r):[q()])s+=TT(v)}return s},
LEN(a){return TT(a[0]()).length},
DATE(a){const p=a.map(q=>WH(TN(q())));const[y,m,d]=p;if(y<1900||y>9999)return E('#NUM!');const M=y*12+(m-1),Y=Math.floor(M/12),s=DS(Y,M-Y*12+1,d);if(s<61||s>2958465)return E('#NUM!');return s},
};
['SUM','AVERAGE','MIN','MAX'].forEach((n,o)=>FN[n]=a=>AG(a,o));
['LEFT','RIGHT'].forEach((n,o)=>FN[n]=a=>ST(a,!o));
['YEAR','MONTH','DAY'].forEach((n,o)=>FN[n]=a=>DP(a,o));
function AB(o,a,b){if(o=='&')return TT(a)+TT(b);if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){const c=CV(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}const x=TN(a),y=TN(b);const z={'+':x+y,'-':x-y,'*':x*y};if(o in z)return FI(z[o]);if(o=='/')return y==0?E('#DIV/0!'):FI(x/y);if(x==0)return y==0?E('#NUM!'):y<0?E('#DIV/0!'):0;const p=Math.pow(x,y);return p!==p||!isFinite(p)?E('#NUM!'):p}
const RN=v=>typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+v
for(const line of text.split('\n')){
if(line=='')continue;
const[k,ct]=line.split('\t');
const c=k.charCodeAt(0)-64,r=+k.slice(1),m=ct[0]=='=';
const q={k,c,r,f:m};
if(m){Q=[];q.a=P(ct.slice(1));q.q=Q;F.push(q)}else q.v=CO(ct);
C.push(q);K.set(r*64+c,q);
}
const G=new Map();
for(const f of F){const o=new Set();for(const s of f.q)for(const g of F)if(g.c>=s[0]&&g.c<=s[2]&&g.r>=s[1]&&g.r<=s[3])o.add(g);G.set(f,[...o])}
function CY(f){const e=[f],s=[...G.get(f)];while(s.length){const u=s.pop();if(u===f)return 1;if(!e.includes(u)){e.push(u);s.push(...G.get(u))}}return 0}
const Y=new Set(F.filter(CY));
return C.filter(q=>q.f).map(q=>{try{return q.k+'\t'+RN(V(q.c,q.r))+'\n'}catch(e){if(typeof e!='string')throw e;return q.k+'\t'+e+'\n'}}).join('');
}
for(const id of readdirSync(A).sort()){const p=A+'/'+id,o=B+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',W(readFileSync(p+'/workbook.txt','utf8')))}
