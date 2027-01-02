const L=require('./lib'),T=require('./toon'),K=require('./kit')('voyage'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,cam,char,grad,glow,puff,rng}=T,{s,e,w,talk}=K;
// ---------- cast
const crown=(c='#f3b92e')=>g=>{P(g,c,()=>{g.moveTo(-84,-62);g.lineTo(-96,-150);g.lineTo(-52,-112);g.lineTo(-26,-176);g.lineTo(0,-118);g.lineTo(26,-176);g.lineTo(52,-112);g.lineTo(96,-150);g.lineTo(84,-62);g.quadraticCurveTo(0,-84,-84,-62)},9);for(const x of[-26,26,0])E(g,x?'#d8304c':'#3fb6a8',x,x?-150:-96,9,9,4)};
const turban=(c='#f4efe2',s='#d9cbb0')=>g=>{P(g,c,()=>{g.moveTo(-100,-40);g.quadraticCurveTo(-118,-160,0,-170);g.quadraticCurveTo(118,-160,100,-40);g.quadraticCurveTo(0,-74,-100,-40)},9);g.strokeStyle=s;g.lineWidth=8;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-96,-70-i*30);g.quadraticCurveTo(0,-120-i*26,96,-74-i*32);g.stroke()}E(g,'#3fb6a8',0,-108,12,12,5)};
const sailorCap=g=>{P(g,'#c23b2a',()=>{g.moveTo(-96,-50);g.quadraticCurveTo(-96,-150,0,-152);g.quadraticCurveTo(96,-150,96,-50)},9);box(g,'#f4efe2',-104,-64,208,26,12,7)};
const redcap=g=>{P(g,'#b0242e',()=>{g.moveTo(-98,-44);g.quadraticCurveTo(-90,-150,20,-146);g.quadraticCurveTo(120,-120,98,-44)},9)};
const MK='#5a321e';
const KING={robe:'#f4efe2',trim:'#f3b92e',sleeve:'#f4efe2',skin:'#7a4a2e',nose:MK,hair:'#1a1010',beard:'#2a1a14',seed:3,hatFn:crown()};
const MUSA={robe:'#2f8a5a',trim:'#f3b92e',sleeve:'#2f8a5a',skin:'#6b3f26',nose:MK,hair:'#1a1010',seed:8,hatFn:crown()};
const CAPT={robe:'#c98a3c',trim:'#5a3a1a',sleeve:'#c98a3c',skin:'#8a5a38',nose:MK,hair:'#1a1010',seed:5,hatFn:sailorCap};
const OFF={robe:'#3a5f9a',trim:'#f4efe2',sleeve:'#3a5f9a',skin:'#c98a5c',hair:'#2a1a14',beard:'#2a1a14',seed:6,hatFn:turban()};
const MER={robe:'#a3273f',trim:'#f3b92e',sleeve:'#a3273f',skin:'#c98a5c',hair:'#2a1a14',beard:'#4a3020',seed:11,hatFn:turban('#f3d27a','#c9a24a')};
const COL={robe:'#2f3a5a',trim:'#c9a24a',sleeve:'#2f3a5a',skin:'#f2c39c',hair:'#8a5a34',seed:12,hatFn:redcap};
const SCH=i=>({robe:['#f4efe2','#d9b98a','#8fb8d8'][i%3],trim:'#8a5a2b',sleeve:['#f4efe2','#d9b98a','#8fb8d8'][i%3],skin:['#7a4a2e','#5e3a24','#8a5a38'][i%3],nose:MK,hair:'#1a1010',beard:i%2?'#d8d4cc':null,seed:i*5+1,hatFn:turban(['#f4efe2','#2f5f8a','#c98a3c'][i%3],'rgba(0,0,0,.15)')});
const CRT=i=>({robe:['#d9a441','#8a3a6a','#3a7a8a'][i%3],trim:'#f4efe2',sleeve:['#d9a441','#8a3a6a','#3a7a8a'][i%3],skin:['#7a4a2e','#5e3a24','#8a5a38'][i%3],nose:MK,hair:'#1a1010',seed:i*7+2});
// ---------- props
function sail(g,x,y,k,t,o={}){// boat, origin at waterline centre, ~300 wide at k=1
 at(g,x,y+S(t*2.2+(o.ph||0))*6*k,k,S(t*1.6+(o.ph||0))*.04+(o.tilt||0),()=>{const c=o.c||'#f4e6c4';
  g.strokeStyle=INK;g.lineWidth=14;g.beginPath();g.moveTo(0,-20);g.lineTo(0,-340);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=6;g.stroke();
  P(g,c,()=>{g.moveTo(8,-330);g.quadraticCurveTo(150+(o.puff??40),-200,8,-50)},8);if(o.stripe!==0){g.strokeStyle=o.sc||'#c23b2a';g.lineWidth=14;g.beginPath();g.moveTo(14,-220);g.quadraticCurveTo(80,-200,120+(o.puff??40)*.4,-190);g.stroke()}
  P(g,o.flag||'#f3b92e',()=>{const f=S(t*8+(o.ph||0))*8;g.moveTo(0,-340);g.lineTo(-70,-325+f);g.lineTo(0,-305)},6);
  P(g,o.hull||'#8a4a2a',()=>{g.moveTo(-170,-40);g.lineTo(170,-40);g.quadraticCurveTo(160,10,110,20);g.lineTo(-120,20);g.quadraticCurveTo(-170,0,-170,-40)},9);box(g,'#f3b92e',-170,-52,340,16,6,6);
  if(o.crew)o.crew(g)})}
