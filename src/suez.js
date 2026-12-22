const L=require('./lib'),T=require('./toon'),K=require('./kit')('suez'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,cam,char,grad,glow,puff,flame,rng}=T,{s,e,w,talk,rays}=K;
// ---------- cast
const tophat=g=>{box(g,'#1c1a24',-62,-250,124,150,10,8);box(g,'#1c1a24',-100,-112,200,26,12,8);box(g,'#8a2a3a',-62,-136,124,22,0,0)};
const fez=g=>{P(g,'#b3202c',()=>{g.moveTo(-70,-70);g.lineTo(-56,-196);g.lineTo(56,-196);g.lineTo(70,-70);g.quadraticCurveTo(0,-56,-70,-70)},8);g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(0,-196);g.quadraticCurveTo(58,-190,64,-120);g.stroke();E(g,'#1c1a24',64,-112,12,18,5)};
const bowler=g=>{P(g,'#3a2a20',()=>{g.moveTo(-74,-70);g.quadraticCurveTo(-80,-190,0,-192);g.quadraticCurveTo(80,-190,74,-70)},8);box(g,'#3a2a20',-112,-86,224,26,13,8)};
const BART={robe:'#2b2f45',trim:'#c9a55a',sleeve:'#2b2f45',skin:'#f0b48c',hair:'#3a2418',beard:'#3a2418',hatFn:tophat,seed:4,vest:g=>{P(g,'#f4efe2',()=>{g.moveTo(-40,-340);g.lineTo(0,-200);g.lineTo(40,-340)},6);P(g,'#8a2a3a',()=>{g.moveTo(-22,-330);g.lineTo(0,-300);g.lineTo(22,-330)},5)}};
const KHED={robe:'#1f2a44',trim:'#e0b050',sleeve:'#1f2a44',skin:'#d99a6c',beard:'#3a2a20',hatFn:fez,seed:9,pall:0,vest:g=>{g.fillStyle='#e0b050';for(let i=0;i<4;i++){g.beginPath();g.arc(0,-300+i*55,9,0,TAU);g.fill()}}};
const YORK={robe:'#5a4636',trim:'#a3273f',sleeve:'#5a4636',skin:'#f2b98b',hatFn:g=>{bowler(g);K.stache(g,'#6b3a20')},seed:6};
// ---------- props
// the torch lady, origin at her feet, ~1180 tall at k=1. o.lib = Liberty version
function lady(g,x,y,k,t,o={}){const c=o.c||'#c97a42',d=o.d||'#9a5228',lit=o.lit??1,arm=o.arm??0;at(g,x,y,k,0,()=>{
 const robe=()=>{g.moveTo(-86,-770);g.quadraticCurveTo(-160,-400,-190,0);g.quadraticCurveTo(0,26,190,0);g.quadraticCurveTo(160,-400,86,-770);g.quadraticCurveTo(0,-800,-86,-770)};
 P(g,c,robe,12);T.shade(g,robe,()=>{g.fillStyle=d;g.globalAlpha=.55;g.beginPath();g.moveTo(40,-800);g.quadraticCurveTo(90,-380,60,30);g.lineTo(260,30);g.lineTo(260,-800);g.fill();g.globalAlpha=1;g.strokeStyle=d;g.lineWidth=9;for(const q of[-110,-40,30,100]){g.beginPath();g.moveTo(q*.4,-700);g.quadraticCurveTo(q*.9,-300,q*1.25,0);g.stroke()}});
 if(o.lib){at(g,-110,-440,1,-.15,()=>{box(g,c,-60,-120,120,180,10,10);g.strokeStyle=d;g.lineWidth=6;g.strokeRect(-40,-90,80,120)})}
 else{g.strokeStyle=INK;g.lineWidth=58;g.lineCap='round';g.beginPath();g.moveTo(-80,-740);g.quadraticCurveTo(-140,-560,-60,-470);g.stroke();g.strokeStyle=c;g.lineWidth=36;g.stroke();E(g,c,-56,-466,30,30,9)}
 // raised arm with the light
 const wob=arm*S(t*22)*14,hx=120+wob*.3,hy=-1090+wob;g.strokeStyle=INK;g.lineWidth=60;g.lineCap='round';g.beginPath();g.moveTo(70,-750);g.quadraticCurveTo(150,-900,hx,hy);g.stroke();g.strokeStyle=c;g.lineWidth=38;g.stroke();
 at(g,hx,hy,1,0,()=>{if(o.lib){box(g,c,-26,-30,52,130,10,9);P(g,'#e0b050',()=>{g.moveTo(-50,-30);g.lineTo(50,-30);g.lineTo(34,-70);g.lineTo(-34,-70)},9)}else{P(g,c,()=>{g.moveTo(-70,-40);g.quadraticCurveTo(0,40,70,-40)},9);box(g,c,-14,-10,28,40,6,7)}E(g,c,0,8,30,26,9);if(lit>0)flame(g,0,o.lib?-64:-40,1.3*lit,t,5)});
 at(g,0,-890,1.02,0,()=>{T.head(g,{skin:c,nose:d,eye:o.eye??.75,look:o.look||[0,0],brow:o.brow??.2,smile:o.smile??.5,mouth:o.mouth||0,sweat:o.sweat,seed:2,pupil:9,hat:o.lib?null:'hood',hoodc:d,hatFn:o.lib?g=>{for(let i=0;i<7;i++){const a=-Math.PI*.95+i/6*Math.PI*.9;at(g,Math.cos(a)*88,-50+S(a)*96,1,a+Math.PI/2,()=>P(g,c,()=>{g.moveTo(-16,0);g.lineTo(0,-90);g.lineTo(16,0)},8))}box(g,c,-96,-90,192,40,14,8)}:null},t)});
 if(o.tag)at(g,-40,-560,1,-.06,()=>{box(g,'#fff',-150,-70,300,140,14,8);box(g,'#d8304c',-150,-70,300,52,14,0);text(g,'HELLO, MY NAME IS',0,-44,26,{c:'#fff',st:0});text(g,'NOT THE',0,8,36,{c:INK,st:0,f:'PopS'});text(g,'EGYPT ONE',0,46,36,{c:INK,st:0,f:'PopS'})})})}
