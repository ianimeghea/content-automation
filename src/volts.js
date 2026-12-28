const L=require('./lib'),T=require('./toon'),K=require('./kit')('volts'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,cam,char,grad,glow,puff,rng}=T,{s,e,w,talk}=K;
// ---------- cast (1900s clothes)
const bowler=c=>g=>{P(g,c,()=>{g.moveTo(-80,-60);g.quadraticCurveTo(-84,-170,0,-172);g.quadraticCurveTo(84,-170,80,-60)},9);P(g,c,()=>g.ellipse(0,-62,124,22,0,0,TAU),8);box(g,'#7a1e2a',-80,-84,160,16,4,0)};
const flatcap=c=>g=>{P(g,c,()=>{g.moveTo(-96,-50);g.quadraticCurveTo(-90,-150,10,-146);g.quadraticCurveTo(104,-138,96,-50)},9);P(g,c,()=>{g.moveTo(-40,-58);g.quadraticCurveTo(80,-84,150,-46);g.quadraticCurveTo(60,-36,-40,-48)},8)};
const bigHat=(c,f)=>g=>{P(g,c,()=>g.ellipse(0,-78,170,34,-.06,0,TAU),9);P(g,c,()=>{g.moveTo(-84,-80);g.quadraticCurveTo(-80,-170,0,-172);g.quadraticCurveTo(80,-170,84,-80)},9);for(let i=0;i<3;i++)E(g,f,-70+i*44,-140+(i%2)*14,30,24,6)};
const topHat=c=>g=>{box(g,c,-72,-250,144,180,8,9);box(g,'#7a1e2a',-72,-110,144,26,0,0);P(g,c,()=>g.ellipse(0,-74,124,20,0,0,TAU),8)};
const goggles=g=>{for(const q of[-1,1]){E(g,'#9fd8f0',q*40,-74,30,26,8)}box(g,'#5a3a1a',-100,-82,200,14,6,0);flatcap('#6b4a34')(g)};
const CLARA={robe:'#7b2f6a',trim:'#f3d9a0',sleeve:'#7b2f6a',skin:'#f6c79c',hair:'#6b4a34',seed:3,hatFn:bigHat('#3a2a4a','#ff9fb8')};
const HENRY={robe:'#3a3f4a',trim:'#d8d4cc',sleeve:'#3a3f4a',skin:'#efb084',hair:'#b8b0a0',seed:5,hatFn:bowler('#2a2a30')};
const EDISON={robe:'#4a4036',trim:'#e8e2d2',sleeve:'#4a4036',skin:'#f0b48a',hair:'#e8e6e0',seed:8};
const GENT=(i,o={})=>({robe:['#5a3f2e','#2f4f6f','#6d5d44'][i%3],trim:'#e8e0cc',sleeve:['#5a3f2e','#2f4f6f','#6d5d44'][i%3],skin:['#efb084','#d99a6c','#f6c79c'][i%3],hair:['#3a2418','#6b4a34','#1f1410'][i%3],seed:i*7+1,hatFn:[bowler('#2a2a30'),flatcap('#7a6a54'),topHat('#1f1f26')][i%3],...o});
const MECH={robe:'#3f6aa0',trim:'#f3b92e',sleeve:'#3f6aa0',skin:'#d99a6c',hair:'#3a2418',seed:11,hatFn:flatcap('#2f4f6f'),vest:g=>{box(g,'#2f5582',-70,-330,140,280,30,7);for(const x of[-46,46])box(g,'#f3b92e',x-8,-330,16,120,4,0);E(g,'#f3b92e',-30,-200,10,10,4);E(g,'#f3b92e',30,-200,10,10,4)}};
const TEEN={robe:'#e8e8ee',trim:'#d8304c',sleeve:'#e8e8ee',skin:'#efb084',hair:'#2a1a12',seed:13,hatFn:g=>P(g,'#2a1a12',()=>{g.moveTo(-90,-60);g.quadraticCurveTo(-40,-200,90,-150);g.quadraticCurveTo(60,-120,90,-80);g.quadraticCurveTo(0,-110,-90,-60)},8)};
const OILMAN={robe:'#e8dcc0',trim:'#8a5a2b',sleeve:'#e8dcc0',skin:'#efb084',hair:'#6b4a34',seed:15,hatFn:g=>{P(g,'#f1e4c4',()=>{g.moveTo(-70,-70);g.quadraticCurveTo(-70,-190,0,-176);g.quadraticCurveTo(70,-190,70,-70)},9);P(g,'#f1e4c4',()=>{g.moveTo(-170,-70);g.quadraticCurveTo(-150,-40,0,-50);g.quadraticCurveTo(150,-40,170,-70);g.quadraticCurveTo(160,-100,120,-80);g.quadraticCurveTo(0,-100,-120,-80);g.quadraticCurveTo(-160,-100,-170,-70)},8);box(g,'#8a5a2b',-70,-96,140,18,4,0)}};
// ---------- props
function wheel(g,x,y,r,a,c='#e8d8b0',sp=10,tyre='#1f1a1c'){at(g,x,y,1,a,()=>{E(g,tyre,0,0,r,r,8);E(g,c,0,0,r*.78,r*.78,6);g.strokeStyle=INK;g.lineWidth=6;for(let i=0;i<sp;i++){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(i/sp*TAU)*r*.76,S(i/sp*TAU)*r*.76);g.stroke()}E(g,'#c9a24a',0,0,r*.2,r*.2,6)})}
// tiny head for drivers
const mini=(g,x,y,k,o,t)=>at(g,x,y,k,0,()=>T.head(g,o,t));
// electric brougham (tall glass box on wheels), origin on the ground at its middle, ~640 long. roll = px rolled
function elec(g,x,y,k,t,o={}){at(g,x,y,k,0,()=>{if(o.flip)g.scale(-1,1);const c=o.c||'#2f5f8a',r=o.roll||0,b=S(t*7)*2;
 g.fillStyle='rgba(10,4,20,.3)';g.beginPath();g.ellipse(0,6,330,26,0,0,TAU);g.fill();g.translate(0,b);
 P(g,c,()=>{g.moveTo(-300,-110);g.lineTo(-300,-230);g.quadraticCurveTo(-300,-260,-270,-260);g.lineTo(-190,-260);g.lineTo(-170,-470);g.quadraticCurveTo(-166,-500,-130,-500);g.lineTo(160,-500);g.quadraticCurveTo(196,-500,200,-470);g.lineTo(220,-300);g.quadraticCurveTo(300,-290,310,-210);g.lineTo(310,-110);g.quadraticCurveTo(0,-90,-300,-110)},10);
 box(g,'#1f1a1c',-320,-130,640,30,12,7);
 for(const[x0,x1]of[[-150,-10],[20,175]])P(g,'rgba(200,235,255,.75)',()=>{g.moveTo(x0,-470);g.lineTo(x1,-470);g.lineTo(x1+(x1>0?14:0),-300);g.lineTo(x0-(x0<-100?8:0),-300)},7);
 if(o.driver)mini(g,95,-380,.52,o.driver,t);if(o.pass)mini(g,-80,-380,.52,o.pass,t);
 g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=8;g.beginPath();g.moveTo(40,-450);g.lineTo(10,-410);g.stroke();
 box(g,'#c9a24a',225,-250,70,16,6,5);E(g,'#ffe9a8',300,-180,22,26,6);box(g,'#c9a24a',-40,-250,40,14,5,4);
 if(o.bolt!==0)at(g,-235,-200,.9,0,()=>bolt(g,0,0,1,'#FFD93D'));
 wheel(g,-200,-80,86,r/86);wheel(g,200,-80,86,r/86)})}
