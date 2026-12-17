const L=require('./lib'),{coin,rng}=require('./sims');const{text,rr,prog,lerp,env,out,ease,back,clamp}=L;
const d=L.load('coin'),N=1000,h=coin(4,N,100),r=rng(5),X=Array.from({length:N},()=>95+r()*860),J=Array.from({length:N},()=>r());
let L0=0;h[100].forEach((v,i)=>{if(v>h[100][L0])L0=i});X[L0]=700;
const avg=h.map(a=>a.reduce((x,y)=>x+y)/N),med=h.map(a=>{const o=[...a].sort((x,y)=>x-y);return(o[499]+o[500])/2});
let lead=0;h[100].forEach((v,i)=>{if(v>h[100][lead])lead=i});const share=h[100][lead]/(avg[100]*N);
console.log('avg',avg[100],'med',med[100],'lost',h[100].filter(v=>v<100).length,'lead',h[100][lead],'share',share);
const Y=v=>1320-100*(Math.log10(Math.max(v,.01))+2),money=v=>v>=1e6?'$'+(v/1e6).toFixed(1)+'M':v>=100?'$'+Math.round(v).toLocaleString('en-US'):v>=1?'$'+v.toFixed(v<10?2:0):Math.round(v*100)+'¢';
const t0=d.word('start','100'),t1=d.s('avg')-.15,hookE=d.e('hook');
const kAt=t=>t<hookE+.1?70*Math.pow(prog(t,0,hookE),1.3):t<t0?0:100*Math.pow(prog(t,t0,t1),1.45);
const at=(a,k)=>{const i=Math.min(99,Math.floor(k)),f=ease(k-i);return Math.pow(a[i],1-f)*Math.pow(a[i+1],f)};
const wU=d.word('rules','50%'),wD=d.word('rules','40%'),evT=d.s('ev'),evW=d.word('ev','5%');
const y1=d.word('why','50%'),y2=d.word('why','40%'),y3=d.word('why','10',1),why0=d.s('why'),why1=d.s('leader');
function bigcoin(g,x,y,R,ph,a){const c=Math.cos(ph),w=Math.max(.04,Math.abs(c)),up=c>0;g.save();g.globalAlpha*=a;g.translate(x,y);g.fillStyle='#9a6a00';g.beginPath();g.ellipse(0,14,R*w,R,0,0,7);g.fill();g.fillStyle=up?'#FFD34A':'#E9B02A';g.beginPath();g.ellipse(0,0,R*w,R,0,0,7);g.fill();g.strokeStyle='#B97F0A';g.lineWidth=12;g.beginPath();g.ellipse(0,0,R*w*.84,R*.84,0,0,7);g.stroke();g.scale(w,1);text(g,up?'H':'T',0,10,R*1.05,{c:'#8a5c00',st:0});g.restore()}
function card(g,x,y,w,h,s1,s2,c,p){if(p<=0)return;g.save();g.translate(x,y);const s=back(p);g.scale(s,s);g.globalAlpha*=clamp(p*3);rr(g,-w/2,-h/2,w,h,36,'rgba(10,13,32,.94)',c,6);text(g,s1,0,-h*.2,40,{f:'PopS',st:0,c:'#cfd6f5'});text(g,s2,0,h*.14,88,{c,st:0});g.restore()}
function draw(g,t){L.bg(g,'#1a1f45');const teaser=t<hookE+.1,k=kAt(t);
 let vis=teaser?1-prog(t,hookE-.15,hookE+.1):prog(t,d.s('start'),d.s('start')+.5);const dim=1-.82*env(t,why0+.5,why1+.1,.3);
 if(vis>0){g.save();g.globalAlpha=vis;
  for(const[v,s]of[[1e6,'$1M'],[1e4,'$10K'],[100,'$100'],[1,'$1'],[.01,'1¢']]){g.strokeStyle=v==100?'rgba(255,255,255,.55)':'rgba(255,255,255,.12)';g.lineWidth=v==100?4:2;g.beginPath();g.moveTo(85,Y(v));g.lineTo(965,Y(v));g.stroke()}
  g.globalAlpha=vis*dim;const bins=[[],[],[]];
  for(let i=0;i<N;i++){const v=at(Cols[i],k);let y=Y(v);if(v<=.0101)y+=J[i]*22-4;else y+=Math.sin(t*3+i)*2;bins[v>101?0:v<99?1:2].push(X[i],y)}
  ['#3DF29B','#FF4D6A','#dfe6ff'].forEach((c,b)=>{g.fillStyle=c;for(const[R,a]of[[13,.12],[6,.92]]){g.globalAlpha=vis*dim*a;for(let q=0;q<bins[b].length;q+=2){g.beginPath();g.arc(bins[b][q],bins[b][q+1],R,0,7);g.fill()}}});
  g.globalAlpha=vis*dim;for(const[v,s]of[[1e6,'$1M'],[1e4,'$10K'],[100,'$100'],[1,'$1'],[.01,'1¢']])text(g,s,90,Y(v)-24,34,{al:'left',c:'#fff',st:9});
  if(!teaser&&t>t0){const A=at(avg,k),M=at(med,k);const ln=(v,c)=>{g.strokeStyle=c;g.lineWidth=7;g.setLineDash([22,14]);g.beginPath();g.moveTo(85,Y(v));g.lineTo(965,Y(v));g.stroke();g.setLineDash([])};ln(A,'#FFD34A');ln(M,'#7FB2FF')}
  g.restore();
  if(!teaser&&t>t0){const a=prog(t,t0,t0+.3)*dim,pA=1+.12*env(t,d.s('avg'),d.e('avg'),.2),pM=1+.12*env(t,d.s('med'),d.e('med'),.2);g.save();g.globalAlpha=a;
   for(const[x,n,v,c,p]of[[300,'AVERAGE',at(avg,k),'#FFD34A',pA],[740,'TYPICAL PLAYER',at(med,k),'#7FB2FF',pM]]){g.save();g.translate(x,270);g.scale(p,p);rr(g,-205,-82,410,164,30,'rgba(9,12,30,.9)',c,5);text(g,n,0,-38,36,{f:'PopS',st:0,c:'#cfd6f5'});text(g,money(v),0,24,78,{c,st:0});g.restore()}
   text(g,`FLIP ${Math.round(k)} / 100`,540,395,44,{c:'#fff'});g.restore()}
  const lp=prog(t,why1,why1+.35);if(!teaser&&lp>0){g.save();g.globalAlpha*=1-prog(t,d.s('end')-.2,d.s('end'));const x=X[lead],y=Y(h[100][lead]),s=back(lp);g.strokeStyle='#FFD34A';g.lineWidth=7;g.beginPath();g.arc(x,y,lerp(130,30+4*Math.sin(t*8),out(lp)),0,7);g.stroke();text(g,'1 PLAYER: '+money(h[100][lead]),540,y+90,64,{c:'#FFD34A',sc:s});text(g,`${Math.round(share*100)}% of all the money`,540,y+162,48,{sc:s});g.restore()}
  const pl=env(t,d.s('lost'),why0+.3,.2);if(pl>0)text(g,'86% LOST',540,760,150,{c:'#FF4D6A',a:pl,sc:lerp(.7,1,back(prog(t,d.s('lost'),d.s('lost')+.25)))});
 }
 const ra=env(t,d.s('rules')-.1,d.s('start')+.15,.2);if(ra>0){g.save();g.globalAlpha=ra;const toss=Math.abs(Math.sin((t-d.s('rules'))*2.4));bigcoin(g,540,640-toss*190,185,(t-d.s('rules'))*11,1);card(g,295,1060,400,270,'HEADS','+50%','#3DF29B',prog(t,wU-.1,wU+.25));card(g,785,1060,400,270,'TAILS','−40%','#FF4D6A',prog(t,wD-.1,wD+.25));const e=prog(t,evW-.1,evW+.25);if(e>0)text(g,'+5% per flip',540,1285,96,{c:'#FFD34A',sc:back(e)});g.restore()}
 const wa=env(t,why0+.5,why1+.1,.25);if(wa>0){g.save();g.globalAlpha=wa;card(g,540,590,480,210,'START','$100','#fff',prog(t,why0+.5,why0+.8));card(g,540,845,480,210,'WIN 50%','$150','#3DF29B',prog(t,y1,y1+.3));card(g,540,1100,480,210,'LOSE 40%','$90','#FF4D6A',prog(t,y2,y2+.3));const z=prog(t,y3-.1,y3+.2);if(z>0)text(g,'−$10',900,1100,90,{c:'#FF4D6A',sc:back(z)});g.restore()}
 L.title(g,[['THIS BET MAKES','#fff'],['MONEY ON AVERAGE','#FFD34A']],t,-1,hookE+.15);
 if(t>d.s('end')){const p=prog(t,d.s('end'),d.s('end')+.3);rr(g,120,650,840,270,40,`rgba(9,12,30,${.93*p})`);text(g,'WOULD YOU',540,735,108,{sc:back(p)});text(g,'STILL FLIP?',540,845,108,{c:'#FFD34A',sc:back(p)})}
 L.captions(g,d,t)}
const Cols=Array.from({length:N},(_,i)=>h.map(a=>a[i]));
const ev=[{t:0,k:'whoosh'},{t:wU,k:'up'},{t:wD,k:'down'},{t:evW,k:'up'},{t:d.s('avg'),k:'up'},{t:d.s('med')+1,k:'boom'},{t:d.s('lost'),k:'boom'},{t:y1,k:'up'},{t:y2,k:'down'},{t:y3,k:'boom'},{t:why1,k:'ding'},{t:d.s('end'),k:'whoosh'}];
let lk=0;for(let t=t0;t<t1;t+=1/240){const k=Math.floor(kAt(t));if(k>lk){if(!ev.length||t-(ev.lt||0)>.05){ev.push({t,k:'tick'});ev.lt=t}lk=k}}
L.render('coin',d,draw,[...ev]);