function pedestal(g,x,y,k,c='#d9c29a'){at(g,x,y,k,0,()=>{box(g,c,-170,0,340,60,6,10);box(g,c,-140,60,280,220,6,10);box(g,c,-200,280,400,60,6,10);g.fillStyle='rgba(60,30,10,.18)';g.fillRect(40,64,96,212)})}
function pyramid(g,x,y,k,c='#e8c27a',face){at(g,x,y,k,0,()=>{P(g,c,()=>{g.moveTo(-300,0);g.lineTo(0,-300);g.lineTo(300,0)},10);P(g,'rgba(120,70,30,.28)',()=>{g.moveTo(0,-300);g.lineTo(300,0);g.lineTo(60,0)},0);g.strokeStyle='rgba(120,70,30,.4)';g.lineWidth=5;for(let i=1;i<5;i++){const yy=-i*60;g.beginPath();g.moveTo(-300+i*60,yy);g.lineTo(300-i*60,yy);g.stroke()}
 if(face){const f=face;for(const q of[-1,1]){E(g,'#fff',q*40,-110,24,f.eye??20,7);g.fillStyle=INK;g.beginPath();g.arc(q*40+(f.look||0)*10,-108,8,0,TAU);g.fill();g.strokeStyle=INK;g.lineWidth=10;g.beginPath();g.moveTo(q*64,-148+(f.brow||0));g.lineTo(q*18,-140-(f.brow||0));g.stroke()}g.strokeStyle=INK;g.lineWidth=9;g.beginPath();g.moveTo(-34,-40);g.quadraticCurveTo(0,-62,34,-40);g.stroke()}})}
function sand(g,t,c0='#ffb36b',c1='#ffe0a8'){g.fillStyle=grad(g,-300,1100,'#4aa0d8',c1,c0);g.fillRect(-600,-600,2400,3000);E(g,'#fff4c8',840,330,80,80,0);glow(g,840,330,420,'rgba(255,230,150,.6)');K.clouds(g,t,4,120)}
function dunes(g,y=1120,c='#e8be78'){P(g,c,()=>{g.moveTo(-600,y);g.quadraticCurveTo(0,y-60,540,y);g.quadraticCurveTo(1100,y+50,1700,y-30);g.lineTo(1700,2100);g.lineTo(-600,2100)},10)}
function sea(g,t,y=1060,c='#3d8fc6'){g.fillStyle=c;g.fillRect(-600,y,2400,1200);g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=7;for(let r=0;r<6;r++){g.beginPath();for(let x=-600;x<1700;x+=40)g.lineTo(x-((t*60*(1+r*.3))%80),y+30+r*70+S(x*.02+t*3+r)*8);g.stroke()}}
function altBg(g,t){g.fillStyle=grad(g,-300,1150,'#2a0f5c','#8d3fd1','#ffb36b');g.fillRect(-600,-600,2400,3000);T.stars(g,t,40,500);E(g,'#ffe0a8',860,300,70,70,0);glow(g,860,300,400,'rgba(255,170,120,.55)')}
function steamer(g,x,y,k,t,c='#2f3a5a',flag='#d8304c'){at(g,x,y+S(t*3+x*.01)*5,k,S(t*2+x)*.015,()=>{P(g,c,()=>{g.moveTo(-260,-80);g.lineTo(280,-80);g.lineTo(230,20);g.lineTo(-220,20)},9);box(g,'#f4efe2',-150,-160,280,80,6,8);for(let i=0;i<4;i++)E(g,'#3d8fc6',-110+i*64,-120,14,14,5);box(g,'#c9a55a',30,-280,52,130,6,8);box(g,INK,30,-292,52,22,4,0);
 g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(-190,-80);g.lineTo(-190,-300);g.stroke();P(g,flag,()=>{g.moveTo(-190,-300);g.lineTo(-110,-280+S(t*8)*6);g.lineTo(-190,-258)},6);
 for(let i=0;i<4;i++){const a=(t*1.2+i/4)%1;g.globalAlpha=(1-a)*.85;E(g,'#ecebf2',56-a*160,-300-a*140,18+a*44,16+a*36,0);g.globalAlpha=1}})}