function sea(g,t,y=1000,c='#2f7fb8',sp=1){g.fillStyle=grad(g,y,y+900,c,'#1a4d7a');g.fillRect(-600,y,2400,1400);for(let r=0;r<6;r++){g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=7;g.beginPath();for(let x=-600;x<1700;x+=36)g.lineTo(x-((t*120*sp*(1+r*.2))%72),y+30+r*r*26+S(x*.02+t*3+r)*8);g.stroke()}}
function sahelSky(g,t,sun=1){g.fillStyle=grad(g,-300,1150,'#f3a95e','#ffd79a','#fff1cf');g.fillRect(-600,-600,2400,1900);if(sun){E(g,'#fff3c4',860,330,90,90,0);glow(g,860,330,420,'rgba(255,230,150,.6)')}K.clouds(g,t,4,120)}
function palace(g,x,y,k,c='#c98a4a'){at(g,x,y,k,0,()=>{const sh=()=>{g.moveTo(-320,0);g.lineTo(-300,-420);g.lineTo(-180,-440);g.lineTo(-160,-620);g.lineTo(160,-620);g.lineTo(180,-440);g.lineTo(300,-420);g.lineTo(320,0)};P(g,c,sh,10);T.shade(g,sh,()=>{g.fillStyle='rgba(90,40,10,.18)';g.fillRect(60,-700,300,720)});
 g.strokeStyle=INK;g.lineWidth=9;for(const[x0,y0,n,dx]of[[-290,-380,3,60],[130,-380,3,60],[-130,-580,5,62]])for(let i=0;i<n;i++){const xx=x0+i*dx;g.beginPath();g.moveTo(xx,y0);g.lineTo(xx+(i%2?8:-8),y0-60);g.stroke();g.beginPath();g.moveTo(xx-30,y0+80+i%2*60);g.lineTo(xx+30,y0+80+i%2*60);g.stroke()}
 P(g,'#4a2a14',()=>{g.moveTo(-70,0);g.lineTo(-70,-170);g.arc(0,-170,70,Math.PI,0);g.lineTo(70,0)},9)})}