// Model T (black, open, upright), origin on ground middle, ~600 long
function modelT(g,x,y,k,t,o={}){at(g,x,y,k,0,()=>{if(o.flip)g.scale(-1,1);const c=o.c||'#1f1f26',r=o.roll||0,sh=o.shake?S(t*40)*4:0;
 g.fillStyle='rgba(10,4,20,.3)';g.beginPath();g.ellipse(0,6,320,24,0,0,TAU);g.fill();g.translate(0,sh);
 g.strokeStyle=INK;g.lineWidth=12;for(const x0 of[-210,-40]){g.beginPath();g.moveTo(x0,-250);g.lineTo(x0,-420);g.stroke()}P(g,c,()=>{g.moveTo(-250,-430);g.quadraticCurveTo(-120,-470,10,-430);g.lineTo(10,-410);g.lineTo(-250,-410)},8);
 if(o.driver)mini(g,-100,-335,.5,o.driver,t);
 P(g,c,()=>{g.moveTo(-290,-110);g.lineTo(-290,-270);g.quadraticCurveTo(-200,-300,-60,-270);g.lineTo(-40,-200);g.lineTo(130,-210);g.lineTo(150,-110)},10);
 box(g,c,120,-250,150,140,10,9);box(g,'#c9a24a',262,-262,40,160,8,8);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=4;for(let i=0;i<4;i++){g.beginPath();g.moveTo(140+i*30,-240);g.lineTo(140+i*30,-124);g.stroke()}
 g.strokeStyle=INK;g.lineWidth=10;g.beginPath();g.moveTo(-10,-200);g.lineTo(-20,-330);g.stroke();P(g,'rgba(200,235,255,.6)',()=>g.rect(-26,-330,20,110),6);
 P(g,c,()=>{g.moveTo(-330,-90);g.quadraticCurveTo(-300,-170,-200,-150);g.lineTo(-200,-110)},7);P(g,c,()=>{g.moveTo(330,-90);g.quadraticCurveTo(300,-170,200,-150);g.lineTo(200,-110)},7);
 E(g,'#ffe9a8',290,-170,18,22,6);
 if(o.crank!==0){g.strokeStyle=INK;g.lineWidth=12;g.lineCap='round';const a=o.crankA||0;g.beginPath();g.moveTo(300,-130);g.lineTo(330,-130);g.lineTo(330+Math.cos(a)*44,-130+S(a)*44);g.stroke()}
 wheel(g,-200,-80,80,r/80,'#d8c8a0',12);wheel(g,200,-80,80,r/80,'#d8c8a0',12)})}