function lighthouse(g,x,y,k,t,on=1){at(g,x,y,k,0,()=>{P(g,'#ece6dc',()=>{g.moveTo(-70,0);g.lineTo(-46,-620);g.lineTo(46,-620);g.lineTo(70,0)},10);g.strokeStyle='rgba(60,40,30,.25)';g.lineWidth=6;for(let i=1;i<6;i++){g.beginPath();g.moveTo(-70+i*4,-i*100);g.lineTo(70-i*4,-i*100);g.stroke()}box(g,'#5a5a62',-70,-650,140,36,6,8);box(g,'#ffe9a0',-44,-740,88,92,8,8);P(g,'#5a5a62',()=>{g.moveTo(-60,-740);g.lineTo(0,-800);g.lineTo(60,-740)},8);if(on)glow(g,0,-694,180,'rgba(255,230,140,.6)')})}
function clayModel(g,x,y,k,t){at(g,x,y,k,0,()=>{box(g,'#6b4226',-120,0,240,40,6,8);lady(g,0,0,.3,t,{c:'#c98f62',d:'#a06a44',lit:0,eye:1,smile:1})})}
function bill(g,x,y,k,len){at(g,x,y,k,0,()=>{box(g,'#f4efe2',-110,0,220,len,6,8);g.fillStyle='rgba(27,16,20,.45)';for(let i=0;i*44+60<len-60;i++)g.fillRect(-80,40+i*44,i%3==2?100:160,12);if(len>200){text(g,'TOTAL:',-20,len-56,30,{c:INK,st:0});text(g,'$$$$$',40,len-20,34,{c:'#d8304c',st:0})}E(g,'#e8dcc0',0,len,120,18,7)})}
function cbox(g,x,y,c){box(g,c,x,y,120,60,4,6);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=4;for(let i=1;i<6;i++){g.beginPath();g.moveTo(x+i*20,y+6);g.lineTo(x+i*20,y+54);g.stroke()}}
function rooster(g,x,y,k,t,crow=0){at(g,x,y,k,0,()=>{const c='#c97a42',d='#9a5228';
 for(let i=0;i<5;i++)at(g,-140,-300,1,-.9+i*.32+S(t*2)*.03,()=>P(g,i%2?d:c,()=>g.ellipse(-120,0,140,40,0,0,TAU),9));
 for(const q of[-40,40]){g.strokeStyle=INK;g.lineWidth=30;g.beginPath();g.moveTo(q,-120);g.lineTo(q,0);g.stroke();g.strokeStyle='#e0b050';g.lineWidth=14;g.stroke();P(g,'#e0b050',()=>{g.moveTo(q-50,0);g.lineTo(q+60,0);g.lineTo(q+5,-20)},6)}
 P(g,c,()=>g.ellipse(0,-280,200,170,-.15,0,TAU),11);P(g,d,()=>g.ellipse(-30,-280,110,80,-.3,0,TAU),8);
 at(g,140,-470,1,-crow*.35,()=>{P(g,c,()=>{g.moveTo(-70,80);g.quadraticCurveTo(-90,-60,0,-90);g.quadraticCurveTo(90,-60,70,80)},10);for(let i=0;i<3;i++)E(g,'#d8304c',-36+i*34,-96-(i%2)*18,24,34,7);P(g,'#e0b050',()=>{g.moveTo(60,-40);g.lineTo(140,-20-crow*30);g.lineTo(60,-10)},7);if(crow>.3)P(g,'#e0b050',()=>{g.moveTo(60,-8);g.lineTo(130,20+crow*20);g.lineTo(60,10)},7);P(g,'#d8304c',()=>{g.moveTo(50,0);g.quadraticCurveTo(80,60,40,70);g.quadraticCurveTo(20,30,30,0)},6);E(g,'#fff',10,-40,22,24,6);g.fillStyle=INK;g.beginPath();g.arc(16,-38,9,0,TAU);g.fill()})})}
