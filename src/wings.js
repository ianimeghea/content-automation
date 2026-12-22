const L=require('./lib'),T=require('./toon'),K=require('./kit')('wings'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,shade,at,cam,char,grad,glow,puff,rng}=T,{s,e,w,talk,rays}=K;
// ---------- cast
const turban=(c='#f4efe2',b='#d8b66a')=>g=>{P(g,c,()=>{g.moveTo(-100,-30);g.quadraticCurveTo(-120,-150,0,-160);g.quadraticCurveTo(120,-150,100,-30);g.quadraticCurveTo(0,-70,-100,-30)},9);g.strokeStyle='rgba(60,30,20,.25)';g.lineWidth=7;for(const k of[0,1,2]){g.beginPath();g.moveTo(-96,-52-k*30);g.quadraticCurveTo(0,-90-k*26,96,-52-k*30);g.stroke()}E(g,b,0,-74,15,17,6);E(g,'#c8303c',0,-74,6,7,0)};
const FIR={robe:'#2f7f8a',trim:'#f3b92e',sleeve:'#2f7f8a',skin:'#c98a5c',beard:'#ece8e0',nose:'#b07048',hatFn:turban(),seed:4};
const RB=['#a3473a','#6d7d54','#7a4b7e','#c98a3c','#4f6f9c','#93506a'],SKN=['#c98a5c','#e0a878','#b5774c','#f0b98b'];
const AND=(i,o={})=>({robe:RB[i%6],trim:'#e8d29a',sleeve:RB[i%6],skin:SKN[i%4],seed:i*7+3,beard:i%3==1?'#3a2418':null,...(i%2?{hatFn:turban(['#f4efe2','#e8c04a','#c8dce8'][i%3])}:{hair:['#2a1a12','#4a3020','#1f1410'][i%3]}),...o});
// ---------- props
const FC=['#8a5a32','#f4efe2','#a8743c','#e8d8b8'];
function feather(g,x,y,len,wid,r,c){at(g,x,y,1,r,()=>{P(g,c,()=>{g.moveTo(0,0);g.quadraticCurveTo(wid,len*.4,0,len);g.quadraticCurveTo(-wid,len*.4,0,0)},5);g.strokeStyle='rgba(40,20,10,.45)';g.lineWidth=3;g.beginPath();g.moveTo(0,4);g.lineTo(0,len-8);g.stroke()})}
// one wing in char coords, shoulder at origin, pointing right; a = raise angle
function wing(g,a,n=1){at(g,0,0,1,-a,()=>{for(let i=0;i<9;i++){const x=40+i*48,l=lerp(190,120,i/8)*n;feather(g,x,6,l,30,.12-i*.02,FC[i%4])}for(let i=0;i<8;i++)feather(g,64+i*48,4,lerp(120,80,i/7)*n,26,.1,FC[(i+2)%4]);
 g.strokeStyle=INK;g.lineWidth=24;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(470,-14);g.stroke();g.strokeStyle='#b98a52';g.lineWidth=11;g.stroke();for(const x of[150,300,440]){g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(x,-14);g.lineTo(x,14);g.stroke()}})}
function wings(g,a,n){for(const q of[-1,1])at(g,q*80,-300,1,0,()=>{g.scale(q,1);wing(g,a,n)})}
function tailFan(g,big=1){for(let i=-4;i<=4;i++)at(g,0,-70,1,i*.2,()=>feather(g,0,0,210*big,40,0,['#e8c04a','#a8743c','#f4efe2'][Math.abs(i)%3]));E(g,'#8a5a32',0,-70,30,22,6)}
// flying person (front view). o: a flap angle, tail, c extra char opts, r tilt
function flyer(g,x,y,k,t,o={}){const a=o.a??0,hx=84+Math.cos(a)*330,hy=-300-S(a)*330;at(g,x,y,k,o.r||0,()=>char(g,0,0,1,{...FIR,noShadow:1,back:g=>{if(o.tail)tailFan(g,o.tail);wings(g,a,o.n||1)},hl:[-hx,hy],hr2:[hx,hy],...(o.c||{})},t))}
// side bird, faces right. o: c colour, fl flap phase speed, tail spread
function bird(g,x,y,k,t,o={}){const f=S(t*(o.fl??14)+(o.ph||0));at(g,x,y,k,o.r||0,()=>{const c=o.c||'#f4efe2';
 for(let i=-1;i<=1;i++)at(g,-58,0,1,Math.PI+i*(o.tail?.42:.14),()=>feather(g,0,0,o.tail?70:50,18,-Math.PI/2,c));
 P(g,c,()=>g.ellipse(0,0,62,40,0,0,TAU),7);E(g,c,52,-30,30,28,7);P(g,'#f3a82e',()=>{g.moveTo(76,-36);g.lineTo(108,-26);g.lineTo(76,-18)},5);E(g,'#fff',60,-36,10,11,4);g.fillStyle=INK;g.beginPath();g.arc(62+(o.lx||0)*3,-35,o.pupil||5,0,TAU);g.fill();
 if(o.brow){g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(48,-56);g.lineTo(72,-50+o.brow*8);g.stroke()}
 at(g,-6,-10,1,-.4-f*.6,()=>P(g,o.wc||'#dcd6c8',()=>g.ellipse(-30,0,48,20,0,0,TAU),6));if(o.feet!==0)for(const q of[-10,12]){g.strokeStyle='#f3a82e';g.lineWidth=6;g.beginPath();g.moveTo(q,36);g.lineTo(q,56);g.stroke()}})}