// hot rod 1955, low and long, origin ground middle ~680 long
function rod(g,x,y,k,t,o={}){at(g,x,y,k,0,()=>{if(o.flip)g.scale(-1,1);const c=o.c||'#d8304c',r=o.roll||0;
 g.fillStyle='rgba(10,4,20,.3)';g.beginPath();g.ellipse(0,6,350,24,0,0,TAU);g.fill();
 P(g,'rgba(200,235,255,.6)',()=>{g.moveTo(-130,-210);g.lineTo(-60,-300);g.lineTo(40,-300);g.lineTo(80,-210)},8);if(o.driver)mini(g,-20,-265,.5,o.driver,t);
 P(g,c,()=>{g.moveTo(-340,-100);g.quadraticCurveTo(-350,-190,-250,-210);g.lineTo(200,-210);g.quadraticCurveTo(330,-200,345,-130);g.lineTo(345,-100);g.quadraticCurveTo(0,-80,-340,-100)},10);
 g.save();g.beginPath();g.rect(80,-210,270,120);g.clip();for(let i=0;i<4;i++)P(g,i%2?'#ffd93d':'#ff7a2b',()=>{const y=-180+i*22;g.moveTo(340,y-20);g.quadraticCurveTo(220,y-40,150-i*20,y);g.quadraticCurveTo(220,y+6,340,y+20)},5);g.restore();
 box(g,'#d8d4cc',-360,-120,90,26,10,6);box(g,'#d8d4cc',320,-120,50,26,10,6);E(g,'#fff3c0',330,-160,16,18,5);
 const tw=n=>at(g,n,-82,1,r/(n<0?96:80),()=>{E(g,'#1f1a1c',0,0,n<0?96:80,n<0?96:80,8);E(g,'#e8e8ee',0,0,40,40,6);E(g,'#d8304c',0,0,14,14,4);g.strokeStyle='#e8e8ee';g.lineWidth=4;for(let i=0;i<5;i++){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(i/5*TAU)*38,S(i/5*TAU)*38);g.stroke()}});tw(-210);tw(230)})}
function bolt(g,x,y,k,c='#FFD93D'){at(g,x,y,k,0,()=>P(g,c,()=>{g.moveTo(10,-60);g.lineTo(-34,8);g.lineTo(-4,8);g.lineTo(-14,60);g.lineTo(34,-10);g.lineTo(4,-10);g.lineTo(14,-60)},6))}
// battery: origin at bottom centre, ~200 tall
function battery(g,x,y,k,lvl=1,r=0,lbl){at(g,x,y,k,r,()=>{box(g,'#2a2a30',-70,-200,140,200,18,9);box(g,'#c9a24a',-26,-226,52,30,6,7);const h=lvl*170;g.fillStyle=lvl>.3?'#6ee07a':'#ff5a5a';g.beginPath();g.roundRect(-52,-15-h,104,h,10);g.fill();bolt(g,0,-100,.9,'#fff');if(lbl)text(g,lbl,0,40,38,{c:'#fff',st:10})})}
// charging post: origin at ground, ~620 tall. glow 0..1
function post(g,x,y,k,t,gl=1,o={}){at(g,x,y,k,0,()=>{box(g,'#3a3f4a',-34,-560,68,560,12,9);box(g,'#c9a24a',-60,-30,120,30,8,8);box(g,'#c9a24a',-50,-590,100,40,10,8);P(g,'#fff6c8',()=>{g.moveTo(-46,-590);g.quadraticCurveTo(0,-700,46,-590)},8);
 glow(g,0,-620,180,`rgba(120,230,255,${.6*gl})`);bolt(g,0,-410,.9,'#FFD93D');box(g,'#ece6dc',-40,-300,80,60,8,6);text(g,o.lbl||'VOLTS',0,-270,22,{c:INK,st:0});
 if(o.cable){g.strokeStyle=INK;g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(30,-200);g.bezierCurveTo(...o.cable);g.stroke();g.strokeStyle='#d8304c';g.lineWidth=10;g.stroke()}})}
function plug(g,x,y,k,r=0){at(g,x,y,k,r,()=>{box(g,'#d8304c',-40,-30,80,60,14,8);for(const q of[-1,1])box(g,'#c9a24a',36,q*16-6,40,12,4,5)})}
function bubble(g,x,y,wd,ht,p,lines,o={}){if(p<=0)return;at(g,x,y,back(p),o.r||0,()=>{box(g,o.bg||'#fff',-wd/2,-ht/2,wd,ht,40,9);const tx=o.tail??-wd/4;P(g,o.bg||'#fff',()=>{g.moveTo(tx-20,ht/2-4);g.lineTo(tx+(o.tx??-40),ht/2+70);g.lineTo(tx+30,ht/2-4)},9);g.fillStyle=o.bg||'#fff';g.fillRect(tx-14,ht/2-16,40,22);
 lines.forEach((l,i)=>text(g,l[0],0,(i-(lines.length-1)/2)*(l[2]||60)*1.05,l[2]||60,{c:l[1]||INK,st:0}))})}