function skyline(g,y,c='#6a6a7a'){const r=rng(5);for(let i=0;i<14;i++){const x=-300+i*130+r()*30,h=120+r()*260;box(g,c,x,y-h,110,h,4,7);g.fillStyle='rgba(255,230,140,.5)';for(let j=0;j<h/60-1;j++)g.fillRect(x+20,y-h+20+j*60,20,24),g.fillRect(x+66,y-h+20+j*60,20,24)}}
// ---------- shots
const shots=[
// hook: the familiar statue... then her Egyptian older sister
[0,(g,lt,du,t)=>cam(g,540,845,1.05-.05*prog(lt,0,3),0,()=>{g.fillStyle=grad(g,-300,1100,'#5fa8d8','#cfe8f2');g.fillRect(-600,-600,2400,3000);K.clouds(g,t,4,140);skyline(g,1150,'#8a93a8');sea(g,t,1150,'#3a78a8');pedestal(g,540,1170,.8,'#cbbd9c');lady(g,540,1170,.6,t,{c:'#7fb8a0',d:'#4f8f78',lib:1,eye:.6,smile:.6})})],
[w('hook','Egypt'),(g,lt,du,t)=>cam(g,540,845,1.1-.06*prog(lt,0,2),0,()=>{sand(g,t);pyramid(g,900,1120,.9);pyramid(g,1180,1120,.6);dunes(g,1120);pedestal(g,400,1170,.8,'#e8d2a0');lady(g,400,1170,.6,t,{eye:.9,smile:.8});
 at(g,840,1330,1,0,()=>{E(g,'#c9934e',0,-260,130,80,9);g.strokeStyle=INK;g.lineWidth=30;g.lineCap='round';g.beginPath();g.moveTo(90,-290);g.quadraticCurveTo(140,-420,110,-460);g.stroke();g.strokeStyle='#c9934e';g.lineWidth=16;g.stroke();E(g,'#c9934e',120,-470,48,32,8);E(g,'#fff',114,-484,14,16,5);g.fillStyle=INK;g.beginPath();g.arc(110,-490,6,0,TAU);g.fill();P(g,'#b8803c',()=>g.ellipse(-20,-360,50,44,0,0,TAU),8);for(const q of[-90,-40,50,100]){g.strokeStyle=INK;g.lineWidth=22;g.beginPath();g.moveTo(q,-200);g.lineTo(q,0);g.stroke();g.strokeStyle='#c9934e';g.lineWidth=10;g.stroke()}});
 const q=back(prog(lt,.2,.5));if(q>0)at(g,950,760,q,0,()=>text(g,'?!',0,0,110,{c:R.GOLD,st:22}))})],
// bart: tiny sculptor vs giant ancient statues
[s('bart'),(g,lt,du,t)=>cam(g,540,860-30*prog(lt,0,du),1,0,()=>{sand(g,t);dunes(g,1240,'#e0b46c');
 for(const q of[-1,1])at(g,540+q*250,1240,1,0,()=>{box(g,'#d6aa6a',-170,-120,340,120,6,10);P(g,'#d6aa6a',()=>{g.moveTo(-150,-120);g.lineTo(-130,-560);g.lineTo(130,-560);g.lineTo(150,-120)},10);P(g,'#c9985a',()=>{g.moveTo(-120,-560);g.lineTo(-150,-760);g.quadraticCurveTo(0,-860,150,-760);g.lineTo(120,-560)},10);g.strokeStyle='rgba(110,60,20,.4)';g.lineWidth=8;for(let i=0;i<6;i++){g.beginPath();g.moveTo(-130,-760+i*28);g.lineTo(-100,-760+i*28);g.moveTo(130,-760+i*28);g.lineTo(100,-760+i*28);g.stroke()}E(g,'#e2b878',0,-690,80,96,9);for(const z of[-1,1]){E(g,'#fff4d8',z*30,-700,14,10,5)}E(g,'#c9985a',0,-660,14,20,5);g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(-26,-626);g.quadraticCurveTo(0,-616,26,-626);g.stroke();box(g,'#c9985a',-26,-596,52,60,8,7)});
 const tp=prog(lt,.6,1.6);char(g,540,1250,.5,{...BART,look:[0,-1],eye:1.3,brow:1,smile:1,hl:[-160,-260],hr2:[170,-300],armsFront:1},t);K.stars(g,540,840,140,t,5);
 g.strokeStyle='#f3d25a';g.lineWidth=12;g.beginPath();g.moveTo(620,1100);g.lineTo(620+tp*150,1100-tp*20);g.stroke()})],
// plan: the drawing board, then the map
[s('plan'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#c9935a','#a66d3c');g.fillRect(-600,-600,2400,3000);box(g,'#7a4a2a',-100,200,520,360,10,9);g.fillStyle='rgba(255,230,160,.25)';g.fillRect(-80,220,480,320);T.floor(g,1200,'#b98454','#9a6a40');
 at(g,640,760,1,-.05,()=>{box(g,'#2f5f8a',-300,-400,600,760,10,10);g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=3;for(let i=-280;i<300;i+=40){g.beginPath();g.moveTo(i,-390);g.lineTo(i,350);g.stroke();g.beginPath();g.moveTo(-290,i);g.lineTo(290,i);g.stroke()}
  g.save();g.globalAlpha=prog(lt,.2,1.2);lady(g,0,300,.55,t,{c:'rgba(0,0,0,0)',d:'#d8eaff',lit:0,eye:1});g.restore();text(g,'PROJET',0,-350,40,{c:'#d8eaff',st:0})});
 char(g,170,1330,.95,{...BART,look:[.9,-.3],eye:1.1,brow:.5,smile:1,hl:[-150,-200],hr2:[220,-430],pointR:1},t)})],
