const L=require('./lib'),T=require('./toon'),K=require('./kit')('camels'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,shade,at,cam,char,grad,glow,puff,dust,rng}=T,{s,e,w,talk}=K;
// ---------- cast
const kepi=c=>g=>{P(g,c,()=>{g.moveTo(-92,-62);g.lineTo(-80,-150);g.lineTo(70,-170);g.lineTo(96,-62)},8);P(g,'#1b1014',()=>{g.moveTo(-100,-62);g.quadraticCurveTo(0,-40,110,-62);g.quadraticCurveTo(120,-34,60,-30);g.quadraticCurveTo(-20,-30,-100,-50)},6);E(g,'#f3c94a',0,-110,18,14,5)};
const hat=(c,band='#6b3a1e')=>g=>{P(g,c,()=>{g.moveTo(-74,-90);g.quadraticCurveTo(-80,-200,-30,-196);g.quadraticCurveTo(0,-170,30,-196);g.quadraticCurveTo(80,-200,74,-90)},8);g.fillStyle=band;g.fillRect(-74,-118,148,22);P(g,c,()=>{g.moveTo(-180,-90);g.quadraticCurveTo(-150,-60,0,-70);g.quadraticCurveTo(150,-60,180,-90);g.quadraticCurveTo(170,-40,0,-44);g.quadraticCurveTo(-170,-40,-180,-90)},8)};
const SOL=(i,o={})=>({robe:'#2f4f8a',trim:'#f3c94a',sleeve:'#2f4f8a',skin:['#efb084','#d99a6c','#f6c79c'][i%3],hair:['#5a3a20','#2a1a12','#a35c26'][i%3],seed:i*5+2,hatFn:kepi('#2a4478'),...o});
const BOSS={...SOL(0),beard:'#8d8d92',hair:'#8d8d92',skin:'#f0a07a',hatFn:kepi('#1f3366'),seed:11};
const BOY=(i,o={})=>({robe:['#a3473a','#3f6e8c','#6d7d54','#8a5a8a'][i%4],trim:'#e8c07a',sleeve:['#a3473a','#3f6e8c','#6d7d54','#8a5a8a'][i%4],skin:['#e9a77c','#c98b5e','#f2c49a','#d99a6c'][i%4],hair:'#3a2418',seed:i*7+3,hatFn:hat(['#c9a070','#3a2a22','#e8dcc0','#7a4a2a'][i%4]),...o});
const SHERIFF={...BOY(1),robe:'#4a3a2e',sleeve:'#4a3a2e',beard:'#5a3a20',hatFn:hat('#2a1e18','#a3473a'),seed:21,vest:g=>{at(g,-50,-250,1,0,()=>{P(g,'#f3c94a',()=>{for(let j=0;j<10;j++){const z=j/10*TAU-Math.PI/2,r=j%2?16:36;g.lineTo(Math.cos(z)*r,S(z)*r)}},6)})}};
// ---------- props
// dromedary facing right, origin between the feet, ~560 wide, ~640 tall. o:{walk,chew,lid,look,mouth,load,rider,c,smile}
function camel(g,x,y,k,t,o={}){at(g,x,y,o.flip?-k:k,o.rot||0,()=>{const C=o.c||'#d9a35c',D=o.d||'#b98445',wk=o.walk||0,ph=t*wk,bob=wk?Math.abs(S(ph))*10:0;
 if(!o.noShadow){g.fillStyle='rgba(10,4,20,.3)';g.beginPath();g.ellipse(20,4,240,24,0,0,TAU);g.fill()}
 const leg=(lx,c,a)=>{const sw=wk?S(ph+a)*26:0,lift=wk?Math.max(0,S(ph+a))*16:0;g.lineCap='round';for(const[cc,lw]of[[INK,44],[c,28]]){g.strokeStyle=cc;g.lineWidth=lw;g.beginPath();g.moveTo(lx,-300);g.quadraticCurveTo(lx+sw*.3+8,-150,lx+sw,-14-lift);g.stroke()}E(g,c,lx+sw*.45+4,-150,18,16,6);E(g,D,lx+sw+8,-10-lift,28,12,6)};
 leg(-120,D,Math.PI);leg(100,D,0);
 g.save();g.translate(0,-bob);
 g.strokeStyle=INK;g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(-196,-350);g.quadraticCurveTo(-236,-300+S(t*3)*12,-224,-240);g.stroke();E(g,'#7a4a2a',-224,-236,10,16,0);
 const bd=()=>{g.moveTo(-200,-340);g.quadraticCurveTo(-210,-420,-130,-430);g.bezierCurveTo(-110,-600,40,-610,70,-440);g.quadraticCurveTo(170,-430,190,-360);g.quadraticCurveTo(190,-280,110,-272);g.lineTo(-150,-272);g.quadraticCurveTo(-206,-280,-200,-340)};
 P(g,C,bd,10);shade(g,bd,()=>{g.fillStyle='rgba(120,60,20,.2)';g.fillRect(-260,-330,500,80);g.fillStyle='rgba(255,240,200,.3)';g.beginPath();g.ellipse(-40,-540,40,24,-.3,0,TAU);g.fill()});
 if(o.load)o.load(g,t);if(o.rider)o.rider(g,t);
 leg(-60,C,0);leg(150,C,Math.PI);
 // neck and head
 const hb=S(t*2.2)*.03+(wk?S(ph*2)*.04:0);g.lineCap='round';for(const[c,lw]of[[INK,96],[C,78]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(150,-380);g.quadraticCurveTo(260,-420,250,-560);g.stroke()}
 at(g,270,-600,1,hb+(o.tilt||0),()=>{const ch=o.chew?S(t*o.chew)*6:0,m=clamp(o.mouth||0);
  E(g,C,-26,-46,18,26,6);P(g,C,()=>{g.moveTo(-60,-30);g.quadraticCurveTo(-60,-70,0,-70);g.quadraticCurveTo(70,-70,110,-30);g.quadraticCurveTo(130,0,110,30);g.quadraticCurveTo(60,44,-10,40);g.quadraticCurveTo(-60,30,-60,-30)},9);
  // lips
  P(g,'#c48a4c',()=>{g.moveTo(40,28+ch);g.quadraticCurveTo(90,44+ch+m*30,124,22+ch);g.quadraticCurveTo(120,8,100,14);g.quadraticCurveTo(70,22,40,18)},7);if(m>.1){g.fillStyle='#4a0f1c';g.beginPath();g.ellipse(96,22+m*10,18,m*14,0,0,TAU);g.fill()}
  E(g,INK,106,-22,7,4,0);if(o.smile){g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(60,18);g.quadraticCurveTo(80,30,104,16);g.stroke()}
  const lk=o.look||[0,0];E(g,'#fff',16,-26,24,26,6);g.fillStyle=INK;g.beginPath();g.arc(20+lk[0]*9,-24+lk[1]*9,9,0,TAU);g.fill();
  const lid=o.lid??.45;if(lid>0)P(g,D,()=>{g.moveTo(-10,-26-26*(1-lid)*2+26);g.lineTo(-10,-56);g.lineTo(42,-56);g.lineTo(42,-26-26*(1-lid)*2+26)},0);g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(-8,-26-52*(1-lid)+26);g.lineTo(40,-26-52*(1-lid)+26);g.stroke();
  for(let i=0;i<3;i++){g.beginPath();g.moveTo(-4+i*16,-28-52*(1-lid)+26);g.lineTo(-10+i*16,-14-52*(1-lid)+26+2);g.stroke()}
  if(o.brow!=null){g.lineWidth=10;g.beginPath();g.moveTo(-8,-62-o.brow*6);g.lineTo(44,-60+o.brow*10);g.stroke()}
  if(o.head)o.head(g,t)});
 g.restore()},k)}
// horse facing right, origin between the feet, ~520 wide. o:{rear,run,panic}
function horse(g,x,y,k,t,o={}){at(g,x,y,o.flip?-k:k,0,()=>{const C=o.c||'#8a4a2a',D='#6a3418',rn=o.run||0,ph=t*rn;g.fillStyle='rgba(10,4,20,.3)';g.beginPath();g.ellipse(0,4,220,22,0,0,TAU);g.fill();
 at(g,-150,-10,1,-(o.rear||0),()=>{g.translate(150,10);
 const leg=(lx,c,a,front)=>{const sw=rn?S(ph+a)*40:0,fr=front&&o.rear?-60:0;g.lineCap='round';for(const[cc,lw]of[[INK,40],[c,24]]){g.strokeStyle=cc;g.lineWidth=lw;g.beginPath();g.moveTo(lx,-230);g.lineTo(lx+sw+fr*.4,-120+fr);g.lineTo(lx+sw*1.3+fr,-14+fr*1.4);g.stroke()}E(g,INK,lx+sw*1.3+fr,-10+fr*1.4,20,10,0)};
 leg(-130,D,Math.PI);leg(100,D,0,1);
 g.strokeStyle=INK;g.lineWidth=30;g.beginPath();g.moveTo(-190,-280);g.quadraticCurveTo(-260,-200+S(t*9)*20,-250,-120);g.stroke();g.strokeStyle='#3a1a0a';g.lineWidth=18;g.stroke();
 P(g,C,()=>g.ellipse(-10,-270,200,74,0,0,TAU),10);if(o.saddle)o.saddle(g,t);leg(-80,C,0);leg(150,C,Math.PI,1);
 for(const[c,lw]of[[INK,96],[C,78]]){g.strokeStyle=c;g.lineWidth=lw;g.lineCap='round';g.beginPath();g.moveTo(140,-300);g.lineTo(210,-430);g.stroke()}
 at(g,240,-450,1,.55+(o.htilt||0),()=>{P(g,C,()=>g.roundRect(-46,-40,170,80,36),9);E(g,'#3a1a0a',110,-6,8,6,0);P(g,C,()=>{g.moveTo(-40,-34);g.lineTo(-30,-90);g.lineTo(-4,-36)},7);const pan=o.panic?1.5:1;E(g,'#fff',10,-10,18*pan,20*pan,6);g.fillStyle=INK;g.beginPath();g.arc(12+(o.look||0)*6,-8,o.panic?5:8,0,TAU);g.fill();if(o.panic){P(g,'#4a0f1c',()=>g.ellipse(96,30,22,16,0,0,TAU),6)}});
 g.fillStyle='#3a1a0a';for(let i=0;i<5;i++)E(g,'#3a1a0a',160+i*16,-350-i*26,16,26,5,.5)})},k)}
function cactus(g,x,y,k){at(g,x,y,k,0,()=>{for(const[c,lw]of[[INK,74],['#5a9a4a',56]]){g.strokeStyle=c;g.lineWidth=lw;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(0,-300);g.moveTo(0,-140);g.lineTo(-80,-140);g.lineTo(-80,-230);g.moveTo(0,-180);g.lineTo(70,-180);g.lineTo(70,-260);g.stroke()}g.strokeStyle='rgba(30,60,20,.4)';g.lineWidth=4;g.beginPath();g.moveTo(-8,-20);g.lineTo(-8,-290);g.stroke()})}
function mesa(g,x,y,wd,h,c,d){P(g,c,()=>{g.moveTo(x-wd/2-60,y);g.lineTo(x-wd/2,y-h);g.lineTo(x+wd/2,y-h);g.lineTo(x+wd/2+60,y)},9);g.fillStyle=d;g.fillRect(x-wd/2+10,y-h*.55,wd-20,10);g.fillRect(x-wd/2+4,y-h*.3,wd-8,8)}
function desert(g,t,o={}){const alt=o.alt;g.fillStyle=alt?grad(g,-300,1150,'#2a0f5c','#8d3fd1','#ffb36b'):grad(g,-300,1150,'#62b6e8','#bfe2f0','#ffe6b0');g.fillRect(-600,-600,2400,1900);
 if(alt)T.stars(g,t,30,450);const sx=o.sx??840,sy=o.sy??300;E(g,alt?'#ffe0a8':'#fff6c8',sx,sy,84,84,0);glow(g,sx,sy,420,alt?'rgba(255,170,120,.55)':'rgba(255,240,170,.55)');if(!alt)K.clouds(g,t,4,90);
 mesa(g,150,1110,300,260,alt?'#9a4a7a':'#c8643c',alt?'#7a3a6a':'#a54d30');mesa(g,880,1110,240,190,alt?'#8a3f6a':'#b85a36',alt?'#6a2f5a':'#9a4428');
 P(g,alt?'#e8a070':'#ebbd7d',()=>g.rect(-600,1100,2400,1600),10);const r=rng(o.seed||4);for(let i=0;i<18;i++)E(g,'rgba(150,90,40,.22)',r()*1600-260,1160+r()*700,18+r()*30,6+r()*8,0);
 if(o.cacti!==0){cactus(g,o.cx??90,1180,.8);cactus(g,o.cx2??1010,1160,.6)}}
function crate(g,x,y,k,lab){at(g,x,y,k,0,()=>{box(g,'#c98a4a',-60,-90,120,90,6,7);g.strokeStyle='rgba(60,30,10,.5)';g.lineWidth=5;g.beginPath();g.moveTo(-60,-90);g.lineTo(60,0);g.moveTo(60,-90);g.lineTo(-60,0);g.stroke();if(lab)text(g,lab,0,-45,26,{c:INK,st:0})})}
function sign(g,x,y,k,l1,l2,c='#e8c48a',r=0){at(g,x,y,k,r,()=>{box(g,'#7a4a2a',-12,-10,24,200,4,7);const wd=Math.max(l1.length,(l2||'').length)*30+60;box(g,c,-wd/2,-130,wd,l2?140:96,10,8);text(g,l1,0,l2?-94:-82,44,{c:INK,st:0});if(l2)text(g,l2,0,-40,44,{c:'#a3273f',st:0})})}
function town(g,t,alt){desert(g,t,{alt,cacti:0});const F=alt?['#8a5a8a','#a3473a','#6a5a9a','#b07a4a']:['#b07a4a','#a3473a','#8a6a4a','#c9935a'];
 for(let i=0;i<4;i++){const x=-170+i*330,h=[420,520,460,390][i];box(g,F[i],x,1110-h,300,h,0,9);box(g,'#3a2418',x+40,1110-h*.55,90,h*.55-10,0,7);box(g,alt?'#ffd864':'#f3e2b8',x+170,1110-h*.75,90,90,4,7);g.fillStyle='rgba(30,10,10,.25)';for(let j=0;j<6;j++)g.fillRect(x+10,1110-h+20+j*(h/6),280,4)}
 box(g,'#e8d4a0',300,620,300,76,8,8);text(g,'SALOON',450,660,52,{c:'#a3273f',st:0});P(g,alt?'#d8906a':'#d9a865',()=>g.rect(-600,1110,2400,900),10)}
const mailbag=g=>{P(g,'#8a6a3a',()=>g.ellipse(-150,-360,60,70,0,0,TAU),7);text(g,'US',-150,-356,34,{c:'#f3e2b8',st:0})};
const blanket=c=>g=>{P(g,c,()=>{g.moveTo(-150,-470);g.quadraticCurveTo(-40,-520,80,-460);g.lineTo(90,-360);g.lineTo(-160,-360)},7);g.fillStyle='#f3c94a';for(let i=0;i<5;i++)g.fillRect(-140+i*50,-380,26,10)};
const riderOn=(co,o={})=>(g,t)=>{blanket(o.bc||'#a3273f')(g);char(g,-40,-470,o.k||.5,{noShadow:1,sit:1,...co},t)};
function fort(g,t){P(g,'#a8774a',()=>g.rect(-600,780,2400,330),9);for(let i=-8;i<30;i++){P(g,'#a8774a',()=>{g.moveTo(i*48-24,780);g.lineTo(i*48,740);g.lineTo(i*48+24,780)},6)}g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(820,780);g.lineTo(820,440);g.stroke();
 P(g,'#2f4f8a',()=>{g.moveTo(820,450);g.quadraticCurveTo(920,430+S(t*4)*14,1000,460);g.lineTo(990,560);g.quadraticCurveTo(910,540+S(t*4+1)*14,820,560)},8);text(g,'US ARMY',905,505,28,{c:'#f3e2b8',st:0})}
function paper(g,x,y,k,r,lines,stamp){at(g,x,y,k,r,()=>{box(g,'#f4efe2',-200,-240,400,480,8,8);lines.forEach((l,i)=>text(g,l[0],0,-170+i*70,l[2]||44,{c:l[1]||INK,st:0}));g.fillStyle='rgba(27,16,20,.35)';for(let i=0;i<3;i++)g.fillRect(-160,60+i*40,i==2?200:320,14);
 if(stamp>0)at(g,40,150,lerp(2.2,1,out(stamp)),-.2,()=>{g.globalAlpha*=Math.min(1,stamp*3);g.strokeStyle='#c8202f';g.lineWidth=10;g.strokeRect(-150,-46,300,92);text(g,'APPROVED',0,2,54,{c:'#c8202f',st:0})})})}
function ship(g,x,y,k,t,o={}){at(g,x,y,k,S(t*1.6)*.04,()=>{for(const mx of[-150,130]){g.strokeStyle=INK;g.lineWidth=16;g.beginPath();g.moveTo(mx,-80);g.lineTo(mx,-560);g.stroke();P(g,'#f6efdc',()=>{g.moveTo(mx-150,-520);g.quadraticCurveTo(mx,-480+S(t*2)*10,mx+150,-520);g.lineTo(mx+130,-260);g.quadraticCurveTo(mx,-220,mx-130,-260)},8)}
 if(o.heads)o.heads(g,t);P(g,'#7a4a2a',()=>{g.moveTo(-420,-120);g.lineTo(420,-140);g.quadraticCurveTo(400,30,280,50);g.lineTo(-320,50);g.quadraticCurveTo(-430,0,-420,-120)},10);box(g,'#f3c94a',-420,-140,840,22,6,6);for(let i=0;i<5;i++)E(g,'#3a2418',-280+i*130,-50,22,22,6);text(g,'USS SUPPLY',0,10,40,{c:'#f3e2b8',st:0})})}
function sea(g,t,y0=1060){g.fillStyle='#3b7bc4';g.fillRect(-600,y0,2400,1100);for(let r=0;r<6;r++){g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=8;g.beginPath();for(let x=-600;x<1700;x+=40)g.lineTo(x-((t*200*(1+r*.2))%80),y0+40+r*80+S(x*.02+t*3)*10);g.stroke()}}
function water(g,x,y,k){at(g,x,y,k,0,()=>{box(g,'#4a6a8a',-60,-30,120,30,6,6);box(g,'#9ab8d0',-46,-140,92,120,30,7);box(g,'#3a4a5a',-20,-170,40,40,6,6);text(g,'H2O',0,-80,28,{c:INK,st:0})})}
// ---------- shots
const shots=[
// HOOK: the Army buys a camel
[0,(g,lt,du,t)=>cam(g,540,860,1.08-.04*prog(lt,0,3),0,()=>{desert(g,t,{cacti:0});fort(g,t);camel(g,640,1330,1,t,{chew:9,lid:.5,look:[-.6,0]});
 char(g,230,1330,.95,{...SOL(1),look:[.8,-.4],eye:1.25,brow:1,mouth:.3,hl:[-150,-200],hr2:[170,-330],heldR:g=>at(g,20,-40,.5,.1,()=>{box(g,'#f4efe2',-90,-120,180,240,6,6);text(g,'1 CAMEL',0,-60,30,{c:INK,st:0})})},t)})],
[w('hook','camels'),(g,lt,du,t)=>cam(g,760,630,1.45,0,()=>{desert(g,t,{cacti:0});fort(g,t);camel(g,520,1330,1,t,{chew:10,lid:.6,look:[-.4,.3]});K.stars(g,910,730,190,t,6)})],
[w('hook','purpose')-.15,(g,lt,du,t)=>cam(g,540,845,1,0,()=>{desert(g,t);paper(g,540,800,1.15,-.04,[['RECEIPT',INK,56],['CAMELS','#a3273f',70],['QTY: LOTS']],prog(lt,.12,.4));
 if(lt>.3)K.stars(g,580,950,280,t,6)})],
// the plan: a map of the Southwest
[s('plan'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1300,'#8a5a3a','#6a4028');g.fillRect(-600,-600,2400,2000);at(g,540,760,1,-.02,()=>{box(g,'#f0dcae',-430,-330,860,600,14,10);g.fillStyle='rgba(200,110,60,.25)';g.beginPath();g.ellipse(-60,-20,300,180,0,0,TAU);g.fill();
  text(g,'TEXAS',300,140,44,{c:'#7a4a2a',st:0});text(g,'CALIFORNIA',-250,-230,40,{c:'#7a4a2a',st:0});text(g,'VERY HOT',-60,-70,40,{c:'#c8202f',st:0});text(g,'EVEN HOTTER',-40,10,34,{c:'#c8202f',st:0});
  const p=prog(lt,.2,du);g.strokeStyle='#a3273f';g.lineWidth=10;g.setLineDash([22,18]);g.beginPath();for(let i=0;i<=40*p;i++){const q=i/40;g.lineTo(lerp(280,-260,q),lerp(100,-190,q)+S(q*9)*40)}g.stroke();g.setLineDash([]);
  const q=p,cx=lerp(280,-260,q),cy=lerp(100,-190,q)+S(q*9)*40;camel(g,cx,cy+10,.16,t,{walk:10});cactus(g,-330,160,.25);cactus(g,120,-150,.2)});
 char(g,930,1380,.8,{...BOSS,flip:1,look:[-.8,-.3],brow:-.3,mouth:.2,hl:[-200,-380],hr2:[120,-160],pointL:1},t)})],
