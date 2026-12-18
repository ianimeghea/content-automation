const L=require('./lib'),T=require('./toon'),K=require('./kit')('rabbit');const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,cam,char,grad,glow,puff,rng,shade}=T,{s,e,w,talk,poster,rays}=K;

// ---------- hats and uniforms
const bicorne=(c='#1d1a24',edge='#e9c25a',plume=0)=>g=>{
 const sh=()=>{g.moveTo(-196,-40);g.quadraticCurveTo(-160,-118,-62,-124);g.quadraticCurveTo(0,-236,62,-124);g.quadraticCurveTo(160,-118,196,-40);g.quadraticCurveTo(0,-96,-196,-40)};
 if(plume)for(let i=0;i<7;i++)E(g,'#fbf7ee',-120+i*40,-128-Math.sin(i/6*Math.PI)*70,34,26,6);
 P(g,c,sh,10);shade(g,sh,()=>{g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.ellipse(-60,-140,70,40,-.3,0,TAU);g.fill()});
 g.strokeStyle=edge;g.lineWidth=11;g.lineCap='round';g.beginPath();g.moveTo(-182,-48);g.quadraticCurveTo(0,-100,182,-48);g.stroke();
 E(g,'#2b4fb3',74,-118,27,27,6);E(g,'#fff',74,-118,18,18,0);E(g,'#d8304c',74,-118,9,9,0)};
const forelock=c=>g=>P(g,c,()=>{g.moveTo(-40,-92);g.quadraticCurveTo(-30,-40,6,-56);g.quadraticCurveTo(-8,-70,-4,-96)},0);
const vest=(c='#f6f1e4',ep='#e9c25a',sash)=>g=>{
 for(const k of[-1,1]){P(g,ep,()=>g.ellipse(k*96,-326,46,22,k*.2,0,TAU),7);g.strokeStyle=ep;g.lineWidth=9;g.lineCap='round';for(let i=0;i<5;i++){g.beginPath();g.moveTo(k*(64+i*14),-312);g.lineTo(k*(64+i*16),-282);g.stroke()}}
 P(g,c,()=>{g.moveTo(-56,-346);g.lineTo(56,-346);g.lineTo(34,-150);g.lineTo(0,-128);g.lineTo(-34,-150)},7);
 for(const k of[-1,1])P(g,'rgba(0,0,0,.18)',()=>{g.moveTo(k*56,-346);g.lineTo(k*84,-338);g.lineTo(k*40,-160)},0);
 if(sash)P(g,sash,()=>{g.moveTo(-150,-120);g.lineTo(150,-130);g.lineTo(150,-90);g.lineTo(-150,-80)},7);
 g.fillStyle='#e9c25a';for(let i=0;i<4;i++){g.beginPath();g.arc(0,-310+i*44,8,0,TAU);g.fill()}};
const NAP={robe:'#25366f',trim:'#e9c25a',skin:'#f4c9a0',hair:'#3a2618',hatFn:g=>{forelock('#3a2618')(g);bicorne()(g)},vest:vest(),seed:4};
const BER={robe:'#2d5aa6',trim:'#e9c25a',skin:'#efb084',hair:'#8a5a32',hatFn:g=>{K.stache(g,'#8a5a32');bicorne('#1d1a24','#e9c25a',1)(g)},vest:vest('#fff','#e9c25a','#c8283e'),seed:9};
const THI={robe:'#1f2c55',trim:'#c9a227',skin:'#efb084',hair:'#c9c6cc',hatFn:g=>K.stache(g,'#e8e6ea'),vest:vest('#f6f1e4','#c9a227'),seed:2};
const HUNT=i=>({robe:['#3f6b3a','#2f5a52','#5a3f6b'][i%3],trim:'#e9c25a',skin:['#f2b98b','#d99a6c','#f6c79c'][i%3],hair:['#4a3020','#8d8d92','#a35c26'][i%3],hatFn:g=>{if(i%2)K.stache(g,['#4a3020','#8d8d92','#a35c26'][i%3]);at(g,0,8,.8,0,()=>bicorne('#2a2228','#c9a227')(g))},vest:vest('#efe6cf','#c9a227'),seed:i*5+1});
const nap=(g,x,y,k,o,t)=>char(g,x,y,k,{...NAP,...o},t);