[w('plan','Suez'),(g,lt,du,t)=>{cam(g,540,845,1+.08*prog(lt,0,du),0,()=>{g.fillStyle='#e9d6a8';g.fillRect(-600,-600,2400,3000);
 P(g,'#4aa0d8',()=>{g.moveTo(-600,-600);g.lineTo(1700,-600);g.lineTo(1700,420);g.quadraticCurveTo(900,520,700,470);g.quadraticCurveTo(400,440,-600,560)},10);text(g,'MEDITERRANEAN',540,330,48,{c:'#e9f6ff',st:10,sk:'#2a6a9a'});
 P(g,'#4aa0d8',()=>{g.moveTo(600,1200);g.lineTo(1700,1900);g.lineTo(1700,2200);g.lineTo(400,2200);g.lineTo(560,1400)},10);text(g,'RED SEA',820,1360,48,{c:'#e9f6ff',st:10,sk:'#2a6a9a'});
 const p=ease(prog(lt,.1,1.1));g.strokeStyle=INK;g.lineWidth=30;g.lineCap='round';g.beginPath();g.moveTo(600,480);g.lineTo(lerp(600,620,p),lerp(480,1210,p));g.stroke();g.strokeStyle='#4aa0d8';g.lineWidth=16;g.stroke();
 text(g,'EGYPT',260,900,72,{c:'#a0703a',st:0});text(g,'SUEZ CANAL',840,880,44,{c:INK,st:0,f:'PopS'});
 const b=back(prog(lt,.9,1.3));if(b>0){at(g,600,470,b,0,()=>{glow(g,0,-140,160,'rgba(255,220,120,.8)');lady(g,0,0,.2,t,{eye:1,smile:1})})}});}],
// pitch (bart): ta-da with the clay model
[s('pitch'),(g,lt,du,t)=>cam(g,540,880,1.18,0,()=>{g.fillStyle=grad(g,-300,1200,'#c9935a','#a66d3c');g.fillRect(-600,-600,2400,3000);rays(g,'rgba(255,230,160,.22)',760,760,t*2,22);T.floor(g,1200,'#b98454','#9a6a40');
 box(g,'#6b4226',600,1000,320,200,8,9);clayModel(g,760,1000,1,t);if(lt>.8)glow(g,760,700,200,'rgba(255,220,120,.7)',prog(lt,.8,1.2));
 char(g,330,1380,1.05,{...BART,mouth:talk('pitch',t),eye:1.3,brow:1,hl:[-200,-480],hr2:[230,-420],pointR:1,lean:.05},t);K.stars(g,760,760,200,t,6)})],
// no: the Khedive reads the bill
[s('no'),(g,lt,du,t)=>cam(g,540,860,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#2a5a6a','#1a3a4a');g.fillRect(-600,-600,2400,3000);for(let i=0;i<4;i++){const x=-60+i*330;P(g,'#3e7a86',()=>{g.moveTo(x-90,1180);g.lineTo(x-90,440);g.arc(x,440,90,Math.PI,0);g.lineTo(x+90,1180)},9)}T.floor(g,1180,'#c9a56a','#a8844a');
 T.throne(g,560,1300,.95);const len=lerp(60,560,out(prog(lt,.3,1.5)));
 char(g,560,1330,1,{...KHED,sit:1,look:[-.3,.8],eye:lerp(1,1.45,prog(lt,.9,1.3)),brow:lerp(0,-1,prog(lt,.9,1.3)),sweat:lt>1.1,hl:[-150,-300],hr2:[60,-300],armsFront:1},t);bill(g,500,1000,1,len)})],