// they sail over
[s('ship'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1100,'#62b6e8','#d6ecf6');g.fillRect(-600,-600,2400,1800);K.clouds(g,t,4,120);sea(g,t);
 ship(g,lerp(680,420,prog(lt,0,du)),1110,1.05,t,{heads:(g,t)=>{for(let i=0;i<4;i++)at(g,-330+i*170,30,.5,S(t*2+i)*.06,()=>{at(g,0,0,1,0,()=>camel(g,0,0,1,t,{noShadow:1,chew:i==2?0:8,lid:.5,c:i==2?'#b8c47a':'#d9a35c',look:[0,.4],mouth:i==2?.6:0}))})}})})],
[w('ship','texas')-.1,(g,lt,du,t)=>cam(g,540,845,1,0,()=>{desert(g,t,{cacti:0});sea(g,t,1180);box(g,'#9a6a3a',-600,1100,900,90,0,9);for(let i=0;i<8;i++)box(g,'#7a4a2a',-560+i*110,1190,30,200,0,6);
 sign(g,820,1060,1,'WELCOME TO','TEXAS',undefined,.04);camel(g,lerp(-200,330,out(prog(lt,0,1.2))),1110,.8,t,{walk:lt<1.2?9:0,lid:.3,look:[1,-.2],smile:1});camel(g,lerp(-600,-60,out(prog(lt,.2,1.4))),1110,.72,t,{walk:lt<1.4?9:0,lid:.5})})],
