const L=require('./lib'),T=require('./toon'),K=require('./kit')('farmer'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,cam,char,grad,glow,puff,dust,rng}=T,{s,e,w,talk}=K;
// ---------- cast (1650s Lincolnshire)
const longHair=c=>g=>{for(const k of[-1,1])P(g,c,()=>{g.moveTo(k*58,-102);g.quadraticCurveTo(k*128,-64,k*120,40);g.quadraticCurveTo(k*126,112,k*98,132);g.quadraticCurveTo(k*86,50,k*90,-18)},7);P(g,c,()=>{g.moveTo(-98,-28);g.quadraticCurveTo(-92,-120,0,-114);g.quadraticCurveTo(92,-120,98,-28);g.quadraticCurveTo(46,-84,8,-66);g.quadraticCurveTo(-40,-86,-98,-28)},7)};
const band=g=>{P(g,'#fbf6ea',()=>{g.moveTo(-86,-338);g.lineTo(86,-338);g.lineTo(70,-276);g.lineTo(0,-292);g.lineTo(-70,-276)},6);for(let i=0;i<4;i++)E(g,'#e0b050',0,-250+i*52,9,9,4)};
const clergy=g=>{box(g,'#fbf6ea',-22,-338,20,70,4,5);box(g,'#fbf6ea',2,-338,20,70,4,5)};
const strawHat=g=>{longHair('#7a5236')(g);P(g,'#e8c66a',()=>g.ellipse(0,-84,176,34,-.04,0,TAU),9);P(g,'#e8c66a',()=>{g.moveTo(-82,-86);g.quadraticCurveTo(-78,-184,0,-180);g.quadraticCurveTo(78,-184,82,-86)},9);box(g,'#a3273f',-80,-112,160,20,4,0);g.strokeStyle='rgba(140,100,30,.6)';g.lineWidth=4;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*44,-70);g.lineTo(i*50,-100);g.stroke()}};
const coif=g=>P(g,'#fbf6ea',()=>{g.moveTo(-108,40);g.quadraticCurveTo(-130,-126,0,-132);g.quadraticCurveTo(130,-126,108,40);g.quadraticCurveTo(100,-60,0,-74);g.quadraticCurveTo(-100,-60,-108,40)},8);
const kerchief=g=>P(g,'#fbf6ea',()=>{g.moveTo(-92,-340);g.quadraticCurveTo(0,-300,92,-340);g.lineTo(110,-250);g.quadraticCurveTo(0,-180,-110,-250)},6);
const sqCap=g=>{P(g,'#1a1820',()=>{g.moveTo(-90,-62);g.quadraticCurveTo(-90,-140,0,-140);g.quadraticCurveTo(90,-140,90,-62)},8);at(g,0,-150,1,0,()=>P(g,'#1a1820',()=>{g.moveTo(-130,0);g.lineTo(0,-34);g.lineTo(130,0);g.lineTo(0,34)},8));E(g,'#a3273f',0,-158,12,8,4)};
const brimHat=c=>g=>{P(g,c,()=>g.ellipse(0,-70,168,30,0,0,TAU),9);P(g,c,()=>{g.moveTo(-76,-72);g.lineTo(-64,-196);g.quadraticCurveTo(0,-210,64,-196);g.lineTo(76,-72)},9);box(g,'#5a4a2a',-72,-104,144,22,3,0);box(g,'#e0b050',-18,-108,36,28,4,5)};
const bigWig=(c,n=14)=>g=>{for(let i=0;i<n;i++){const a=Math.PI*(.95+i/(n-1)*1.1),r=i%2?118:126;E(g,c,Math.cos(a)*r,S(a)*r*.95-10,40,40,6)}for(const k of[-1,1])for(let j=0;j<4;j++)E(g,c,k*(106+j*6),60+j*52,40,36,6);E(g,c,0,-104,78,34,0)};
const ISAAC={robe:'#7a5236',trim:'#e8dcc0',sleeve:'#7a5236',skin:'#f6c79c',hair:'#6b4026',seed:3,hatFn:longHair('#6b4026'),vest:band};
const GOWN={...ISAAC,robe:'#1c1a24',sleeve:'#1c1a24',trim:'#3a3646'};
const OLD={...ISAAC,robe:'#5a3a5a',sleeve:'#5a3a5a',trim:'#e0b050',hair:'#f1ede4',hatFn:bigWig('#f4f1ea')};
const FARM={robe:'#6d7d54',trim:'#c9a24a',sleeve:'#6d7d54',skin:'#e9a77c',hair:'#7a5236',beard:'#8a6440',seed:5,hatFn:strawHat,vest:g=>{box(g,'#e8dcc0',-60,-330,120,300,30,7);box(g,'#5a4636',-70,-250,140,24,4,5)}};
const HANNAH={robe:'#3a3046',trim:'#7b2f3f',sleeve:'#3a3046',skin:'#f2b98b',hair:'#5a3a26',seed:7,hatFn:coif,vest:kerchief};
const MASTER={robe:'#1f1c26',trim:'#3a3646',sleeve:'#1f1c26',skin:'#efb084',hair:'#9a9aa0',seed:11,hatFn:sqCap,vest:clergy};
const UNCLE={robe:'#2c2a3a',trim:'#4a4660',sleeve:'#2c2a3a',skin:'#f0b48a',hair:'#d8d4cc',seed:13,hatFn:brimHat('#1f1c26'),vest:clergy};
const HOOKE={robe:'#4f5f7a',trim:'#e0b050',sleeve:'#4f5f7a',skin:'#efb084',hair:'#4a3020',seed:17,hatFn:longHair('#4a3020'),vest:band};
const LEIB={robe:'#7a2f3a',trim:'#e0b050',sleeve:'#7a2f3a',skin:'#f6c79c',hair:'#1f1410',seed:19,hatFn:bigWig('#241812',16),vest:band};
const KID=i=>({robe:['#a3273f','#2f5f8a','#6d7d54','#c98a3c'][i%4],trim:'#fbf6ea',sleeve:['#a3273f','#2f5f8a','#6d7d54','#c98a3c'][i%4],skin:['#f6c79c','#d99a6c','#efb084'][i%3],hair:['#3a2418','#c98a3c','#1f1410'][i%3],seed:i*5+2});
const CROOK=i=>({robe:['#3a3a44','#4a3a2e'][i%2],trim:'#6a6a70',sleeve:['#3a3a44','#4a3a2e'][i%2],skin:['#efb084','#d99a6c'][i%2],hair:'#2a1a12',beard:i?'#2a1a12':null,seed:i*9+4,hatFn:brimHat(['#2a2228','#3a2e24'][i%2])});
// ---------- props
// sheep: origin on the ground under its middle, ~280 long, faces right. o: walk, flip, chew, look, legsUp, scared, hatFn
function sheep(g,x,y,k,t,o={}){g.save();g.translate(x,y);g.scale((o.flip?-1:1)*k,k);if(o.rot)g.rotate(o.rot);const sd=o.seed||0,ph=t*(o.walk||0),bob=o.walk?Math.abs(S(ph))*10:S(t*2+sd)*2;
 if(!o.air){g.fillStyle='rgba(10,4,20,.28)';g.beginPath();g.ellipse(0,4,140,18,0,0,TAU);g.fill()}
 [[-76,0],[-40,1],[44,1],[80,0]].forEach(([q,b],i)=>{const sw=o.walk?S(ph+i*1.7)*20:0,up=o.legsUp?-30:0;g.lineCap='round';g.strokeStyle=INK;g.lineWidth=24;g.beginPath();g.moveTo(q,-80);g.lineTo(q+sw+(o.legsUp?(q>0?40:-40):0),-6+up);g.stroke();g.strokeStyle=b?'#2a2226':'#3a3236';g.lineWidth=10;g.stroke()});
 g.translate(0,-bob);for(let i=0;i<11;i++){const a=i/11*TAU;E(g,'#f7f4ec',Math.cos(a)*100,-132+S(a)*56,44,40,7)}E(g,'#f7f4ec',0,-132,104,62,0);g.fillStyle='rgba(120,100,140,.14)';g.beginPath();g.ellipse(10,-104,90,30,0,0,TAU);g.fill();
 at(g,128,-160,1,(o.head||0)+S(t*1.3+sd)*.05,()=>{E(g,'#2a2226',-30,-34,26,11,6);P(g,'#2a2226',()=>g.ellipse(0,0,42,54,0,0,TAU),7);const lk=o.look||[.4,0],big=o.scared?1.3:1;
  for(const q of[-16,14])E(g,'#fff',q,-14,12*big,14*big,4);g.fillStyle=INK;for(const q of[-16,14]){g.beginPath();g.arc(q+lk[0]*5,-13+lk[1]*6,5,0,TAU);g.fill()}
  E(g,'#f7f4ec',-4,-52,34,20,6);if(o.chew){const m=Math.abs(S(t*9))*8;g.fillStyle='#e2566a';g.beginPath();g.ellipse(4,28,12,3+m,0,0,TAU);g.fill()}else if(o.scared)E(g,'#4a0f1c',4,28,10,12,4);else{g.strokeStyle='#ddd';g.lineWidth=4;g.beginPath();g.moveTo(-8,28);g.quadraticCurveTo(4,34,16,28);g.stroke()}
  if(o.hatFn)o.hatFn(g,t);if(o.mouthFn)o.mouthFn(g,t)});g.restore()}