function sign(g,x,y,k,l1,l2,c='#f4efe2',r=0){at(g,x,y,k,r,()=>{box(g,'#6b4226',-12,-10,24,260,4,7);box(g,c,-200,-150,400,l2?150:110,12,9);text(g,l1,0,l2?-110:-95,46,{c:INK,st:0});if(l2)text(g,l2,0,-50,46,{c:'#a3273f',st:0})})}
function notes(g,x,y,t,n=4,c='#fff'){for(let i=0;i<n;i++){const a=(t*.7+i/n)%1;g.save();g.globalAlpha=1-a;at(g,x+a*120+S(t*3+i)*30,y-a*260,1,S(t*2+i)*.3,()=>{E(g,c,0,0,20,15,6,-.4);g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(17,-4);g.lineTo(17,-70);g.lineTo(40,-56);g.stroke()});g.restore()}}
function smoke(g,x,y,t,n=6,c='#5a5560',sz=1){for(let i=0;i<n;i++){const a=(t*1.3+i/n)%1;g.save();g.globalAlpha=(1-a)*.9;E(g,c,x-a*320,y-a*120+S(t*4+i)*20,(28+a*80)*sz,(24+a*64)*sz,0);g.restore()}}
function horse(g,x,y,k,t,o={}){at(g,x,y,k,0,()=>{if(o.flip)g.scale(-1,1);const c=o.c||'#a8662f',d='#6b3a1a',dr=o.drink?S(t*3)*.05:0;
 g.fillStyle='rgba(10,4,20,.25)';g.beginPath();g.ellipse(0,6,220,22,0,0,TAU);g.fill();
 for(const q of[-130,-90,90,130])box(g,c,q-16,-200,32,200,10,7);P(g,c,()=>g.ellipse(0,-250,190,90,0,0,TAU),9);P(g,d,()=>{g.moveTo(-180,-280);g.quadraticCurveTo(-260,-220,-240,-120);g.quadraticCurveTo(-210,-200,-170,-240)},7);
 at(g,150,-300,1,(o.drink?.9:0)+dr,()=>{P(g,c,()=>{g.moveTo(-30,30);g.lineTo(40,-160);g.lineTo(110,-150);g.lineTo(60,40)},9);P(g,c,()=>g.ellipse(90,-170,90,46,.35,0,TAU),9);P(g,d,()=>{g.moveTo(30,-170);g.quadraticCurveTo(-10,-60,-30,20);g.lineTo(-10,30);g.quadraticCurveTo(10,-60,50,-150)},6);
  P(g,c,()=>{g.moveTo(40,-200);g.lineTo(46,-250);g.lineTo(70,-206)},6);E(g,'#fff',80,-196,14,16,5);g.fillStyle=INK;g.beginPath();g.arc(84+(o.look||0)*4,-194,6,0,TAU);g.fill();if(o.brow){g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(62,-224);g.lineTo(100,-214);g.stroke()}E(g,d,160,-140,10,8,0)})})}
function trough(g,x,y,k){at(g,x,y,k,0,()=>{P(g,'#8a5a2b',()=>{g.moveTo(-200,-130);g.lineTo(200,-130);g.lineTo(170,0);g.lineTo(-170,0)},9);box(g,'#4aa3c9',-190,-130,380,22,6,5);g.strokeStyle='rgba(60,30,10,.4)';g.lineWidth=6;for(let i=1;i<4;i++){g.beginPath();g.moveTo(-200+i*100,-110);g.lineTo(-190+i*95,-4);g.stroke()}})}
// ---------- sets
function street(g,t,o={}){g.fillStyle=grad(g,-300,1150,'#6fb7d8','#cfe7ea','#ffe2a8');g.fillRect(-600,-600,2400,1900);E(g,'#fff6c8',o.sx??860,260,80,80,0);glow(g,o.sx??860,260,400,'rgba(255,230,160,.55)');K.clouds(g,t,4,120);
 const C=['#b8604a','#c98a5c','#9a5a4a','#d9b07a'],r=rng(7);for(let i=-1;i<5;i++){const x=i*300-40,h=360+r()*220;box(g,C[(i+4)%4],x,1060-h,300,h,0,9);box(g,'#6b4226',x-8,1060-h-26,316,30,4,8);for(let j=0;j<2;j++)for(let m=0;m<Math.floor(h/150);m++)box(g,(i+m+j)%3?'#fff1c4':'#7aa6c0',x+50+j*130,1060-h+50+m*140,70,90,6,6)}
 box(g,'#bfb6a6',-600,1060,2400,60,0,8);P(g,o.road||'#a89a86',()=>g.rect(-600,1120,2400,900),9);const q=rng(3);for(let i=0;i<30;i++)E(g,'rgba(80,60,40,.18)',q()*1700-300,1160+q()*600,20+q()*24,6+q()*6,0)}
function altBg(g,t,o={}){g.fillStyle=grad(g,-300,1150,'#2a0f5c','#8d3fd1','#ffb36b');g.fillRect(-600,-600,2400,1900);T.stars(g,t,40,500);E(g,'#ffe0a8',o.sx??840,320,80,80,0);glow(g,o.sx??840,320,420,'rgba(255,170,120,.55)')}
function altTown(g,t,o={}){altBg(g,t,o);const C=['#7a4a8a','#9a5a7a','#5a4a8a','#b86a6a'],r=rng(9);for(let i=-1;i<5;i++){const x=i*300-40,h=360+r()*220;box(g,C[(i+4)%4],x,1060-h,300,h,0,9);box(g,'#3a2050',x-8,1060-h-26,316,30,4,8);for(let j=0;j<2;j++)for(let m=0;m<Math.floor(h/150);m++)box(g,S(t*2+i+m+j)>-.7?'#ffe08a':'#6a4a8a',x+50+j*130,1060-h+50+m*140,70,90,6,6)}
 box(g,'#8a7a9a',-600,1060,2400,60,0,8);P(g,'#5a4a6a',()=>g.rect(-600,1120,2400,900),9)}