function goose(g,x,y,k,t,o={}){at(g,x,y,k,0,()=>{g.fillStyle='rgba(10,4,20,.3)';g.beginPath();g.ellipse(0,6,120,18,0,0,TAU);g.fill();for(const q of[-26,20]){g.strokeStyle='#f3a82e';g.lineWidth=12;g.beginPath();g.moveTo(q,-60);g.lineTo(q,0);g.lineTo(q+22,4);g.stroke()}
 const bald=o.bald||0;P(g,bald>.5?'#f2b9a4':'#f4efe2',()=>g.ellipse(0,-110,110,70,0,0,TAU),9);if(bald>.5)for(let i=0;i<14;i++){const r=rng(i+5);E(g,'#e09a88',-80+r()*160,-150+r()*80,5,5,0)}else for(let i=-1;i<=1;i++)at(g,-100,-120,1,Math.PI+i*.3,()=>feather(g,0,0,60,18,-Math.PI/2,'#f4efe2'));
 g.strokeStyle=INK;g.lineWidth=46;g.lineCap='round';g.beginPath();g.moveTo(60,-140);g.quadraticCurveTo(80,-220,70,-260);g.stroke();g.strokeStyle=bald>.5?'#f2b9a4':'#f4efe2';g.lineWidth=30;g.stroke();
 E(g,bald>.5?'#f2b9a4':'#f4efe2',80,-280,42,36,8);P(g,'#f3a82e',()=>{g.moveTo(112,-290);g.lineTo(160,-276);g.lineTo(112,-262)},6);E(g,'#fff',88,-292,12,13,4);g.fillStyle=INK;g.beginPath();g.arc(o.look??86,-292,6,0,TAU);g.fill();g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(70,-318);g.lineTo(104,-306+(o.brow??-1)*-8);g.stroke()})}
function lute(g,x,y,k,r){at(g,x,y,k,r,()=>{box(g,'#6b4226',-12,-250,24,180,6,7);box(g,'#4a2c18',-22,-290,44,50,8,7);P(g,'#c98a3c',()=>g.ellipse(0,0,80,100,0,0,TAU),9);E(g,'#3a2010',0,-20,22,22,5);g.strokeStyle='rgba(255,240,200,.8)';g.lineWidth=2;for(const q of[-6,0,6]){g.beginPath();g.moveTo(q,-280);g.lineTo(q,60);g.stroke()}box(g,'#4a2c18',-30,50,60,14,4,5)})}
function waterClock(g,x,y,k,t){at(g,x,y,k,0,()=>{box(g,'#6b4226',-110,-20,220,24,4,7);for(const q of[-1,1])box(g,'#6b4226',q*90-10,-330,20,320,4,7);box(g,'#6b4226',-110,-340,220,22,4,7);
 P(g,'#c9773a',()=>{g.moveTo(-80,-470);g.lineTo(80,-470);g.quadraticCurveTo(90,-360,30,-340);g.lineTo(-30,-340);g.quadraticCurveTo(-90,-360,-80,-470)},8);E(g,'#e0a050',0,-470,82,16,7);
 const dp=(t*1.6)%1;g.fillStyle='#8fd3ff';g.beginPath();g.arc(0,-330+dp*180,8,0,TAU);g.fill();P(g,'#c9773a',()=>{g.moveTo(-80,-140);g.lineTo(80,-140);g.lineTo(70,-30);g.lineTo(-70,-30)},8);g.fillStyle='#6ab8e0';g.fillRect(-72,-100,144,64);
 box(g,'#f4efe2',90,-260,26,200,4,5);for(let i=0;i<6;i++){g.fillStyle=INK;g.fillRect(96,-240+i*32,14,4)}const fy=-120-((t*.05)%1)*60;g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(0,fy);g.lineTo(96,fy-40);g.stroke();E(g,'#e8c04a',0,fy,20,10,5)})}
function arch(g,x,y,w,h,c='#3a2010'){P(g,c,()=>{g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h+w*.5);g.arc(x,y-h+w*.5,w*.56,Math.PI*.82,Math.PI*.18,false);g.lineTo(x+w/2,y)},7)}
// red-and-white horseshoe arch (Córdoba look), base centre
function bigArch(g,x,y,k,fill){at(g,x,y,k,0,()=>{const R0=230,R1=170;for(let i=0;i<14;i++){const a0=Math.PI*.8+i*(Math.PI*1.4/14),a1=a0+Math.PI*1.4/14;P(g,i%2?'#f4e6cc':'#b8452e',()=>{g.arc(0,-420,R0,a0,a1);g.arc(0,-420,R1,a1,a0,true)},6)}
 P(g,fill||'#7fc7ea',()=>{g.moveTo(-R1*.95,0);g.lineTo(-R1*.95,-420+R1*.31);g.arc(0,-420,R1,Math.PI*.9,Math.PI*.1);g.lineTo(R1*.95,0)},7);for(const q of[-1,1])box(g,'#d8c39a',q*215-30,-320,60,320,4,7)})}