function grass(g,y0,c1,c2,seed=1){P(g,c1,()=>{g.moveTo(-600,y0);g.quadraticCurveTo(200,y0-110,700,y0-30);g.quadraticCurveTo(1100,y0+30,1700,y0-40);g.lineTo(1700,2200);g.lineTo(-600,2200)},10);const r=rng(seed);g.strokeStyle=c2;g.lineWidth=6;g.lineCap='round';for(let i=0;i<40;i++){const x=r()*1500-200,y=y0+60+r()*800;g.beginPath();g.moveTo(x,y);g.lineTo(x-8,y-26);g.moveTo(x,y);g.lineTo(x+10,y-22);g.stroke()}}
function realBg(g,t,o={}){g.fillStyle=grad(g,-300,1150,'#6fbfe8','#c8eaf2','#fff1c9');g.fillRect(-600,-600,2400,1900);E(g,'#fff6c8',o.sx??200,280,80,80,0);glow(g,o.sx??200,280,400,'rgba(255,240,170,.55)');K.clouds(g,t,4,150);
 P(g,'#8cc66a',()=>{g.moveTo(-600,1000);g.quadraticCurveTo(300,860,900,960);g.quadraticCurveTo(1300,1020,1700,940);g.lineTo(1700,1200);g.lineTo(-600,1200)},0);grass(g,o.gy??1080,'#6aa84f','#4f8a3a',o.seed||1)}
function altBg(g,t,o={}){g.fillStyle=grad(g,-300,1150,'#2a0f5c','#8d3fd1','#ffb36b');g.fillRect(-600,-600,2400,1900);T.stars(g,t,40,500);E(g,'#ffe0a8',o.sx??840,300,78,78,0);glow(g,o.sx??840,300,420,'rgba(255,170,120,.55)');
 P(g,'#5a8a6a',()=>{g.moveTo(-600,1000);g.quadraticCurveTo(300,860,900,960);g.quadraticCurveTo(1300,1020,1700,940);g.lineTo(1700,1200);g.lineTo(-600,1200)},0);grass(g,o.gy??1080,'#4f9a5a','#3a7a46',o.seed||2)}