// ---------- the rabbit: faces right, feet at origin, ~310 tall at k=1
const FUR=[['#f6f1e8','#fffaf2'],['#c79a6e','#f1dcc0'],['#9b9aa6','#e4e2ea'],['#e2b98a','#fbe9d2'],['#6e5442','#d8bfa4'],['#f6f1e8','#fffaf2']];
function bun(g,x,y,k,t,o={}){const sd=o.seed||0,[c,lt]=o.fur||FUR[(o.i??sd|0)%FUR.length],hp=o.hop||0,ph=t*hp+sd*1.7,air=hp?Math.abs(S(ph))*(o.high||60):0,sq=hp?.06*Math.cos(ph*2):0;
 g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale((o.flip?-1:1)*k,k);
 if(!o.noShadow){g.fillStyle='rgba(20,10,20,.28)';g.beginPath();g.ellipse(10,4,130*(1-air/200),18,0,0,TAU);g.fill()}
 g.translate(0,-air);g.rotate(hp?-S(ph*2)*.08:0);g.scale(1-sq,1+sq);
 // ears behind head
 const ew=o.ears??0,flop=S(t*3+sd)*.05;
 for(const[q,dx,a]of[[0,62,-.42],[1,112,-.08]])at(g,dx,-262,1,a+flop+(q?ew*.6:ew)+(hp?S(ph*2+q)*.12:0),()=>{P(g,c,()=>g.ellipse(0,-70,30,86,0,0,TAU),9);g.fillStyle='#f3a3b2';g.beginPath();g.ellipse(2,-66,14,62,0,0,TAU);g.fill()});
 E(g,lt,-120,-96,34,32,8);E(g,c,-46,-72,96,72,9);
 if(o.redcoat){P(g,'#c8283e',()=>g.ellipse(12,-108,104,94,0,0,TAU),9);P(g,'#fff',()=>{g.moveTo(-40,-190);g.lineTo(70,-40);g.lineTo(46,-30);g.lineTo(-60,-180)},6)}
 else{E(g,c,12,-108,104,94,9);g.fillStyle=lt;g.beginPath();g.ellipse(56,-90,50,62,0,0,TAU);g.fill()}
 P(g,c,()=>g.ellipse(-36,-10,82,22,0,0,TAU),8);
 const pu=o.paws??0;for(const dx of[64,102])P(g,lt,()=>g.ellipse(dx+pu*20,-14-pu*120,24,18,-pu,0,TAU),7);
 if(o.held)o.held(g);
 // head
 at(g,96,-212,1,(o.tilt||0)+(hp?S(ph*2)*.05:0),()=>{const f=()=>g.ellipse(0,0,84,78,0,0,TAU);P(g,c,f,9);shade(g,f,()=>{g.fillStyle=lt;g.beginPath();g.ellipse(30,30,60,46,0,0,TAU);g.fill();g.fillStyle='rgba(255,110,130,.35)';for(const dx of[-26,62]){g.beginPath();g.ellipse(dx,26,15,10,0,0,TAU);g.fill()}});
  const lk=o.look||[.4,0],op=(o.eye??1)*(((t*.27+sd*.41)%1)<.03?.1:1);
  for(const ex of[-6,44]){if(op<.2){g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(ex-18,-10);g.quadraticCurveTo(ex,-2,ex+18,-10);g.stroke()}else{E(g,'#fff',ex,-14,22,27*Math.min(op,1.4),7);if(o.heart){at(g,ex+lk[0]*6,-12,.8,0,()=>P(g,'#e8304c',()=>{g.moveTo(0,10);g.bezierCurveTo(-22,-6,-12,-22,0,-10);g.bezierCurveTo(12,-22,22,-6,0,10)},0))}else{g.fillStyle=INK;g.beginPath();g.arc(ex+lk[0]*9,-12+lk[1]*10,o.pupil||9,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(ex+lk[0]*9+3,-16+lk[1]*10,3,0,TAU);g.fill()}}}
  if(o.brow!=null){g.strokeStyle=INK;g.lineWidth=9;g.lineCap='round';for(const ex of[-6,44]){g.beginPath();g.moveTo(ex-18,-50+o.brow*8);g.lineTo(ex+18,-50-o.brow*8);g.stroke()}}
  const nw=S(t*22+sd)*2;P(g,'#f07a92',()=>{g.moveTo(66,2+nw);g.lineTo(86,0+nw);g.lineTo(76,16+nw)},5);
  g.strokeStyle=INK;g.lineWidth=4;for(const a of[-.2,.1,.4]){g.beginPath();g.moveTo(86,8);g.lineTo(86+56*Math.cos(a),8+56*S(a)+nw);g.stroke()}
  const m=clamp(o.open||0);if(m>.05){P(g,'#4a0f1c',()=>g.ellipse(62,40,16+m*6,6+m*20,0,0,TAU),6)}
  else{g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(54,26);g.quadraticCurveTo(64,34,76,24);g.stroke()}
  P(g,'#fff',()=>g.roundRect(56,24,18,20,4),4);
  if(o.hat=='bicorne')at(g,-2,-30,.45,-.1,()=>bicorne()(g));
  if(o.hat=='shako')at(g,4,-66,1,-.08,()=>{P(g,'#1d1a24',()=>{g.moveTo(-44,10);g.lineTo(-36,-80);g.lineTo(36,-80);g.lineTo(44,10)},8);box(g,'#e9c25a',-30,-40,60,16,4,5);E(g,'#fff',0,-92,14,18,5);P(g,'#1d1a24',()=>g.ellipse(14,12,50,10,0,0,TAU),6)});
  if(o.bow)at(g,-20,-74,1,0,()=>{for(const q of[-1,1])P(g,'#ff6fa3',()=>{g.moveTo(0,0);g.lineTo(q*40,-20);g.lineTo(q*40,20)},6);E(g,'#ff6fa3',0,0,12,12,5)})});
 g.restore()}

// ---------- props
function cage(g,x,y,k,t,o={}){at(g,x,y,k,0,()=>{const op=clamp(o.open||0);
 box(g,'#3a2418',-150,-230,300,230,10,10);
 if(o.faces){for(let i=0;i<o.faces;i++)bun(g,-80+i*(160/Math.max(1,o.faces-1))-30,-6,.42,t,{seed:i+(o.seed||0),noShadow:1,look:[.2,.3]})}
 if(op<.98){g.save();g.translate(-150,0);g.scale(Math.cos(op*1.45),1);g.strokeStyle=INK;g.lineWidth=16;for(let i=1;i<6;i++){g.beginPath();g.moveTo(i*50,-212);g.lineTo(i*50,-16);g.stroke()}g.strokeStyle='#b9b3a8';g.lineWidth=8;for(let i=1;i<6;i++){g.beginPath();g.moveTo(i*50,-212);g.lineTo(i*50,-16);g.stroke()}g.restore()}
 for(const[yy,h]of[[-250,40],[-16,32]])box(g,'#b5773e',-170,yy,340,h,8,9);for(const xx of[-170,138])box(g,'#9a6232',xx,-250,32,266,8,9);
 if(o.label!==0)text(g,o.label||'FERME',0,-230,30,{c:'#5a3016',st:0});
 if(op>0){g.save();g.translate(-150,0);g.scale(-Math.sin(op*1.45)*.35,1);box(g,'#9a6232',-6,-220,300,24,6,7);g.restore()}})}
function musket(g,x,y,k,r,f=0){at(g,x,y,k,r,()=>{P(g,'#7a4a2a',()=>{g.moveTo(-160,-10);g.lineTo(-20,-14);g.lineTo(0,6);g.lineTo(-150,40)},8);box(g,'#6f7a84',-20,-16,330,18,6,7);box(g,'#c9a227',40,-18,24,22,4,5);box(g,'#c9a227',170,-18,20,22,4,5);if(f>0){glow(g,330,-8,200,'rgba(255,200,80,.8)',f);P(g,'#ffd23c',()=>{for(let i=0;i<12;i++){const a=i/12*TAU,R=(i%2?20:62)*f;g.lineTo(340+Math.cos(a)*R*1.3,-8+S(a)*R)}},6)}})}
function coach(g,x,y,k,t,o={}){at(g,x,y+(o.shake?S(t*40)*6:0),k,o.shake?S(t*31)*.02:0,()=>{
 for(const q of[-1,1]){at(g,q*190,-80,1,t*(o.spin||0),()=>{E(g,'#c9a227',0,0,92,92,11);E(g,'#7a1f2a',0,0,70,70,8);g.strokeStyle=INK;g.lineWidth=9;for(let i=0;i<4;i++){const a=i/4*Math.PI;g.beginPath();g.moveTo(Math.cos(a)*68,S(a)*68);g.lineTo(-Math.cos(a)*68,-S(a)*68);g.stroke()}E(g,'#c9a227',0,0,18,18,7)})}
 P(g,'#1f3a32',()=>{g.moveTo(-250,-150);g.quadraticCurveTo(-270,-340,-200,-400);g.lineTo(200,-400);g.quadraticCurveTo(270,-340,250,-150);g.quadraticCurveTo(0,-110,-250,-150)},11);
 box(g,'#c9a227',-220,-430,440,34,12,9);box(g,'#7a4a2a',-150,-500,300,72,10,9);
 for(const q of[-1,1])box(g,'#bfe8f2',q*150-60,-370,120,110,14,8);
 const dw=Math.cos(clamp(o.door||0)*1.4);box(g,'#25463c',-60,-380,120,230,10,8);
 if(dw>.15){g.save();g.translate(-60,0);g.scale(dw,1);box(g,'#2a5246',0,-380,120,230,10,9);E(g,'#c9a227',60,-262,40,40,7);text(g,'N',60,-258,52,{c:'#1f3a32',st:0});g.restore()}
 else{g.fillStyle='#1a0e10';g.fillRect(-54,-374,108,218)}
 if(o.inside)o.inside(g)})}
// ---------- sets
function meadow(g,t,o={}){g.fillStyle=grad(g,-300,1150,o.a||'#5fb8ec',o.b||'#bfe6f6',o.c||'#fff2c8');g.fillRect(-700,-700,2500,1900);
 E(g,'#fff6c4',o.sx??860,o.sy??330,80,80,0);glow(g,o.sx??860,o.sy??330,420,'rgba(255,244,180,.6)');if(!o.noCloud)K.clouds(g,t,5,80);
 P(g,'#8fc56a',()=>{g.moveTo(-700,1030);g.quadraticCurveTo(100,880,560,980);g.quadraticCurveTo(1000,1060,1800,940);g.lineTo(1800,1300);g.lineTo(-700,1300)},10);
 for(let i=0;i<14;i++){const x=-300+i*130;E(g,i%2?'#2f6b3a':'#3c7d44',x,1000-(i%3)*24,90,110,9)}
 if(o.tent!==0){const x=o.tx??870;P(g,'#fbf7ee',()=>{g.moveTo(x-120,1090);g.lineTo(x-100,990);g.quadraticCurveTo(x,900,x+100,990);g.lineTo(x+120,1090)},9);g.save();g.beginPath();g.moveTo(x-120,1090);g.lineTo(x-100,990);g.quadraticCurveTo(x,900,x+100,990);g.lineTo(x+120,1090);g.clip();g.fillStyle='#2d5aa6';for(let i=-3;i<3;i+=2)g.fillRect(x+i*40,880,40,220);g.restore();g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(x,930);g.lineTo(x,850);g.stroke();for(const[c,j]of[['#2b4fb3',0],['#fff',1],['#d8304c',2]])box(g,c,x+j*26,852+S(t*5+j)*3,26,40,0,0);g.strokeStyle=INK;g.lineWidth=5;g.strokeRect(x,852,78,40)}
 P(g,o.g||'#6fb24e',()=>g.rect(-700,1080,2500,1700),11);const r=rng(4);for(let i=0;i<40;i++){const z=r(),y=1110+z*z*820,x=r()*1700-300;if(i%4==0){for(const q of[0,1,2,3,4])E(g,['#fff','#ffd93d','#ff8fb1'][i%3],x+Math.cos(q*1.26)*12,y+S(q*1.26)*12,9,9,0);E(g,'#f3b92e',x,y,6,6,0)}else{g.strokeStyle='#3f8a3a';g.lineWidth=7;g.lineCap='round';for(const a of[-.5,0,.5]){g.beginPath();g.moveTo(x,y);g.lineTo(x+S(a)*30,y-26-z*22);g.stroke()}}}}
function velvet(g,t,c1='#7a1530',c2='#3a0818'){g.fillStyle=grad(g,-200,1900,c1,c2);g.fillRect(-700,-700,2500,3200);g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=30;for(let i=0;i<12;i++){g.beginPath();g.moveTo(-200+i*130,-300);g.quadraticCurveTo(-170+i*130+S(t+i)*10,800,-200+i*130,2000);g.stroke()}}
function confetti(g,t,n=26,seed=3){for(let i=0;i<n;i++){const r=rng(i+seed),x=r()*1080,y=((r()*1900+t*520)%2000)-60;at(g,x,y,1,t*5+i,()=>box(g,['#ffd93d','#e0314f','#7cf2c4','#fff','#2b4fb3'][i%5],-14,-8,28,16,2,0))}}
const think=(g,x,y,rx,ry)=>{P(g,'#fff',()=>{for(let i=0;i<14;i++){const a=i/14*TAU;g.moveTo(x+Math.cos(a)*rx+44,y+S(a)*ry);g.arc(x+Math.cos(a)*rx,y+S(a)*ry,44,0,TAU)}},10);E(g,'#fff',x,y,rx+4,ry+4,0)};
const haha=(g,x,y,p,r=0)=>{if(p>0)at(g,x,y,back(p),r,()=>text(g,'HA!',0,0,96,{c:'#ffd93d',st:22}))};

// ---------- shots
const shots=[
// hook: conquering Europe
[0,(g,t)=>{const p=prog(t,0,1.6);cam(g,540,845,1.02+.03*t,0,()=>{g.fillStyle=grad(g,0,1900,'#e8c98c','#b98a4c');g.fillRect(-700,-700,2500,3200);
 const land=()=>{g.moveTo(80,640);g.quadraticCurveTo(160,480,330,520);g.quadraticCurveTo(420,400,560,470);g.quadraticCurveTo(700,380,880,480);g.quadraticCurveTo(1020,600,960,780);g.quadraticCurveTo(1010,930,860,990);g.quadraticCurveTo(700,1080,560,980);g.quadraticCurveTo(470,1100,330,1040);g.quadraticCurveTo(140,1060,120,900);g.quadraticCurveTo(10,780,80,640)};
 P(g,'#f6e7c0',land,12);shade(g,land,()=>{g.fillStyle='#2d5aa6';g.beginPath();g.arc(250,860,160+p*360,0,TAU);g.fill();g.strokeStyle='rgba(90,50,20,.45)';g.lineWidth=6;g.setLineDash([16,14]);for(const[a,b,c2,d]of[[330,520,420,1040],[560,470,600,980],[120,760,960,700],[760,420,800,1000]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c2)/2+60,(b+d)/2,c2,d);g.stroke()}g.setLineDash([])});
 text(g,'EUROPE',700,620,60,{c:'#7a4a22',st:0,a:.8});
 for(let i=0;i<6;i++){const fx=[200,360,300,470,250,520][i],fy=[700,640,920,760,1010,900][i],u=back(prog(t,.3+i*.2,.5+i*.2));if(u>0)at(g,fx,fy,u,0,()=>{g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(0,0);g.lineTo(0,-90);g.stroke();for(const[c,j]of[['#2b4fb3',0],['#fff',1],['#d8304c',2]])box(g,c,j*22,-90,22,40,0,0);g.strokeStyle=INK;g.lineWidth=5;g.strokeRect(0,-90,66,40)})}
 nap(g,800,1720,1.25,{smile:1,eye:.75,look:[-.4,-.2],brow:-.3,hl:[-200,-420],pointL:1,hr2:[40,-250],armsFront:1},t)})}],
[w('hook','then')-.05,(g,t)=>cam(g,540,860,1.08+.04*t,0,()=>{g.fillStyle='#c8283e';g.fillRect(-700,-700,2500,3200);rays(g,'#e0473f',540,900,t);
 nap(g,540,1760,1.42,{eye:1.4,pupil:7,brow:1,mouth:.85+.15*S(t*20),sweat:1,look:[S(t*9)*.6,-.1],hl:[-250,-470+40*S(t*17)],hr2:[250,-470-40*S(t*17)],armsFront:1,tilt:S(t*12)*.06},t);
 bun(g,500,1760-1.42*425-120,.6,t,{i:1,seed:3,look:[.5,.4],brow:-1,open:.6,tilt:S(t*14)*.1});
 for(let i=0;i<8;i++){const p=(t*.9+i/8)%1,sd=i%2?1:-1,x0=sd>0?1250:-170,x1=540+sd*(230+(i%3)*60),y1=1180+(i%4)*90,x=lerp(x0,x1,out(p)),y=lerp(1500,y1,p)-S(p*Math.PI)*260;bun(g,x,y,.55,t,{i:i,seed:i,flip:sd>0,rot:sd*-.3,look:[.6,0],open:.8,brow:-1,noShadow:1,paws:1})}},8,t)],
// src: the general's memoirs
[s('src'),(g,t,D,gt)=>{const T0=gt-t;const tw=w('src','told')-s('src');cam(g,540,860,1.06+.03*t,0,()=>{g.fillStyle=grad(g,0,1900,'#3a2418','#1a0e10');g.fillRect(-700,-700,2500,3200);
 box(g,'#4a2e1e',-100,220,1280,40,0,10);for(let i=0;i<5;i++)box(g,['#8c1d3a','#2d5aa6','#6d7d54','#c9a227','#5a3f6b'][i],720+i*60,90,50,130,4,7);
 at(g,760,640,1,.03,()=>{box(g,'#c9a227',-170,-200,340,400,14,12);P(g,'#5a7a9a',()=>g.rect(-140,-170,280,340),7);bun(g,-40,140,.85,t,{i:1,seed:4,noShadow:1,eye:.75,look:[-.4,.2],hat:'bicorne'})});char(g,290,1700,1.45,{...THI,look:t>tw?[.9,-.3]:[.7,.6],brow:t>tw?.6:-.2,eye:t>tw?.75:1,smile:t>tw?1:.3,hl:[-110,-200],hr2:[230,-260+10*S(t*16)],armsFront:1,heldR:g=>at(g,0,0,1,-.6,()=>{P(g,'#fbf7ee',()=>{g.moveTo(0,0);g.quadraticCurveTo(30,-120,90,-170);g.quadraticCurveTo(40,-80,10,10)},6)})},t);
 box(g,'#6b3a22',-200,1330,1500,700,0,12);T.candle(g,140,1340,.5,t,1);
 at(g,760,1320,.85,-.04,()=>{P(g,'#fbf7ee',()=>{g.moveTo(-280,0);g.lineTo(-260,-260);g.quadraticCurveTo(-130,-290,0,-250);g.quadraticCurveTo(130,-290,260,-260);g.lineTo(280,0);g.quadraticCurveTo(140,-30,0,10);g.quadraticCurveTo(-140,-30,-280,0)},9);g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(0,-250);g.lineTo(0,10);g.stroke();
  const n=Math.floor(clamp(t/1.6)*7);g.fillStyle='#8a7a6a';for(let i=0;i<7;i++)g.fillRect(-240,-220+i*30,i<n?190:0,9);
  at(g,130,-120,.36,0,()=>{E(g,'#f4c9a0',0,0,94,100,9);bicorne()(g);g.fillStyle=INK;for(const k of[-1,1]){g.beginPath();g.arc(k*36,-10,14,0,TAU);g.fill()}E(g,'#4a0f1c',0,56,24,26,7)});
  for(let i=0;i<3;i++)at(g,40+i*90,-40-(i%2)*30,.26,0,()=>bun(g,0,0,1,t,{i:i,seed:i,noShadow:1,flip:i==2}));})});
 poster(g,'GENERAL THIÉBAULT','REMEMBERS...','#FFD93D',prog(t,.05,.25),250,80)}],
// when: 1807, Tilsit raft
[s('when'),(g,t)=>{cam(g,540,860,1.04+.03*t,0,()=>{g.fillStyle=grad(g,-300,1100,'#f7a35c','#ffd9a0','#fff1d0');g.fillRect(-700,-700,2500,1900);glow(g,540,700,500,'rgba(255,230,160,.7)');K.clouds(g,t,4,120);
 P(g,'#6aa85a',()=>{g.moveTo(-700,1010);g.quadraticCurveTo(540,950,1800,1010);g.lineTo(1800,1080);g.lineTo(-700,1080)},9);
 g.fillStyle=grad(g,1050,1900,'#3f8fc4','#1f5a8a');g.fillRect(-700,1060,2500,900);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=8;g.lineCap='round';for(let i=0;i<14;i++){const x=((i*170+t*60)%1500)-200,y=1110+(i%5)*70;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+30,y-14,x+60,y);g.stroke()}
 at(g,540,1250+S(t*2.5)*8,1.35,S(t*2)*.02,()=>{for(let i=0;i<9;i++)box(g,'#a8703c',-380+i*84,-30,84,60,24,8);
  P(g,'#fbf7ee',()=>{g.moveTo(-200,-30);g.lineTo(-180,-230);g.quadraticCurveTo(0,-400,180,-230);g.lineTo(200,-30)},10);P(g,'#2a1818',()=>g.roundRect(-50,-170,100,140,{upperLeft:50,upperRight:50,lowerLeft:0,lowerRight:0}),7);
  for(const q of[-1,1]){g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(q*300,-30);g.lineTo(q*300,-260);g.stroke();P(g,q<0?'#2d5aa6':'#2f8f5a',()=>{g.moveTo(q*300,-260);g.quadraticCurveTo(q*300+q*70,-240+S(t*6)*10,q*300+q*130,-230);g.lineTo(q*300,-190)},7)}
  E(g,'#c9a227',0,-360,22,22,7)})});
 poster(g,'1807',null,'',prog(t,.2,.4),330,210)}],