function shop(g,t,alt){g.fillStyle=alt?grad(g,-300,1200,'#3a1a6a','#6a3a8a'):grad(g,-300,1200,'#c9935a','#a66d3c');g.fillRect(-600,-600,2400,1900);
 for(let i=0;i<4;i++)box(g,alt?'#4a2a7a':'#8a5a3a',-100+i*330,300,20,800,0,0);box(g,'#6b4226',-200,520,1500,26,4,8);for(let i=0;i<7;i++)at(g,-60+i*170,516,1,0,()=>{box(g,['#4a4a52','#8a5a2b','#c9a24a'][i%3],-40,-90,80,90,8,7)});
 if(alt)glow(g,540,700,700,'rgba(92,225,230,.25)');T.floor(g,1170,alt?'#5a3a7a':'#b98454',alt?'#45285f':'#9a6a40')}
// ---------- shots
const PR=(lt,a,b)=>prog(lt,a,b);
const shots=[
// hook: silent electric glides down a 1900 street, horse stares
[0,(g,lt,du,t)=>cam(g,540,960,1.18+.04*prog(lt,0,du),0,()=>{street(g,t);horse(g,240,1300,.85,t,{look:1,brow:1});const x=lerp(1400,650,out(prog(lt,0,1.6)));elec(g,x,1340,.9,t,{roll:-x,driver:CLARA,pass:GENT(1)});notes(g,x+220,980,t,3,'#cff6ff')})],
[w('hook','batteries'),(g,lt,du,t)=>cam(g,540,880,1.25,0,()=>{street(g,t);elec(g,560,1330,1.05,t,{driver:GENT(0)});const p=back(prog(lt,0,.4));for(let i=0;i<3;i++)battery(g,330+i*170,1320-500*p,.85*p,1,S(t*4+i)*.08);K.stars(g,500,780,280,t)})],
// quiet: gas car smokes and bangs, electric lady serene
[s('quiet'),(g,lt,du,t)=>cam(g,540,980,1.2,0,()=>{street(g,t);modelT(g,340,1240,.72,t,{shake:1,driver:GENT(2,{eye:.4,brow:1,sweat:1})});smoke(g,120,1150,t,7,'#4a4550',1.1);const bg=back(prog(lt,.3,.6));if(bg>0)at(g,330,830,bg,-.1,()=>text(g,'BANG!',0,0,90,{c:'#ff7a2b',st:18}));
 elec(g,790,1410,.7,t,{driver:{...CLARA,smile:1,eye:.6}});text(g,'...',850,1030,90,{c:'#fff',st:14})})],
[w('quiet','crank'),(g,lt,du,t)=>cam(g,560,900,1.2,0,()=>{street(g,t);const kick=prog(lt,.5,.8),a=lt<.5?-lt*12:-6-kick*20;modelT(g,330,1330,.95,t,{crankA:a});
 const sp=kick*TAU*1.5;at(g,860,1330,1,0,()=>{g.rotate(0);char(g,0,0,1,{...GENT(0),lean:-.15*kick-.15,eye:lerp(1,1.4,kick),brow:kick>0?1:-.4,mouth:kick*.8,sweat:1,hl:[-240,-120],hr2:[-230,-180],flip:0},t)});if(kick>0)K.stars(g,860,720,150,t)})],
// clara
[s('clara'),(g,lt,du,t)=>cam(g,540,980,1.15-.04*prog(lt,0,du),0,()=>{street(g,t);char(g,1000,1240,.7,{...HENRY,look:[-.8,0],brow:-.5,eye:.8,hl:[-100,-160],hr2:[110,-150]},t);elec(g,640,1320,.85,t,{c:'#1f1f26'});
 char(g,310,1410,1,{...CLARA,smile:1,eye:.7,look:[.5,-.1],hl:[-120,-150],hr2:[190,-330],pointR:1},t);
 const p=prog(lt,.2,.6);at(g,340,650,back(p),-.04,()=>{box(g,'#7b2f6a',-200,-50,400,100,26,9);text(g,'CLARA FORD',0,4,52,{c:'#fff',st:0})});bubble(g,850,720,220,130,prog(lt,1.2,1.5),[['Hmph.',INK,50]],{tail:20,tx:-20})})],
// starter 1912: button pressed, crank flies into the bin
[s('starter'),(g,lt,du,t)=>{cam(g,560,960,1.15,0,()=>{street(g,t);const pr=w('starter','killed')-s('starter'),fl=prog(lt,pr,pr+.8);modelT(g,380,1330,.95,t,{crank:fl>0?0:1,c:'#7a1e2a',driver:GENT(1,{smile:fl>0?1:0,eye:.8})});
 if(fl>0){const x=lerp(690,940,fl),y=lerp(1200,980,S(fl*Math.PI))+fl*200;at(g,x,y,1,fl*12,()=>{g.strokeStyle=INK;g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(-40,0);g.lineTo(20,0);g.lineTo(20,40);g.stroke()})}
 at(g,960,1340,1,0,()=>{P(g,'#8a8a92',()=>{g.moveTo(-80,-180);g.lineTo(80,-180);g.lineTo(64,0);g.lineTo(-64,0)},9);box(g,'#6a6a72',-90,-196,180,24,8,8)});
 const bp=back(prog(lt,.1,.4));at(g,560,640,bp,0,()=>{box(g,'#4a4a52',-150,-90,300,180,30,9);const d=prog(lt,pr-.3,pr-.1)*10;E(g,'#d8304c',0,d,70,60,9);text(g,'START',0,d,36,{c:'#fff',st:0})})});R.year(g,'1912',prog(lt,0,.3),false)}],
// cheap: line of Model Ts with cheap tags vs one fancy pricey electric
[s('cheap'),(g,lt,du,t)=>cam(g,540,960,1.1,0,()=>{shop(g,t);const sh=lt*300;for(let i=0;i<4;i++){const x=((i*420+sh)%1680)-300;modelT(g,x,1110,.62,t,{roll:sh,crank:0});at(g,x+40,860,1,S(t*4+i)*.1,()=>{box(g,'#f4efe2',-56,-38,112,76,8,6);text(g,'$',0,2,54,{c:'#2f7f3a',st:0})})}
 elec(g,640,1400,.8,t,{c:'#7b2f6a',bolt:0});at(g,640,920,1,.08,()=>{box(g,'#f4efe2',-130,-50,260,100,10,7);text(g,'$$$$',0,2,62,{c:'#a3273f',st:0})});char(g,180,1420,.8,{...GENT(1),eye:.6,brow:-.6,sweat:1,look:[.8,0],hl:[-110,-160],hr2:[110,-160]},t)})],
[w('cheap','Gas'),(g,lt,du,t)=>cam(g,540,860,1.1,0,()=>{shop(g,t);K.rays(g,'rgba(255,220,120,.25)',540,760,t,24);at(g,540,1300,1,0,()=>{box(g,'#d8304c',-120,-520,240,520,24,10);box(g,'#f4efe2',-80,-460,160,120,12,7);text(g,'GAS',0,-400,56,{c:INK,st:0});box(g,'#fff6c8',-70,-620,140,110,50,9);g.strokeStyle=INK;g.lineWidth=18;g.beginPath();g.moveTo(120,-260);g.quadraticCurveTo(220,-200,200,-60);g.stroke()});
 const p=back(prog(lt,.15,.5));at(g,540,580,p,0,()=>P(g,'#ffd93d',()=>{g.moveTo(-110,40);g.lineTo(-130,-70);g.lineTo(-60,-10);g.lineTo(0,-100);g.lineTo(60,-10);g.lineTo(130,-70);g.lineTo(110,40)},9));K.stars(g,540,800,340,t)})],
// edison + ford build an electric car; then it goes on a literal shelf
[s('edison'),(g,lt,du,t)=>cam(g,540,860,1,0,()=>{shop(g,t);elec(g,540,1260,.75,t,{c:'#1f1f26'});char(g,170,1360,.9,{...HENRY,smile:1,look:[.6,-.2],hl:[-110,-150],hr2:[150,-420],pointR:1},t);char(g,910,1360,.9,{...EDISON,smile:1,eye:1.1,look:[-.6,-.2],hl:[-160,-380],hr2:[110,-160],heldL:g=>battery(g,0,40,.5,1)},t);
 at(g,540,580,back(prog(lt,.2,.5)),0,()=>{box(g,'#4a4036',-210,-50,420,100,26,9);text(g,'FORD + EDISON',0,4,46,{c:'#fff',st:0})})})],
[w('edison','shelved'),(g,lt,du,t)=>{cam(g,540,860,1,0,()=>{shop(g,t);const up=ease(prog(lt,0,.9));box(g,'#6b4226',160,700,760,34,4,9);for(const x of[220,860])box(g,'#4a3020',x-14,734,28,80,4,7);elec(g,540,lerp(1250,700,up),.55,t,{c:'#1f1f26',bolt:0});
 const d=prog(lt,1,2);if(d>0){g.fillStyle=`rgba(230,220,200,${.5*d})`;for(let i=0;i<20;i++)g.fillRect(380+i*16,400+((i*53)%260),6,6)}at(g,300,1120,1,0,()=>{for(let i=0;i<3;i++)box(g,'#8a5a2b',-120+i*10,-i*90-90,240,90,6,8);});
 char(g,820,1360,.85,{...HENRY,eye:.6,brow:-.3,look:[-.4,-.8],hl:[-140,-560*up-200],hr2:[130,-170]},t)});R.year(g,'1914',prog(lt,.2,.5),false)}],
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// hums
[s('hums'),(g,lt,du,t)=>{cam(g,540,860,1.15,0,()=>{shop(g,t,1);const p=back(prog(lt,.1,.5));battery(g,540,1230,1.8*p,lerp(.1,1,prog(lt,.3,1.4)));K.stars(g,540,860,300,t);char(g,880,1420,.8,{...EDISON,smile:1,eye:1.2,brow:1,hl:[-160,-460],hr2:[160,-460]},t);
 at(g,540,540,back(prog(lt,.6,.9)),-.05,()=>text(g,'IT WORKS!',0,0,96,{c:R.GOLD,st:20}))});R.glitch(g,lt,1);R.chip(g,t)}],
[w('hums','roar'),(g,lt,du,t)=>{cam(g,540,860,1,0,()=>{altTown(g,t);const x=lerp(-300,540,out(prog(lt,0,.9)));modelT(g,x,1330,1,t,{c:'#2f7f8a',crank:0,roll:x,driver:GENT(0,{smile:1,eye:.6})});battery(g,x+190,1150,.4,1);notes(g,x+260,930,t,5,'#cff6ff');
 for(let i=0;i<3;i++)at(g,x-90+i*70,820+S(t*3+i)*6,1,0,()=>{E(g,'#8fd3ff',0,0,30,24,6);E(g,'#ffd93d',26,4,12,6,4)});
 const hm=prog(t,w('hums','hums')-.1,w('hums','hums')+.2);if(hm>0)at(g,780,640,back(hm),.06,()=>text(g,'hmmmm',0,0,90,{c:R.CY,st:18}))});R.glitch(g,lt,2);R.chip(g,t)}],
// posts 1920: charging post next to the horse trough
[s('posts'),(g,lt,du,t)=>{cam(g,540,860,1,0,()=>{altTown(g,t);post(g,520,1320,1,t,.6+.4*S(t*4),{cable:[80,-60,100,-20,130,-110]});trough(g,230,1330,.9);horse(g,190,1380,.8,t,{drink:1});elec(g,860,1420,.75,t,{c:'#2f7f8a',driver:GENT(2,{eye:.3})});plug(g,660,1210,.6,0)});R.year(g,'1920',prog(lt,0,.3));R.glitch(g,lt,3);R.chip(g,t)}],
// fill her up
[s('fill'),(g,lt,du,t)=>{cam(g,540,880,1.15,0,()=>{altTown(g,t);post(g,220,1320,1,t,1,{lbl:'CHARGE',cable:[140,-80,330,-40,360,-200]});char(g,540,1400,1.05,{...MECH,mouth:talk('fill',t),eye:.8,brow:.3,hl:[-200,-160],hr2:[180,-380],heldR:g=>plug(g,0,0,1.1,-.6)},t);
 at(g,860,640,1,0,()=>{E(g,'#f4efe2',0,0,110,110,9);g.strokeStyle=INK;g.lineWidth=12;g.lineCap='round';const a=t*6;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*80,S(a)*80);g.moveTo(0,0);g.lineTo(Math.cos(a/12)*55,S(a/12)*55);g.stroke()});text(g,'3 HRS',860,800,50,{c:'#fff',st:12})});R.glitch(g,lt,4);R.chip(g,t)}],