function throne(g,x,y,k){at(g,x,y,k,0,()=>{P(g,'#f3b92e',()=>{g.moveTo(-170,0);g.lineTo(-170,-520);g.quadraticCurveTo(0,-640,170,-520);g.lineTo(170,0)},11);P(g,'#2f8a5a',()=>{g.moveTo(-120,-20);g.lineTo(-120,-480);g.quadraticCurveTo(0,-570,120,-480);g.lineTo(120,-20)},8);E(g,'#d8304c',0,-560,20,20,6)})}
function nugget(g,x,y,k=1,r=0){at(g,x,y,k,r,()=>{P(g,'#f5c542',()=>{g.moveTo(-34,10);g.quadraticCurveTo(-40,-24,-6,-30);g.quadraticCurveTo(30,-34,36,-4);g.quadraticCurveTo(38,26,6,28);g.quadraticCurveTo(-30,30,-34,10)},6);g.fillStyle='rgba(255,255,220,.7)';g.beginPath();g.ellipse(-10,-12,9,6,-.5,0,TAU);g.fill()})}
function coin(g,x,y,k=1,r=0){at(g,x,y,k,r,()=>{E(g,'#f5c542',0,0,30,30,7);E(g,null,0,0,18,18,4)})}
function bean(g,x,y,k=1,r=0){at(g,x,y,k,r,()=>{E(g,'#7a3f1e',0,0,26,16,6);g.strokeStyle='#4a2210';g.lineWidth=4;g.beginPath();g.moveTo(-18,0);g.quadraticCurveTo(0,6,18,0);g.stroke()})}
function bar(g,x,y,k=1,m=0){at(g,x,y,k,0,()=>{P(g,'#6a3418',()=>{g.moveTo(-60,-34);g.lineTo(60,-34);g.lineTo(60,34-m*10);g.quadraticCurveTo(0,34+m*40,-60,34-m*10)},7);g.strokeStyle='#4a2210';g.lineWidth=5;g.beginPath();g.moveTo(0,-30);g.lineTo(0,28);g.moveTo(-56,0);g.lineTo(56,0);g.stroke();if(m>0)for(const q of[-36,14,44])P(g,'#6a3418',()=>g.roundRect(q-8,20,16,20+m*60*(1+q%3*.2),8),5)})}
function mug(g,x,y,k=1,t=0){at(g,x,y,k,0,()=>{g.strokeStyle=INK;g.lineWidth=18;g.beginPath();g.arc(44,-40,22,-1.4,1.4);g.stroke();g.strokeStyle='#e8d6b0';g.lineWidth=8;g.stroke();P(g,'#e8d6b0',()=>g.roundRect(-40,-86,84,90,12),7);E(g,'#6a3418',2,-84,38,10,5);for(let i=0;i<3;i++){const a=(t*.8+i/3)%1;g.globalAlpha=(1-a)*.7;g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(-14+i*14,-100-a*60);g.quadraticCurveTo(-4+i*14+S(t*4+i)*8,-120-a*60,-14+i*14,-140-a*60);g.stroke();g.globalAlpha=1}})}
function palm(g,x,y,k=1,t=0){at(g,x,y,k,S(t*1.3+x)*.03,()=>{g.strokeStyle=INK;g.lineWidth=40;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(30,-200,10,-420);g.stroke();g.strokeStyle='#9a6a3a';g.lineWidth=24;g.stroke();for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.55;P(g,i%2?'#3f9a4a':'#52b05a',()=>{g.moveTo(10,-420);g.quadraticCurveTo(10+Math.cos(a-.3)*150,-420+S(a-.3)*150-30,10+Math.cos(a)*230,-420+S(a)*130+60);g.quadraticCurveTo(10+Math.cos(a+.2)*120,-420+S(a+.2)*80,10,-420)},6)}})}
function parrot(g,x,y,k=1,t=0,c='#d8304c'){at(g,x,y,k,0,()=>{P(g,'#3f9ad8',()=>{g.moveTo(-10,20);g.lineTo(-30,110);g.lineTo(10,30)},5);E(g,c,0,0,34,50,7);at(g,-6,10,1,-.4+S(t*12)*.3,()=>P(g,'#f3b92e',()=>g.ellipse(-20,0,14,34,.3,0,TAU),5));E(g,c,6,-52,28,28,7);E(g,'#fff',14,-58,10,10,4);g.fillStyle=INK;g.beginPath();g.arc(16,-58,4,0,TAU);g.fill();P(g,'#f4e6c4',()=>{g.moveTo(30,-56);g.quadraticCurveTo(58,-50,40,-30);g.lineTo(30,-40)},5)})}
function pyramids(g,y){for(const[x,h,c]of[[160,420,'#e2b66a'],[520,560,'#d8a85a'],[900,360,'#e2b66a']])P(g,c,()=>{g.moveTo(x-h*.9,y);g.lineTo(x,y-h);g.lineTo(x+h*.9,y)},9),P(g,'rgba(120,70,20,.22)',()=>{g.moveTo(x,y-h);g.lineTo(x+h*.9,y);g.lineTo(x+h*.2,y)},0)}
function scroll(g,x,y,k,r,lines,p=1){at(g,x,y,k,r,()=>{const h=lerp(40,520,out(p));box(g,'#f4e6c4',-260,-h/2,520,h,10,9);for(const q of[-1,1])box(g,'#c9a24a',-290,q*h/2-22,580,44,22,8);if(p>.6){g.save();g.globalAlpha*=prog(p,.6,1);lines.forEach((l,i)=>text(g,l[0],0,-h/2+110+i*(l[2]||70)+(l[3]||0),l[1]||60,{c:l[4]||INK,st:0}));g.restore()}})}
function sign(g,x,y,k,r,a,b,c='#f4e6c4'){at(g,x,y,k,r,()=>{g.strokeStyle=INK;g.lineWidth=18;g.beginPath();g.moveTo(0,0);g.lineTo(0,-200);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=8;g.stroke();box(g,c,-190,-330,380,b?160:110,12,8);text(g,a,0,b?-285:-275,46,{c:INK,st:0});if(b)text(g,b,0,-225,46,{c:INK,st:0})})}
function altBg(g,t){g.fillStyle=grad(g,-300,1150,'#2a0f5c','#8d3fd1','#ffb36b');g.fillRect(-600,-600,2400,1900);T.stars(g,t,40,500);E(g,'#ffe0a8',840,330,80,80,0);glow(g,840,330,420,'rgba(255,170,120,.55)')}
function altSea(g,t,y=1000){sea(g,t,y,'#2d6fb0')}
function beach(g,y,c='#ecd29a'){P(g,c,()=>{g.moveTo(-600,y);g.quadraticCurveTo(540,y-60,1700,y);g.lineTo(1700,2200);g.lineTo(-600,2200)},10)}
function swirl(g,x,y,r,t,a=1){g.save();g.globalAlpha*=a;for(let i=0;i<5;i++){g.strokeStyle=i%2?'rgba(255,255,255,.8)':'#5ec8e8';g.lineWidth=18-i*2;g.beginPath();for(let q=0;q<80;q++){const an=q*.16+t*3+i*1.25,rr=r*(1-q/90);g.lineTo(x+Math.cos(an)*rr,y+S(an)*rr*.45)}g.stroke()}g.restore()}
function map(g,t,alt){g.fillStyle=alt?'#2d5f9a':'#3f8ac2';g.fillRect(-600,-600,2400,2600);g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=4;for(let i=-3;i<12;i++){g.beginPath();g.moveTo(i*130,-400);g.lineTo(i*130,2200);g.stroke();g.beginPath();g.moveTo(-600,i*180);g.lineTo(1700,i*180);g.stroke()}
 P(g,alt?'#c9a86a':'#e6c88a',()=>{g.moveTo(1700,300);g.lineTo(980,320);g.quadraticCurveTo(860,420,880,560);g.quadraticCurveTo(820,700,900,820);g.quadraticCurveTo(1000,900,1120,1000);g.lineTo(1700,1040)},9);text(g,'MALI',1180,700,64,{c:'#7a4a1e',st:0});
 P(g,alt?'#5aa05a':'#6ab86a',()=>{g.moveTo(-600,900);g.lineTo(-60,880);g.quadraticCurveTo(60,960,120,1100);g.quadraticCurveTo(110,1300,20,1500);g.lineTo(-600,1600)},9);P(g,alt?'#5aa05a':'#6ab86a',()=>{g.moveTo(-600,300);g.lineTo(-200,320);g.quadraticCurveTo(-120,420,-180,560);g.lineTo(-600,600)},9)}