// won a war: trophy
[w('when','napoleon')-.05,(g,t,D,gt)=>{const T0=gt-t;const a=w('when','won')-T0,u=back(prog(t,a-.05,a+.25));cam(g,540,860,1.06+.03*t,0,()=>{g.fillStyle='#2d5aa6';g.fillRect(-700,-700,2500,3200);rays(g,'#3a6cbc',540,860,t);if(u>0)confetti(g,t);
 nap(g,540,1740,1.32,{smile:1,eye:u>0?.7:1,brow:-.2,look:[0,-.4],hl:[-150,lerp(-200,-640,u)],hr2:[150,lerp(-200,-640,u)],armsFront:1},t);
 if(u>0)at(g,540,lerp(1500,690,u),1,S(t*3)*.03,()=>{P(g,'#f3b92e',()=>{g.moveTo(-150,-200);g.quadraticCurveTo(-150,60,0,70);g.quadraticCurveTo(150,60,150,-200)},11);for(const q of[-1,1]){g.strokeStyle=INK;g.lineWidth=34;g.beginPath();g.arc(q*150,-110,60,q<0?Math.PI*.5:-Math.PI*.5,q<0?Math.PI*1.5:Math.PI*.5);g.stroke();g.strokeStyle='#f3b92e';g.lineWidth=18;g.stroke()}box(g,'#f3b92e',-40,60,80,80,6,9);box(g,'#7a4a2a',-120,140,240,60,10,9);text(g,'WAR',0,-80,78,{c:'#7a4a22',st:0});text(g,'1ST PLACE',0,170,34,{c:'#ffd93d',st:0});glow(g,-60,-160,160,'rgba(255,255,255,.7)')})})}],