// Woolsthorpe-style stone farmhouse, origin at the base centre, ~700 wide
function house(g,x,y,k,alt){at(g,x,y,k,0,()=>{const st=alt?'#d8c8b0':'#e8d6a8';box(g,st,-340,-420,680,420,0,10);for(const q of[-1,1])P(g,st,()=>{g.moveTo(q*340-q*0,-420);g.lineTo(q*190,-420);g.lineTo(q*265,-560);g.lineTo(q*340,-420)},9);
 P(g,'#7a6a6a',()=>{g.moveTo(-360,-410);g.lineTo(-300,-520);g.lineTo(300,-520);g.lineTo(360,-410)},9);box(g,'#9a8a70',-250,-600,50,110,4,8);
 for(const[wx,wy]of[[-230,-330],[150,-330],[-230,-170],[150,-170]]){box(g,'#5a7a9a',wx,wy,90,100,4,7);g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(wx+45,wy);g.lineTo(wx+45,wy+100);g.moveTo(wx,wy+50);g.lineTo(wx+90,wy+50);g.stroke()}
 P(g,'#6b4226',()=>{g.moveTo(-60,0);g.lineTo(-60,-180);g.quadraticCurveTo(0,-230,60,-180);g.lineTo(60,0)},8);E(g,'#e0b050',36,-90,8,8,3);g.strokeStyle='rgba(120,90,50,.35)';g.lineWidth=4;for(let i=0;i<7;i++){g.beginPath();g.moveTo(-340,-60*i-30);g.lineTo(340,-60*i-30);g.stroke()}})}
function fence(g,x0,x1,y,gap){g.lineCap='round';for(let x=x0;x<=x1;x+=110){if(gap&&x>gap[0]&&x<gap[1])continue;box(g,'#8a5a2b',x-12,y-150,24,150,5,7)}for(const yy of[y-120,y-60]){if(gap){box(g,'#a06a3a',x0-20,yy,gap[0]-x0+20,16,5,6);box(g,'#a06a3a',gap[1],yy,x1-gap[1]+20,16,5,6)}else box(g,'#a06a3a',x0-20,yy,x1-x0+40,16,5,6)}}
function apple(g,x,y,k=1,r=0){at(g,x,y,k,r,()=>{P(g,'#d8304c',()=>{g.moveTo(0,-26);g.bezierCurveTo(30,-44,54,-10,40,18);g.bezierCurveTo(30,44,8,42,0,34);g.bezierCurveTo(-8,42,-30,44,-40,18);g.bezierCurveTo(-54,-10,-30,-44,0,-26)},6);g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(-18,-10,7,12,-.4,0,TAU);g.fill();g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(0,-24);g.lineTo(4,-44);g.stroke();P(g,'#6aa84f',()=>g.ellipse(18,-42,14,7,-.4,0,TAU),4)})}
function tree(g,x,y,k,t,o={}){at(g,x,y,k,0,()=>{P(g,'#7a4a2a',()=>{g.moveTo(-50,0);g.quadraticCurveTo(-30,-200,-40,-380);g.lineTo(40,-380);g.quadraticCurveTo(30,-200,50,0)},9);const c=o.c||['#4f9a3f','#6aa84f'];for(const[a,b,r]of[[-170,-470,150],[160,-480,150],[0,-600,170],[-90,-660,120],[110,-650,120],[0,-420,140]])P(g,c[(a>0)|0],()=>g.arc(a+S(t*1.2+a)*4,b,r,0,TAU),9);
 if(o.apples!==0)for(const[a,b]of[[-180,-420],[150,-450],[-60,-560],[90,-600],[200,-560],[-200,-560],[10,-470]])apple(g,a,b,.8)})}
function book(g,x,y,k=1,r=0,lbl){at(g,x,y,k,r,()=>{P(g,'#8a2a2a',()=>{g.moveTo(-86,-6);g.lineTo(0,6);g.lineTo(86,-6);g.lineTo(86,-110);g.lineTo(0,-98);g.lineTo(-86,-110)},7);for(const q of[-1,1])P(g,'#fbf6ea',()=>{g.moveTo(0,-4);g.lineTo(q*78,-16);g.lineTo(q*78,-106);g.lineTo(0,-94)},5);g.strokeStyle='rgba(30,20,40,.45)';g.lineWidth=4;for(let i=0;i<4;i++)for(const q of[-1,1]){g.beginPath();g.moveTo(q*12,-80+i*16);g.lineTo(q*64,-88+i*16);g.stroke()}if(lbl)text(g,lbl,-40,-62,30,{c:'#2f5f8a',st:0})})}
function coin(g,x,y,k=1,r=0,fake){at(g,x,y,k,r,()=>{E(g,fake?'#9fb05a':'#f5c542',0,0,34,fake?26:34,7);text(g,fake?'3d?':'2d',0,2,fake?24:28,{c:fake?'#4a5a1a':'#9a6d10',st:0})})}
function sign(g,x,y,k,l1,l2,r=0,c='#f1e2b8'){at(g,x,y,k,r,()=>{box(g,'#6b4226',-14,0,28,200,4,7);box(g,c,-180,-60,360,l2?140:96,10,8);text(g,l1,0,l2?-22:-12,l2?44:50,{c:INK,st:0});if(l2)text(g,l2,0,34,40,{c:'#a3273f',st:0})})}
function fly(g,x,y,t,n=5){g.fillStyle=INK;for(let i=0;i<n;i++){const a=t*6+i*1.9;E(g,INK,x+Math.cos(a)*50+S(a*1.7)*20,y+S(a*1.3)*30,5,5,0)}}
function bubble(g,x,y,p,l1,c=INK,z=110){if(p<=0)return;at(g,x,y,back(p),-.04,()=>{box(g,'#fff',-150,-90,300,170,40,9);P(g,'#fff',()=>{g.moveTo(-20,76);g.lineTo(40,150);g.lineTo(50,76)},9);g.fillStyle='#fff';g.fillRect(-26,64,82,20);text(g,l1,0,-4,z,{c,st:0})})}
function wheelToy(g,x,y,k,t){at(g,x,y,k,0,()=>{box(g,'#8a5a2b',-12,-150,24,150,4,7);at(g,0,-150,1,t*3,()=>{E(g,'#c98a3c',0,0,70,70,8);for(let i=0;i<8;i++){const a=i/8*TAU;box(g,'#a06a3a',Math.cos(a)*60-12,S(a)*60-12,24,24,3,5)}E(g,'#5a3a1a',0,0,14,14,5)})})}
function stream(g,y,t){P(g,'#4aa3c9',()=>{g.moveTo(-600,y);g.quadraticCurveTo(540,y-40,1700,y);g.lineTo(1700,y+90);g.quadraticCurveTo(540,y+50,-600,y+90)},8);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=6;for(let i=0;i<6;i++){const x=((i*260+t*120)%1600)-200;g.beginPath();g.moveTo(x,y+30);g.lineTo(x+70,y+28);g.stroke()}}
function corn(g,x,y,k,t,i){at(g,x,y,k,S(t*1.5+i)*.05,()=>{g.strokeStyle='#8a7a2a';g.lineWidth=8;g.beginPath();g.moveTo(0,0);g.lineTo(0,-200);g.stroke();for(let j=0;j<5;j++)E(g,'#f3c94a',(j%2?10:-10),-200-j*22,12,18,4)})}
function stall(g,x,y,k,l1){at(g,x,y,k,0,()=>{box(g,'#8a5a2b',-300,-560,24,560,4,8);box(g,'#8a5a2b',276,-560,24,560,4,8);for(let i=0;i<6;i++)P(g,i%2?'#fbf6ea':'#a3273f',()=>{g.moveTo(-320+i*107,-600);g.lineTo(-213+i*107,-600);g.lineTo(-213+i*107,-520);g.quadraticCurveTo(-266+i*107,-480,-320+i*107,-520)},7);
 box(g,'#a06a3a',-320,-250,640,250,8,9);for(let i=0;i<9;i++)apple(g,-250+i*62,-270-(i%2)*30,.9);box(g,'#f1e2b8',-150,-200,300,100,10,7);text(g,l1,0,-150,62,{c:'#a3273f',st:0})})}