// trips: the 60-mile motel strip
[s('trips'),(g,lt,du,t)=>{cam(g,540,860,1,0,()=>{altBg(g,t,{sx:200});P(g,'#c98a5a',()=>g.rect(-600,1000,2400,1000),9);P(g,'#5a4a6a',()=>{g.moveTo(440,1000);g.lineTo(640,1000);g.lineTo(1400,1900);g.lineTo(-320,1900)},9);
 const sp=lt*.5;for(let i=4;i>=0;i--){const z=((i/5+sp)%1),y=1000+z*z*900,k=.2+z*z*1.4,xx=540+(140+z*900)*.6;at(g,xx,y,k,0,()=>{box(g,'#6b4226',-10,-300,20,300,4,6);box(g,'#d8304c',-150,-440,300,140,18,8);text(g,'MOTEL',0,-370,62,{c:'#ffe08a',st:0})})}
 elec(g,520,1440,.72,t,{c:'#2f7f8a',driver:GENT(1,{eye:.3})});battery(g,520,1080,.5,.2+.1*S(t*6));sign(g,180,1240,.85,'NEXT MOTEL','60 MILES')});R.glitch(g,lt,5);R.chip(g,t)}],
// oil: Texas oilman sadly oils a squeaky hinge
[s('oil'),(g,lt,du,t)=>{cam(g,540,860,1,0,()=>{altBg(g,t);P(g,'#c98a5a',()=>g.rect(-600,1060,2400,1000),9);at(g,760,1080,1,0,()=>{g.strokeStyle=INK;g.lineWidth=14;for(const q of[-1,1]){g.beginPath();g.moveTo(q*150,0);g.lineTo(q*30,-620);g.stroke()}for(let i=1;i<5;i++){g.beginPath();g.moveTo(-150+i*24,-i*120);g.lineTo(150-i*24,-i*120);g.stroke()}
  const gu=Math.abs(S(t*3));for(let i=0;i<10;i++)E(g,'#1f1a1c',S(i*2+t*4)*30,-640-i*55*(.5+gu*.5),30+i*7,26+i*5,0)});
 at(g,280,1320,1,0,()=>{box(g,'#8a5a2b',-60,-560,40,560,4,8);P(g,'#b8804a',()=>g.rect(-20,-560,200,560),8);const sq=S(t*14)*.04;E(g,'#c9a24a',-20,-420,20,20,6)});
 char(g,560,1380,.85,{...OILMAN,eye:.5,brow:-.6,look:[-.8,0],hl:[-260,-310],hr2:[130,-170],heldL:g=>{at(g,0,0,1,-.4,()=>{P(g,'#c9a24a',()=>g.ellipse(0,0,40,30,0,0,TAU),7);g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(-30,-10);g.lineTo(-100,-40);g.stroke()})}},t);
 text(g,'squeak',150,780,54,{c:'#fff',st:12,a:prog(lt,.2,.4)});sign(g,900,1380,.75,'TEXAS OIL','FOR HINGES')});R.glitch(g,lt,6);R.chip(g,t)}],
