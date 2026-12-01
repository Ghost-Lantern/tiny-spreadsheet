import*as f from'node:fs';
const I='/input',O='/output',U=Math.trunc,D='#DIV/0!',V='#VALUE!',R='#REF!',A='#N/A',Z='#NUM!',K='#CIRC!',G='#NAME?',H=Date.UTC(1899,11,30),J=86400000;
const E=c=>{throw{e:c}},isE=v=>v&&typeof v=='object',L=v=>typeof v=='number',M=v=>typeof v=='string',W=v=>typeof v=='boolean',Q=Array.isArray;
const N=v=>{if(L(v))return v;if(W(v))return v?1:0;if(v===null)return 0;if(isE(v))throw v;let t=v.trim(),d=1;if(t.endsWith('%')){t=t.slice(0,-1);d=100;}return/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(t)?parseFloat(t)/d:E(V);};
const T=v=>{if(isE(v))throw v;if(M(v))return v;if(v===null)return'';if(W(v))return v?'TRUE':'FALSE';return''+(+v.toPrecision(15));};
const B=v=>{if(isE(v))throw v;if(W(v))return v;if(L(v))return v!==0;if(v===null)return false;let t=v.toLowerCase();return t==='true'?true:t==='false'?false:E(V);};
const Y=v=>L(v)?0:M(v)?1:2;
const S=(a,b)=>{if(L(a))return a<b?-1:a>b?1:0;if(M(a)){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}return(a?1:0)-(b?1:0);};
const C=(a,b,o)=>{if(a===null&&b===null)return o==='='||o==='>='||o==='<=';
if(a===null)a=L(b)?0:M(b)?'':false;if(b===null)b=L(a)?0:M(a)?'':false;
if(Y(a)!==Y(b)){let r=Y(a)-Y(b);return o==='='?false:o==='<>'?true:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0;}
let c=S(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;};
let s='',p=0;
const OP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const sk=()=>{while(s[p]===' ')p++};
const EX=m=>{let l=UN();for(;;){sk();let o=null;for(let k of['<>','<=','>=','=','<','>','&','+','-','*','/','^'])if(s.startsWith(k,p)){o=k;break;}if(!o||OP[o]<m)break;p+=o.length;l=[o,l,EX(OP[o]+1)];}return l;};
const UN=()=>{sk();if(s[p]==='-'){p++;return['neg',UN()];}if(s[p]==='+'){p++;return UN();}return PO();};
const PO=()=>{let x=PR();sk();while(s[p]==='%'){p++;x=['%',x];sk();}return x;};
const RD=()=>{let t=p;while(/[A-Za-z]/.test(s[p]||''))p++;let Wd=s.slice(t,p).toUpperCase();let d=p;while(/\d/.test(s[p]||''))p++;let D=s.slice(d,p);return Wd.length===1&&D?Wd+D:null;};
const PR=()=>{sk();let c=s[p];
if(c==='"'){let m=/^"((?:[^"]|"")*)"/.exec(s.slice(p));p+=m[0].length;return['s',m[1].replace(/""/g,'"')];}
if(c==='('){p++;let e=EX(1);sk();p++;return e;}
if(/\d/.test(c)||c==='.'){let m=/^(\d+(\.\d*)?|\.\d+)/.exec(s.slice(p));p+=m[0].length;return['n',parseFloat(m[0])];}
if(/[A-Za-z]/.test(c)){let t=p;while(/[A-Za-z]/.test(s[p]||''))p++;let Wd=s.slice(t,p).toUpperCase();
if(s[p]==='('&&Wd){p++;let a=[];sk();if(s[p]!==')')for(;;){a.push(EX(1));sk();if(s[p]===','){p++;continue;}break;}sk();p++;return['c',Wd,a];}
if((Wd==='TRUE'||Wd==='FALSE')&&!/\d/.test(s[p]||''))return['b',Wd==='TRUE'];
if(Wd.length===1&&/\d/.test(s[p]||'')){p=t;let r=RD();sk();if(s[p]===':'){p++;return['R',r,RD()];}return['r',r];}
return['?',''];}
return['?',''];};
const PF=f=>{s=f.replace(/\$/g,'');p=0;return EX(1);};
const co=r=>r.charCodeAt(0)-64,ro=r=>+r.slice(1);
const RR=(a,b)=>{let c1=co(a),r1=ro(a),c2=co(b),r2=ro(b);if(c1>c2)[c1,c2]=[c2,c1];if(r1>r2)[r1,r2]=[r2,r1];let o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(String.fromCharCode(64+c)+r);return o;};
const WH=cs=>{let w=co(cs[cs.length-1])-co(cs[0])+1;return[w,cs.length/w];};
const RI=n=>{let o=[];const w=x=>{if(!Q(x))return;if(x[0]==='r')o.push(x[1]);else if(x[0]==='R')o.push(...RR(x[1],x[2]));else if(x[0]==='c')x[2].forEach(w);else x.slice(1).forEach(w);};w(n);return o;};
let CL=new Map(),MM=new Map(),CY=new Set();
const GC=r=>{if(MM.has(r))return MM.get(r);let c=CL.get(r);if(c==null)return null;if(!Q(c))return c;if(CY.has(r))return{e:K};let v;try{v=EV(c);}catch(e){v=e;}MM.set(r,v);return v;};
const CO=n=>n[0]==='r'?[n[1]]:n[0]==='R'?RR(n[1],n[2]):null;
const LK=(v,cs,t)=>{let bt=-1;for(let i=0;i<cs.length;i++){let x=cs[i];if(x===null||isE(x)||Y(x)!==Y(v))continue;let c=S(x,v);if(t===0){if(c===0)return i;}else if(t===1){if(c<=0)bt=i;else break;}else{if(c>=0)bt=i;else break;}}return bt;};
const EV=n=>{let o=n[0];
if('nsb'.includes(o))return n[1];if(o==='?')E(G);
if(o==='r'){let v=GC(n[1]);if(isE(v))throw v;return v;}
if(o==='R')E(V);
if(o==='neg'){let a=N(EV(n[1]));return a===0?0:-a;}
if(o==='%')return N(EV(n[1]))/100;
if(o==='&')return T(EV(n[1]))+T(EV(n[2]));
if(OP[o]>=3){let a=N(EV(n[1])),b=N(EV(n[2])),r;
if(o==='+')r=a+b;else if(o==='-')r=a-b;else if(o==='*')r=a*b;else if(o==='/'){if(b===0)E(D);r=a/b;}
else{if(a===0){if(b===0)E(Z);if(b<0)E(D);return 0;}r=Math.pow(a,b);if(r!==r)E(Z);}
if(!isFinite(r))E(Z);return r;}
if(OP[o]===1)return C(EV(n[1]),EV(n[2]),o);
if(o==='c')return CA(n[1],n[2]);
E(V);};
const NS=(a,fn)=>{let ns=[];for(let x of a){let cs=CO(x);if(cs){for(let r of cs){let v=GC(r);if(isE(v))throw v;if(L(v))ns.push(v);}}else ns.push(N(EV(x)));}return fn(ns);};
const CA=(f,a)=>{const ac=(n,m)=>{if(a.length<n||a.length>m)E(V);};
if(f==='SUM'||f==='AVERAGE'||f==='MIN'||f==='MAX'){ac(1,99);return NS(a,ns=>{
if(f==='SUM'){let t=0;for(let x of ns)t+=x;if(!isFinite(t))E(Z);return t;}
if(f==='AVERAGE'){if(!ns.length)E(D);let t=0;for(let x of ns)t+=x;return t/ns.length;}
if(f==='MIN')return ns.length?Math.min(...ns):0;
return ns.length?Math.max(...ns):0;});}
if(f==='COUNT'){ac(1,99);let n=0;for(let x of a){let cs=CO(x);if(cs){for(let r of cs)if(L(GC(r)))n++;}else{try{let v=EV(x);if(L(v)||W(v))n++;else if(M(v)){N(v);n++;}}catch(e){}}}return n;}
if(f==='IF'){ac(2,3);return B(EV(a[0]))?EV(a[1]):(a.length>2?EV(a[2]):false);}
if(f==='VLOOKUP'){ac(3,4);let v=EV(a[0]);if(v===null)E(A);let cs=CO(a[1]);if(!cs)E(V);let col=U(N(EV(a[2]))),ap=true;if(a.length>3)ap=B(EV(a[3]));if(col<1)E(V);let[w,h]=WH(cs);if(col>w)E(R);let fc=[];for(let i=0;i<h;i++)fc.push(GC(cs[i*w]));let i=LK(v,fc,ap?1:0);if(i<0)E(A);return GC(cs[i*w+col-1]);}
if(f==='INDEX'){ac(2,3);let cs=CO(a[0]);if(!cs)E(V);let[w,h]=WH(cs),row,col;
if(a.length===2){let x=U(N(EV(a[1])));if(h===1&&w>1){row=1;col=x;}else{row=x;col=1;}}else{row=U(N(EV(a[1])));col=U(N(EV(a[2])));}
if(row<1||col<1)E(V);if(row>h||col>w)E(R);return GC(cs[(row-1)*w+col-1]);}
if(f==='MATCH'){ac(2,3);let v=EV(a[0]);if(v===null)E(A);let cs=CO(a[1]);if(!cs)E(V);let t=1;if(a.length>2){t=U(N(EV(a[2])));t=t>0?1:t<0?-1:0;}let[w,h]=WH(cs);if(h>1&&w>1)E(A);let vs=[];if(h>1)for(let i=0;i<h;i++)vs.push(GC(cs[i*w]));else for(let i=0;i<w;i++)vs.push(GC(cs[i]));let i=LK(v,vs,t);return i<0?E(A):i+1;}
if(f==='CONCAT'){ac(1,99);let o='';for(let x of a){let cs=CO(x);if(cs)for(let r of cs)o+=T(GC(r));else o+=T(EV(x));}return o;}
if(f==='LEFT'||f==='RIGHT'){ac(1,2);let t=T(EV(a[0])),n=1;if(a.length>1)n=U(N(EV(a[1])));if(n<0)E(V);if(f==='LEFT')return t.slice(0,n);return n===0?'':t.slice(-n);}
if(f==='LEN'){ac(1,1);return T(EV(a[0])).length;}
if(f==='DATE'){ac(3,3);let y=U(N(EV(a[0]))),m=U(N(EV(a[1]))),d=U(N(EV(a[2])));if(y<1900||y>9999)E(Z);let se=Math.round((Date.UTC(y,m-1,d)-H)/J);if(se<61||se>2958465)E(Z);return se;}
if(f==='YEAR'||f==='MONTH'||f==='DAY'){ac(1,1);let v=Math.floor(N(EV(a[0])));if(v<61||v>2958465)E(Z);let dt=new Date(H+v*J);if(f==='YEAR')return dt.getUTCFullYear();if(f==='MONTH')return dt.getUTCMonth()+1;return dt.getUTCDate();}
E(G);};
const FM=v=>{if(v===null)return'0';if(isE(v))return v.e;if(L(v))return v===0?'0':String(v);if(M(v))return JSON.stringify(v);return v?'TRUE':'FALSE';};
for(let id of f.readdirSync(I).sort()){let lines=f.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(l=>l);CL=new Map();MM=new Map();CY=new Set();let order=[];
for(let l of lines){let t=l.indexOf('\t'),r=l.slice(0,t),c=l.slice(t+1);CL.set(r,c[0]==='='?(order.push(r),PF(c.slice(1))):c[0]==="'"?c.slice(1):c==='TRUE'?true:c==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?parseFloat(c):c);}
let fr=[...CL].filter(([,c])=>Q(c)).map(([r])=>r);let eg=new Map();
for(let r of fr){let ds=new Set();for(let x of RI(CL.get(r)))if(Q(CL.get(x)))ds.add(x);eg.set(r,ds);}
for(let r of fr){let q=new Set([r]),st=[...eg.get(r)];while(st.length){let x=st.pop();if(x===r){CY.add(r);break;}if(!q.has(x)){q.add(x);st.push(...(eg.get(x)||[]));}}}
let out=[];for(let r of order)out.push(r+'\t'+FM(GC(r)));f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',out.join('\n')+'\n');}