// loads and water
[s('loads'),(g,lt,du,t)=>cam(g,540,860,1,0,()=>{desert(g,t,{seed:7});const x=lerp(600,700,prog(lt,0,du));
 camel(g,x,1330,.95,t,{walk:6,lid:.55,chew:8,load:g=>{for(let r=0;r<5;r++)for(let c=0;c<2;c++)crate(g,-110+c*130+(r%2)*20,-430-r*90,1,r==4&&c==1?'ARMY':'')}});
 at(g,x-420,1330,.75,0,()=>horse(g,0,0,1,t,{c:'#7a6a5a',htilt:.4,saddle:g=>crate(g,-10,-320,1,'1')}))})],
[w('loads','days')-.1,(g,lt,du,t)=>cam(g,540,845,1,0,()=>{desert(g,t,{sx:540,sy:420});glow(g,540,420,700,'rgba(255,200,90,.35)');
 const day=1+Math.floor(5*prog(lt,0,du-.2));camel(g,700,1330,.9,t,{chew:8,lid:.7,smile:1,look:[-.6,0]});char(g,250,1330,.9,{...SOL(0),eye:.5,brow:.8,sweat:1,mouth:.5,skin:'#f08a6a',lean:.08,hl:[-120,-170],hr2:[140,-560],heldR:g=>water(g,0,0,.7)},t);
 text(g,'DAY '+day,540,560,120,{c:R.GOLD,st:24});text(g,'NO WATER',540,670,56,{st:12})})],