function realSky(g,t,o={}){g.fillStyle=grad(g,-300,1150,'#4fa8e0','#bfe6f2','#ffe0a6');g.fillRect(-600,-600,2400,1900);E(g,'#fff6c8',o.sx??870,300,80,80,0);glow(g,o.sx??870,300,400,'rgba(255,236,160,.6)');K.clouds(g,t,4,o.cy??110)}
function altSky(g,t){g.fillStyle=grad(g,-300,1150,'#2a0f5c','#8d3fd1','#ffb36b');g.fillRect(-600,-600,2400,1900);T.stars(g,t,40,480);E(g,'#ffe0a8',860,320,78,78,0);glow(g,860,320,420,'rgba(255,170,120,.55)')}
function house(g,x,y,wd,ht,alt){box(g,alt?'#e8d6f0':'#f6ecda',x,y-ht,wd,ht,4,7);P(g,'#c0603a',()=>{g.moveTo(x-14,y-ht);g.lineTo(x+wd/2,y-ht-wd*.28);g.lineTo(x+wd+14,y-ht)},7);arch(g,x+wd/2,y-ht*.18,wd*.3,ht*.45,alt?'#ffd864':'#3a2010')}
function city(g,t,y,k=1,alt){at(g,540,y,k,0,()=>{g.translate(-540,0);const r=rng(3);P(g,alt?'#6a4a8a':'#c9a46a',()=>g.rect(-700,-10,2500,40),0);
 box(g,alt?'#d8c4e8':'#efe0c4',760,-520,120,520,4,8);for(let i=0;i<4;i++)box(g,alt?'#d8c4e8':'#efe0c4',752+i*34,-560,22,44,2,6);arch(g,820,-400,44,90,alt?'#ffd864':'#3a2010');
 for(let i=0;i<11;i++){const wd=110+r()*60,ht=110+r()*120;house(g,-320+i*150,0,wd,ht,alt)}})}
function bridge(g,y){box(g,'#d8b47a',-600,y-70,2400,40,0,8);for(let i=0;i<8;i++){const x=-200+i*220;P(g,'#d8b47a',()=>{g.moveTo(x,y-30);g.lineTo(x+220,y-30);g.lineTo(x+220,y+90);g.lineTo(x+190,y+90);g.arc(x+110,y+90,80,0,Math.PI,true);g.lineTo(x,y+90)},8)}}
function river(g,t,y,alt){g.fillStyle=alt?'#5a6ac4':'#5fa8c8';g.fillRect(-600,y,2400,300);g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=6;for(let r=0;r<3;r++){g.beginPath();for(let x=-600;x<1700;x+=40)g.lineTo(x-((t*60*(1+r*.4))%80),y+40+r*70+S(x*.02+t*2+r)*6);g.stroke()}}
function hill(g,x,y,wd,ht,c,lw=10){P(g,c,()=>{g.moveTo(x-wd,y);g.quadraticCurveTo(x-wd*.5,y-ht*1.15,x,y-ht);g.quadraticCurveTo(x+wd*.6,y-ht*.9,x+wd,y)},lw)}
function orange(g,x,y,k,t,ph=0){at(g,x,y,k,S(t*1.2+ph)*.02,()=>{box(g,'#7a4a2a',-16,-160,32,160,6,8);E(g,'#3f8a3a',0,-230,120,100,9);E(g,'#56a84a',-30,-260,60,44,0);for(const[a,b]of[[-60,-220],[30,-280],[60,-200],[-10,-180],[-40,-290]])E(g,'#f39a2a',a,b,14,14,5)})}
function workshop(g,t,alt){g.fillStyle=alt?grad(g,-300,1200,'#3a1a6a','#6a3a8a'):grad(g,-300,1200,'#d9a466','#b67a44');g.fillRect(-600,-600,2400,1900);bigArch(g,800,1150,.9,alt?'#c48ae8':'#8fd0ee');
 for(const y of[420,620]){box(g,'#6b4226',-120,y,520,24,4,8);for(let i=0;i<5;i++)at(g,-80+i*96,y-4,1,0,()=>{P(g,['#d0703a','#e8c48a','#4f8fa8'][i%3],()=>{g.moveTo(-28,0);g.quadraticCurveTo(-40,-60,-14,-80);g.lineTo(14,-80);g.quadraticCurveTo(40,-60,28,0)},7)})}
 if(alt)glow(g,540,700,700,'rgba(92,225,230,.22)');T.floor(g,1170,alt?'#5a3a7a':'#c08a5a',alt?'#45285f':'#a06a40')}