// smog: LA clear sky, silent jam
[s('smog'),(g,lt,du,t)=>{cam(g,540,860,1,0,()=>{g.fillStyle=grad(g,-300,1150,'#5a2fb0','#7fd0ff','#ffe6b0');g.fillRect(-600,-600,2400,1900);E(g,'#fff6c8',860,300,80,80,0);glow(g,860,300,420,'rgba(255,240,170,.6)');
 P(g,'#8a6aa0',()=>{g.moveTo(-600,1000);g.lineTo(-100,700);g.lineTo(300,900);g.lineTo(700,640);g.lineTo(1100,880);g.lineTo(1700,1000)},9);text(g,'LOS ANGELES',540,860,64,{c:'#fff',st:14});
 for(const x of[60,1020])at(g,x,1100,1,S(t+x)*.02,()=>{g.strokeStyle=INK;g.lineWidth=30;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(20,-200,0,-400);g.stroke();g.strokeStyle='#8a6a3a';g.lineWidth=16;g.stroke();for(let i=0;i<6;i++)at(g,0,-400,1,-Math.PI/2+(i-2.5)*.6,()=>P(g,'#3f8f4a',()=>{g.moveTo(0,0);g.quadraticCurveTo(90,-40,190,16);g.quadraticCurveTo(90,8,0,0)},6))});
 P(g,'#5a4a6a',()=>g.rect(-600,1100,2400,900),9);const C=['#2f7f8a','#d8304c','#c9a24a','#7b2f6a','#3f6aa0'];for(let r=0;r<2;r++)for(let i=0;i<4;i++){const x=-60+i*330+r*160+S(t*.5+i)*4;elec(g,x,1220+r*170,.42+r*.1,t,{c:C[(i+r*2)%5],bolt:0,driver:GENT(i+r,{eye:.4,brow:-.4})})}
 text(g,'...',740,1050,70,{c:'#fff',st:12})});R.glitch(g,lt,7);R.chip(g,t)}],