function booth(g,x,y,k,t){at(g,x,y,k,0,()=>{box(g,'#c98a4a',-200,-380,400,380,8,10);box(g,'#2f8a5a',-230,-460,460,100,14,9);text(g,'CUSTOMS',0,-410,54,{c:'#f3b92e',st:10,sk:INK});box(g,'#4a2a14',-150,-300,300,140,8,8);box(g,'#f3b92e',-220,-180,440,30,6,8)})}
function crowd(g,n,x0,dx,y,k,t,mk){for(let i=0;i<n;i++)char(g,x0+i*dx,y,k,mk(i),t)}
// ---------- shots
const shots=[
// hook: Musa grins on the throne; out the window a tiny sail leaves
[0,(g,lt,du,t)=>cam(g,540,860,1.04-.03*prog(lt,0,3),0,()=>{g.fillStyle=grad(g,-300,1200,'#c98a4a','#a8683a');g.fillRect(-600,-600,2400,1900);
 box(g,'#f3c27a',590,480,420,480,190,10);g.save();g.beginPath();g.roundRect(595,485,410,470,188);g.clip();sahelSky(g,t,0);sea(g,t,760);sail(g,lerp(740,900,prog(lt,0,3)),800,.36,t);g.restore();
 T.floor(g,1180,'#b8743e','#9a5a2e');throne(g,380,1200,1);char(g,380,1330,1,{...MUSA,smile:1,eye:.8,look:[.6,-.1],hl:[-140,-170],hr2:[150,-200],heldR:g=>nugget(g,0,-30,1.4)},t);K.stars(g,580,760,120,t,5)})],
[w('hook','sailed'),(g,lt,du,t)=>cam(g,540,845,1.1,0,()=>{sahelSky(g,t);sea(g,t,1000);const x=lerp(560,700,prog(lt,0,du));
 sail(g,x,1150,1.35,t,{crew:g=>char(g,-95,-40,.45,{...KING,smile:1,eye:1.1,look:[-.6,0],hl:[-150,-420-Math.abs(S(t*8))*60],hr2:[110,-200]},t)});
 for(let i=0;i<6;i++){const a=(t*1.3+i/6)%1;g.strokeStyle=`rgba(255,255,255,${.7*(1-a)})`;g.lineWidth=8;g.beginPath();g.moveTo(x-260-a*300,1180+i%3*20);g.lineTo(x-200-a*300,1180+i%3*20);g.stroke()}})],
// cairo 1324: Musa tells the story, an official takes notes
[s('cairo'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{sahelSky(g,t);pyramids(g,1080);P(g,'#e8c890',()=>g.rect(-600,1080,2400,900),9);
 char(g,300,1340,.95,{...MUSA,mouth:.4+.3*Math.abs(S(t*9)),eye:1,brow:.4,look:[.8,0],hl:[-160,-200],hr2:[190,-420],armsFront:1},t);
 char(g,800,1340,.95,{...OFF,look:[-.8,.2],eye:1.2,brow:.8,hl:[-160,-260],hr2:[120,-240],heldL:g=>{box(g,'#f4e6c4',-70,-90,140,110,8,7);g.strokeStyle='rgba(27,16,20,.6)';g.lineWidth=5;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-50,-64+i*24);g.lineTo(lerp(-50,50,clamp(lt*.8-i*.3)),-64+i*24);g.stroke()}}},t)});R.year(g,'1324',prog(lt,0,.3),false);R.chip(g,t,false)}],
// ships: 200 ships head west off the Mali coast
[s('ships'),(g,lt,du,t)=>{const p=prog(lt,0,du);cam(g,540,845,1.15-.15*p,0,()=>{map(g,t);const r=rng(5);for(let i=0;i<40;i++){const bx=860-r()*320-p*(300+r()*250),by=420+r()*620;sail(g,bx,by,.26,t,{ph:i,puff:20,stripe:0})}
 const n=Math.round(lerp(0,200,ease(prog(lt,0,1.1))));text(g,n+' SHIPS',540,1270,110,{c:'#fff',st:22})})}],