// light: plain lighthouse, sad sculptor
[s('light'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{sand(g,t,'#f0a868');sea(g,t,1000);box(g,'#c9b48a',-600,1120,2400,900,0,10);lighthouse(g,700,1130,1.1,t);
 char(g,300,1360,.95,{...BART,look:[.7,-.4],eye:.8,brow:-.4,smile:-.8,hl:[-120,-230],hr2:[150,-260],armsFront:1,heldR:g=>at(g,0,0,1,0,()=>clayModel(g,-20,-10,.45,t))},t);
 at(g,300+S(t*2)*4,875-50,1,0,()=>{P(g,'#fff',()=>g.ellipse(0,0,34,22,0,0,TAU),6);E(g,'#fff',24,-20,16,14,6);P(g,'#f3b92e',()=>{g.moveTo(36,-22);g.lineTo(56,-16);g.lineTo(36,-12)},4);g.fillStyle=INK;g.beginPath();g.arc(26,-24,4,0,TAU);g.fill()})})],
// reroll
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// yes: APPROVED
[s('yes'),(g,lt,du,t)=>{cam(g,540,860,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#3a1a6a','#6a3a8a');g.fillRect(-600,-600,2400,3000);glow(g,540,700,700,'rgba(92,225,230,.25)');T.floor(g,1180,'#5a3a7a','#45285f');
 const st=w('yes','yes'),hit=prog(t,st-.25,st);
 char(g,230,1240,.82,{...KHED,smile:1,eye:1,look:[.6,.4],hl:[-130,-220],hr2:[lerp(330,300,hit),lerp(-600,-330,ease(hit))],armsFront:1,heldR:g=>{box(g,'#6b4226',-16,-90,32,70,8,7);box(g,'#2a9a4a',-50,-24,100,34,6,7)}},t);
 const j=t>st?Math.abs(S((t-st)*9))*90:0;char(g,860,1240-j,.8,{...BART,eye:1.3,brow:1,smile:1,look:[-.6,.4],hl:[-150,-560],hr2:[150,-560],armsFront:1,flip:1},t);if(t>st)K.stars(g,860,700-j,200,t,6);
 box(g,'#6b4226',200,1150,680,60,8,9);box(g,'#4a2e1a',240,1210,600,200,0,9);at(g,540,1090,1,-.04,()=>{box(g,'#f4efe2',-210,-140,420,170,8,8);text(g,'STATUE PLAN',0,-100,34,{c:INK,st:0,f:'PopS'});if(t>st){const b=back(prog(t,st,st+.2));g.save();g.translate(0,-30);g.rotate(-.12);g.scale(b,b);g.strokeStyle='#2a9a4a';g.lineWidth=10;g.strokeRect(-170,-46,340,92);text(g,'APPROVED',0,2,64,{c:'#2a9a4a',st:0});g.restore()}})});R.glitch(g,lt,1);R.chip(g,t)}],
// rise: the copper giant at the canal mouth
[s('rise'),(g,lt,du,t)=>{const up=ease(prog(lt,.1,2.2));cam(g,540,845,1,0,()=>{altBg(g,t);sea(g,t,1080,'#3a6fb8');lighthouse(g,980,1100,.45,t,0);box(g,'#9a8c74',380,1100,440,900,0,10);
 g.save();g.beginPath();g.rect(-600,-600,2400,1700);g.clip();pedestal(g,600,1100-up*190,.65,'#e8d2a0');lady(g,600,1100-up*190,.54,t,{eye:1,smile:1,lit:prog(lt,1.6,2)});g.restore();
 for(const q of[-1,1]){g.strokeStyle='#8a6a4a';g.lineWidth=12;g.beginPath();g.moveTo(600+q*170,1100);g.lineTo(600+q*170,1100-up*560);g.stroke()}
 steamer(g,240,1200,.6,t)});R.year(g,'1875',prog(lt,0,.3));R.glitch(g,lt,2);R.chip(g,t)}],
// ships: every ship sails past her
[s('ships'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);sea(g,t,1000,'#3a6fb8');pedestal(g,250,900,.75,'#e8d2a0');lady(g,250,900,.6,t,{eye:1,look:[.8,.6],smile:1});
 const C=['#2f3a5a','#7a2f3f','#2f5f4a'];for(let i=0;i<3;i++){const x=((t*140+i*520)%1600)-300;steamer(g,x,1150+i*90,.55+i*.12,t,C[i])}
 at(g,920,1330,1,0,()=>{g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(0,0);g.lineTo(0,-200);g.stroke();P(g,'#f4efe2',()=>{g.moveTo(-110,-260);g.lineTo(80,-260);g.lineTo(120,-215);g.lineTo(80,-170);g.lineTo(-110,-170)},8);text(g,'INDIA',-10,-214,46,{c:INK,st:0})})});R.glitch(g,lt,3);R.chip(g,t)}],