function board(g,x,y,k,rows){at(g,x,y,k,0,()=>{box(g,'#6b4226',-330,-230,660,430,12,10);box(g,'#2f4a3a',-306,-206,612,382,6,0);rows.forEach(([s,z,c],i)=>text(g,s,0,-140+i*(z+26),z,{c:c||'#f4f1ea',st:0}))})}
// pulley wheel
function pulley(g,x,y,r,a){at(g,x,y,1,a,()=>{E(g,'#8a8a96',0,0,r,r,8);E(g,'#5a5a66',0,0,r*.6,r*.6,5);for(let i=0;i<4;i++){g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(i*1.57)*r*.6,S(i*1.57)*r*.6);g.stroke()}E(g,'#e0b050',0,0,r*.18,r*.18,4)})}
function windmill(g,x,y,k,t){at(g,x,y,k,0,()=>{P(g,'#e8d6a8',()=>{g.moveTo(-90,0);g.lineTo(-60,-380);g.lineTo(60,-380);g.lineTo(90,0)},9);P(g,'#7a6a6a',()=>{g.moveTo(-74,-376);g.quadraticCurveTo(0,-470,74,-376)},8);at(g,0,-400,1,t*1.6,()=>{for(let i=0;i<4;i++)at(g,0,0,1,i*1.5708,()=>{box(g,'#6b4226',-8,-280,16,280,3,6);box(g,'#f1e2b8',8,-270,60,200,4,6)})});E(g,'#e0b050',0,-400,20,20,6)})}
function sundial(g,x,y,k){at(g,x,y,k,0,()=>{box(g,'#b8b2a8',-40,-160,80,160,6,8);E(g,'#d8d2c8',0,-170,110,30,8);P(g,'#c9a24a',()=>{g.moveTo(-10,-176);g.lineTo(60,-176);g.lineTo(-10,-250)},6)})}
const gx=(lt,a,b,x0,x1)=>lerp(x0,x1,ease(prog(lt,a,b)));
// ---------- shots
const shots=[
// hook: wide farm, Newton reads while a sheep eats his coat
[0,(g,lt,du,t)=>cam(g,540,845,1.04-.04*prog(lt,0,4),0,()=>{realBg(g,t);house(g,860,1080,.62);fence(g,-100,1200,1110);
 sheep(g,lerp(980,1140,prog(lt,0,4)),1290,.7,t,{walk:8,seed:2});
 char(g,470,1360,1,{...ISAAC,look:[0,.7],eye:.8,smile:.4,hl:[-70,-225],hr2:[70,-225],armsFront:1,heldR:g=>book(g,-70,60,1,0)},t);
 sheep(g,170,1390,.95,t,{chew:1,look:[.7,-.2],seed:1,mouthFn:g=>box(g,'#7a5236',0,24,40,18,4,5)});})],
// "A really bad one": close, a sheep is eating his maths
[w('hook','bad')-.1,(g,lt,du,t)=>cam(g,540,900,1.35,0,()=>{realBg(g,t);const tear=prog(lt,.2,.9);
 char(g,520,1430,1.05,{...ISAAC,look:[0,.8],eye:.75,smile:.5,hl:[-70,-225],hr2:[70,-225],armsFront:1,heldR:g=>book(g,-70,60,1,0,'x²')},t);
 sheep(g,lerp(900,800,ease(tear)),1380,1.05,t,{flip:1,chew:1,look:[-.6,0],mouthFn:g=>at(g,8,30,1,.3,()=>{box(g,'#fbf6ea',-30,0,70,90,4,5);g.scale(-1,1);text(g,'x²',-5,40,34,{c:'#2f5f8a',st:0})})});
 if(lt>.6)K.stars(g,780,1120,110,t,4)})],
// home: mother drags him out of school by the ear
[s('home'),(g,lt,du,t)=>{const dx=-prog(lt,.3,du)*160;cam(g,540,845,1,0,()=>{realBg(g,t,{sx:900});at(g,700,1100,1,0,()=>{box(g,'#c9a47a',-300,-560,600,560,0,10);P(g,'#7a6a6a',()=>{g.moveTo(-330,-550);g.lineTo(0,-720);g.lineTo(330,-550)},9);box(g,'#f1e2b8',-230,-500,460,80,8,7);text(g,"KING'S SCHOOL",0,-460,48,{c:INK,st:0});
  for(const q of[-170,170]){box(g,'#5a7a9a',q-60,-380,120,130,6,7)}box(g,'#6b4226',-70,-240,140,240,8,8)});
 for(const q of[-170,170])char(g,700+q,840,.32,{...KID(q>0?1:2),noShadow:1,eye:1.3,brow:1,mouth:.5,hl:[-60,-300],hr2:[60,-300]},t);
 char(g,560+dx,1340,1.02,{...ISAAC,lean:.2,eye:1.3,brow:1,mouth:.6,look:[.6,0],hl:[-160,-420],hr2:[140,-260],heldL:g=>book(g,0,30,.6,-.4),armsFront:1},t);
 char(g,250+dx,1330,1.05,{...HANNAH,flip:0,lean:-.12,look:[.8,0],brow:-.8,eye:1,hl:[-130,-160],hr2:[200,-440],armsFront:1},t)});}],
// "...run the family farm": shovel, dung, flies
[w('home','farm'),(g,lt,du,t)=>cam(g,540,845,1.05,0,()=>{realBg(g,t,{seed:3});house(g,250,1060,.55);sign(g,860,960,.9,'WOOLSTHORPE','FARM');
 P(g,'#6b4a2a',()=>{g.moveTo(560,1360);g.quadraticCurveTo(700,1120,840,1360)},9);for(const[a,b]of[[640,1250],[740,1230],[700,1300]])E(g,'#5a3a1a',a,b,30,18,0);fly(g,700,1110,t,6);
 const dig=S(t*5)*30;char(g,380,1360,1,{...ISAAC,eye:.5,brow:.6,smile:-.6,look:[.5,.3],hl:[60,-200+dig],hr2:[170,-260+dig],armsFront:1,heldR:g=>at(g,0,0,1,-.5,()=>{box(g,'#8a5a2b',-8,-200,16,320,4,6);P(g,'#8a8a96',()=>{g.moveTo(-40,120);g.lineTo(40,120);g.lineTo(30,200);g.lineTo(-30,200)},6)})},t);
 sheep(g,980,1400,.7,t,{flip:1,look:[-.8,0],seed:3})})],
// books: reading under a tree, toy water wheel, sheep walk out through the gap
[s('books'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{realBg(g,t,{seed:4,gy:1050});tree(g,240,1180,1,t);fence(g,-60,1200,1180,[640,860]);stream(g,1210,t);wheelToy(g,640,1260,.9,t);
 char(g,300,1420,1,{...ISAAC,sit:1,look:[0,.7],eye:.8,smile:.6,hl:[-70,-190],hr2:[70,-190],armsFront:1,heldR:g=>book(g,-70,60,1,0)},t);
 for(let i=0;i<3;i++){const p=prog(lt,i*.9,i*.9+2.6);if(p<1)sheep(g,lerp(560,1320,p),1350+i*30,.75,t,{walk:9,seed:i,look:[.6,0]})}})],
// "...wandered off": the neighbour's corn
[w('books','wandered'),(g,lt,du,t)=>cam(g,lerp(500,580,prog(lt,0,du)),845,1.05,0,()=>{realBg(g,t,{seed:5,sx:900});for(let i=0;i<14;i++)corn(g,-80+i*95,1150+(i%2)*30,1,t,i);sign(g,860,1000,.9,'NOT YOUR','FIELD!',.06);
 sheep(g,220,1340,.9,t,{chew:1,seed:1});sheep(g,560,1400,.95,t,{flip:1,chew:1,seed:2,hatFn:g=>corn(g,-4,-40,.5,t,3)});sheep(g,900,1360,.8,t,{chew:1,seed:4,legsUp:0})})],
// begged: schoolmaster and uncle plead at the door. so does a sheep
[s('begged'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{realBg(g,t,{seed:6});house(g,540,1120,.95);
 const pl=S(t*4)*18;char(g,900,1360,.95,{...HANNAH,look:[-.8,0],brow:-.5,eye:.8,smile:-.3,hl:[60,-240],hr2:[-60,-250],armsFront:1},t);
 char(g,150,1380,.9,{...MASTER,lean:.12,look:[.8,-.3],eye:1.3,brow:1,mouth:talk('begged',t)*.5,hl:[90,-330+pl],hr2:[130,-330+pl],armsFront:1},t);
 char(g,430,1400,.88,{...UNCLE,lean:.14,look:[.8,-.3],eye:1.3,brow:1,hl:[90,-320-pl],hr2:[130,-320-pl],armsFront:1},t);
 sheep(g,680,1440,.85,t,{look:[.6,-.5],scared:1,rot:-.3,seed:3});bubble(g,300,620,prog(lt,.6,1),'PLEASE',INK,64)})],
// cambridge: she gives in; he runs; the sheep cheer
[s('cambridge'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{realBg(g,t,{seed:6});house(g,540,1120,.95);
 char(g,820,1360,.95,{...HANNAH,look:[-.6,-.2],brow:.4,eye:.6,smile:.3,hl:[-180,-470],hr2:[180,-470]},t);
 const r=prog(lt,.15,du);char(g,lerp(500,-300,r),1400,.95,{...ISAAC,flip:1,walk:14,smile:1,eye:1.2,look:[-.8,0],hl:[-120,-300],hr2:[120,-470],heldR:g=>book(g,0,0,.6,.3)},t);
 for(let i=0;i<2;i++){const j=Math.abs(S(t*8+i*1.3))*60;sheep(g,640+i*220,1420-j,.6,t,{flip:1,legsUp:j>20,look:[-.6,-.4],seed:i+5})}})],
// ...at Cambridge
[w('cambridge','Cambridge')-.1,(g,lt,du,t)=>{cam(g,540,845,1.02+.04*prog(lt,0,du),0,()=>{g.fillStyle=grad(g,-300,1150,'#7ac0e8','#d8eef2','#fff1c9');g.fillRect(-600,-600,2400,1900);K.clouds(g,t,4,150);
 at(g,540,1160,1,0,()=>{box(g,'#b5603f',-420,-720,840,720,0,10);for(const q of[-1,1]){box(g,'#b5603f',q*300-90,-900,180,900,0,10);for(let i=0;i<4;i++)box(g,'#b5603f',q*300-90+i*48,-940,30,40,0,6);box(g,'#f1e2b8',q*300-40,-800,80,120,30,6)}
  P(g,'#3a2a2a',()=>{g.moveTo(-130,0);g.lineTo(-130,-360);g.quadraticCurveTo(0,-480,130,-360);g.lineTo(130,0)},9);box(g,'#f1e2b8',-200,-620,400,90,8,7);text(g,'TRINITY',0,-574,62,{c:INK,st:0})});
 P(g,'#cfc3a6',()=>g.rect(-600,1160,2400,900),10);
 char(g,540,1420,1,{...GOWN,smile:1,eye:1.2,look:[0,-.2],hl:[-70,-170],hr2:[70,-170],armsFront:1,heldR:g=>{for(let i=0;i<3;i++)box(g,['#8a2a2a','#2f5f8a','#6d7d54'][i],-150+(i%2)*10,-20-i*44,150,44,4,6)},hatFn:g=>{longHair('#6b4026')(g);sqCap(g)}},t)});R.year(g,'1661',prog(lt,0,.3),false)}],
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// stays: alt, mother says NO
[s('stays'),(g,lt,du,t)=>{cam(g,540,860,1.08,0,()=>{altBg(g,t);house(g,540,1120,.95,1);
 char(g,760,1380,1,{...HANNAH,look:[-.8,0],brow:-1,eye:1,mouth:.3,hl:[-60,-240],hr2:[150,-520],armsFront:1,heldR:g=>book(g,0,-20,.7,.3)},t);
 char(g,330,1400,.95,{...ISAAC,look:[.8,-.5],eye:1.2,brow:1,smile:-.6,sweat:1,hl:[60,-440],hr2:[150,-420]},t);
 bubble(g,780,600,prog(lt,.1,.45),'NO.','#a3273f',120)});R.glitch(g,lt,1);R.chip(g,t)}],
// "Isaac keeps the farm": farmer Newton, all grown up
[w('stays','keeps')-.1,(g,lt,du,t)=>{cam(g,540,845,1.04-.03*prog(lt,0,du),0,()=>{altBg(g,t,{seed:7});fence(g,-100,1200,1120);sign(g,860,960,.8,'I. NEWTON','SHEEP');
 for(const[x,y,k,f]of[[140,1240,.6,0],[960,1260,.6,1],[300,1440,.85,0],[860,1460,.9,1]])sheep(g,x,y,k,t,{flip:f,seed:x,look:[f?-.5:.5,0]});
 char(g,560,1380,1,{...FARM,eye:.7,smile:.3,look:[.3,0],hl:[-160,-380],hr2:[130,-200],heldL:g=>{g.strokeStyle=INK;g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(0,260);g.lineTo(0,-200);g.arc(-40,-200,40,0,Math.PI,true);g.stroke();g.strokeStyle='#a06a3a';g.lineWidth=9;g.stroke()}},t)});R.glitch(g,lt,2);R.chip(g,t)}],
// apple: falls, bonk
[s('apple'),(g,lt,du,t)=>{const f=w('apple','falls')-s('apple'),fp=prog(lt,f-.3,f+.25),hit=lt>f+.25;cam(g,540,845,1,0,()=>{altBg(g,t,{seed:8});tree(g,600,1250,1.15,t);
 char(g,560,1400,.95,{...FARM,eye:hit?1.3:.6,brow:hit?1:0,look:[0,hit?-.7:0],mouth:hit?.5:0,hl:[-120,-150],hr2:[120,-150]},t);
 if(!hit)apple(g,560,lerp(620,850,fp*fp),1.4,fp*2);else{apple(g,700,1360,1.1,1.2);K.stars(g,560,800,150,t,5)}});R.year(g,'1666',prog(lt,0,.3));R.glitch(g,lt,3);R.chip(g,t)}],
// "He sells it."
[w('apple','sells')-.1,(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t,{seed:9,sx:200});stall(g,420,1300,1,'APPLES 2d');
 char(g,420,1060,.62,{...FARM,noShadow:1,eye:.7,smile:.2,look:[.8,0],hl:[-90,-220],hr2:[200,-330],heldR:g=>apple(g,0,-10,1.3)},t);
 char(g,860,1400,.9,{...KID(1),hair:'#c98a3c',look:[-.8,-.3],eye:1.2,smile:.6,hl:[-170,-380],hr2:[80,-200],heldL:g=>coin(g,0,-20,.9)},t)});R.glitch(g,lt,4);R.chip(g,t)}],