// rods 1955
[s('rods'),(g,lt,du,t)=>{cam(g,540,960,1.1,0,()=>{altBg(g,t,{sx:180});P(g,'#5a4a6a',()=>g.rect(-600,1060,2400,1000),9);at(g,760,1060,1,0,()=>{box(g,'#e8e8ee',-260,-360,520,360,20,9);box(g,'#d8304c',-280,-420,560,80,30,9);text(g,'DRIVE-IN',0,-378,52,{c:'#fff',st:0});for(let i=0;i<3;i++)box(g,'#7fd0ff',-220+i*150,-300,120,140,10,6)});
 const x=lerp(400,410,S(t*30)*.5+.5);rod(g,x,1340,1,t,{driver:{...TEEN,mouth:.9,eye:1.2,brow:1}});const v=back(prog(t,w('rods','noises')-.2,w('rods','noises')+.1));if(v>0)at(g,400,800,v,-.08,()=>text(g,'VROOOM!',0,0,100,{c:'#ff7a2b',st:22}));
 char(g,920,1300,.6,{robe:'#ff9fb8',trim:'#fff',sleeve:'#ff9fb8',skin:'#f6c79c',hair:'#e0b050',seed:17,eye:.3,brow:-.4,look:[-.8,0],hl:[-110,-150],hr2:[110,-150],armsFront:1},t)});R.year(g,'1955',prog(lt,0,.3));R.glitch(g,lt,8);R.chip(g,t)}],
// end: museum, our timeline
[s('end'),(g,lt,du,t)=>{cam(g,540,860,1.08-.06*prog(lt,0,du),0,()=>{g.fillStyle=grad(g,-300,1200,'#e9dfcf','#cbbba2');g.fillRect(-600,-600,2400,1900);for(let i=0;i<3;i++)box(g,'#b8a68a',-200+i*500,300,300,400,4,8);T.floor(g,1180,'#a88d6a','#937a5a');
 at(g,540,520,1,0,()=>{box(g,'#c9a24a',-130,-150,260,300,8,10);box(g,'#f4efe2',-106,-126,212,252,4,6);T.head(g,{...CLARA,smile:1,eye:.5,brow:-.3},t)});
 elec(g,320,1300,.7,t,{c:'#1f1f26',bolt:0});for(const x of[80,560])box(g,'#c9a24a',x-10,1080,20,220,6,7);g.strokeStyle='#a3273f';g.lineWidth=12;g.beginPath();g.moveTo(80,1110);g.quadraticCurveTo(320,1180,560,1110);g.stroke();box(g,'#f4efe2',220,1330,200,60,6,6);text(g,'ELECTRIC, 1914',320,1360,24,{c:INK,st:0});
 const sl=prog(lt,1.4,2.4);at(g,lerp(1300,830,out(sl)),1320,.6,0,()=>{box(g,'#e8e8ee',-300,-260,600,170,60,9);box(g,'rgba(200,235,255,.8)',-170,-330,330,90,30,7);wheel(g,-180,-80,70,0,'#9a9aa0',5);wheel(g,190,-80,70,0,'#9a9aa0',5)});post(g,1000,1320,.55,t,.6)});R.chip(g,t,false)}],
];
K.run(shots,{head:['1 IN 3 CARS','WAS ELECTRIC',100,R.CY],until:'quiet',events:[[0,'whoosh',.4],[w('hook','batteries'),'pop',.5],[s('quiet')+.35,'boom',.35],[w('quiet','crank')+.5,'slam',.4],[s('clara'),'whoosh',.4],[w('starter','killed')+.1,'pop',.5],[w('starter','killed')+.7,'creak',.3],[s('cheap'),'whoosh',.4],[w('cheap','Gas')+.15,'ding',.5],[s('edison'),'whoosh',.4],[w('edison','shelved'),'creak',.4],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('hums')+.1,'up',.5],[w('hums','roar'),'whoosh',.4],[s('posts'),'whoosh',.4],[s('fill')-.05,'pop',.4],[s('trips'),'whoosh',.4],[s('oil'),'whoosh',.4],[s('oil')+.4,'creak',.3],[s('smog'),'whoosh',.4],[s('rods'),'whoosh',.4],[s('end'),'whoosh',.5],[e('end')-.2,'ding',.4]]});