// horses hate them
[s('horses'),(g,lt,du,t)=>cam(g,540,860,1,0,()=>{desert(g,t,{seed:9});const r=out(prog(t,w('horses','terr')-.2,w('horses','terr')+.2));
 at(g,330,1330,.95,0,()=>horse(g,0,0,1,t,{rear:r*.5,panic:r>.3,look:1,saddle:g=>char(g,-30,-330,.45,{...SOL(2),noShadow:1,sit:1,eye:1.4,brow:1,mouth:r*.8,hl:[-100,-400],hr2:[100,-420]},t)}));
 camel(g,820,1330,.85,t,{flip:1,chew:8,lid:.6,look:[.4,0]});if(r>.5)K.stars(g,330,780,200,t,5)})],
[w('horses','smell')-.1,(g,lt,du,t)=>cam(g,540,860,1,0,()=>{desert(g,t,{seed:9});camel(g,760,1330,.95,t,{flip:1,chew:8,lid:.8,smile:1});
 for(let i=0;i<4;i++){g.strokeStyle='rgba(120,170,60,.85)';g.lineWidth=12;g.lineCap='round';g.beginPath();for(let j=0;j<16;j++){const q=j/15;g.lineTo(lerp(820,380,q)-((t*120)%60),900+i*80-q*120+S(q*10+t*6+i)*24)}g.stroke()}
 const x=lerp(380,-250,ease(prog(lt,.15,du)));at(g,x,1330,.9,0,()=>horse(g,0,0,1,t,{flip:1,run:14,panic:1,look:-1}))})],
