const L=require('./lib'),{step}=require('./sims');const{text,rr,prog,lerp,env,out,ease,back,clamp,createCanvas,W,H,FPS}=L;
const d=L.load('pend'),N=1000,D=Math.PI/180,PX=540,PY=800,R=232,F=Math.ceil(d.dur*FPS);
const there=d.s('there'),rw0=d.word('end','rewind')-.05,rw1=d.dur-.12,FR=Math.ceil(rw0*FPS)+1;
function sim(sp,speed,frames){let P=Array.from({length:N},(_,i)=>[(110+sp*i/(N-1))*D,120*D,0,0]);const S=[],G=[];let v=0;for(let f=0;f<frames;f++){const a=new Float32Array(N*2);let lo=1e9,hi=-1e9,m=0;for(let i=0;i<N;i++){const p=P[i];a[2*i]=p[0];a[2*i+1]=p[1];lo=Math.min(lo,p[1]);hi=Math.max(hi,p[1]);m=Math.max(m,Math.hypot(Math.sin(p[0])+Math.sin(p[1])-Math.sin(P[0][0])-Math.sin(P[0][1]),Math.cos(p[0])+Math.cos(p[1])-Math.cos(P[0][0])-Math.cos(P[0][1])))}S.push(a);G.push((hi-lo)/D);if(!v&&m>.15)v=f/FPS;for(let q=0;q<4;q++)P=P.map(s=>step(s,speed/FPS/4,9.8))}return{S,G,v}}
const a0=sim(.001,1,60*13),sp=a0.v/(there-.25);
if(!process.env.STILLS){const b0=sim(.0001,1,60*16);console.log('visible at .001deg',a0.v,' at .0001deg',b0.v)}
const{S,G,v}=sim(.001,sp,FR);console.log('playback speed',sp.toFixed(2),'split at',v,'cue',there);
const col=Array.from({length:N},(_,i)=>`hsl(${i/N*320},95%,60%)`);
let tr=createCanvas(W,H),q=tr.getContext('2d'),prev=-1;
const pt=(a,i)=>{const x=PX+R*Math.sin(a[2*i]),y=PY+R*Math.cos(a[2*i]);return[x,y,x+R*Math.sin(a[2*i+1]),y+R*Math.cos(a[2*i+1])]};
function draw(g,t,f){L.bg(g,'#10163a','#03040c');const rew=t>=rw0;let i0=rew?Math.round(lerp(FR-1,0,ease(prog(t,rw0,rw1)))):Math.min(f,FR-1);const A=S[i0],B=prev<0?A:S[prev];
 const cl=prog(t,there+2.6,there+4.6),ch=prog(Math.log10(Math.max(G[i0],.01)),.5,2.3);if(cl>=1&&!rew)q.clearRect(0,0,W,H);q.globalAlpha=1;q.globalCompositeOperation='destination-out';q.fillStyle=`rgba(0,0,0,${rew?.2:lerp(lerp(.015,.07,ch),.2,cl)})`;q.fillRect(0,0,W,H);q.globalCompositeOperation='lighter';q.lineWidth=3;
 const split=G[i0]>3,ta=split?lerp(.16,.035,ch)*(1-cl):.02;q.globalAlpha=ta;
 if(!rew&&ta>.004)for(let i=0;i<N;i++){const p=pt(B,i),c=pt(A,i);q.strokeStyle=col[i];q.beginPath();q.moveTo(p[2],p[3]);q.lineTo(c[2],c[3]);q.stroke()}
 prev=i0;g.globalAlpha=.85;g.globalCompositeOperation='lighter';g.drawImage(tr,0,0);
 g.lineWidth=lerp(5,3,ch);g.lineCap='round';g.globalAlpha=split?lerp(.11,.02,ch):.05;for(let i=0;i<N;i++){const c=pt(A,i);g.strokeStyle=col[i];g.beginPath();g.moveTo(PX,PY);g.lineTo(c[0],c[1]);g.lineTo(c[2],c[3]);g.stroke()}
 g.globalAlpha=split?lerp(.3,.8,ch):.06;for(let i=0;i<N;i++){const c=pt(A,i);g.fillStyle=col[i];g.beginPath();g.arc(c[2],c[3],split?7:15,0,7);g.fill()}
 g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#fff';g.beginPath();g.arc(PX,PY,13,0,7);g.fill();
 const fl=1-prog(t,there,there+.35);if(t>=there&&fl>0){g.fillStyle=`rgba(255,255,255,${.28*fl})`;g.fillRect(0,0,W,H)}
 L.title(g,[['THIS IS 1,000','#FFD34A'],['PENDULUMS','#fff']],t,-1,d.e('one'));
 const ga=rew?1:prog(t,d.s('one'),d.s('one')+.3);if(ga>0){const s=G[i0],big=s>=180;g.save();g.globalAlpha=ga;rr(g,270,1270,540,96,48,'rgba(9,12,30,.85)',s>3?'#FF4D6A':'#7FB2FF',4);text(g,big?'GAP: TOTAL CHAOS':`GAP: ${s<.1?s.toFixed(4):s<10?s.toFixed(2):Math.round(s)}°`,540,1321,48,{st:0,c:s>3?'#FF8096':'#fff'});g.restore()}
 L.captions(g,d,t)}
draw.stateful=true;
L.render('pend',d,draw,[{t:0,k:'whoosh'},{t:there-1.2,k:'riser'},{t:there,k:'boom'},{t:d.s('chaos')+1.9,k:'boom'},{t:d.word('ten','ten'),k:'ding'},{t:rw0,k:'rewind'}]);
