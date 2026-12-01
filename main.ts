import fs from'node:fs';
const[D,V,R,M,L,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const I=v=>v&&typeof v==='object'&&v.e!==void 0,G=x=>isFinite(x)?x:U,tn=v=>typeof v==='number',ts=v=>typeof v==='string',tb=v=>typeof v==='boolean';
const TR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>v===null?0:tn(v)||I(v)?v:tb(v)?v?1:0:(m=>m?+m[1]/(m[2]?100:1):V)(TR.exec(v));
const T=v=>ts(v)?v:I(v)?v:v===null?'':tb(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>tb(v)||I(v)?v:v===null?false:tn(v)?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:V)(v.toUpperCase());
const K=v=>tn(v)?0:ts(v)?1:2;
const cv=v=>(k=>[k,k===1?v.toLowerCase():+v])(K(v));
const O=(a,b)=>{if(a===null)a=tn(b)?0:ts(b)?'':false;if(b===null)b=tn(a)?0:ts(a)?'':false;const x=cv(a),y=cv(b);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0);};
const tk=s=>[...s.matchAll(/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|([A-Z][1-9]\d{0,2}(?::[A-Z][1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g)].map(m=>m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?['r',m[3]]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const W=text=>{
const at={},fs=[];
const A=(f,q)=>(f.q=q,f);
const ps=s=>{s=s.replace(/\$/g,'');const T=tk(s);let i=0;const refs=[];
const isO=v=>T[i]?.[1]===v;
const pe=m=>{let a;const t=T[i++];
if(t[0]==='o'&&(t[1]==='-'||t[1]==='+')){const o=t[1],x=pe(6);a=o==='-'?A(()=>{const z=N(x());return I(z)?z:-z||0;}):A(x);}
else if(t[0]==='o'&&t[1]==='('){a=pe(0);i++;}
else if(t[0]==='n'||t[0]==='s')a=A(()=>t[1]);
else if(t[0]==='r'){const p=t[1].split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),x=p[0],y=p[1]||x,q=['R',Math.min(x[0],y[0]),Math.min(x[1],y[1]),Math.max(x[0],y[0]),Math.max(x[1],y[1])];refs.push(q);a=p[1]?A(()=>V,q):A(()=>vl(x[0],x[1]),q);}
else if(t[0]==='w'){if(isO('(')){i++;const g=[];if(!isO(')')){g.push(pe(0));while(isO(',')){i++;g.push(pe(0));}}i++;a=A(()=>Object.hasOwn(F,t[1])?F[t[1]](g):M);}else if(t[1]==='TRUE'||t[1]==='FALSE')a=A(()=>t[1]==='TRUE');else a=A(()=>M);}
while(isO('%')){i++;const x=a;a=A(()=>{const y=N(x());return I(y)?y:y/100;});}
while(T[i]&&P[T[i][1]]>=m){const o=T[i++][1],l=a,r=pe(P[o]+1);a=A(()=>bn(o,l(),r()));}
return a;};
const root=pe(0);return root.r=refs,root;};
for(const line of text.split('\n')){if(!line)continue;const ix=line.indexOf('\t'),ct=line.slice(ix+1),f=ct[0]==='=';const cell={c:line.charCodeAt(0)-64,r:+line.slice(1,ix),s:line.slice(0,ix),f,v:f?void 0:ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct,t:f?ps(ct.slice(1)):null};at[cell.r*32+cell.c]=cell;f&&fs.push(cell);}
const dp=new Map();
for(const f of fs){const out=[];for(const q of f.t.r)for(const g of fs)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])out.push(g);dp.set(f,out);}
const cc=new Set();
for(const f of fs){const sn=new Set(),st=[...dp.get(f)];while(st.length){const x=st.pop();if(x===f){cc.add(f);break;}if(sn.has(x))continue;sn.add(x);st.push(...dp.get(x));}}
const vl=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return C;if(x.v!==void 0)return x.v;x.v=x.t()??0;return x.v;};
const co=(q,c)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let x=q[1];x<=(c?q[1]:q[3]);x++)o.push(vl(x,r));return o;};
const nu=a=>{const o=[];for(const g of a){for(const v of g.q?co(g.q):[N(g())]){if(I(v))return v;if(tn(v))o.push(v);}}return o;};
const lk=(v,l,t)=>{const st=x=>x!==null&&!I(x)&&K(x)===K(v);let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x))continue;const o=O(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const hn=g=>{const v=N(g());return I(v)?v:Math.trunc(v);};
const ct=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
const ag=(a,f)=>{const x=nu(a);return x.e?x:f(x);};
const sd=(a,l)=>{if(!ct(a,1,2))return V;const t=T(a[0]());if(I(t))return t;const n=a.length===2?hn(a[1]):1;if(I(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(-n||1/0);};
const pt=(a,k)=>{if(!ct(a,1,1))return V;let n=N(a[0]());if(I(n))return n;n=~~n;if(n<61||n>2958465)return U;DT.setTime((n-25569)*864e5);return[DT.getUTCFullYear(),DT.getUTCMonth()+1,DT.getUTCDate()][k];};
const DT=new Date(0);
const F={SUM:a=>ag(a,x=>G(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>ag(a,x=>x.length?G(x.reduce((s,v)=>s+v,0)/x.length):D),MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const g of a){for(const v of g.q?co(g.q):[g()]){if(tn(v))n++;else if(!g.q&&(tb(v)||(ts(v)&&!I(N(v)))))n++;}}return n;},IF:a=>{if(!ct(a,2,3))return V;const c=B(a[0]());if(I(c))return c;return c?a[1]():a.length===3?a[2]():false;},VLOOKUP:a=>{if(!ct(a,3,4))return V;const v=a[0](),q=a[1].q;if(I(v))return v;if(v===null)return L;if(!q)return V;const col=hn(a[2]);if(I(col))return col;const ap=a.length===4?B(a[3]()):true;if(I(ap))return ap;if(col<1)return V;if(col>q[3]-q[1]+1)return R;const k=lk(v,co(q,1),ap?1:0);return k<0?L:vl(q[1]+col-1,q[2]+k);},INDEX:a=>{if(!ct(a,2,3))return V;const q=a[0].q;if(!q)return V;let row=hn(a[1]);if(I(row))return row;let col=1;if(a.length===3){col=hn(a[2]);if(I(col))return col;}else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)return V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return R;return vl(q[1]+col-1,q[2]+row-1);},MATCH:a=>{if(!ct(a,2,3))return V;const v=a[0](),q=a[1].q;if(I(v))return v;if(v===null)return L;if(!q)return V;let t=1;if(a.length===3){t=hn(a[2]);if(I(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return L;const k=lk(v,co(q),t);return k<0?L:k+1;},CONCAT:a=>{let s='';for(const g of a){for(const v of g.q?co(g.q):[g()]){const t=T(v);if(I(t))return t;s+=t;}}return s;},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(!ct(a,1,1))return V;const t=T(a[0]());return I(t)?t:t.length;},DATE:a=>{if(!ct(a,3,3))return V;const p=[];for(const g of a){const x=hn(g);if(I(x))return x;p.push(x);}if(p[0]<1900||p[0]>9999)return U;DT.setUTCFullYear(p[0],p[1]-1,p[2]);const s=~~(DT.getTime()/864e5)+25569;return s>=61&&s<=2958465?s:U;},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bn=(o,a,b)=>{if(o==='&'){const s=T(a),t=T(b);return I(s)?s:I(t)?t:s+t;}if('=<>'.includes(o[0])){if(I(a))return a;if(I(b))return b;const r=O(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='>'?r>0:o==='<='?r<=0:r>=0;}const x=N(a),y=N(b);if(I(x))return x;if(I(y))return y;const z=o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:o==='/'?(y===0?D:x/y):x===0?(y===0?U:y<0?D:0):(p=>p!==p?U:p)(x**y);return I(z)?z:G(z);};
const fm=v=>tn(v)?''+v:tb(v)?v?'TRUE':'FALSE':ts(v)?JSON.stringify(v):I(v)?v.e:'0';
return fs.map(c=>c.s+'\t'+fm(vl(c.c,c.r))+'\n').join('');
};
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OU='/output'}=process.env;
for(const id of fs.readdirSync(IN).sort()){const t=fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8');fs.mkdirSync(OU+'/'+id,{recursive:true});fs.writeFileSync(OU+'/'+id+'/values.txt',W(t));}