function sack(g,x,y,k,lab,c='#d8b47a',r=0){at(g,x,y,k,r,()=>{P(g,c,()=>{g.moveTo(-60,-110);g.quadraticCurveTo(-90,0,-50,20);g.lineTo(50,20);g.quadraticCurveTo(90,0,60,-110);g.quadraticCurveTo(0,-90,-60,-110)},8);g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(-40,-108);g.lineTo(40,-108);g.stroke();if(lab)text(g,lab,0,-36,30,{c:INK,st:0})})}
function letter(g,x,y,k,r){at(g,x,y,k,r,()=>{box(g,'#f8f1e0',-50,-34,100,68,4,6);g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(-50,-34);g.lineTo(0,6);g.lineTo(50,-34);g.stroke();E(g,'#c8303c',0,6,10,10,4)})}
function board(g,x,y,k,rows){at(g,x,y,k,0,()=>{box(g,'#1c1830',-300,-40,600,90+rows.length*74,16,10);text(g,'DEPARTURES',0,10,52,{c:R.GOLD,st:0});rows.forEach(([a,b,c],i)=>{text(g,a,-270,94+i*74,40,{c:'#fff',st:0,al:'left'});text(g,b,270,94+i*74,36,{c:c||'#7CF2C4',st:0,al:'right'})})})}
function bike(g,x,y,k,t,sp=0){at(g,x,y,k,0,()=>{for(const q of[-130,130])at(g,q,-90,1,t*sp,()=>{E(g,null,0,0,90,90,10);g.strokeStyle='#9aa0a8';g.lineWidth=4;for(let i=0;i<6;i++){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(i*.52)*86,S(i*.52)*86);g.stroke()}});g.strokeStyle=INK;g.lineWidth=16;g.lineCap='round';g.beginPath();g.moveTo(-130,-90);g.lineTo(-20,-210);g.lineTo(100,-210);g.lineTo(130,-90);g.moveTo(-20,-210);g.lineTo(10,-90);g.lineTo(-130,-90);g.moveTo(100,-210);g.lineTo(110,-260);g.stroke();g.strokeStyle='#c8303c';g.lineWidth=8;g.stroke();box(g,'#3a2a20',-50,-232,70,22,10,6);box(g,'#3a2a20',80,-272,70,16,8,6)})}
function biplane(g,x,y,k,t){at(g,x,y,k,S(t*2)*.03,()=>{box(g,'#e8dcc0',-330,-120,660,36,14,8);box(g,'#e8dcc0',-330,40,660,36,14,8);for(const q of[-220,220]){g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(q,-84);g.lineTo(q,40);g.stroke()}box(g,'#c9a46a',-60,-60,120,110,20,8);at(g,0,-10,1,t*30,()=>{g.fillStyle='rgba(60,40,30,.35)';g.fillRect(-8,-90,16,180)});E(g,'#6b4226',0,-10,16,16,6)})}
// ---------- shots
const COR=(g,t,o={})=>{realSky(g,t,o);city(g,t,1010,1);river(g,t,1010);bridge(g,1060)};
const shots=[
// hook: 1903 biplane, then smash back to Córdoba
[0,(g,lt,du,t)=>{cam(g,540,845,1.04+.03*lt,0,()=>{realSky(g,t,{sx:200});P(g,'#8fb85a',()=>g.rect(-600,1150,2400,900),10);biplane(g,lerp(700,380,lt/du),760,.95,t);at(g,820,560,1,.05,()=>{box(g,R.GOLD,-110,-48,220,96,20,8);text(g,'1903',0,4,64,{c:INK,st:0})})});
 const p=prog(lt,du-.45,du);if(p>0){g.strokeStyle=`rgba(255,255,255,${.6*p})`;g.lineWidth=10;for(let i=0;i<9;i++){const y=300+i*140;g.beginPath();g.moveTo(1080-p*900,y);g.lineTo(1080,y);g.stroke()}}}],
[w('hook','man'),(g,lt,du,t)=>cam(g,540,845,1.06,0,()=>{COR(g,t);P(g,'#c9a46a',()=>g.rect(-600,1250,2400,800),10);flyer(g,lerp(300,700,lt/du),760+S(lt*2)*20,.6,t,{a:.08+S(t*3)*.05,r:.06,c:{eye:1.25,smile:1,brow:.6,look:[0,.8]}});
 bird(g,lerp(820,940,lt/du),560,.7,t,{c:'#f4efe2',lx:-1,brow:1,r:.1,feet:0});
 for(let i=0;i<3;i++)char(g,170+i*360,1420,.6,{...AND(i),look:[.2,-.9],eye:1.3,brow:1,mouth:.55,hl:[-100,-200],hr2:[130,-560],pointR:1},t);
 at(g,880,470,1,.06,()=>{box(g,'#8a5a2b',-120,-46,240,92,20,8);text(g,'c. 875',0,4,52,{c:'#fff',st:0})})})],
// who: poet + inventor, water clock and lute
[s('who'),(g,lt,du,t)=>cam(g,540,860,1.02+.02*lt,0,()=>{workshop(g,t);waterClock(g,830,1180,.9,t);lute(g,120,620,.8,-.3);
 char(g,420,1340,1.02,{...FIR,smile:1,eye:1.05,look:[.6,-.2],hl:[-150,-180],hr2:[150,-330],heldR:g=>{P(g,'#f4efe2',()=>{g.moveTo(0,0);g.quadraticCurveTo(30,-80,10,-160);g.quadraticCurveTo(-6,-80,0,0)},5)}},t);
 at(g,400,420,back(prog(lt,.1,.4)),-.03,()=>{box(g,'#1c1830',-300,-56,600,112,26,9);text(g,'ABBAS IBN FIRNAS',0,4,52,{c:R.GOLD,st:0})})})],
// build: gluing feathers, a plucked goose glares
[s('build'),(g,lt,du,t)=>cam(g,540,880,1.08,0,()=>{workshop(g,t);box(g,'#7a4a2a',120,1080,700,40,6,9);for(const q of[180,760])box(g,'#6b4226',q-14,1120,28,220,4,7);at(g,470,1060,.9,0,()=>{g.scale(-1,1);wing(g,0,lerp(.5,1,prog(lt,0,du)))});
 const gl=Math.abs(S(t*7));char(g,300,1080,.8,{...FIR,look:[.5,.6],brow:-.4,smile:.4,hl:[-120,-160],hr2:[150,-90-gl*40],noShadow:1},t);
 goose(g,850,1400,1.05,t,{bald:prog(lt,0,.01),look:80,brow:-1});for(let i=0;i<5;i++){const a=(t*.5+i/5)%1;feather(g,700+i*60+S(t+i)*30,700+a*500,60,16,S(t*2+i),'#f4efe2')}})],
// jump: hilltop edge
[s('jump'),(g,lt,du,t)=>cam(g,540,845,1.04,0,()=>{realSky(g,t);city(g,t,1250,.6);P(g,'#c9a46a',()=>g.rect(-600,1250,2400,800),0);hill(g,140,1500,900,560,'#a8b65a');P(g,'#a8b65a',()=>g.rect(-600,1480,2400,700),0);for(let i=0;i<3;i++)char(g,60+i*150,1060,.5,{...AND(i+2),look:[.9,-.2],eye:1.2,brow:.6,mouth:.4,hl:[-100,-260],hr2:[120,-420]},t);
 const j=prog(t,w('jump','jumped')-.1,w('jump','jumped')+.3),x=lerp(500,620,j),y=lerp(960,880,Math.sin(j*Math.PI))+j*40;flyer(g,x,y,.6,t,{a:.05,r:.04,c:{eye:1.2,brow:.8,smile:1,look:[.7,.4]}})})],
[w('jump','glided'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{COR(g,t,{cy:60});P(g,'#c9a46a',()=>g.rect(-600,1300,2400,700),10);orange(g,120,1420,1,t);orange(g,960,1440,1.1,t,2);
 flyer(g,lerp(200,760,ease(lt/du)),lerp(560,700,lt/du),.6,t,{a:.06+S(t*2)*.04,r:.12,c:{eye:1.1,smile:1,mouth:.5,brow:.7}});bird(g,lerp(380,940,ease(lt/du)),470,.55,t,{c:'#3a3a48',wc:'#55556a',brow:1,lx:-1});K.stars(g,540,1200,0,t,0)})],
// crash
[s('crash'),(g,lt,du,t)=>{const f=prog(lt,0,.55);cam(g,540,845,1,.02*S(t*30)*prog(lt,.55,.6)*(1-prog(lt,.6,1.2)),()=>{realSky(g,t,{cy:40});hill(g,540,1500,1200,300,'#a8b65a');P(g,'#a8b65a',()=>g.rect(-600,1480,2400,700),0);
 if(f<1)flyer(g,lerp(400,560,f),lerp(500,1120,f*f),.55,t,{a:.6+S(t*30)*.4,r:f*1.8,c:{eye:1.4,brow:1,mouth:.9,pupil:6}});else{at(g,560,1240,.62,1.4,()=>char(g,0,0,1,{...FIR,noShadow:1,eye:.1,mouth:.3,brow:1,hl:[-200,-120],hr2:[200,-160],back:g=>wings(g,-.3,.8)},t))}
 puff(g,560,1220,prog(lt,.55,1.6),12,90,'#d9c49a');for(let i=0;i<6;i++){const a=prog(lt,.55,du);if(a>0)feather(g,500+i*40+S(i*3)*120*a,1150-a*380+a*a*300+i*20,60,16,a*6+i,FC[i%4])}})}],
[w('crash','back'),(g,lt,du,t)=>cam(g,540,900,1.3,0,()=>{realSky(g,t,{cy:40});hill(g,540,1600,1200,300,'#a8b65a');P(g,'#a8b65a',()=>g.rect(-600,1580,2400,600),0);char(g,540,1450,1.05,{...FIR,sit:1,eye:.6,brow:1,mouth:.25,sweat:1,lean:-.1,hl:[-120,-140],hr2:[110,-60],back:g=>at(g,0,0,1,0,()=>wings(g,-.6,.7))},t);K.stars(g,540,780,170,t,6)})],
// tail line: a bird lands next to him, fanning its tail
[s('tail'),(g,lt,du,t)=>{const lb=prog(t,s('tail'),w('tail','tails')+.2);cam(g,540,900,1.15,0,()=>{realSky(g,t,{cy:40});hill(g,540,1600,1200,300,'#a8b65a');P(g,'#a8b65a',()=>g.rect(-600,1580,2400,600),0);
 char(g,400,1450,1.05,{...FIR,sit:1,mouth:talk('tail',t),eye:t>w('tail','forgot')?1.35:1,brow:t>w('tail','forgot')?1:.3,look:[.8,-.1],hl:[-120,-140],hr2:t>w('tail','birds')?[190,-330]:[110,-60],pointR:t>w('tail','birds'),back:g=>wings(g,-.6,.7)},t);
 bird(g,lerp(1200,800,ease(lb)),lerp(500,1180,ease(lb)),1.3,t,{c:'#f4efe2',tail:lb>.7,fl:lb<1?16:0,r:lb<1?-.3*(1-lb):0,lx:-1});
 if(t>w('tail','forgot'))at(g,400,560,back(prog(t,w('tail','forgot'),w('tail','forgot')+.25)),0,()=>{box(g,'#fff',-170,-70,340,140,30,8);text(g,'TAIL?!',0,4,80,{c:'#c8303c',st:0})})})}],
// wait: days spin by, only birds fly
[s('wait'),(g,lt,du,t)=>{const p=ease(prog(lt,.15,du-.7)),dn=Math.abs(S(p*Math.PI*6));cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1150,`rgb(${lerp(20,80,dn)|0},${lerp(24,168,dn)|0},${lerp(70,224,dn)|0})`,`rgb(${lerp(60,255,dn)|0},${lerp(50,224,dn)|0},${lerp(110,166,dn)|0})`);g.fillRect(-600,-600,2400,1900);
 const sa=p*TAU*3;E(g,dn>.5?'#fff6c8':'#e8e8f4',540+Math.cos(sa)*500,1000-Math.abs(S(sa))*600,60,60,0);city(g,t,1150,.8);P(g,'#c9a46a',()=>g.rect(-600,1150,2400,900),10);
 for(let i=0;i<5;i++)bird(g,((t*260+i*300)%1600)-260,620+i*70+S(t*3+i)*20,.45,t,{c:'#3a3a48',wc:'#55556a',ph:i,feet:0})});
 text(g,Math.round(lerp(875,1853,p))+' AD',540,330,150,{c:R.GOLD,st:28});text(g,p>.98?'A GLIDER FINALLY CARRIES A MAN':'STILL ONLY BIRDS',540,450,48,{st:12})}],
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// alt: he remembers the tail
[s('remember'),(g,lt,du,t)=>{cam(g,540,880,1.08,0,()=>{workshop(g,t,1);const p=back(prog(t,w('remember','tail')-.3,w('remember','tail')+.1));
 char(g,540,1380,1.05,{...FIR,eye:1.25,brow:.8,smile:1,look:[0,-.3],hl:[-170,-440],hr2:[170,-440],armsFront:1,back:g=>{if(p>0)at(g,0,0,1,0,()=>{g.scale(p,p);tailFan(g,1.2)});wings(g,.15,1)}},t);K.stars(g,540,800,330,t,p>.5?7:0)});R.glitch(g,lt,1);R.chip(g,t)}],