// postcard
[s('postcard'),(g,lt,du,t)=>{cam(g,540,845,1,S(lt*2)*.02,()=>{altBg(g,t);const r=rng(7);for(let i=0;i<6;i++)at(g,r()*1100,300+r()*1000,.6,r()-.5,()=>{box(g,'#f4efe2',-200,-130,400,260,8,7);box(g,'#c97a42',-170,-100,200,200,4,0)});
 at(g,540,850,back(prog(lt,0,.35)),-.05,()=>{box(g,'#f4efe2',-420,-300,840,600,10,10);box(g,'#ffb36b',-390,-270,500,540,4,6);g.save();g.beginPath();g.rect(-390,-270,500,540);g.clip();sea(g,t,150,'#3a6fb8');lady(g,-140,180,.36,t,{eye:1,smile:1})
  ;g.restore();text(g,'GREETINGS',270,-180,40,{c:'#a3273f',st:0});text(g,'FROM',270,-130,40,{c:'#a3273f',st:0});text(g,'PORT SAID',270,-74,40,{c:'#a3273f',st:0});box(g,'#d8304c',200,160,140,100,4,6);g.strokeStyle=INK;g.lineWidth=4;for(let i=0;i<3;i++){g.beginPath();g.moveTo(150,10+i*40);g.lineTo(390,10+i*40);g.stroke()}})});R.glitch(g,lt,4);R.chip(g,t)}],
[w('postcard','pyramids'),(g,lt,du,t)=>{cam(g,540,860,1.05,0,()=>{altBg(g,t);dunes(g,1200,'#e0b46c');const sh=S(t*30)*3*prog(lt,.4,.6);
 glow(g,900,620,260,'rgba(255,220,120,.6)');lady(g,900,1180,.6,t,{eye:1,smile:1,look:[-.6,.3]});pyramid(g,470,1240,1.2,'#f0cc84',{look:1,brow:-18,eye:20});pyramid(g,170+sh,1340,.75,'#e8c27a',{look:1,brow:-14,eye:18});
 });R.glitch(g,lt,5);R.chip(g,t)}],
// gift: France still wants to give America a gift
[s('gift'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);sea(g,t,1100,'#3a6fb8');
 at(g,560,1120+S(t*2.5)*6,1,0,()=>{P(g,'#2f3a5a',()=>{g.moveTo(-420,-80);g.lineTo(420,-80);g.lineTo(360,40);g.lineTo(-360,40)},10);
  box(g,'#2f5f8a',-170,-560,340,480,10,10);box(g,'#d8304c',-30,-560,60,480,0,0);box(g,'#d8304c',-170,-360,340,60,0,0);for(const q of[-1,1])P(g,'#d8304c',()=>g.ellipse(q*70,-590,80,46,q*.4,0,TAU),9);
  at(g,0,-320,1,-.08,()=>{box(g,'#fff',-120,-50,240,100,8,7);text(g,'TO: AMERICA',0,0,34,{c:INK,st:0})})});
 char(g,840,1260,.8,{...BART,smile:1,eye:1,look:[-.8,-.2],hl:[-200,-300],hr2:[120,-200],pointL:1,flip:1},t)});R.glitch(g,lt,6);R.chip(g,t)}],
// rooster
[s('rooster'),(g,lt,du,t)=>{const b=back(prog(lt,.05,.6));cam(g,540,845,1,0,()=>{altBg(g,t);skyline(g,1060,'#5a4a7a');sea(g,t,1060,'#3a6fb8');pedestal(g,540,1000,.9,'#cbbd9c');
 g.save();g.beginPath();g.rect(-600,-600,2400,1600);g.clip();at(g,540,1000,1,0,()=>{g.translate(0,(1-b)*700);rooster(g,0,0,1.15,t,prog(lt,1.2,1.5))});g.restore();});R.glitch(g,lt,7);R.chip(g,t)}],
// chicken (yorker)
[s('chicken'),(g,lt,du,t)=>{cam(g,540,860,1.1,0,()=>{altBg(g,t);skyline(g,1060,'#5a4a7a');sea(g,t,1060,'#3a6fb8');const cr=prog(lt,.5,.8)*(1-prog(lt,1.8,2.1));pedestal(g,780,980,.6,'#cbbd9c');rooster(g,780,980,.75,t,cr);
 if(cr>.3)at(g,560,420,back(prog(lt,.5,.8)),.05,()=>{box(g,'#fff',-220,-70,440,140,40,9);P(g,'#fff',()=>{g.moveTo(120,60);g.lineTo(200,150);g.lineTo(170,60)},9);g.fillStyle='#fff';g.fillRect(110,52,70,22);text(g,'COCORICO!',0,4,64,{c:'#2f5f8a',st:0})});
 box(g,'#8a8a92',-600,1240,2400,800,0,10);char(g,300,1420,1.05,{...YORK,mouth:talk('chicken',t),eye:1.3,brow:-1,look:[.8,-.4],hl:[-160,-320],hr2:[200,-470],pointR:1},t)});R.glitch(g,lt,8);R.chip(g,t)}],