[w('ships','Orders'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#c98a4a','#a8683a');g.fillRect(-600,-600,2400,1900);T.floor(g,1180,'#b8743e','#9a5a2e');
 char(g,250,1340,.95,{...KING,brow:-.6,eye:1,mouth:.2,look:[.7,-.2],hl:[-150,-200],hr2:[170,-470],pointR:1},t);
 scroll(g,690,780,1,.03,[['ORDERS:',64,80,0,'#a3273f'],['REACH THE',60],['END OF',60],['THE OCEAN',60]],prog(lt,0,.5));
 char(g,880,1390,.75,{...CAPT,look:[-.5,-.8],eye:1.3,brow:1,sweat:1,hl:[-130,-160],hr2:[130,-160]},t)})],
// river: one ship limps home
[s('river'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{sahelSky(g,t);sea(g,t,960);beach(g,1160);
 sail(g,lerp(1000,760,out(prog(lt,0,1.5))),1050,.9,t,{tilt:.12,puff:-10,c:'#d9c9a3',stripe:0});for(const[x,y]of[[700,760],[830,880]])P(g,'#fff',()=>g.rect(x,y,40,6),0);
 char(g,330,1380,1,{...CAPT,robe:'#a8763a',eye:1.35,brow:1,mouth:.3+.3*Math.abs(S(t*10)),look:[.5,0],sweat:1,hl:[-180,-420],hr2:[180,-440]},t);
 for(let i=0;i<6;i++){const a=(t*1.5+i/6)%1;E(g,'#8fd3ff',230+i*40,1020+a*300,8,12,3)}})],
[w('river','river'),(g,lt,du,t)=>cam(g,540,845,1.05+.05*prog(lt,0,du),.02*S(t*2),()=>{g.fillStyle=grad(g,-300,1200,'#7a9ab8','#2f6fa0');g.fillRect(-600,-600,2400,1900);sea(g,t,700,'#2a6aa0',2);
 swirl(g,540,980,460,t);for(let i=0;i<5;i++){const a=t*2.2+i*1.26,r=lerp(380,120,(lt*.35+i*.2)%1);sail(g,540+Math.cos(a)*r,980+S(a)*r*.45,.3,t,{tilt:a,ph:i,stripe:0})}
 text(g,'A RIVER',540,520,110,{c:'#fff',st:22});text(g,'IN THE SEA?',540,630,90,{c:'#8fe3ff',st:20})})],
// the king volunteers
[s('myself'),(g,lt,du,t)=>cam(g,540,880,1.18,0,()=>{g.fillStyle=grad(g,-300,1200,'#c98a4a','#a8683a');g.fillRect(-600,-600,2400,1900);T.floor(g,1180,'#b8743e','#9a5a2e');throne(g,760,1200,.9);
 const up=w('myself','go')-.15<t;char(g,500,1400,1.15,{...KING,mouth:talk('myself',t),brow:up?.8:-.9,eye:up?1.3:.8,smile:up?1:0,look:[.3,-.2],hl:up?[-170,-500]:[-150,-160],hr2:up?[170,-500]:[150,-470],pointR:!up,heldL:up?g=>at(g,0,0,1,-.5,()=>{box(g,'#8a5a2b',-10,-200,20,320,8,6);E(g,'#8a5a2b',0,140,30,60,6)}):null},t);if(up)K.stars(g,500,700,240,t,6)})],
// fleet: 2,000 ships sail off, then the court waves at an empty sea
[s('fleet'),(g,lt,du,t)=>{const p=prog(lt,0,du);cam(g,540,845,1,0,()=>{sahelSky(g,t);sea(g,t,900);const r=rng(9);for(let i=0;i<70;i++){const z=r(),k=lerp(.12,.5,z),x=r()*1300-100+p*lerp(-260,-600,z)*1.2;sail(g,x-p*300*(1-z),lerp(930,1150,z)-p*60*(1-z),k*(1-p*.5),t,{ph:i,stripe:z>.6?1:0})}
 const n=Math.round(lerp(0,2000,ease(prog(lt,.1,1.2))));text(g,n.toLocaleString('en-US')+' SHIPS',540,1300,100,{c:'#fff',st:22})})}],