// gliding school on every hill
[s('school'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altSky(g,t);city(g,t,1150,.55,1);for(const[x,wd,ht]of[[-80,420,380],[420,380,300],[980,440,420]])hill(g,x,1250,wd,ht,'#6a8a5a');P(g,'#5a6a4a',()=>g.rect(-600,1250,2400,800),10);
 for(let i=0;i<6;i++){const ph=(lt*.3+i/6)%1,x=-200+i*260+ph*260,y=420+((i*137)%260)+ph*120;flyer(g,x,y,.32,t,{a:S(t*4+i)*.08,r:.1+S(t+i)*.08,tail:1,c:{...AND(i),hatFn:turban(['#f4efe2','#e8c04a','#c8dce8'][i%3]),beard:FIR.beard,smile:1}})}
 at(g,290,1400,1,-.03,()=>{box(g,'#6b4226',-10,-40,20,180,4,6);box(g,'#f4efe2',-230,-200,460,170,12,8);text(g,'GLIDING SCHOOL',0,-140,44,{c:INK,st:0});text(g,'BEGINNERS: SMALL HILL',0,-82,28,{c:'#a3273f',st:0})});
 char(g,820,1440,.66,{...AND(4),hatFn:turban('#e8c04a'),smile:1,eye:1.2,look:[-.4,-.8],hl:[-120,-200],hr2:[140,-520],pointR:1,back:g=>{tailFan(g,.7);wings(g,-.7,.6)}},t)});R.year(g,'900 AD',prog(lt,0,.3));R.glitch(g,lt,2);R.chip(g,t)}],