// stuck: the giant ship, the tired arm
[s('stuck'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);dunes(g,1060,'#e0b46c');g.fillStyle='#3a6fb8';g.fillRect(-600,1130,2400,110);
 at(g,480,1180,.9,-.22,()=>{P(g,'#2a3a4a',()=>{g.moveTo(-520,-40);g.lineTo(520,-40);g.lineTo(560,40);g.lineTo(-480,40)},10);const C=['#d8304c','#2f5f8a','#2a9a4a','#f3b92e','#7a2f6a'];for(let r=0;r<3;r++)for(let c=0;c<8;c++)cbox(g,-480+c*124,-100-r*62,C[(r*3+c)%5]);box(g,'#f4efe2',380,-300,100,90,6,8)});
 at(g,140,1260,.7,0,()=>{box(g,'#f3b92e',-90,-80,180,80,10,8);for(const q of[-50,50])E(g,INK,q,0,26,26,0);const a=S(t*4)*.3;g.strokeStyle=INK;g.lineWidth=20;g.beginPath();g.moveTo(40,-60);g.lineTo(150,-170+a*30);g.lineTo(220,-60);g.stroke();box(g,'#f3b92e',190,-80,60,40,6,6)});
 const tired=prog(lt,1.2,du);pedestal(g,850,960,.5,'#e8d2a0');lady(g,850,960,.5,t,{eye:lerp(1,.35,tired),brow:-.3*tired,smile:lerp(.6,-.5,tired),arm:tired,sweat:tired>.3});
 const day=1+Math.floor(prog(lt,.4,du-.3)*5.99);at(g,300,520,1,-.04,()=>{box(g,'#f4efe2',-150,-70,300,140,10,9);text(g,'DAY '+day,0,4,78,{c:'#d8304c',st:0})})});R.glitch(g,lt,9);R.chip(g,t)}],
// end: back in our timeline
[s('end'),(g,lt,du,t)=>{cam(g,540,845+20*prog(lt,0,du),1.04-.04*prog(lt,0,du),0,()=>{g.fillStyle=grad(g,-300,1100,'#5fa8d8','#cfe8f2');g.fillRect(-600,-600,2400,3000);K.clouds(g,t,4,140);skyline(g,1150,'#8a93a8');sea(g,t,1150,'#3a78a8');pedestal(g,540,1170,.8,'#cbbd9c');
 lady(g,540,1170,.6,t,{c:'#7fb8a0',d:'#4f8f78',lib:1,eye:.5,smile:.3,look:[.6,0]});
 const b=back(prog(t,w('end','insisted')-.2,w('end','insisted')+.15));if(b>0)at(g,520,860,b,-.08,()=>{box(g,'#fff',-190,-90,380,180,16,8);box(g,'#d8304c',-190,-90,380,64,16,0);text(g,'HELLO, MY NAME IS',0,-58,30,{c:'#fff',st:0});text(g,'NOT THE',0,8,46,{c:INK,st:0});text(g,'EGYPT ONE',0,58,46,{c:INK,st:0})})});R.chip(g,t,false)}],
];
K.run(shots,{head:['FIRST STOP:','EGYPT?',100,R.CY],until:'bart',events:[[0,'whoosh',.5],[w('hook','Egypt'),'pop',.6],[s('bart'),'whoosh',.5],[s('plan'),'whoosh',.4],[w('plan','Suez'),'whoosh',.4],[w('plan','Suez')+.9,'ding',.4],[s('pitch'),'pop',.5],[s('no'),'whoosh',.4],[s('no')+.3,'creak',.5],[s('light'),'down',.5],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[w('yes','yes')-.02,'gavel',.6],[s('rise'),'rumble',.6],[s('ships'),'whoosh',.4],[s('postcard'),'pop',.5],[w('postcard','pyramids'),'whoosh',.4],[s('gift'),'whoosh',.4],[s('rooster')+.3,'boom',.4],[s('chicken')+.5,'pop',.5],[s('stuck'),'whoosh',.4],[s('stuck')+1,'creak',.4],[s('end'),'rewind',.4],[w('end','insisted')-.1,'pop',.5],[e('end')-.2,'ding',.4]]});