// war ends it
[s('war'),(g,lt,du,t)=>cam(g,540,845,1,.004*S(t*30),()=>{desert(g,t,{alt:0,cacti:0});for(let i=0;i<5;i++)puff(g,90+i*110,980,((lt*.6+i*.2)%1),8,80,'#d8d0c8',i+2);
 at(g,330,1130,1,0,()=>{box(g,'#3a2a22',-160,-60,320,80,10,8);for(const q of[-1,1])E(g,'#5a3a20',q*110,20,60,60,9);P(g,'#4a4a52',()=>g.roundRect(-20,-130,280,80,30),9)});
 camel(g,900,1330,.7,t,{flip:1,lid:0,brow:1,look:[.6,0],sweat:1});text(g,'1861',540,420,140,{c:R.GOLD,st:24});text(g,'CIVIL WAR',540,540,72,{st:14})})],
[w('war','sold')-.1,(g,lt,du,t)=>cam(g,540,845,1,0,()=>{town(g,t,0);camel(g,560,1330,.9,t,{lid:.4,look:[-.5,0],brow:.8});
 char(g,190,1360,.85,{...BOY(2),hatFn:hat('#3a2a22'),mouth:talk('war',t)*.3+.4,eye:1.1,brow:-.4,hl:[-140,-200],hr2:[160,-520],heldR:g=>at(g,0,0,.8,0,()=>{box(g,'#5a3a20',-12,-80,24,80,4,5);box(g,'#7a4a2a',-40,-120,80,50,10,6)})},t);
 const b=back(prog(lt,.15,.45));if(b>0)at(g,560,560,b,-.08,()=>{box(g,'#c8202f',-200,-70,400,140,14,9);text(g,'SOLD!',0,4,96,{c:'#fff',st:14,sk:INK})})})],