// tuppence: close on the gruff farmer
[s('tuppence'),(g,lt,du,t)=>{cam(g,540,900,1.3,0,()=>{altBg(g,t,{seed:9,sx:200});stall(g,540,1500,1.1,'APPLES 2d');
 char(g,540,1360,.95,{...FARM,noShadow:1,mouth:talk('tuppence',t),eye:.6,brow:-.6,look:[0,0],hl:[-200,-420],hr2:[160,-200],heldL:g=>apple(g,0,-10,1.4)},t);
 at(g,770,700,1,.08,()=>{box(g,'#f1e2b8',-130,-50,260,100,8,7);text(g,'NO',0,-16,38,{c:'#a3273f',st:0});text(g,'QUESTIONS',0,22,36,{c:INK,st:0})})});R.glitch(g,lt,5);R.chip(g,t)}],
// hooke: Robert Hooke takes the gravity medal
[s('hooke'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#3a1a6a','#7a3a8a');g.fillRect(-600,-600,2400,1900);glow(g,540,700,700,'rgba(255,210,120,.3)');
 for(let i=0;i<5;i++)T.column(g,-60+i*300,1150,200,70,'#d8c8b0','#b8a890');box(g,'#a3273f',90,190,900,130,10,9);text(g,'ROYAL SOCIETY',540,258,64,{c:R.GOLD,st:12,sk:INK});
 box(g,'#6b4226',220,1150,640,40,6,9);P(g,'#5a3a5a',()=>g.rect(-600,1190,2400,900),9);
 const m=back(prog(lt,.3,.8));char(g,540,1160,.9,{...HOOKE,smile:1,eye:1.1,look:[0,-.2],hl:[-160,-480],hr2:[160,-480],armsFront:1},t);
 at(g,540,1160-.9*560-60-m*40,m,0,()=>{E(g,'#f5c542',0,0,90,90,9);text(g,'GRAVITY',0,6,30,{c:'#7a4a0a',st:0});apple(g,0,-130,1.1)});
 for(let i=0;i<4;i++){const c=Math.abs(S(t*12+i))*30;char(g,90+i*300,1480,.6,{...KID(i),robe:'#2c2a3a',sleeve:'#2c2a3a',hatFn:i%2?bigWig('#e8e2d2'):longHair('#5a3a26'),look:[0,-.6],eye:.9,smile:1,hl:[-30-c,-330],hr2:[30+c,-330],armsFront:1},t)}});R.glitch(g,lt,6);R.chip(g,t)}],