[w('fleet','Never'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{sahelSky(g,t);sea(g,t,1000);beach(g,1180);const fade=1-prog(lt,0,.8);if(fade>0){g.globalAlpha=fade;sail(g,900,1000,.1,t);g.globalAlpha=1}
 crowd(g,3,180,240,1400,.8,t,i=>({...CRT(i),look:[.4,-.3],eye:1,hl:[-130,-160],hr2:[120,-430-Math.abs(S(t*6+i))*70]}));
 const sit=prog(lt,.9,1.3);char(g,lerp(1150,860,out(prog(lt,0,.6))),1400,.85,{...MUSA,hatFn:null,look:[-.3,-.6],eye:.75,smile:1,brow:-.3,hl:[-130,-160],hr2:[60,-560],heldR:g=>at(g,0,-30,.8,0,crown()),walk:sit<1?9:0},t)})],
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// brazil: the current carries him across
[s('brazil'),(g,lt,du,t)=>{const p=ease(prog(lt,.1,du-.4));cam(g,540,845,1,0,()=>{map(g,t,1);g.strokeStyle='rgba(92,225,230,.8)';g.lineWidth=26;g.setLineDash([40,30]);g.lineDashOffset=-t*120;g.beginPath();g.moveTo(880,700);g.quadraticCurveTo(500,500,120,1000);g.stroke();g.setLineDash([]);
 const q=p,bx=(1-q)*(1-q)*880+2*(1-q)*q*500+q*q*120,by=(1-q)*(1-q)*700+2*(1-q)*q*500+q*q*1000;glow(g,bx,by-80,260,'rgba(92,225,230,.5)');sail(g,bx,by,.65,t,{crew:g=>at(g,-60,-60,.6,0,()=>{crown()(g)})});text(g,'BRAZIL',170,1240,80,{c:'#fff',st:18});text(g,'ATLANTIC',520,1080,56,{c:'rgba(255,255,255,.55)',st:0})});R.glitch(g,lt,1);R.chip(g,t)}],
[w('brazil','way'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);altSea(g,t,980);beach(g,1140);palm(g,120,1240,1.2,t);palm(g,960,1220,1,t);parrot(g,980,760,1.2,t);parrot(g,160,780,1,t,'#3fb04a');
 sail(g,780,1060,.7,t,{stripe:1});char(g,480,1390,1,{...KING,smile:1,eye:1.2,brow:.6,look:[-.3,-.2],hl:[-170,-470],hr2:[170,-300],heldL:g=>{g.strokeStyle=INK;g.lineWidth=16;g.beginPath();g.moveTo(0,0);g.lineTo(0,-300);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=8;g.stroke();P(g,'#f3b92e',()=>{const f=S(t*6)*10;g.moveTo(0,-300);g.lineTo(-170,-270+f);g.lineTo(0,-210)},7)}},t)});R.glitch(g,lt,2);R.chip(g,t)}],
// home: loaded ships return
[s('home'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);altSea(g,t,960);beach(g,1170,'#d9b07a');palace(g,880,1170,.55);
 const x=lerp(1250,600,out(prog(lt,0,1.4)));sail(g,x,1090,1.15,t,{crew:g=>{for(let i=0;i<4;i++)E(g,'#f3b92e',-120+i*60,-70,24,30,6);for(let i=0;i<3;i++)E(g,'#6a3418',-90+i*60,-100,20,26,5);parrot(g,120,-110,.6,t)}});
 sign(g,210,1330,.9,-.05,'NEW WORLD','IMPORTS');crowd(g,2,680,240,1420,.55,t,i=>({...CRT(i+1),smile:1,eye:1.2,look:[-.6,-.3],hl:[-130,-400],hr2:[130,-400]}))});R.glitch(g,lt,3);R.chip(g,t)}],
// cacao: Timbuktu scholars and hot chocolate
[s('cacao'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);g.fillStyle=grad(g,300,1200,'#c98a4a','#a8683a');g.fillRect(-600,300,2400,900);for(const y of[420,640])for(let i=0;i<10;i++)box(g,['#a3273f','#2f5f8a','#d9a441','#3a7a5a'][i%4],-60+i*60+(y>500?30:0),y,48,160,6,6);box(g,'#6b4226',-200,580,1500,24,4,7);box(g,'#6b4226',-200,800,1500,24,4,7);
 T.floor(g,1180,'#8a5a3a','#74482c');box(g,'#6b4226',80,1120,920,40,6,8);
 for(let i=0;i<3;i++){const x=200+i*340;char(g,x,1390,.78,{...SCH(i),smile:1,eye:i==1?.4:1,look:[i==0?.6:-.3,.2],hl:[-130,-170],hr2:[140,-250],heldR:g=>mug(g,0,20,.9,t+i)},t)}
 at(g,760,1130,1,0,()=>{box(g,'#f4e6c4',-120,-40,240,40,6,6);E(g,'rgba(106,52,24,.8)',40,-24,26,12,0)})});R.year(g,'1340',prog(lt,0,.3));R.glitch(g,lt,4);R.chip(g,t)}],