[w('war','wander')-.1,(g,lt,du,t)=>cam(g,540,845,1,0,()=>{desert(g,t,{sx:760,sy:1040,cacti:0});g.fillStyle='rgba(255,120,60,.25)';g.fillRect(-600,-600,2400,1800);const k=lerp(.85,.6,prog(lt,0,du));
 camel(g,lerp(380,620,prog(lt,0,du)),1300,k,t,{walk:5,lid:.4,smile:1,head:g=>{g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(-40,-60);g.lineTo(-100,-140);g.stroke();P(g,'#c8202f',()=>g.ellipse(-110,-160,34,26,0,0,TAU),6)}})})],
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// ALT: the Army loves camels
[s('yes'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{desert(g,t,{alt:1,cacti:0});fort(g,t);camel(g,640,1330,.95,t,{lid:.3,smile:1,look:[-.6,-.2],chew:6});
 char(g,300,1330,.95,{...BOSS,smile:1,eye:.6,brow:-.6,look:[.8,0],hl:[-150,-200],hr2:[230,-560],armsFront:1},t);K.stars(g,500,560,220,t,6)});R.year(g,'1857',prog(lt,0,.3));R.glitch(g,lt,1);R.chip(g,t)}],
[w('yes','orders')-.1,(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{desert(g,t,{alt:1,seed:3});for(let r=0;r<3;r++)for(let i=0;i<6;i++){const z=r/2,k=.32+z*.2,x=((i*260+r*130+t*(60+r*30))%1600)-260;camel(g,x,1120+r*90,k,t,{walk:8,lid:.4})}
 paper(g,540,640,lerp(.6,.95,out(prog(lt,0,.4))),.05,[['ORDER',INK,56],['1,000 CAMELS','#a3273f',54],['ASAP']],prog(lt,.5,.8))});R.glitch(g,lt,2);R.chip(g,t)}],
// Camel Express
[s('mail'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{desert(g,t,{alt:1,seed:5,cx:-1000,cx2:-1000});for(let i=0;i<3;i++){const x=1300-((t*700+i*560)%1800);cactus(g,x,1190,.7)}
 at(g,560,1330,1,0,()=>camel(g,0,0,.95,t,{walk:16,lid:.2,look:[1,0],load:mailbag,rider:riderOn({...BOY(0),smile:1,eye:1.1,hl:[-60,-420],hr2:[110,-150]},{bc:'#2f4f8a'})}));
 for(let i=0;i<6;i++){const a=(t*1.4+i/6)%1;at(g,lerp(300,-300,a),lerp(850,700,a)+S(i*3)*120,.8,a*6,()=>{box(g,'#f4efe2',-40,-26,80,52,4,5);g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(-40,-26);g.lineTo(0,4);g.lineTo(40,-26);g.stroke()})}
 for(let i=0;i<6;i++){g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=6;const y=600+i*90,x=1100-((t*1400+i*170)%1500);g.beginPath();g.moveTo(x,y);g.lineTo(x+160,y);g.stroke()}});
 R.year(g,'1870',prog(lt,0,.3));at(g,780,330,back(prog(lt,.2,.5)),.04,()=>{box(g,'#c8202f',-210,-60,420,120,14,9);text(g,'CAMEL',0,-18,52,{c:'#fff',st:0});text(g,'EXPRESS',0,34,44,{c:R.GOLD,st:0})});R.glitch(g,lt,3);R.chip(g,t)}],
// camelboys
[s('cowboys'),(g,lt,du,t)=>{cam(g,540,860,1,0,()=>{town(g,t,1);camel(g,540,1330,.95,t,{chew:8,lid:.5,look:[-.3,.2],rider:riderOn({...BOY(3),smile:1,eye:.8,hl:[-120,-200],hr2:[100,-460]},{bc:'#6d7d54'})});
 sign(g,170,1330,.8,'CAMEL','PARKING','#e8c48a',-.05)});R.glitch(g,lt,4);R.chip(g,t)}],
[w('cowboys','duels')-.1,(g,lt,du,t)=>{const zo=lerp(1,.78,ease(prog(t,w('cowboys','taller')-.4,w('cowboys','taller')+.3)));cam(g,540,845-(1-zo)*700,zo,0,()=>{town(g,t,1);
 for(const q of[-1,1])camel(g,540+q*300,1330,.9,t,{flip:q>0,lid:.8,look:[0,0],brow:1,chew:5,rider:riderOn({...(q<0?BOY(0):BOY(2)),eye:.5,brow:1,look:[q<0?1:-1,0],hl:[-120,-160],hr2:[150,-180]},{bc:q<0?'#a3273f':'#2f4f8a'})});
 at(g,540,420,1,0,()=>{E(g,'#f3e2b8',0,0,90,90,8);g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(0,0);g.lineTo(0,-62);g.moveTo(0,0);g.lineTo(0,-50);g.stroke();text(g,'12',0,-62,28,{c:INK,st:0})});
 for(let i=0;i<2;i++){const x=((t*160+i*700)%1500)-200;g.strokeStyle='#a8774a';g.lineWidth=8;g.beginPath();g.arc(x,1290,40,0,TAU);g.stroke();g.beginPath();g.moveTo(x-40,1290);g.lineTo(x+40,1290);g.moveTo(x,1250);g.lineTo(x,1330);g.stroke()}});R.glitch(g,lt,5);R.chip(g,t)}],