// "Kids learn Hooke's laws." classroom; the portrait has no face
[w('hooke','Kids')-.1,(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#5a3a7a','#8a5a8a');g.fillRect(-600,-600,2400,1900);T.floor(g,1200,'#6a4a5a','#5a3a4a');
 board(g,420,720,1,[["HOOKE'S LAWS",64,R.GOLD],['1. things fall',48],['2. apples too',48],['3. ask Hooke',48]]);
 at(g,900,640,1,0,()=>{box(g,'#c9a24a',-110,-140,220,280,8,9);box(g,'#3a2a4a',-90,-120,180,240,4,0);P(g,'#1a1220',()=>{g.arc(0,-30,52,0,TAU)},0);P(g,'#1a1220',()=>{g.moveTo(-80,120);g.quadraticCurveTo(0,10,80,120)},0);text(g,'?',0,-26,80,{c:'#fff',st:0});box(g,'#f1e2b8',-80,150,160,40,6,5);text(g,'HOOKE',0,170,28,{c:INK,st:0})});
 for(let i=0;i<3;i++){const hand=i==1&&lt>.5;char(g,200+i*340,1420,.75,{...KID(i),look:[-.2,-.6],eye:1,smile:.4,hl:[-120,-160],hr2:hand?[110,-560]:[120,-160]},t);box(g,'#8a5a2b',90+i*340,1260,220,40,6,8)}});R.glitch(g,lt,7);R.chip(g,t)}],