// airmail
[s('mail'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altSky(g,t);for(let i=0;i<5;i++)house(g,-60+i*240,1360,200,240+(i%2)*90,1);P(g,'#5a4a6a',()=>g.rect(-600,1360,2400,700),10);
 const fx=lerp(960,-160,lt/du);flyer(g,fx,560,.42,t,{a:.08,r:-.05,tail:1,c:{...AND(5),hatFn:g=>{turban('#4f6f9c')(g);box(g,R.GOLD,-60,-120,120,30,8,5)},smile:1,look:[-.6,.6],heldR:g=>sack(g,0,40,.8,'MAIL','#c9a46a')}});
 const lp=prog(lt,.5,du);if(lp>0){letter(g,lerp(700,560,lp),lerp(560,1290,lp)+S(lt*9)*14,1,S(lt*7)*.6)}
 char(g,560,1560,.8,{...AND(2),hatFn:turban('#c8dce8'),look:[0,-.9],eye:1.2,brow:.6,mouth:.4,hl:[-150,-480],hr2:[150,-480],armsFront:1},t);
 if(t>w('mail','airmail')-.1)at(g,800,430,back(prog(t,w('mail','airmail')-.1,w('mail','airmail')+.2)),.12,()=>{g.strokeStyle='#c8303c';g.lineWidth=14;g.strokeRect(-200,-70,400,140);text(g,'AIR MAIL',0,4,72,{c:'#c8303c',st:0})})});R.glitch(g,lt,3);R.chip(g,t)}],