[w('cacao','hot'),(g,lt,du,t)=>{cam(g,540,900,1.2,0,()=>{g.fillStyle=grad(g,0,1200,'#c98a4a','#a8683a');g.fillRect(-600,-600,2400,2800);glow(g,540,500,600,'rgba(92,225,230,.2)');box(g,'#6b4226',-300,1180,1700,800,6,8);
 at(g,700,1150,1,-.08,()=>{box(g,'#f4e6c4',-230,-300,460,300,8,8);text(g,'ON THE',0,-240,40,{c:INK,st:0});text(g,'BEAN',0,-190,56,{c:'#7a3f1e',st:0});g.fillStyle='rgba(27,16,20,.45)';for(let i=0;i<4;i++)g.fillRect(-190,-140+i*32,i%2?300:380,12);g.strokeStyle='rgba(106,52,24,.8)';g.lineWidth=12;g.beginPath();g.ellipse(110,-60,62,24,0,0,TAU);g.stroke();E(g,'rgba(106,52,24,.8)',-140,-30,22,12,0)});
 const sip=Math.abs(S(t*2.4));char(g,330,1390,1,{...SCH(1),eye:sip>.5?.3:1,smile:1,brow:.6,look:[.5,-.1],hl:[-140,-170],hr2:[110,lerp(-380,-470,sip)],heldR:g=>mug(g,0,20,1,t)},t)});R.glitch(g,lt,11);R.chip(g,t)}],
// gold: Musa floods Cairo with gold
[s('gold'),(g,lt,du,t)=>{cam(g,540,845,1,.004*S(t*20),()=>{altBg(g,t);pyramids(g,1080);P(g,'#e8c890',()=>g.rect(-600,1080,2400,900),9);
 const r=rng(3);for(let i=0;i<40;i++){const ph=(lt*.9+r())%1.2;if(ph<1)coin(g,r()*1200-60,lerp(-100,1150,ph),1,ph*10+i)}
 const pile=prog(lt,0,du);P(g,'#f5c542',()=>{g.moveTo(-100,1200);g.quadraticCurveTo(540,1200-pile*260,1200,1200)},9);
 char(g,540,1360,.95,{...MUSA,smile:1,eye:1.2,brow:.5,hl:[-190,-470],hr2:[190,-470],heldL:g=>nugget(g,0,-20,1.2),heldR:g=>nugget(g,0,-20,1.2)},t);
 at(g,860,700,1,.05,()=>{box(g,'#f4efe2',-150,-110,300,220,12,9);text(g,'GOLD',0,-60,48,{c:INK,st:0});text(g,'PRICE',0,-14,40,{c:INK,st:0});g.strokeStyle='#d8304c';g.lineWidth=14;g.beginPath();const q=prog(lt,.2,1.6);g.moveTo(-110,30);g.lineTo(-110+220*q,30+70*q);g.stroke();})});R.glitch(g,lt,5);R.chip(g,t)}],
[s('merchant'),(g,lt,du,t)=>{cam(g,540,880,1.15,.01*S(t*18),()=>{altBg(g,t);P(g,'#e8c890',()=>g.rect(-600,1080,2400,900),9);box(g,'#a3273f',-300,520,1680,80,0,9);for(let i=0;i<8;i++)P(g,i%2?'#f4efe2':'#a3273f',()=>{g.moveTo(-300+i*210,600);g.lineTo(-90+i*210,600);g.lineTo(-195+i*210,660)},6);
 box(g,'#8a5a2b',-100,1080,1280,60,6,8);for(let i=0;i<9;i++)coin(g,660+i*40,1060-i%3*14,1);
 const sh=t>w('merchant','pay')-.1;char(g,420,1430,1.15,{...MER,mouth:talk('merchant',t),brow:-1,eye:1.2,skin:'#d98a5c',look:[.5,0],hl:sh?[-170,-300]:[-170,-460-Math.abs(S(t*9))*40],hr2:sh?[200,-470]:[200,-200],heldR:sh?g=>bar(g,0,-40,1):null},t);
 char(g,930,1430,.8,{...MUSA,eye:1.3,brow:1,look:[-.7,0],hl:[-130,-300],hr2:[120,-200],heldL:g=>nugget(g,0,-20,1.2)},t)});R.glitch(g,lt,6);R.chip(g,t)}],