// leibniz: invents calculus alone. nobody fights. tumbleweed
[s('leibniz'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#2a0f5c','#7a3fb1','#ffb36b');g.fillRect(-600,-600,2400,1900);T.floor(g,1200,'#5a3a6a','#4a2a5a');
 board(g,340,720,.85,[['∫ f(x) dx',72,R.GOLD],['= mine.',56]]);
 char(g,300,1400,.95,{...LEIB,look:[.2,-.3],eye:.8,smile:.7,hl:[-140,-200],hr2:[150,-470],heldR:g=>box(g,'#fbf6ea',-6,-40,12,40,3,4)},t);
 const nb=w('leibniz','Nobody')-s('leibniz');at(g,840,1200,1,0,()=>{box(g,'#2a1a3a',-180,-40,360,40,6,8);box(g,'#f1e2b8',-150,-560,300,90,8,7);text(g,'RIVAL',0,-514,54,{c:INK,st:0});box(g,'#6b4226',-90,-260,180,30,6,7);box(g,'#6b4226',-90,-470,24,240,4,6);box(g,'#6b4226',66,-230,24,230,4,6);box(g,'#6b4226',-90,-230,24,230,4,6);
  g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-66,-470);g.lineTo(-66+Math.cos(i*.35)*120,-470+S(i*.35)*120);g.stroke()}});
 const tw=prog(lt,nb,du);if(tw>0)at(g,lerp(1250,-200,tw),1280-Math.abs(S(lt*5))*80,1.7,lt*5,()=>{g.strokeStyle='#b8925a';g.lineWidth=7;for(let i=0;i<9;i++){g.beginPath();g.arc(S(i)*16,Math.cos(i)*16,50+i%3*8,i,i+3.6);g.stroke()}})});R.glitch(g,lt,8);R.chip(g,t)}],
// mint: the empty desk
[s('mint'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#3a2a5a','#6a4a6a');g.fillRect(-600,-600,2400,1900);for(let i=0;i<4;i++)box(g,'#5a4a6a',-100+i*360,200,260,1000,0,0);T.floor(g,1200,'#5a4a5a','#4a3a4a');
 box(g,'#a3273f',140,300,800,130,10,9);text(g,'ROYAL MINT',540,368,80,{c:R.GOLD,st:12,sk:INK});
 box(g,'#6b4226',240,1000,600,40,6,9);for(const q of[270,780])box(g,'#6b4226',q,1040,30,200,4,7);box(g,'#f1e2b8',340,930,400,70,6,7);text(g,'COUNTERFEIT HUNTER',540,966,34,{c:INK,st:0});
 box(g,'#6b4226',470,700,140,24,4,6);box(g,'#6b4226',470,540,24,180,4,6);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.moveTo(494,560);g.lineTo(494+Math.cos(i*.35)*110,560+S(i*.35)*110);g.stroke()}
 sign(g,880,1150,.8,'JOB','VACANT',-.05);T.dust(g,t,25,'#f1e2b8',.4)});R.glitch(g,lt,9);R.chip(g,t)}],
// "Fake coins everywhere."
[w('mint','Fake')-.1,(g,lt,du,t)=>{cam(g,540,845,1,.01*S(t*6),()=>{g.fillStyle=grad(g,-300,1200,'#2a0f5c','#8d3fd1','#ffb36b');g.fillRect(-600,-600,2400,1900);P(g,'#6a5a6a',()=>g.rect(-600,1200,2400,900),10);
 for(let i=0;i<3;i++){box(g,'#8a6a5a',-60+i*420,600,300,600,0,9);P(g,'#5a4a4a',()=>{g.moveTo(-90+i*420,610);g.lineTo(90+i*420,440);g.lineTo(270+i*420,610)},9)}
 const r=rng(3);for(let i=0;i<22;i++){const sp=.6+r()*.6,y=((lt*sp*700+r()*1900)%1500)-100,x=r()*1080;coin(g,x,y,.9+r()*.5,lt*4+i,i%3==0)}
 for(let i=0;i<2;i++){const c=S(t*5+i)*40;char(g,[260,820][i],1400,.95,{...CROOK(i),flip:i,eye:.6,brow:-.6,smile:1,look:[i?-.5:.5,-.3],hl:[-160,-420+c],hr2:[160,-420-c],armsFront:1},t)}});R.glitch(g,lt,10);R.chip(g,t)}],