// the sheriff
[s('sheriff'),(g,lt,du,t)=>{cam(g,500,600,1.5,0,()=>{town(g,t,1);camel(g,560,1330,.95,t,{flip:1,lid:.85,brow:1,look:[-.5,0],chew:7,rider:riderOn({...SHERIFF,mouth:talk('sheriff',t),eye:.6,brow:1,look:[-1,.1],hl:[-140,-200],hr2:[60,-420],pointR:1},{bc:'#4a3a2e',k:.62})})});R.glitch(g,lt,6);R.chip(g,t)}],
// Route 66 hay drive-through
[s('route'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{desert(g,t,{alt:1,seed:8,cx:-1000,cx2:1030});P(g,'#7a6a6a',()=>{g.moveTo(420,1100);g.lineTo(660,1100);g.lineTo(1300,1920);g.lineTo(-220,1920)},9);for(let i=0;i<5;i++){const q=((i/5+t*.4)%1),y=1100+q*q*820;g.fillStyle='#f3c94a';g.fillRect(540-6-q*10,y,12+q*20,20+q*60)}
 at(g,200,1060,1,0,()=>{box(g,'#7a4a2a',-10,-10,20,180,4,6);P(g,'#f4efe2',()=>{g.moveTo(-110,-260);g.lineTo(110,-260);g.lineTo(110,-90);g.quadraticCurveTo(0,-30,-110,-90)},9);text(g,'ROUTE',0,-210,36,{c:INK,st:0});text(g,'66',0,-140,80,{c:INK,st:0})});
 for(let i=2;i>=0;i--){const z=1-i*.3;camel(g,[600,470,560][i],lerp(1420,1150,i/2),.75*z,t,{flip:i==1,lid:.5,chew:7,walk:3})}});R.year(g,'1926',prog(lt,0,.3));R.glitch(g,lt,7);R.chip(g,t)}],
[w('route','hay')-.1,(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{desert(g,t,{alt:1,cacti:0});box(g,'#e8d4a0',360,620,720,500,10,9);P(g,'#c8202f',()=>{g.moveTo(330,620);g.lineTo(1100,620);g.lineTo(1100,560);g.lineTo(330,560)},9);text(g,'HAY-IN-A-BOX',720,590,40,{c:'#fff',st:0});
 box(g,'#3a2418',420,760,240,200,8,8);char(g,540,1000,.4,{...BOY(1),hatFn:g=>{box(g,'#c8202f',-80,-180,160,90,10,7)},smile:1,hl:[-80,-200],hr2:[220,-200]},t);
 const hb=out(prog(lt,.3,.8));at(g,lerp(560,400,hb),lerp(900,760,hb),.9,0,()=>{box(g,'#e8c45a',-70,-50,140,100,10,7);g.strokeStyle='#b89030';g.lineWidth=5;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-60+i*30,-40);g.lineTo(-56+i*30,40);g.stroke()}});
 camel(g,140,1330,1,t,{lid:hb>.9?.2:.5,look:[1,-.2],mouth:hb>.9?0:.6,smile:hb>.9});
 box(g,'#f4efe2',740,800,280,200,8,7);text(g,'MENU',880,840,36,{c:INK,st:0});text(g,'HAY  $1',880,900,34,{c:'#a3273f',st:0});text(g,'MORE HAY',880,950,30,{c:INK,st:0})});R.glitch(g,lt,8);R.chip(g,t)}],
// no pickups
[s('truck'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{desert(g,t,{alt:1,seed:2,cacti:0});box(g,'#d8c8a8',-100,700,700,410,4,9);text(g,'TRUCKS',250,770,64,{c:'#a3273f',st:0});
 at(g,310,1220,1,0,()=>{P(g,'#c8202f',()=>{g.moveTo(-260,-40);g.lineTo(-260,-150);g.lineTo(-40,-150);g.lineTo(0,-260);g.lineTo(170,-260);g.lineTo(230,-150);g.lineTo(260,-150);g.lineTo(260,-40)},9);box(g,'#bfe2f0',20,-240,130,80,6,6);for(const q of[-160,160])E(g,'#2a2a30',q,-40,50,50,8);g.strokeStyle='rgba(240,240,240,.6)';g.lineWidth=3;for(let i=0;i<6;i++){g.beginPath();g.moveTo(-250+i*20,-150);g.lineTo(-250+i*20,-200);g.stroke()}});
 at(g,330,880,back(prog(lt,.2,.5)),-.06,()=>{box(g,'#f3c94a',-170,-50,340,100,10,8);text(g,'95% OFF',0,4,60,{c:'#c8202f',st:0})});
 char(g,820,1330,.9,{...SOL(1),robe:'#6a5a4a',sleeve:'#6a5a4a',hatFn:null,hair:'#5a3a20',eye:.5,brow:.8,sweat:1,look:[-.8,.4],mouth:.1,hl:[-120,-180],hr2:[120,-180]},t);dust(g,t,10,'#fff1c9',.5)});R.glitch(g,lt,9);R.chip(g,t)}],