// Berthier with the banner
[w('when','so')-.05,(g,t,D,gt)=>{const T0=gt-t;const r=w('when','rabbit')-T0,u=out(prog(t,0,.45)),b=back(prog(t,r-.15,r+.2));cam(g,540,1020,1.12+.02*t,0,()=>{meadow(g,t+T0);
 nap(g,200,1660,1.0,{look:[.8,-.1],brow:b>0?-.5:.3,eye:b>0?1.2:1,smile:b>0?1:0,hl:[-120,-140],hr2:[40,-250],armsFront:1},t);
 char(g,lerp(1300,700,u),1700,1.15,{...BER,smile:1,eye:1.2,look:[-.5,-.1],walk:u<1?14:0,hl:[-170,lerp(-200,-560,b)],hr2:[170,lerp(-200,-560,b)],armsFront:1},t);
 if(b>0)at(g,700,1700-1.15*560+20,1,S(t*4)*.02,()=>{const wd=560*b;g.strokeStyle=INK;g.lineWidth=10;P(g,'#fff4de',()=>g.rect(-wd/2-10,-150,wd+20,170),10);box(g,'#c8283e',-wd/2-30,-170,40,210,14,8);box(g,'#c8283e',wd/2-10,-170,40,210,14,8);if(b>.6){text(g,'RABBIT HUNT!',0,-90,64,{c:'#c8283e',st:0,sc:Math.min(1,b)});bun(g,-200,-6,.22,t,{seed:1,noShadow:1});bun(g,200,-6,.22,t,{seed:3,flip:1,noShadow:1})}})});
 poster(g,'BERTHIER','CHIEF OF STAFF','#FFD93D',prog(t,.4,.6)*(t<r-.2?1:0),250,84)}],