// spices over Gibraltar; a gull steals saffron
[s('strait'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altSky(g,t);g.fillStyle='#3b6bc4';g.fillRect(-600,1150,2400,900);for(let r=0;r<4;r++){g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=7;g.beginPath();for(let x=-600;x<1700;x+=40)g.lineTo(x-((t*80*(1+r*.3))%80),1200+r*80+S(x*.02+t*3+r)*9);g.stroke()}
 P(g,'#8a7a6a',()=>{g.moveTo(-300,1160);g.lineTo(-60,1160);g.lineTo(-10,1100);g.quadraticCurveTo(40,760,150,860);g.lineTo(240,1160);g.lineTo(-300,1160)},10);P(g,'#8a7a5a',()=>{g.moveTo(820,1160);g.quadraticCurveTo(920,980,1080,1000);g.lineTo(1500,1160)},10);
 text(g,'EUROPE',120,1240,40,{c:'#fff',st:10});text(g,'AFRICA',950,1240,40,{c:'#fff',st:10});
 const x=lerp(160,700,lt/du);flyer(g,x,660,.5,t,{a:.06,r:.05,tail:1,c:{...AND(3),hatFn:turban('#e8c04a'),smile:1,look:[.3,.8],heldL:g=>sack(g,0,40,.8,'CUMIN'),heldR:g=>sack(g,0,40,.8,'SAFFRON','#e8c04a')}});
 bird(g,x+150+S(t*4)*10,860,.55,t,{c:'#f4efe2',brow:1,r:-.2});const sp=prog(lt,.6,du);if(sp>0)for(let i=0;i<14;i++){const a=(t*1.3+i/14)%1;g.fillStyle='#f3b92e';g.beginPath();g.arc(x+150-a*80+S(i)*20,900+a*300,6,0,TAU);g.fill()}});R.year(g,'1100 AD',prog(lt,0,.3));R.glitch(g,lt,4);R.chip(g,t)}],
// the pilot
[s('pilot'),(g,lt,du,t)=>{cam(g,540,860,1,S(t*1.5)*.02,()=>{altSky(g,t);K.clouds(g,t*6,5,760);
 at(g,540,520,1,0,()=>{g.strokeStyle=INK;g.lineWidth=26;g.lineCap='round';g.beginPath();g.moveTo(-700,0);g.lineTo(700,0);g.stroke();g.strokeStyle='#b98a52';g.lineWidth=12;g.stroke();for(let i=0;i<24;i++)feather(g,-680+i*60,10,120,28,.05,FC[i%4])});
 for(let i=0;i<3;i++){const x=[820,1000,180][i];char(g,x,1260,.62,{...AND(i+1),noShadow:1,eye:1.15,brow:.6,smile:i==1?0:.6,mouth:i==1?.35:0,hl:[-110,-470],hr2:[110,-470],armsFront:1,back:tailFan},t);for(const q of[-1,1]){g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(x+q*70,520);g.lineTo(x+q*70,1000);g.stroke()}}
 char(g,500,1330,1.05,{...FIR,beard:'#3a2418',skin:'#b5774c',hatFn:g=>{turban('#f4efe2','#e8c04a')(g);box(g,'#1c1830',-104,-56,208,30,10,7);E(g,R.GOLD,0,-42,16,12,5)},mouth:talk('pilot',t),smile:.8,eye:1.05,brow:.3,look:[.4,.1],hl:[-150,-300],hr2:[160,-470],pointR:1,back:tailFan},t);for(const q of[-1,1]){g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(500+q*80,520);g.lineTo(500+q*80,960);g.stroke()}});R.glitch(g,lt,5);R.chip(g,t)}],
// first airport
[s('airport'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altSky(g,t);P(g,'#5a4a6a',()=>g.rect(-600,1260,2400,800),10);box(g,'#e8d6f0',-60,820,1200,440,6,10);for(let i=0;i<4;i++)bigArch(g,90+i*300,1260,.62,'#ffd864');
 text(g,'CÓRDOBA INTERNATIONAL',540,780,58,{c:R.GOLD,st:14});box(g,'#d8c4e8',1000,300,120,520,4,9);P(g,'#6b4226',()=>{g.moveTo(1000,340);g.lineTo(760,300);g.lineTo(760,330);g.lineTo(1000,380)},8);for(let i=0;i<2;i++){const px=lerp(-100,1180,((lt*.12+i*.5)%1));char(g,px,1420,.55,{...AND(i+3),walk:12,smile:1,heldR:g=>sack(g,0,60,.7,'','#7a4b7e'),hr2:[130,-140],back:tailFan},t)}
 const lp=(lt*.6)%1;flyer(g,lerp(760,200,lp),lerp(280,120,lp),.3,t,{a:.05,tail:1,c:{...AND(2),smile:1}});
 board(g,320,420,.8,[['SEVILLA','ON TIME'],['TOLEDO','DELAYED: WIND','#ff8a8a'],['BAGHDAD','BOARDING',R.GOLD]])});R.glitch(g,lt,6);R.chip(g,t)}],