[w('truck','camels')-.1,(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{desert(g,t,{alt:1,cacti:0});box(g,'#f4efe2',120,560,840,120,10,9);text(g,'WATER STATION',540,622,64,{c:'#2f4f8a',st:0});for(const x of[290,790]){box(g,'#c8202f',x-20,580,40,40,0,0)}
 for(let i=0;i<2;i++){const x=300+i*500;box(g,'#2f6fa8',x-60,860,120,250,14,9);box(g,'#bfe2f0',x-40,900,80,60,6,6);text(g,'0¢',x,930,36,{c:INK,st:0})}
 camel(g,440,1330,.85,t,{lid:.6,chew:0,mouth:.2,look:[-.5,0],smile:1});const bb=S(t*6);g.strokeStyle='#5ab0e8';g.lineWidth=14;g.beginPath();g.moveTo(360,1010);g.quadraticCurveTo(560,980+bb*10,660,800);g.stroke();
 text(g,'FILL-UP: WEEKLY',540,1250,64,{c:R.GOLD,st:14})});R.glitch(g,lt,10);R.chip(g,t)}],
// Westerns end on a camel
[s('movie'),(g,lt,du,t)=>{cam(g,540,845,1+.04*prog(lt,0,du),0,()=>{g.fillStyle='#120818';g.fillRect(-600,-600,2400,2000);for(let i=0;i<12;i++)box(g,'#2a1a2a',-200+i*130,1250,110,140,30,6);
 g.save();g.beginPath();g.rect(60,360,960,820);g.clip();g.fillStyle=grad(g,360,1180,'#7a2f8a','#ff8a4a','#ffd07a');g.fillRect(60,360,960,820);E(g,'#ffe0a8',540,1000,170,170,0);glow(g,540,1000,500,'rgba(255,200,120,.6)');
  g.fillStyle='#2a1020';g.fillRect(60,1040,960,200);const k=lerp(.6,.38,prog(lt,0,du));g.globalAlpha=1;camel(g,lerp(500,640,prog(lt,0,du)),1050,k,t,{walk:5,c:'#2a1020',d:'#2a1020',noShadow:1,lid:0,rider:riderOn({...BOY(0),robe:'#2a1020',sleeve:'#2a1020',skin:'#2a1020',nose:'#2a1020',hair:'#2a1020',hatFn:hat('#2a1020','#2a1020'),eye:0,hl:[-120,-200],hr2:[90,-480]},{bc:'#2a1020'})});
  if(lt>du*.55)text(g,'THE END',540,560,110,{c:'#fff4d8',st:16,a:prog(lt,du*.55,du*.55+.3)});g.restore();g.strokeStyle='#3a2a3a';g.lineWidth=20;g.strokeRect(60,360,960,820)});R.glitch(g,lt,11);R.chip(g,t)}],
// back in our timeline
[s('end'),(g,lt,du,t)=>{cam(g,540,845,1.06-.05*prog(lt,0,du),0,()=>{g.fillStyle=grad(g,-300,1150,'#1a2a5a','#4a5a9a','#e8a070');g.fillRect(-600,-600,2400,1900);T.stars(g,t,50,500);E(g,'#fff6dc',820,330,60,60,0);glow(g,820,330,260,'rgba(255,250,220,.5)');
 mesa(g,200,1110,320,250,'#6a3a4a','#5a2a3a');P(g,'#c88a5a',()=>g.rect(-600,1100,2400,900),10);cactus(g,980,1200,.6);
 for(let i=0;i<5;i++)box(g,'#7a4a2a',-60+i*120,1000,22,200,4,6);box(g,'#7a4a2a',-80,1040,560,20,4,6);box(g,'#7a4a2a',-80,1110,560,20,4,6);
 at(g,240,1330,.85,0,()=>horse(g,0,0,1,t,{panic:1,look:1,rear:.15+.05*S(t*20)}));
 const wink=prog(t,w('end','purpose')-.1,w('end','purpose')+.1)>0&&t<w('end','purpose')+.9;camel(g,780,1330,.9,t,{flip:1,chew:6,lid:wink?1:.55,smile:1,look:[.6,0]});
 if(t>w('end','still')-.2){const b=back(prog(t,w('end','still')-.2,w('end','still')+.1));at(g,620,560,b,.04,()=>{box(g,'#fff',-150,-56,300,112,30,8);text(g,'BOO.',0,4,64,{c:'#a3273f',st:0})})}});R.chip(g,t,false)}],
];
K.run(shots,{head:['THE ARMY','BOUGHT CAMELS',104,R.CY],until:'plan',events:[[0,'whoosh',.5],[w('hook','camels'),'pop',.5],[w('hook','purpose')+.3,'slam',.35],[s('plan'),'whoosh',.4],[s('ship'),'splash',.4],[w('ship','texas'),'whoosh',.4],[s('loads'),'creak',.4],[w('loads','days'),'tick',.4],[s('horses'),'whoosh',.3],[w('horses','smell')+.4,'whoosh',.4],[s('war'),'boom',.4],[w('war','sold')+.3,'gavel',.35],[w('war','wander'),'cricket',.4],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('yes'),'whoosh',.4],[w('yes','orders')+.5,'slam',.4],[s('mail'),'rumble',.5],[s('cowboys'),'whoosh',.4],[w('cowboys','duels'),'tick',.4],[s('route'),'whoosh',.4],[w('route','hay')+.4,'pop',.5],[s('truck'),'whoosh',.4],[w('truck','camels'),'ding',.4],[s('movie'),'whoosh',.4],[s('end'),'rewind',.5],[e('end')-.2,'ding',.4]]});