// gift: hundreds of rabbits
[s('gift'),(g,t,D,gt)=>{const T0=gt-t;const m=talk('gift',t+T0);cam(g,540,860,1.05+.03*t,0,()=>{meadow(g,t+T0,{tent:0});
 const pos=[[620,1120],[860,1120],[1100,1120],[740,880],[980,880],[860,640]];pos.forEach(([x,y],i)=>{const u=back(prog(t,.1+i*.08,.3+i*.08));if(u>0)cage(g,x,y,.8*u,t,{faces:2,seed:i*2,label:'FERME'})});
 char(g,330,1760,1.38,{...BER,mouth:m,smile:1,eye:1.3,look:[.3,-.2],brow:.2,hl:[-170,-260],hr2:[260,-540+20*S(t*6)],pointR:1,armsFront:1,tilt:-.04},t);
 K.stars(g,330,1760-1.38*480,230,t,6)})}],
// cages lined up
[s('cage'),(g,t,D,gt)=>{const T0=gt-t;cam(g,lerp(500,580,ease(prog(t,0,1.4))),1000,1.08,0,()=>{meadow(g,t+T0);
 for(let i=0;i<5;i++){const a=w('cage','they')-T0+i*.12,u=prog(t,a,a+.3);if(u>0)cage(g,80+i*230,lerp(800,1300,out(u)),.7,t,{faces:1,seed:i,label:'FERME'});puff(g,80+i*230,1300,prog(t,a+.3,a+.9),6,40,'#d9f0b0',i)}
 char(g,120,1760,.95,{...BER,look:[.6,-.4],smile:1,eye:1.2,hl:[-100,-200],hr2:[200,-420],pointR:1,armsFront:1},t);
 nap(g,960,1760,.95,{look:[-.4,-.4],eye:.85,smile:.6,hl:[-140,-290],hr2:[130,-180],armsFront:1,heldL:g=>musket(g,0,0,.9,-1.3)},t)})}],
// doors open
[w('cage','opened')-.12,(g,t,D,gt)=>{const T0=gt-t;const a=w('cage','opened')-T0;cam(g,540,960,1.1+.02*t,0,()=>{meadow(g,t+T0,{tent:0});
  for(let i=0;i<3;i++){const op=out(prog(t,a+i*.1,a+i*.1+.4));cage(g,200+i*340,1300,1.05,t,{faces:op>.5?1:2,seed:i*3,open:op,label:'FERME'});if(op>.3)puff(g,200+i*340,1300,prog(t,a+i*.1+.15,a+i*.1+.8),6,28,'#f1e6c8',i+2)}
 char(g,920,1800,.95,{...HUNT(0),eye:1.1,look:[-.6,.1],brow:-.6,lean:-.12,hl:[-260,-300],hr2:[-200,-310],armsFront:1},t)})}],
// didn't run away
[s('run'),(g,t,D,gt)=>{const T0=gt-t;const a=w('run','run')-T0;cam(g,560,1000,1.14+.02*t,0,()=>{meadow(g,t+T0);
 for(let i=0;i<3;i++)cage(g,560+i*230,1100,.55,t,{open:1,label:'FERME'});
 for(let i=0;i<6;i++){const x=470+(i%3)*190+(i>2?95:0),y=1240+(i>2?110:0);bun(g,x,y,.68,t,{i,seed:i,flip:t>a,look:t>a?[.9,0]:[.2,.5],eye:t>a?1.3:1,pupil:t>a?12:9,tilt:t<a?S(t*4+i)*.08:0})}
 nap(g,170,1680,1.0,{look:[.8,.2],brow:t>a?.6:-.5,eye:t>a?1.3:.8,hl:[90,-330],hr2:[180,-300],armsFront:1,heldL:g=>musket(g,0,0,.9,-.05)},t)});
 if(t<a)text(g,'?',640,620,170,{c:'#FFD93D',st:26,a:prog(t,.2,.4)})}],
// they ran at Napoleon
[s('at'),(g,t,D,T0)=>cam(g,540,1000,1.1+.05*t,0,()=>{meadow(g,t+T0);
 for(let i=0;i<16;i++){const r=i%4,x=lerp(1350+(i>>2)*120,470+r*40+(i>>2)*120,out(prog(t,0,1.5)))+S(i)*30,y=1180+r*90;bun(g,x,y,.5+r*.08,t,{i,seed:i,hop:15,flip:1,open:.7,look:[.8,0],high:50});}
 for(let i=0;i<4;i++){const p=(t*1.5+i/4)%1;g.save();g.globalAlpha*=1-p;E(g,'#e8f0c8',900+p*300,1260+i*40-p*60,60,40,6);g.restore()}
 musket(g,330,1730,.9,.15);nap(g,200,1700,1.1,{look:[.9,0],eye:1.4,pupil:7,brow:1,mouth:.5,sweat:1,lean:-.08,hl:[-220,-470],hr2:[200,-480],armsFront:1},t)},6,t)],
