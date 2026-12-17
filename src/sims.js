function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// --- coin: every player flips each round, +50% / -40%
function coin(seed,N,R){const r=rng(seed),h=[new Float64Array(N).fill(100)];for(let k=1;k<=R;k++){const p=h[k-1],c=new Float64Array(N);for(let i=0;i<N;i++)c[i]=p[i]*(r()<.5?1.5:.6);h.push(c)}return h}
// --- double pendulum (equal masses & rods), RK4
function deriv(s,g){const[a,b,w,v]=s,d=a-b,D=3-Math.cos(2*d);
 return[w,v,(-3*g*Math.sin(a)-g*Math.sin(a-2*b)-2*Math.sin(d)*(v*v+w*w*Math.cos(d)))/D,(2*Math.sin(d)*(2*w*w+2*g*Math.cos(a)+v*v*Math.cos(d)))/D]}
function step(s,h,g){const ad=(x,k,m)=>x.map((q,i)=>q+k[i]*m);const a=deriv(s,g),b=deriv(ad(s,a,h/2),g),c=deriv(ad(s,b,h/2),g),d=deriv(ad(s,c,h),g);return s.map((q,i)=>q+h/6*(a[i]+2*b[i]+2*c[i]+d[i]))}
// --- boarding: 30 rows x 6 seats, one aisle cell per row, 1 tick = 1 step
const ROWS=30;
function order(m,r){let P=[];for(let row=0;row<ROWS;row++)for(let c=0;c<6;c++)P.push({row,c});
 const sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};sh(P);
 const ring=c=>c==0||c==5?0:c==1||c==4?1:2;
 if(m=='back')P.sort((a,b)=>Math.floor(b.row/5)-Math.floor(a.row/5));
 if(m=='wilma')P.sort((a,b)=>ring(a.c)-ring(b.c));
 if(m=='steffen')P.sort((a,b)=>ring(a.c)-ring(b.c)||(b.row%2)-(a.row%2)||(a.c>2)-(b.c>2)||b.row-a.row);
 return P}
function board(m,seed,rec){const r=rng(seed),q=order(m,r).map((p,i)=>({...p,i,x:-1-i,st:0,t:0,bag:6+Math.floor(r()*10)}));
 const seated=Array.from({length:ROWS},()=>Array(6).fill(false));let left=q.length,T=0;const log=[];
 while(left){const occ=new Set();for(const p of q)if(p.st<2)occ.add(p.x);
  for(const p of q){if(p.st==2)continue;
   if(p.st==1){if(--p.t<=0){p.st=2;p.done=T;seated[p.row][p.c]=true;occ.delete(p.x);left--}continue}
   if(p.x==p.row){let bl=0;const s=p.c<3?[p.c+1,2]:[3,p.c-1];for(let c=s[0];c<=s[1];c++)if(seated[p.row][c])bl++;p.st=1;p.t=p.bag+bl*5;continue}
   if(!occ.has(p.x+1)){occ.delete(p.x);p.x++;occ.add(p.x)}}
  T++;if(rec)log.push(q.map(p=>[p.x,p.st]))}
 return{T,q,log}}
module.exports={rng,coin,step,board,ROWS};
if(require.main===module){
 for(const s of[1,2,3,4,5,6,7,8]){const h=coin(s,1000,100)[100],o=[...h].sort((a,b)=>a-b);console.log('coin',s,'mean',(o.reduce((a,b)=>a+b)/1000).toFixed(0),'med',o[500].toFixed(2),'ahead',o.filter(x=>x>100).length,'<1$',o.filter(x=>x<1).length,'max',o[999].toFixed(0),'top1 share',(o[999]/o.reduce((a,b)=>a+b)).toFixed(2))}
 const big=coin(99,200000,100)[100];console.log('big ahead',big.filter(x=>x>100).length/2000,'% <$1',big.filter(x=>x<1).length/2000,'% <$10',big.filter(x=>x<10).length/2000);
 for(const m of['back','random','wilma','steffen']){let a=[];for(let i=0;i<500;i++)a.push(board(m,i+1).T);a.sort((x,y)=>x-y);console.log(m,'avg',a.reduce((x,y)=>x+y)/500,'p5',a[25],'p95',a[475],'seed7',board(m,7).T)}
 for(const sp of[1e-3,1e-4,1e-5,1e-6]){const n=40,g=9.8;let P=[];for(let i=0;i<n;i++)P.push([2.2+sp*i/n,2.6,0,0]);let out=[];for(let t=0;t<30;t+=1/240){P=P.map(s=>step(s,1/240,g));if(Math.abs(t*2-Math.round(t*2))<1/500){const xs=P.map(s=>Math.sin(s[0])+Math.sin(s[1]));const d=Math.max(...xs)-Math.min(...xs);if(d>.1&&!out.length)out.push('visible@'+t.toFixed(1));if(d>2&&out.length==1)out.push('chaos@'+t.toFixed(1))}}console.log('pend spread rad',sp,out.join(' '))}
}