// pulleys: the machine farm
[s('pulleys'),(g,lt,du,t)=>{cam(g,540,845,1.02,0,()=>{altBg(g,t,{seed:11,sx:200});windmill(g,880,1120,.95,t);sundial(g,960,1380,.75);fence(g,-100,1200,1200);
 box(g,'#6b4226',280,560,26,700,4,8);box(g,'#6b4226',280,560,420,26,4,8);const a=t*3,up=S(t*1.6)*80;pulley(g,300,580,50,a);pulley(g,680,580,50,-a);
 g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(350,580);g.lineTo(350,1000-up);g.moveTo(630,580);g.lineTo(630,760+up);g.stroke();
 box(g,'#c98a3c',290,1000-up,120,90,8,8);for(let i=0;i<3;i++)E(g,'#e8c66a',320+i*30,1000-up,16,10,4);box(g,'#8a8a96',590,760+up,80,80,6,8);
 char(g,240,1440,.9,{...FARM,eye:.8,smile:1,look:[.6,-.4],hl:[-100,-230],hr2:[170,-430],pointR:1},t)});R.year(g,'1700',prog(lt,0,.3));R.glitch(g,lt,11);R.chip(g,t)}],
// escape: a sheep rides the pulley over the fence
[s('escape'),(g,lt,du,t)=>{const p=ease(prog(lt,0,.75));cam(g,540,845,1,0,()=>{altBg(g,t,{seed:11,sx:200});fence(g,-100,1200,1200);
 box(g,'#6b4226',280,560,26,700,4,8);box(g,'#6b4226',280,560,420,26,4,8);pulley(g,300,580,50,t*6);pulley(g,680,580,50,-t*6);g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(630,580);g.lineTo(630,lerp(1100,640,p));g.stroke();
 sheep(g,630,lerp(1100,640,p)+150,.8,t,{air:1,legsUp:1,look:[.6,-.4],seed:3});
 const q=prog(lt,.3,1.5);if(q>0)sheep(g,lerp(760,1300,q),lerp(1000,1300,q)-S(q*Math.PI)*260,.8,t,{air:1,legsUp:1,rot:q*2,seed:4});
 char(g,220,1430,.95,{...FARM,eye:.4,brow:-.6,smile:-.6,look:[.6,-.3],hl:[60,-470],hr2:[150,-200]},t)});R.glitch(g,lt,12);R.chip(g,t)}],
// end: our timeline, old Newton with a prism; outside, happy sheep and a better farmer
[s('end'),(g,lt,du,t)=>{cam(g,540,845,1.06-.05*prog(lt,0,du),0,()=>{g.fillStyle=grad(g,-300,1200,'#e9d8b8','#c9a77a');g.fillRect(-600,-600,2400,1900);T.floor(g,1200,'#a88d6a','#937a5a');
 box(g,'#cfe8f2',640,420,340,420,6,10);g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(810,420);g.lineTo(810,840);g.moveTo(640,630);g.lineTo(980,630);g.stroke();
 g.fillStyle='rgba(255,250,220,.6)';g.beginPath();g.moveTo(640,560);g.lineTo(420,760);g.lineTo(420,790);g.fill();const cs=['#ff4b4b','#ff9f3b','#ffe14b','#5ad06a','#4bb0ff','#8a5bff'];cs.forEach((c,i)=>{g.fillStyle=c;g.globalAlpha=.75;g.beginPath();g.moveTo(400,770);g.lineTo(80,860+i*26);g.lineTo(80,886+i*26);g.fill();g.globalAlpha=1});
 P(g,'rgba(220,240,255,.8)',()=>{g.moveTo(380,720);g.lineTo(440,820);g.lineTo(320,820)},7);
 char(g,720,1420,.95,{...OLD,look:[-.6,-.1],eye:.9,smile:.8,hl:[-150,-200],hr2:[150,-200]},t)});R.chip(g,t,false)}],
[w('end','sheep')-.1,(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{realBg(g,t,{seed:12});house(g,880,1060,.5);fence(g,-100,1200,1110);
 for(let i=0;i<4;i++){const h=Math.abs(S(t*6+i))*30;sheep(g,140+i*170,1330-h,.62,t,{seed:i,look:[.4,-.2],legsUp:h>15})}
 char(g,870,1400,.92,{...KID(2),robe:'#2f5f8a',sleeve:'#2f5f8a',beard:'#3a2418',hair:'#3a2418',hatFn:brimHat('#5a4a2a'),smile:1,eye:1,look:[-.6,0],hl:[-150,-420],hr2:[150,-200]},t);
 K.stars(g,400,1000,260,t,6)});R.chip(g,t,false)}],
];
K.run(shots,{head:['NEWTON THE','SHEEP FARMER',100,R.CY],until:'home',events:[[0,'whoosh',.5],[w('hook','bad'),'pop',.5],[s('home'),'whoosh',.5],[w('home','farm'),'slam',.35],[s('books'),'whoosh',.4],[w('books','wandered'),'pop',.4],[s('begged'),'whoosh',.4],[s('cambridge'),'whoosh',.4],[w('cambridge','Cambridge'),'ding',.5],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('stays')+.1,'slam',.5],[w('stays','keeps'),'whoosh',.4],[w('apple','falls')+.25,'pop',.7],[w('apple','sells'),'tick',.7],[s('tuppence'),'whoosh',.3],[s('hooke'),'choir',.4],[w('hooke','Kids'),'whoosh',.4],[s('leibniz'),'whoosh',.4],[w('leibniz','Nobody'),'cricket',.6],[s('mint'),'creak',.4],[w('mint','Fake'),'pop',.5],[s('pulleys'),'creak',.5],[s('escape'),'whoosh',.5],[s('escape')+1,'boom',.3],[s('end'),'whoosh',.4],[w('end','sheep'),'ding',.4]]});