// everyone laughed
[s('laugh'),(g,t,D,gt)=>{const T0=gt-t;const a=w('laugh','everyone')-T0;cam(g,540,1000,1.12+.02*t,0,()=>{meadow(g,t+T0);
 for(let i=0;i<2;i++){const x=i?900:180,lp=t>a;char(g,x,1660,.95,{...(i?BER:HUNT(2)),eye:lp?.1:1,mouth:lp?.6+.3*Math.abs(S(t*14+i)):0,smile:1,look:[i?-.5:.5,0],lean:lp?(i?.1:-.1)+S(t*14)*.03:0,hl:[-60,-150],hr2:[60,-150],armsFront:1},t)}
 nap(g,540,1720,1.12,{eye:t>a?.15:1,mouth:t>a?.5+.3*Math.abs(S(t*12)):0,smile:1,look:[0,.3],hl:[-140,-170],hr2:[140,-170],armsFront:1},t);
 for(let i=0;i<4;i++)bun(g,360+i*110+(i>1?60:0),1730+(i%2)*20,.42,t,{i:i+1,seed:i,flip:i>1,look:[.3,-.6],tilt:-.2,eye:1.1})});
 for(let i=0;i<4;i++)haha(g,[160,900,330,780][i],[600,560,440,420][i],prog(t,a+i*.15,a+i*.15+.2),[-.2,.2,-.1,.1][i])}],
// climbing up his legs
[s('legs'),(g,t,D,gt)=>{const T0=gt-t;const a=w('legs','climbing')-T0-.15;cam(g,540,1010,1.0+.03*t,0,()=>{meadow(g,t+T0,{tent:0});
 const wor=prog(t,a,a+.6);nap(g,540,1840,1.5,{eye:lerp(.2,1.35,wor),mouth:wor<.3?.5:0,smile:1-wor*2,brow:wor,look:[0,.7*wor],pupil:7,sweat:wor>.7,hl:[-230,-210],hr2:[230,-210],armsFront:1},t);
 for(let i=0;i<7;i++){const st=a+(i%4)*.18,p=prog(t,st,st+1.3),x=540+(i%2?1:-1)*(60+(i>>1)*28),y=lerp(1860,1600-(i>>1)*45,ease(p)),k=.4;if(t>st-.4)bun(g,x+S(t*12+i)*6,y,k,t,{i,seed:i,rot:(i%2?1:-1)*.2-1.45*(i%2?-1:1)*0-1.4,flip:0,noShadow:1,look:[.9,0],paws:.6})}})}],
// Do something! They're in my coat!
[s('help'),(g,t,D,gt)=>{const T0=gt-t;const a=w('help',"they're")-T0-.05,m=talk('help',t+T0);cam(g,540,860,1.0,0,()=>{g.fillStyle='#e0473f';g.fillRect(-700,-700,2500,3200);rays(g,'#f06a4a',540,900,t,22);
 nap(g,540,2060,2.1,{eye:1.4,pupil:7,brow:1,mouth:.3+m,sweat:1,look:[S(t*6)*.5,0],tilt:S(t*9)*.05,hl:[-300,-560+40*S(t*15)],hr2:t>a?[40,-250]:[300,-560-40*S(t*15)],armsFront:1},t);
 bun(g,560,2060-2.1*425-210,.55,t,{i:1,seed:2,look:[.4,.6],open:.3,tilt:-.1});
 if(t>a)for(let i=0;i<3;i++){const u=back(prog(t,a+i*.12,a+i*.12+.25));if(u>0)at(g,[250,840,880][i],[1420,1420,1180][i],u,0,()=>bun(g,0,0,.55,t,{i:i+2,seed:i+4,flip:i==0,noShadow:1,look:[.2,-.3],paws:1,open:.4}))}},t>a?10:4,t)}],
// flank: the war table
[s('flank'),(g,t,D,gt)=>{const T0=gt-t;const sp=w('flank','split')-T0,cm=w('flank','came')-T0,p1=ease(prog(t,sp,sp+.6)),p2=ease(prog(t,cm,cm+1.0));cam(g,540,860,1.02+.02*t,0,()=>{g.fillStyle='#3d6b3a';g.fillRect(-700,-700,2500,3200);
 box(g,'#6b3a22',20,340,1040,1060,30,12);P(g,'#e9d3a0',()=>g.roundRect(60,380,960,980,16),8);g.strokeStyle='rgba(120,80,40,.25)';g.lineWidth=4;for(let i=1;i<8;i++){g.beginPath();g.moveTo(60+i*120,380);g.lineTo(60+i*120,1360);g.stroke();g.beginPath();g.moveTo(60,380+i*122);g.lineTo(1020,380+i*122);g.stroke()}
 for(let i=0;i<5;i++)at(g,[150,920,180,950,600][i],[480,470,1290,1270,1300][i],1,0,()=>{for(const q of[-1,1])E(g,'#5a8a4a',q*24,0,30,34,5)});
 const nx=300,ny=870;at(g,nx,ny,1,0,()=>{box(g,'#2d5aa6',-70,-70,140,140,16,10);text(g,'N',0,4,84,{c:'#fff',st:0});at(g,0,-70,.4,0,()=>bicorne()(g))});
 for(let gi=0;gi<2;gi++){const q=gi?1:-1;
  if(p2>0){g.strokeStyle='#c8283e';g.lineWidth=26;g.lineCap='round';g.beginPath();const sx=760,sy=870+q*230;g.moveTo(sx,sy);const ex=lerp(sx,nx+20,p2),ey=lerp(sy,ny+q*150,p2);g.quadraticCurveTo(lerp(sx,520,p2),lerp(sy,ny+q*360,p2),ex,ey);g.stroke()}
  for(let j=0;j<4;j++){const bx=820+(j%2)*70,by=870+(j>>1)*60-30,ox=bx,oy=by+q*230*p1;let x=ox,y=oy;if(p2>0){const pa=clamp(p2*1.1-j*.04);x=lerp(ox,nx+70+j*30,pa)-S(pa*Math.PI)*120;y=lerp(oy,ny+q*(140+j*20),pa)+q*S(pa*Math.PI)*170}
   if(gi==1||p1>0||j<2)bun(g,x,y+34,.38,t,{i:j+gi,seed:j*2+gi,flip:1,noShadow:1,look:[.8,0],brow:-.8,hop:p2>0&&p2<1?16:0,high:30})}}
 bun(g,880,1440,.9,t,{i:0,seed:7,hat:'bicorne',flip:1,look:[.6,-.2],eye:.75,brow:-.4,paws:.5,held:g=>{g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(110,-110);g.lineTo(320,-420);g.stroke();g.strokeStyle='#c9a227';g.lineWidth=6;g.stroke()}})});
 poster(g,'A CLASSIC','PINCER MOVE','#FFD93D',prog(t,cm+.5,cm+.7),230,96)}],
// the most feared man in Europe (portrait)
[s('flee'),(g,t,D,gt)=>{const T0=gt-t;cam(g,540,860,1.0+.05*t,0,()=>{velvet(g,t);
 box(g,'#c9a227',140,330,800,1060,20,14);box(g,'#e9c25a',170,360,740,1000,10,8);g.save();g.beginPath();g.rect(200,390,680,940);g.clip();g.fillStyle=grad(g,390,1330,'#3a4a6a','#1a2238');g.fillRect(200,390,680,940);glow(g,540,700,400,'rgba(255,220,150,.4)');
 nap(g,540,1720,1.55,{eye:.8,look:[-.3,-.2],brow:-.6,smile:.2,tilt:-.06,hl:[-150,-150],hr2:[20,-250],armsFront:1},t);
 bun(g,520,1720-1.55*425-190,.55,t,{i:0,seed:5,look:[.5,.5],eye:.8});g.restore();
 box(g,'#c9a227',300,1240,480,80,10,8);text(g,'NAPOLEON',540,1282,46,{c:'#5a3016',st:0})});
 poster(g,'THE MOST FEARED','MAN IN EUROPE','#FFD93D',prog(t,.05,.25),200,90)}],