[w('airport','lost'),(g,lt,du,t)=>{cam(g,540,860,1.05,0,()=>{g.fillStyle=grad(g,-300,1200,'#3a1a6a','#6a3a8a');g.fillRect(-600,-600,2400,1900);T.floor(g,1150,'#5a3a7a','#45285f');
 at(g,540,430,1,0,()=>{box(g,'#1c1830',-290,-60,580,120,20,9);text(g,'LOST LUGGAGE',0,4,62,{c:'#ff8a8a',st:0})});box(g,'#2a2438',-600,1000,2400,90,30,10);
 for(let i=0;i<4;i++){const x=((lt*180+i*420)%1680)-300;i==1?at(g,x,960,1,0,()=>{box(g,'#c9a46a',-70,-130,140,130,10,8);for(let j=0;j<4;j++)box(g,INK,-60+j*38,-128,6,126,0,0);bird(g,0,-56,.55,t,{c:'#e8803a',fl:0,feet:0,brow:1})}):sack(g,x,1000,1,'',['#7a4b7e','#4f6f9c','#a3473a'][i%3])}
 for(let i=0;i<4;i++)char(g,140+i*260,1420,.72,{...AND(i+1),flip:i>1,look:[i>1?.6:-.6,-.2],eye:.7,brow:-.6,hl:[-120,-160],hr2:[120,-160],back:tailFan},t)});R.glitch(g,lt,7);R.chip(g,t)}],
// 1903: two brothers stick to bicycles
[s('ohio'),(g,lt,du,t)=>{cam(g,540,860,1.02,0,()=>{altSky(g,t);for(let i=0;i<5;i++){const x=((t*120+i*320)%1700)-300;flyer(g,x,260+i*60,.18,t,{a:.05,tail:1,c:{...AND(i),smile:1}})}
 box(g,'#8a4a3a',-60,700,1200,600,6,10);box(g,'#f4efe2',140,740,800,120,10,8);text(g,'BICYCLES · REPAIRS',540,800,56,{c:INK,st:0});box(g,'#2a1a2a',180,900,720,400,8,9);P(g,'#5a4a6a',()=>g.rect(-600,1300,2400,700),10);
 bike(g,540,1300,1.1,t,lt>.5?3:0);const up=t>w('ohio','stick');
 char(g,240,1440,.8,{robe:'#3a3f5a',trim:'#e8d29a',sleeve:'#f4efe2',skin:'#f0b98b',hair:'#6b4a34',seed:2,hatFn:K.cap('#3a3a48','#5a5a6a'),look:up?[.3,-.9]:[.6,.4],brow:up?-.4:0,smile:up?.5:0,hl:[-120,-200],hr2:[180,-160]},t);
 char(g,860,1440,.8,{robe:'#5a3a2a',trim:'#e8d29a',sleeve:'#f4efe2',skin:'#f0b98b',hair:'#6b4a34',seed:5,hatFn:g=>{K.cap('#2a2a30','#4a4a52')(g);K.stache(g,'#6b4a34')},flip:1,look:up?[.2,-.9]:[.6,.4],brow:up?-.4:0,smile:up?.5:0,hl:up?[-170,-380]:[-120,-200],hr2:up?[170,-380]:[160,-160]},t)});R.year(g,'1903',prog(lt,0,.3));R.glitch(g,lt,8);R.chip(g,t)}],
// back in our timeline: a crater on the Moon
[s('end'),(g,lt,du,t)=>{cam(g,540,845,1.06-.05*prog(lt,0,du),0,()=>{g.fillStyle=grad(g,-300,1200,'#0b0a28','#2a2a5a');g.fillRect(-600,-600,2400,1900);T.stars(g,t,70,900);glow(g,700,470,420,'rgba(255,250,220,.4)');
 E(g,'#ecebe0',700,470,280,280,10);for(const[x,y,r]of[[600,380,40],[800,580,50],[780,360,28],[560,560,30]])E(g,'#cfcdbf',x,y,r,r,5);E(g,'#bdbaa8',690,470,70,62,7);
 at(g,700,470,1,0,()=>{g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(-60,40);g.lineTo(-250,260);g.stroke();box(g,R.GOLD,-470,250,440,90,20,8);text(g,'IBN FIRNAS CRATER',-250,296,38,{c:INK,st:0})});
 hill(g,300,1500,700,240,'#3a4a3a');const hop=Math.abs(S(lt*3))*30*prog(lt,1,2);flyer(g,330,1260-hop,.5,t,{a:.1+S(t*6)*.15,c:{look:[.6,-.9],eye:1.1,brow:-.4,smile:.3,sweat:1}})});R.chip(g,t,false)}],
];
K.run(shots,{head:['SPAIN HAD A','FLYING MAN',100,R.CY],until:'who',events:[[0,'whoosh',.5],[w('hook','man')-.05,'rewind',.5],[s('who'),'pop',.5],[s('build'),'whoosh',.4],[s('jump'),'whoosh',.4],[w('jump','glided'),'whoosh',.6],[s('crash')+.5,'boom',.6],[w('crash','back'),'creak',.5],[w('tail','tails')-.4,'whoosh',.4],[w('tail','forgot')+.2,'pop',.5],[s('wait'),'tick',.4],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[w('remember','tail')-.1,'ding',.6],[s('school'),'whoosh',.5],[s('mail'),'whoosh',.5],[w('mail','airmail'),'slam',.4],[s('strait'),'whoosh',.5],[s('pilot'),'ding',.4],[s('airport'),'whoosh',.4],[w('airport','lost'),'pop',.5],[s('ohio'),'whoosh',.4],[s('end'),'whoosh',.5],[e('end')-.2,'ding',.4]]});