// money: cacao beans are money; chocolate savings melt
[s('money'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);at(g,540,720,.8,0,()=>{box(g,'#f4efe2',-380,-300,760,520,16,10);text(g,'1 CAMEL',0,-200,80,{c:INK,st:0});text(g,'=',0,-110,80,{c:INK,st:0});text(g,'100 BEANS',0,-20,80,{c:'#7a3f1e',st:0});const r=rng(2);for(let i=0;i<12;i++)bean(g,-300+r()*600,80+r()*100,1.2,r()*3)});P(g,'#d9b07a',()=>g.rect(-600,1150,2400,900),9);char(g,300,1400,.8,{...CRT(1),smile:1,eye:1.1,look:[.6,0],hl:[-130,-160],hr2:[170,-330],heldR:g=>{E(g,'#c9a24a',0,-10,60,70,7);bean(g,-10,-80,1.3)}},t);char(g,780,1400,.8,{...SCH(0),brow:.9,eye:1.3,look:[-.6,0],hl:[-140,-330],hr2:[130,-160],heldL:g=>bean(g,0,-20,1.4)},t)});R.glitch(g,lt,7);R.chip(g,t)}],
[w('money','Savings'),(g,lt,du,t)=>{const m=prog(lt,.2,du);cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#ff9a4a','#ffd06a');g.fillRect(-600,-600,2400,2800);P(g,'#d9b07a',()=>g.rect(-600,1300,2400,900),9);E(g,'#fff3a0',540,300,130,130,8);glow(g,540,300,600,'rgba(255,240,120,.8)');for(let i=0;i<12;i++){const a=i/12*TAU+t*.4;g.strokeStyle='#ffe06a';g.lineWidth=12;g.beginPath();g.moveTo(540+Math.cos(a)*160,300+S(a)*160);g.lineTo(540+Math.cos(a)*220,300+S(a)*220);g.stroke()}
 box(g,'#7a7a86',120,560,840,760,20,11);box(g,'#5a5a66',170,610,740,660,12,8);text(g,'BANK OF TIMBUKTU',540,520,54,{c:'#fff',st:12});for(let r=0;r<3;r++)for(let c=0;c<3;c++)bar(g,300+c*240,760+r*170,1.3,m*(1+((r+c)%2)*.5));
 g.fillStyle='#6a3418';g.fillRect(170,1270-m*160,740,m*160);char(g,900,1420,.62,{...CRT(2),hatFn:turban('#2f5f8a','rgba(0,0,0,.2)'),sweat:1,eye:1.3,brow:1,mouth:.5,look:[-.6,-.4],hl:[-140,-440],hr2:[140,-440]},t)});R.glitch(g,lt,8);R.chip(g,t)}],
// columbus 1492: back of the customs queue
[s('columbus'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);altSea(g,t,980);beach(g,1120);palm(g,980,1200,.9,t);booth(g,200,1240,.9,t);char(g,200,1180,.5,{...CRT(0),hatFn:crown('#2f8a5a'),eye:.5,look:[.6,0],hl:[-130,-160],hr2:[180,-260],heldR:g=>box(g,'#d8304c',-20,-40,40,40,6,6)},t);
 const r=rng(6);for(let i=0;i<4;i++)char(g,400+i*110,1330,.55,{...[CRT(i),SCH(i),CRT(i+1),SCH(i+2)][i],look:[-.6,0],eye:.6,hl:[-120,-160],hr2:[120,-160]},t);
 const cx=lerp(1250,900,out(prog(lt,.6,1.8)));char(g,cx,1400,.75,{...COL,walk:cx>905?10:0,brow:-.8,eye:1.1,look:[-.6,0],hl:[-120,-160],hr2:[140,-300],heldR:g=>{box(g,'#f4efe2',-50,-70,100,70,6,6);text(g,'#2000',0,-35,30,{c:INK,st:0})}},t)});R.year(g,'1492',prog(lt,0,.3));R.glitch(g,lt,9);R.chip(g,t)}],
// end: our timeline. The sea is empty; Musa shrugs on the throne
[s('end'),(g,lt,du,t)=>{cam(g,540,845,1.08-.06*prog(lt,0,du),0,()=>{sahelSky(g,t);sea(g,t,980);beach(g,1170,'#e8c890');const q=prog(t,w('end','new')-.2,w('end','new')+.3);
 if(q<1){g.globalAlpha=1-q;text(g,'?',540,760+S(t*2)*12,200,{c:'#fff',st:30});sail(g,lerp(560,620,prog(lt,0,3)),990,.12,t,{c:'rgba(244,230,196,.7)',stripe:0});at(g,380,1060+S(t*2.5)*10,1,.9+S(t*2)*.1,()=>{box(g,'rgba(140,220,200,.75)',-90,-40,180,80,30,7);box(g,'#a8763a',86,-18,36,36,6,6);box(g,'#f4e6c4',-50,-20,90,40,4,4)});g.globalAlpha=1}
 if(q>0){throne(g,540,1380,.85*out(q));if(q>.5)char(g,540,1420,.9*out(q),{...MUSA,smile:1,eye:.7,look:[.2,0],brow:.8,hl:[-180,-420],hr2:[180,-420],heldR:g=>nugget(g,0,-20,1.3),heldL:g=>nugget(g,0,-20,1.3)},t)}});R.chip(g,t,false)}],
];
K.run(shots,{head:["MALI'S KING",'SAILED AWAY',100,R.CY],until:'cairo',events:[[0,'whoosh',.5],[w('hook','sailed'),'whoosh',.5],[s('cairo'),'whoosh',.4],[s('ships'),'whoosh',.4],[w('ships','Orders'),'pop',.5],[s('river'),'splash',.4],[w('river','river')-.1,'whoosh',.5],[s('myself')-.1,'whoosh',.4],[s('fleet'),'whoosh',.5],[w('fleet','Never'),'cricket',.5],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('brazil'),'whoosh',.5],[w('brazil','way'),'pop',.5],[s('home'),'whoosh',.4],[s('cacao'),'whoosh',.4],[s('gold'),'whoosh',.4],[s('merchant')+.1,'slam',.4],[s('money'),'whoosh',.4],[w('money','Savings'),'pop',.4],[s('columbus'),'whoosh',.5],[s('end'),'whoosh',.5],[e('end')-.2,'ding',.4]]});