// ran for his carriage
[w('flee','ran')-.05,(g,t,D,gt)=>{const T0=gt-t;const u=prog(t,0,1.15),dv=prog(t,1.1,1.3),sl=prog(t,1.3,1.4);cam(g,540,860,1.04,0,()=>{meadow(g,t+T0,{tent:0});
 coach(g,330,1330,.95,t,{door:1-sl,shake:sl>0&&t<2,inside:dv>0&&sl<1?g=>{}:null});
 if(dv<1)nap(g,lerp(1000,400,u),lerp(1640,1250,dv)-(dv>0?S(dv*Math.PI)*160:0),lerp(1.05,.7,dv),{flip:1,walk:24,lean:-.2-dv*.8,eye:1.4,pupil:7,brow:1,mouth:.8,sweat:1,look:[.9,0],hl:[-220,-470+60*S(t*24)],hr2:[200,-470-60*S(t*24)],armsFront:1},t);
 if(sl>0)for(let i=0;i<4;i++)at(g,330,1330-430,1,0,()=>text(g,'!',(i-1.5)*60,-120-i%2*30,90,{c:'#ffd93d',st:18,a:sl}));
 for(let i=0;i<10;i++){const x=lerp(1500,560,prog(t,.1,1.6))+i*110,y=1420+(i%3)*80;bun(g,x,y,.55,t,{i,seed:i,hop:16,flip:1,open:.6,look:[.8,0],high:50})}
 if(t>1.4)for(let i=0;i<3;i++){const p=prog(t,1.4+i*.15,1.6+i*.15);if(p>0)bun(g,330+(i-1)*120,1330-470,.38*back(p),t,{i:i+2,seed:i,flip:i!=1,noShadow:1,look:[0,.6]})}},sl>0?8:2,t)}],
// the mistake: Berthier's receipt
[s('why'),(g,t,D,gt)=>{const T0=gt-t;const u=out(prog(t,.15,.6));cam(g,540,860,1.08+.03*t,0,()=>{g.fillStyle='#5a3f6b';g.fillRect(-700,-700,2500,3200);rays(g,'#664a7a',540,900,t,22);
 char(g,380,1780,1.4,{...BER,eye:1.2,pupil:7,brow:1,smile:-0.3,sweat:1,look:[.7,.4],tilt:.08,hl:[-140,-200],hr2:[230,-360],armsFront:1},t);
 at(g,780,lerp(1400,640,u),1,.06,()=>{P(g,'#fffdf4',()=>{g.moveTo(-170,0);g.lineTo(170,0);g.lineTo(170,540*u);for(let i=0;i<9;i++)g.lineTo(170-i*42-21,540*u+(i%2?-16:0));g.lineTo(-170,540*u)},9);text(g,'RECEIPT',0,60,52,{c:INK,st:0});g.fillStyle='#b8a88a';for(let i=0;i<3;i++)g.fillRect(-130,120+i*44,i==2?120:260,12);text(g,'RABBITS',-20,290,44,{c:'#c8283e',st:0});text(g,'from: FARM',-20,350,38,{c:'#5a3016',st:0,f:'PopS'});g.strokeStyle='#c8283e';g.lineWidth=10;g.beginPath();g.ellipse(-20,350,150,40,0,0,TAU);g.stroke()})});
 poster(g,'THE MISTAKE?',null,'',prog(t,.1,.3),250,110)}],
// tame vs wild
[w('why','tame')-.1,(g,t,D,gt)=>{const T0=gt-t;const wa=w('why','wild')-T0,v=back(prog(t,wa-.1,wa+.2));cam(g,540,860,1.0,0,()=>{
 g.fillStyle='#ffb3c8';g.fillRect(-700,-700,1240,3200);g.fillStyle='#2f5a3a';g.fillRect(540,-700,1300,3200);
 for(let i=0;i<5;i++){E(g,'#e8c060',60+i*110,1280,70,36,7)}
 bun(g,250,1250,1.05,t,{i:0,seed:1,bow:1,eye:.8,smile:1,look:[.6,.3],tilt:S(t*3)*.05,held:g=>{at(g,190,-90,1,.5,()=>{P(g,'#ff8a2a',()=>{g.moveTo(-20,-90);g.lineTo(20,-90);g.lineTo(0,60)},7);for(const a of[-.4,0,.4])P(g,'#4caf50',()=>g.ellipse(S(a)*30,-120,12,34,a,0,TAU),5)})}});
 for(let i=0;i<3;i++)at(g,120+i*150,560+S(t*3+i)*16,.9,0,()=>P(g,'#e8304c',()=>{g.moveTo(0,20);g.bezierCurveTo(-44,-10,-24,-44,0,-20);g.bezierCurveTo(24,-44,44,-10,0,20)},7));
 text(g,'TAME',270,460,100,{c:'#fff',st:22});
 g.save();g.beginPath();g.rect(540,-700,1300,3200);g.clip();
 for(let i=0;i<6;i++)E(g,i%2?'#1f4a2a':'#2a5f36',560+i*100,1120+(i%2)*30,90,120,9);P(g,'#1a1010',()=>g.ellipse(860,1300,140,60,0,0,TAU),9);
 if(v>0){const x=lerp(700,880,out(prog(t,wa-.1,wa+.6)));bun(g,x,1260,1.0*v,t,{i:4,seed:3,hop:18,high:40,look:[-.9,0],eye:1.4,pupil:6,brow:1,ears:-.4});for(let i=0;i<3;i++){const p=(t*2+i/3)%1;g.save();g.globalAlpha*=1-p;E(g,'#8a7a5a',x-120-p*200,1240-i*20,40,30,5);g.restore()}}
 else text(g,'?',810,900,260,{c:'#9fd39a',st:24,a:.8});
 text(g,'WILD',810,460,100,{c:'#fff',st:22,a:v>0?1:.35});g.restore();
 g.strokeStyle=INK;g.lineWidth=14;g.beginPath();g.moveTo(540,-700);g.lineTo(540,2500);g.stroke()})}],
// they thought he was bringing lunch
[s('food'),(g,t,D,gt)=>{const T0=gt-t;const u=back(prog(t,.3,.65));cam(g,540,860,1.04+.03*t,0,()=>{meadow(g,t+T0,{tent:0});
 bun(g,300,1340,1.4,t,{i:3,seed:2,look:[.6,-.8],heart:t>1.6,open:t>1.6?.4:0,tilt:-.15,paws:.4});
 for(let i=0;i<2;i++)at(g,455+i*50,1340-1.4*130+((t*90+i*40)%140),1,0,()=>P(g,'#8fd3ff',()=>{g.moveTo(0,-20);g.quadraticCurveTo(16,6,0,14);g.quadraticCurveTo(-16,6,0,-20)},5));
 if(u>0){for(let i=0;i<3;i++)E(g,'#fff',470+i*70,1000-i*70,16+i*9,16+i*9,7);at(g,620,640,u,0,()=>{think(g,0,0,330,270);g.save();g.beginPath();g.ellipse(0,0,334,274,0,0,TAU);g.clip();g.fillStyle='#d8f2ff';g.fillRect(-340,-280,680,560);
  nap(g,-20,320,.66,{smile:1,eye:.8,look:[.3,0],brow:-.3,hl:[-120,-160],hr2:[160,-360],armsFront:1,vest:vest('#fff','#e9c25a'),heldR:g=>{P(g,'#d0d4da',()=>g.ellipse(40,-24,170,34,0,0,TAU),8);P(g,'#d0d4da',()=>{g.moveTo(-90,-34);g.quadraticCurveTo(40,-200,170,-34)},8);}},t);
  for(let i=0;i<5;i++)at(g,130+i*24,-200-(i%2)*10,.8,-.4+i*.2,()=>{P(g,'#ff8a2a',()=>{g.moveTo(-16,-60);g.lineTo(16,-60);g.lineTo(0,40)},6);P(g,'#4caf50',()=>g.ellipse(0,-76,10,22,0,0,TAU),4)});
  P(g,'#7cc84a',()=>g.ellipse(250,-60,50,40,0,0,TAU),6);g.restore()})}})}],
// Waterloo
[s('end'),(g,t,D,gt)=>{const T0=gt-t;cam(g,540,860,1.04+.02*t,0,()=>{g.fillStyle=grad(g,-300,1200,'#4a4a58','#8a6a5a','#c08a5a');g.fillRect(-700,-700,2500,2000);
 for(let i=0;i<6;i++){const x=((i*260+t*30)%1600)-260;E(g,'rgba(200,190,180,.55)',x,850+(i%3)*60,180,90,0)}
 P(g,'#5f6a3a',()=>g.rect(-700,1100,2500,1500),11);
 at(g,880,1150,.9,0,()=>{for(const q of[-1,1])E(g,'#3a2418',q*80,0,60,60,8);P(g,'#2a2a2e',()=>g.roundRect(-200,-90,320,70,30),9);});
 g.strokeStyle=INK;g.lineWidth=9;g.beginPath();g.moveTo(140,1180);g.lineTo(220,920);g.stroke();P(g,'#c8283e',()=>{g.moveTo(220,920);g.lineTo(300,950);g.lineTo(240,1000)},6);
 E(g,'#c8283e',560,1640,140,46,9);box(g,'#c8283e',420,1520,280,120,0,9);E(g,'#f3e7c8',560,1520,140,46,9);
 nap(g,560,1560,1.15,{sit:1,eye:.6,look:[-.2,.7],brow:.8,tilt:.12,hl:[-120,-120],hr2:[120,-120],armsFront:1,noShadow:1},t);
 g.strokeStyle='rgba(200,220,240,.45)';g.lineWidth=4;for(let i=0;i<40;i++){const r=rng(i),x=r()*1300-100,y=((r()*1900+t*900)%1900)-100;g.beginPath();g.moveTo(x,y);g.lineTo(x-10,y+50);g.stroke()}});
 poster(g,'1815',' WATERLOO ','#FFD93D',prog(t,.8,1.0),260,120)}],
// no rabbits were involved (?)
[w('end','no')-.05,(g,t,D,gt)=>{const T0=gt-t;cam(g,560,880,1.12+.04*t,0,()=>{g.fillStyle=grad(g,-300,1200,'#4a4a58','#8a6a5a','#c08a5a');g.fillRect(-700,-700,2500,2000);
 for(let i=0;i<6;i++){const x=((i*260+(t+2.3)*30)%1600)-260;E(g,'rgba(200,190,180,.55)',x,850+(i%3)*60,180,90,0)}P(g,'#5f6a3a',()=>g.rect(-700,1100,2500,1500),11);
 
 E(g,'#c8283e',330,1640,140,46,9);box(g,'#c8283e',190,1520,280,120,0,9);E(g,'#f3e7c8',330,1520,140,46,9);
 nap(g,330,1560,1.15,{sit:1,eye:t>.9?1.35:.6,pupil:t>.9?7:10,look:t>.9?[.9,0]:[-.2,.7],brow:.8,tilt:.12,hl:[-120,-120],hr2:[120,-120],armsFront:1,noShadow:1},t);
 for(let i=0;i<4;i++){const q=prog(t,i*.25,i*.25+1.3),st=q>=1,x=lerp(1250,620+i*150,out(q));bun(g,x,1330-i*28,.72-i*.05,t,{i:i==0?0:1,seed:i,redcoat:1,hat:'shako',flip:1,hop:st?0:9,high:16,look:st&&i==0?[-.2,.3]:[.8,0],eye:st&&i==0?.75:1,brow:st&&i==0?-.4:null,held:g=>musket(g,20,-150,.5,-1.2)})}g.strokeStyle='rgba(200,220,240,.45)';g.lineWidth=4;for(let i=0;i<40;i++){const r=rng(i),x=r()*1300-100,y=((r()*1900+t*900)%1900)-100;g.beginPath();g.moveTo(x,y);g.lineTo(x-10,y+50);g.stroke()}})}],
];
K.run(shots,{head:['NAPOLEON VS','RABBITS',118],until:'src',events:[[0,'boom',.6],[.3,'pop',.5],[.5,'pop',.5],[.7,'pop',.5],[.9,'pop',.5],[1.1,'pop',.5],[w('hook','then')-.05,'whoosh'],[w('hook','then')+.2,'slam',.5],
 [s('src'),'whoosh'],[s('when')+.15,'ding',.7],[w('when','won')-.05,'pop'],[w('when','won')+.15,'choir',.8],[w('when','so')-.05,'whoosh'],[w('when','rabbit')-.15,'pop'],
 ...[0,1,2,3,4,5].map(i=>[s('gift')+.1+i*.08,'pop',.5]),[s('cage'),'whoosh'],...[0,1,2,3,4].map(i=>[w('cage','they')+.25+i*.12,'tick',2]),[w('cage','opened')-.12,'creak',.8],
 [e('cage')+.05,'cricket'],[w('run','run')-.02,'pop',.4],[s('at')-.05,'rumble',.7],[s('laugh'),'whoosh',.5],[w('legs','climbing')-.3,'riser',.6],[s('help')-.05,'slam',.6],[w('help',"they're")-.05,'pop'],[w('help',"they're")+.1,'pop'],
 [s('flank'),'whoosh'],[w('flank','split'),'tick',2],[w('flank','came'),'riser',.5],[e('flank')-.1,'ding',.6],[s('flee'),'choir',.7],[w('flee','ran')-.05,'whoosh'],[w('flee','ran')+1.33,'slam',.8],
 [s('why'),'down'],[w('why','tame')-.1,'pop',.6],[w('why','wild')-.12,'whoosh'],[s('food')+.3,'pop'],[s('end'),'rumble',.5],[w('end','no')-.05,'tick',1.5],...[0,1,2,3,4,5,6].map(i=>[w('end','no')+i*.3,'tick',.9])]});
