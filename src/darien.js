const L=require('./lib'),T=require('./toon'),K=require('./kit')('darien'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,shade,at,cam,char,grad,glow,puff,rng}=T,{s,e,w,talk,rays}=K;
// ---------- Scots: jacket on top, tartan kilt below, blue bonnet
const BODY=g=>{g.moveTo(-84,-335);g.quadraticCurveTo(-138,-170,-158,-6);g.quadraticCurveTo(0,20,158,-6);g.quadraticCurveTo(138,-170,84,-335);g.quadraticCurveTo(0,-368,-84,-335)};
function tartan(g,x,y,w,h,c=['#2f6a4a','#1f3f6f','#c8303c']){g.fillStyle=c[0];g.fillRect(x,y,w,h);g.fillStyle=c[1];g.globalAlpha*=.75;for(let i=x;i<x+w;i+=56)g.fillRect(i,y,22,h);for(let j=y;j<y+h;j+=56)g.fillRect(x,j,w,22);g.globalAlpha/=.75;g.fillStyle=c[2];for(let i=x+36;i<x+w;i+=56)g.fillRect(i,y,5,h);for(let j=y+36;j<y+h;j+=56)g.fillRect(x,j,w,5)}
const kilt=(c)=>g=>shade(g,BODY,()=>{tartan(g,-200,-150,400,200,c);g.fillStyle=INK;g.fillRect(-200,-162,400,16);box(g,'#e8c04a',-22,-168,44,28,4,5);box(g,'#f4efe2',-36,-120,72,64,14,6)});
const bonnet=(c='#2f4f8a')=>g=>{P(g,c,()=>g.ellipse(0,-92,118,44,-.12,0,TAU),9);box(g,'#c8303c',-100,-72,200,20,8,6);E(g,'#c8303c',-12,-138,22,20,6)};
const SCOT=(i,o={})=>({robe:['#3a3f5a','#5a3a2a','#2f4f3a'][i%3],trim:'#e8c04a',sleeve:['#3a3f5a','#5a3a2a','#2f4f3a'][i%3],skin:['#f2b98b','#f6c79c','#efa98a'][i%3],hair:['#b5482a','#6b4a34','#e0a040'][i%3],beard:i%2?['#b5482a','#6b4a34','#e0a040'][i%3]:null,seed:i*5+1,vest:kilt(i%2?['#8a2a2a','#1f2f4f','#e8c04a']:undefined),hatFn:bonnet(['#2f4f8a','#3a6a4a','#5a2f5a'][i%3]),...o});
// ---------- props
function saltire(g,x,y,k,t,ph=0){at(g,x,y,k,0,()=>{g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(0,40);g.lineTo(0,-260);g.stroke();const wv=(u,v)=>[u,v+S(t*5+u*.03+ph)*10*(u/220)];
 const fl=()=>{const pts=[[0,-260],[220,-260],[220,-120],[0,-120]];g.moveTo(...wv(...pts[0]));for(let u=0;u<=220;u+=20)g.lineTo(...wv(u,-260));for(let u=220;u>=0;u-=20)g.lineTo(...wv(u,-120))};
 P(g,'#1f5fb8',fl,8);shade(g,fl,()=>{g.strokeStyle='#fff';g.lineWidth=24;g.beginPath();g.moveTo(...wv(0,-260));g.lineTo(...wv(220,-120));g.moveTo(...wv(220,-260));g.lineTo(...wv(0,-120));g.stroke()});P(g,null,fl,8)})}
function coin(g,x,y,k=1,r=0){at(g,x,y,k,r,()=>{E(g,'#f5c542',0,0,30,30,7);E(g,null,0,0,18,18,4)})}
function chest(g,x,y,k,lid=0){at(g,x,y,k,0,()=>{box(g,'#6b4226',-150,-150,300,150,12,10);g.fillStyle='#4a2c18';for(const u of[-90,0,90])g.fillRect(u-8,-148,16,146);box(g,'#9aa0a8',-24,-110,48,52,8,7);
 at(g,0,-150,1,0,()=>{g.save();g.scale(1,Math.cos(lid*1.9));P(g,'#7a4c2c',()=>{g.moveTo(-158,0);g.lineTo(-158,-50);g.quadraticCurveTo(0,-110,158,-50);g.lineTo(158,0)},10);g.restore()})})}
function palm(g,x,y,k,t,ph=0){at(g,x,y,k,S(t*1.3+ph)*.025,()=>{g.strokeStyle=INK;g.lineWidth=46;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(40,-260,10,-520);g.stroke();g.strokeStyle='#8a5a32';g.lineWidth=30;g.stroke();
 for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.48+S(t*2+i+ph)*.06;at(g,10,-520,1,a,()=>P(g,i%2?'#3f9a4a':'#56b85a',()=>{g.moveTo(0,0);g.quadraticCurveTo(120,-60,260,30);g.quadraticCurveTo(120,10,0,0)},7))}for(const q of[-1,1])E(g,'#7a4a22',10+q*20,-500,20,20,6)})}
function jungle(g,t,o={}){const a=o.alt;g.fillStyle=a?grad(g,-300,1150,'#2a0f5c','#8d3fd1','#ffb36b'):grad(g,-300,1150,'#5fb7e8','#a8e0d8','#fff1c9');g.fillRect(-600,-600,2400,1900);
 if(a){T.stars(g,t,40,450);E(g,'#ffe0a8',840,330,80,80,0);glow(g,840,330,420,'rgba(255,170,120,.55)')}else{E(g,'#fff6c8',860,280,80,80,0);glow(g,860,280,380,'rgba(255,240,170,.55)');K.clouds(g,t,4,90)}
 for(let i=0;i<7;i++)P(g,a?'#3a5a6a':'#3c8a5a',()=>g.ellipse(-100+i*200,1010,170,150+(i%3)*50,0,Math.PI,0),8);
 P(g,o.ground||(a?'#7a6a5a':'#8a9a4a'),()=>g.rect(-600,1000,2400,1600),11);if(o.palms!==0)for(const[x,k,p]of[[60,1.05,0],[1010,1.15,2]])palm(g,x,1110,k,t,p)}
function sea(g,t,y=1000,c='#2f86c4'){g.fillStyle=c;g.fillRect(-600,y,2400,1400);for(let r=0;r<5;r++){g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=7;g.beginPath();for(let x=-600;x<1700;x+=40)g.lineTo(x-((t*90*(1+r*.3))%80),y+40+r*85+S(x*.02+t*3+r)*9);g.stroke()}}
// three-mast ship, origin at waterline centre, ~700 wide. fl: 'sco' | 'spa' | 'tar'
function ship(g,x,y,k,t,fl='sco',o={}){at(g,x,y+S(t*2.2+x)*6,k,S(t*1.6+x)*.025,()=>{for(const m of[-170,0,170]){g.strokeStyle=INK;g.lineWidth=18;g.beginPath();g.moveTo(m,-40);g.lineTo(m,-470);g.stroke();g.strokeStyle='#8a5a32';g.lineWidth=8;g.stroke();
  for(const[yy,wd]of[[-430,120],[-290,150]])P(g,o.sail||'#f4ecd8',()=>{g.moveTo(m-wd/2,yy);g.lineTo(m+wd/2,yy);g.quadraticCurveTo(m+wd/2+22,yy+60,m+wd/2,yy+120);g.lineTo(m-wd/2,yy+120);g.quadraticCurveTo(m-wd/2+22,yy+60,m-wd/2,yy)},7)}
 at(g,0,-470,1,0,()=>{const fn=()=>{g.moveTo(0,0);for(let u=0;u<=110;u+=10)g.lineTo(u,S(t*6+u*.05)*6);for(let u=110;u>=0;u-=10)g.lineTo(u,64+S(t*6+u*.05)*6)};
  P(g,fl=='spa'?'#fff':'#1f5fb8',fn,6);shade(g,fn,()=>{g.strokeStyle=fl=='spa'?'#c8303c':'#fff';g.lineWidth=14;g.beginPath();g.moveTo(0,0);g.lineTo(110,64);g.moveTo(110,0);g.lineTo(0,64);g.stroke()});P(g,null,fn,6)});
 P(g,o.hull||'#7a4a2a',()=>{g.moveTo(-360,-90);g.lineTo(330,-90);g.lineTo(380,-150);g.quadraticCurveTo(360,10,260,40);g.lineTo(-280,40);g.quadraticCurveTo(-370,-10,-360,-90)},10);box(g,'#e8c04a',-350,-100,700,20,6,6);for(let i=0;i<5;i++)E(g,'#3a2010',-240+i*120,-40,16,16,5);if(o.cargo)o.cargo(g)})}
function wig(g,x,y,k,r=0){at(g,x,y,k,r,()=>{for(const[a,b,z]of[[0,-40,46],[-48,-14,36],[48,-14,36],[-58,30,32],[58,30,32],[-52,70,28],[52,70,28]])E(g,'#f4f1ea',a,b,z,z,6);E(g,'#dcd6c8',0,-40,30,22,0)})}
function comb(g,x,y,k,r=0){at(g,x,y,k,r,()=>{box(g,'#d8a24a',-14,30,28,90,10,7);E(g,'#d8a24a',0,-20,62,70,8);E(g,'#bfe6f2',0,-20,46,54,6);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=8;g.beginPath();g.moveTo(-22,-40);g.lineTo(4,-62);g.moveTo(-18,-14);g.lineTo(18,-46);g.stroke()})}
function wool(g,x,y,k,c='#c8303c'){at(g,x,y,k,0,()=>shade(g,()=>g.roundRect(-90,-56,180,112,22),()=>tartan(g,-100,-70,200,140,[c,'#1f2f4f','#e8c04a']))||box(g,null,-90,-56,180,112,22,8))}
function crate(g,x,y,k,lab,c='#c9935a'){at(g,x,y,k,0,()=>{box(g,c,-80,-80,160,160,8,9);g.strokeStyle='rgba(60,30,10,.5)';g.lineWidth=7;g.beginPath();g.moveTo(-70,-70);g.lineTo(70,70);g.stroke();if(lab)text(g,lab,0,0,lab.length>4?34:44,{c:'#fff',st:9,sk:INK})})}
function mule(g,x,y,k,t,ph=0,load=1){at(g,x,y,k,0,()=>{const st=S(t*7+ph);for(const[lx,q]of[[-70,1],[-40,-1],[60,1],[90,-1]]){g.strokeStyle=INK;g.lineWidth=24;g.lineCap='round';g.beginPath();g.moveTo(lx,-80);g.lineTo(lx+st*q*16,0);g.stroke();g.strokeStyle='#7a6a5a';g.lineWidth=12;g.stroke()}
 P(g,'#8a7a6a',()=>g.ellipse(10,-120,120,60,0,0,TAU),9);at(g,128,-170,1,-.5+st*.05,()=>{P(g,'#8a7a6a',()=>g.roundRect(-20,-30,110,60,26),9);for(const q of[0,22])P(g,'#8a7a6a',()=>g.ellipse(q,-44,12,36,-.3,0,TAU),6);E(g,INK,58,-6,7,7,0);E(g,'#5a4a3a',88,6,10,14,0)});
 if(load){crate(g,-30,-210,.55,'');crate(g,60,-210,.55,'')}})}
function mosq(g,x,y,k,t,ph){at(g,x+S(t*3+ph)*30,y+S(t*4.4+ph*2)*24,k,0,()=>{for(const q of[-1,1])P(g,'rgba(220,240,255,.8)',()=>g.ellipse(q*22,-22,26,12,q*.6+S(t*60)*.3,0,TAU),4);E(g,'#3a3a3a',0,0,28,14,6);E(g,'#3a3a3a',-30,-4,12,12,5);g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(-40,-2);g.lineTo(-66,6);g.stroke();E(g,'#fff',-32,-8,5,5,0)})}
function haggis(g,x,y,k,r=0){at(g,x,y,k,r,()=>{P(g,'#9a6a4a',()=>g.ellipse(0,0,80,58,0,0,TAU),9);g.fillStyle='rgba(60,30,10,.25)';g.beginPath();g.ellipse(24,14,40,28,0,0,TAU);g.fill();for(const q of[-1,1]){P(g,'#9a6a4a',()=>{g.moveTo(q*70,-10);g.lineTo(q*110,-34);g.lineTo(q*110,14);g.closePath()},7)}g.strokeStyle='#e8c04a';g.lineWidth=7;g.beginPath();g.moveTo(-72,-18);g.lineTo(-72,12);g.moveTo(72,-18);g.lineTo(72,12);g.stroke()})}
function castle(g,x,y,k,c='#6a6a78'){at(g,x,y,k,0,()=>{P(g,'#4a4a52',()=>{g.moveTo(-420,0);g.quadraticCurveTo(-300,-160,-120,-200);g.lineTo(260,-200);g.quadraticCurveTo(380,-120,440,0)},10);box(g,c,-220,-380,420,190,0,9);for(let i=0;i<7;i++)box(g,c,-220+i*62,-410,36,36,0,7);box(g,c,120,-500,110,320,0,9);for(let i=0;i<3;i++)box(g,c,120+i*40,-530,26,32,0,6);for(let i=0;i<4;i++)box(g,'#2a2a34',-180+i*90,-330,34,56,14,5)})}
function hatT(g,x,y,k,r=0){at(g,x,y,k,r,()=>{shade(g,()=>g.ellipse(0,0,150,40,0,0,TAU),()=>tartan(g,-160,-50,320,100));P(g,null,()=>g.ellipse(0,0,150,40,0,0,TAU),8);const cr=()=>{g.moveTo(-80,0);g.quadraticCurveTo(-84,-110,0,-112);g.quadraticCurveTo(84,-110,80,0)};shade(g,cr,()=>tartan(g,-100,-130,200,140));P(g,null,cr,8);box(g,INK,-82,-34,164,22,4,0)})}
function sign(g,x,y,k,l1,l2,r=0,c='#f4efe2'){at(g,x,y,k,r,()=>{box(g,c,-190,-80,380,160,14,9);text(g,l1,0,l2?-30:0,52,{c:INK,st:0});if(l2)text(g,l2,0,34,52,{c:'#a3273f',st:0})})}
function rainBg(g,t){g.fillStyle=grad(g,-300,1200,'#6a7484','#9aa3ad');g.fillRect(-600,-600,2400,1900);for(let i=0;i<4;i++)E(g,'#7c8592',80+i*320,180+(i%2)*60,240,90,0);castle(g,560,1060,1.1,'#7a7a86');P(g,'#5a6068',()=>g.rect(-600,1060,2400,1100),11)}
function rain(g,t,n=60){g.strokeStyle='rgba(220,235,255,.6)';g.lineWidth=4;const r=rng(5);for(let i=0;i<n;i++){const x=r()*1300-100,y=((r()*2000+t*1400)%2000)-100;g.beginPath();g.moveTo(x,y);g.lineTo(x-12,y+50);g.stroke()}}
function room(g,t){g.fillStyle=grad(g,-300,1200,'#6a7a8a','#9aa8b0');g.fillRect(-600,-600,2400,1900);for(const x of[60,700]){box(g,'#cfd8e0',x,280,300,420,6,9);g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(x+150,280);g.lineTo(x+150,700);g.moveTo(x,490);g.lineTo(x+300,490);g.stroke()}rain(g,t,22);g.fillStyle='#6a7a8a';g.fillRect(-600,700,2400,20);T.floor(g,1180,'#8a6a4a','#6f5236')}
// ---------- shots
const sp=(a,b)=>s(a)+(s(b)-s(a))*.5;
const shots=[
// hook: a Scot shoves the nation's money across a table at a jungle poster
[0,(g,lt,du,t)=>cam(g,540,845,1.04-.03*prog(lt,0,3),0,()=>{room(g,t);at(g,760,640,1,.03,()=>{box(g,'#f4efe2',-210,-230,420,330,10,9);shade(g,()=>g.rect(-190,-210,380,230),()=>{g.fillStyle='#8fd0e0';g.fillRect(-200,-220,400,250);for(let i=0;i<3;i++)palm(g,-140+i*140,40,.36,t,i)});text(g,'PANAMA!',0,60,60,{c:'#a3273f',st:0})});
 box(g,'#6b4226',80,1110,920,60,10,10);const p=ease(prog(lt,.3,2.6));for(let i=0;i<18;i++){const r=rng(i+1),cx=lerp(330,700,p)+r()*220-110,cy=1100-r()*80*(1-p*.5);coin(g,cx,cy,.9,r()*3)}
 char(g,240,1330,1,{...SCOT(0),look:[.9,0],brow:1,smile:1,eye:1.15,hl:[-150,-200],hr2:[230,-280],armsFront:1},t);saltire(g,980,1100,.8,t)})],
[w('hook','jungle'),(g,lt,du,t)=>cam(g,540,860,1.15+.05*prog(lt,0,du),0,()=>{jungle(g,t,{ground:'#5a7a3a'});P(g,'#4a6a3a',()=>g.ellipse(540,1180,420,110,0,0,TAU),9);g.fillStyle='rgba(120,160,80,.5)';g.beginPath();g.ellipse(540,1170,360,80,0,0,TAU);g.fill();
 const sk=ease(prog(lt,.2,du));g.save();g.beginPath();g.rect(-600,-600,2400,1760+(1-sk)*200);g.clip();chest(g,540,1170+sk*90,1.3,.4);for(let i=0;i<6;i++)coin(g,470+i*28,960+sk*90-((i*7)%3)*20,.8,i);g.restore();
 at(g,800,1190,1,0,()=>{P(g,'#3f7a3a',()=>g.ellipse(0,0,140,26,0,0,TAU),7);E(g,'#fff',-60,-24,16,16,5);E(g,'#fff',-20,-24,16,16,5);E(g,INK,-56,-24,6,6,0);E(g,INK,-16,-24,6,6,0)});
 for(let i=0;i<5;i++){const a=(t*.7+i/5)%1;g.globalAlpha=1-a;E(g,'#c8e0a0',420+i*60,1100-a*140,10+a*10,10+a*10,4);g.globalAlpha=1}})],
// the plan: map of the isthmus, two oceans, a door
[s('door'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{g.fillStyle='#2f86c4';g.fillRect(-600,-600,2400,2800);for(let r=0;r<16;r++){g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=5;g.beginPath();for(let x=-100;x<1200;x+=40)g.lineTo(x,200+r*110+S(x*.02+t*2+r)*8);g.stroke()}
 P(g,'#8ac06a',()=>{g.moveTo(-100,300);g.quadraticCurveTo(250,380,420,700);g.quadraticCurveTo(500,820,560,860);g.quadraticCurveTo(640,900,700,1010);g.quadraticCurveTo(820,1220,1200,1250);g.lineTo(1200,1700);g.quadraticCurveTo(800,1500,640,1170);g.quadraticCurveTo(570,1010,500,990);g.quadraticCurveTo(380,960,300,860);g.quadraticCurveTo(160,640,-100,600)},10);
 text(g,'ATLANTIC',760,1260,64,{c:'#fff',st:12,sk:'#1f5f94'});text(g,'PACIFIC',300,560,64,{c:'#fff',st:12,sk:'#1f5f94'});
 const pd=back(prog(t,w('door','door')-.35,w('door','door')+.1));if(pd>0)at(g,600,930,pd*1.5,-.12,()=>{box(g,'#8a4a2a',-70,-130,140,230,10,9);const op=prog(t,w('door','door'),w('door','door')+.6);g.save();g.scale(1-op*.7,1);box(g,'#b5703a',-70,-130,140,230,10,9);E(g,'#e8c04a',44,-10,12,12,5);g.restore();if(op>0)glow(g,0,-10,260,'rgba(255,230,140,.8)',op)});
 const p=prog(lt,.2,1.4);g.setLineDash([24,20]);g.strokeStyle=INK;g.lineWidth=10;g.beginPath();g.moveTo(1100,1000);g.quadraticCurveTo(700,1000,620,940);g.moveTo(560,920);g.quadraticCurveTo(450,860,150,880);g.stroke();g.setLineDash([]);ship(g,lerp(1100,760,ease(p)),lerp(1050,1040,ease(p)),.28,t);K.stars(g,600,930,190,t*pd)})],
// 1698: five ships loaded with wigs, combs, wool
[s('ships'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1000,'#8aa0b8','#d8e0e8');g.fillRect(-600,-600,2400,1700);castle(g,180,1000,.6,'#8a8a96');sea(g,t,1000,'#3a6a94');
 for(let i=0;i<4;i++)ship(g,lerp(1300,-500,prog(lt,0,du*1.6))+i*360,1010-i*30,.35,t,'sco');
 ship(g,560,1170,1,t,'sco');R.year(g,'1698',prog(lt,0,.3),false)})],
[w('ships','wigs'),(g,lt,du,t)=>cam(g,540,900,1.1,0,()=>{g.fillStyle=grad(g,-300,1300,'#6a4a3a','#3a2a22');g.fillRect(-600,-600,2400,2800);box(g,'#8a5a32',-200,1290,1500,40,0,8);for(let i=0;i<6;i++)box(g,'#5a3a2a',-200+i*240,400,30,900,0,6);
 const pop=(k,a)=>back(prog(t,a,a+.3));const a1=w('ships','wigs'),a2=w('ships','mirrors'),a3=w('ships','wool');
 if(pop(0,a1)>0){wig(g,320,880,1.5*pop(0,a1),-.1);wig(g,560,900,1.2*pop(0,a1),.2)}if(pop(0,a2)>0){comb(g,800,870,1.3*pop(0,a2),-.3);comb(g,900,1010,1*pop(0,a2),.35)}if(pop(0,a3)>0){wool(g,360,1180,1.4*pop(0,a3));wool(g,700,1190,1.3*pop(0,a3),'#2f6a4a')}
 at(g,560,640,pop(0,a1),0,()=>text(g,'CARGO LIST',0,0,72,{c:'#f4e2b0',st:16}))})],
// nobody buys: a sweating Scot in wool at a jungle stall, a monkey tries a wig and throws it away
[s('nobody'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{jungle(g,t);box(g,'#a86a3a',90,900,520,40,6,9);box(g,'#8a5a32',110,940,30,300,0,8);box(g,'#8a5a32',560,940,30,300,0,8);P(g,'#c8303c',()=>{g.moveTo(60,900);g.lineTo(640,900);g.lineTo(600,760);g.lineTo(100,760)},9);
 wig(g,200,860,.7);comb(g,340,880,.7);wool(g,480,860,.6);sign(g,350,700,.75,'WIGS','HALF PRICE');
 at(g,820,1260,1,0,()=>{const th=prog(lt,.6,1.1),tr=out(prog(lt,1.1,1.6));g.save();g.translate(0,-180);P(g,'#7a4a2a',()=>g.ellipse(0,0,80,90,0,0,TAU),9);E(g,'#e8b88a',0,10,52,56,6);E(g,'#7a4a2a',-70,-40,26,26,7);E(g,'#7a4a2a',70,-40,26,26,7);E(g,'#fff',-20,-8,14,16,5);E(g,'#fff',20,-8,14,16,5);E(g,INK,-18,-6,6,6,0);E(g,INK,22,-6,6,6,0);g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.arc(0,34,18,Math.PI*.15,Math.PI*.85,th>0);g.stroke();
  if(tr<1)wig(g,lerp(0,180,tr),lerp(-80,-420,tr)+tr*tr*200,.55,tr*8);g.restore();P(g,'#7a4a2a',()=>g.ellipse(0,-40,70,80,0,0,TAU),9);g.strokeStyle=INK;g.lineWidth=20;g.beginPath();g.moveTo(60,-40);g.quadraticCurveTo(160,0,120,-160+S(t*3)*20);g.stroke();g.strokeStyle='#7a4a2a';g.lineWidth=10;g.stroke()});
 char(g,330,1350,.95,{...SCOT(1),sweat:1,skin:'#f08a6a',brow:-.6,mouth:.25,look:[.8,0],hl:[-150,-200],hr2:[150,-200]},t);at(g,860,640,1,0,()=>{box(g,'#fff',-36,-170,72,300,36,8);box(g,'#c8303c',-14,-130,28,240,14,0);E(g,'#c8303c',0,120,40,40,8);text(g,'35°',0,-210,46,{c:INK,st:0})})})],
// fever, hunger, Spain
[s('fever'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{jungle(g,t,{ground:'#7a7a4a'});for(let i=0;i<2;i++){box(g,'#8a6a4a',220+i*380,740,260,280,6,9);box(g,'#3a2a1a',300+i*380,860,90,160,40,7)}P(g,'#5a4a3a',()=>{g.moveTo(180,760);g.lineTo(870,760);g.lineTo(700,640);g.lineTo(340,640)},9);
 const ph=[w('fever','disease'),w('fever','hunger'),w('fever','spain')];
 if(t>ph[0]-.1)for(let i=0;i<7;i++)mosq(g,200+i*110,560+(i%3)*100,1.3,t,i*1.7);
 if(t>ph[1]-.1){at(g,170,1300,back(prog(t,ph[1]-.1,ph[1]+.2)),0,()=>{P(g,'#9a6a3a',()=>g.ellipse(0,-90,90,110,0,0,TAU),9);text(g,'OATS',0,-90,40,{c:'#fff',st:8,sk:INK});E(g,'#5a3a20',0,-200,70,16,6)});text(g,'EMPTY',170,1090,46,{c:'#fff',st:10,sk:INK,a:prog(t,ph[1],ph[1]+.2)})}
 char(g,440,1330,.95,{...SCOT(2),sweat:1,skin:'#e8c08a',eye:1.3,brow:-.8,look:[0,-.7],hl:[-150,-200],hr2:[150,-200]},t);if(t>ph[2]-.2){const p=out(prog(t,ph[2]-.2,ph[2]+.9));ship(g,lerp(1500,850,p),1160,.55,t,'spa',{hull:'#5a2a2a'})}});}],
// broke Scotland joins England
[s('union'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{room(g,t);const p=prog(t,w('union','united')-.3,w('union','united')+.2);
 at(g,540,620,1,0,()=>{box(g,'#f4efe2',-220,-120,440,240,10,9);text(g,'ACT OF',0,-60,46,{c:INK,st:0});text(g,'UNION',0,-6,62,{c:'#a3273f',st:0});text(g,'1707',0,60,42,{c:INK,st:0})});
 char(g,200,1330,.95,{...SCOT(2),brow:-.7,eye:.9,look:[.6,0],hl:[-130,-150],hr2:[lerp(110,345,p),lerp(-120,-300,p)],armsFront:1},t);
 const ep=prog(lt,.2,1.4);for(let i=0;i<2;i++)at(g,120+i*90,980-ep*300-i*40,1,S(t*12+i)*.4,()=>{for(const q of[-1,1])P(g,'#d8d0b8',()=>g.ellipse(q*18,0,20,12,q*.4,0,TAU),4);E(g,'#7a6a5a',0,0,8,14,3)});
 char(g,880,1330,.95,{robe:'#a3273f',trim:'#e8c04a',sleeve:'#a3273f',skin:'#f6c79c',hair:'#d8d4cc',seed:8,smile:1,eye:.6,flip:1,look:[.6,0],hl:[-110,-120],hr2:[lerp(110,345,p),lerp(-120,-300,p)],armsFront:1,hatFn:g=>{P(g,'#f4f1ea',()=>{g.ellipse(-90,10,34,70,0,0,TAU)},6);P(g,'#f4f1ea',()=>{g.ellipse(90,10,34,70,0,0,TAU)},6);P(g,'#f4f1ea',()=>g.ellipse(0,-80,100,40,0,0,TAU),6)}},t);
 if(p>.95)K.stars(g,540,1010,90,t,5)})],
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// alt: pack food and things people want; wigs go overboard
[s('pack'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{jungle(g,t,{alt:1,palms:0});sea(g,t,1050,'#3a5aa4');ship(g,730,1090,1,t,'sco',{cargo:g=>{crate(g,-200,-170,.9,'FOOD');crate(g,-40,-170,.9,'TOOLS','#a8763a');crate(g,120,-170,.9,'SALT')}});
 const tp=prog(lt,.5,1.5);if(tp<1)wig(g,lerp(500,120,tp),lerp(800,1180,tp)-S(tp*Math.PI)*300,.8,tp*10);if(tp>=1)puff(g,120,1110,prog(lt,1.5,2.2),8,40,'#dff');
 char(g,170,1340,.85,{...SCOT(0),smile:1,eye:1.1,look:[.6,-.4],hl:[-150,-250],hr2:[180,-450],armsFront:1},t)});R.glitch(g,lt,1);R.chip(g,t)}],
// 1700: busy port, mules cross ocean to ocean
[s('port'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{jungle(g,t,{alt:1,palms:0,ground:'#6a7a4a'});g.fillStyle='#3a5aa4';g.fillRect(-600,1000,800,1000);g.fillRect(880,1000,800,1000);text(g,'ATLANTIC',100,1100,36,{c:'#fff',st:8,sk:INK});text(g,'PACIFIC',980,1100,36,{c:'#fff',st:8,sk:INK});
 ship(g,80,1010,.3,t);ship(g,1000,1010,.3,t,'sco',{sail:'#e8d8f0'});box(g,'#c9a46a',200,1220,680,70,0,8);
 for(let i=0;i<3;i++)mule(g,250+((i*230+lt*110)%600),1320,.75,t,i*1.3);for(const x of[240,840])palm(g,x,1180,.6,t,x)
 for(let i=0;i<3;i++){const x=160+i*280;box(g,['#e8c04a','#c8303c','#2f6a4a'][i],x,800,200,170,8,9);P(g,'#6b4226',()=>{g.moveTo(x-20,805);g.lineTo(x+100,720);g.lineTo(x+220,805)},8);box(g,'#3a2a1a',x+70,890,60,80,24,6);crate(g,x+40,950,.25,'')}saltire(g,540,780,.7,t,1);text(g,'NEW CALEDONIA',540,560,64,{c:'#fff',st:14})});R.year(g,'1700',prog(lt,0,.3));R.glitch(g,lt,2);R.chip(g,t)}],
// rich Scotland stamps the union: NAE
[s('rich'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{jungle(g,t,{alt:1,palms:0,ground:'#5a4a7a'});castle(g,540,1040,.9,'#8a7a9a');for(let i=0;i<22;i++){const r=rng(i+3);coin(g,280+r()*520,1260-r()*120,1,r()*3)}
 char(g,300,1330,1,{...SCOT(1),smile:1,eye:.7,brow:.3,look:[.8,0],hl:[-140,-200],hr2:[220,-250],armsFront:1},t);
 at(g,770,820,1,.05,()=>{box(g,'#f4efe2',-180,-130,360,260,10,9);text(g,'UNION?',0,-50,62,{c:INK,st:0});const sp_=prog(t,w('rich','no')-.15,w('rich','no')+.05);if(sp_>0)at(g,0,40,lerp(2.2,1,sp_),-.2,()=>{g.globalAlpha*=sp_;g.strokeStyle='#c8303c';g.lineWidth=12;g.strokeRect(-140,-50,280,100);text(g,'NAE',0,4,78,{c:'#c8303c',st:0})})})});R.glitch(g,lt,3);R.chip(g,t)}],
// 1830: Scottish canal across Panama
[s('canal'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{jungle(g,t,{alt:1,palms:0,ground:'#7a6a4a'});const p=ease(prog(lt,.3,du));
 P(g,'#4a8ad0',()=>{g.moveTo(-600,1020);g.lineTo(lerp(-200,1700,p),1020);g.lineTo(lerp(-200,1700,p),1180);g.lineTo(-600,1180)},9);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=6;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-200,1060+i*40);g.lineTo(lerp(-200,1700,p)-40,1060+i*40);g.stroke()}
 const dx=lerp(-60,1060,p);at(g,dx,1020,.8,0,()=>{box(g,'#e8c04a',-150,-160,300,140,12,9);box(g,'#4a4a52',60,-300,50,150,6,8);g.strokeStyle=INK;g.lineWidth=16;g.beginPath();g.moveTo(-100,-140);g.lineTo(-240,-40+S(t*6)*30);g.stroke();box(g,'#9aa0a8',-290,-60+S(t*6)*30,90,70,10,8);for(let i=0;i<3;i++){const a=(t*1.3+i/3)%1;g.globalAlpha=1-a;E(g,'#eee',85-a*40,-320-a*170,16+a*40,14+a*34,0);g.globalAlpha=1}});
 ship(g,lerp(-500,700,p)-200,1100,.3,t);char(g,250,1340,.95,{...SCOT(2),smile:1,eye:1,look:[.8,0],hl:[-150,-260],hr2:[180,-300],armsFront:1,heldR:g=>{at(g,40,-20,1,.2,()=>{box(g,'#e8eef8',-80,-60,160,110,6,7);g.strokeStyle='#2f5fb8';g.lineWidth=5;g.strokeRect(-60,-40,120,70)})}},t);
 text(g,'CALEDONIA CANAL',540,470,64,{c:R.GOLD,st:14})});R.year(g,'1830',prog(lt,0,.3));R.glitch(g,lt,4);R.chip(g,t)}],
// toll keeper: ten shillings or one haggis
[s('toll'),(g,lt,du,t)=>{cam(g,540,880,1.12,0,()=>{jungle(g,t,{alt:1,palms:0,ground:'#6a5a7a'});P(g,'#4a8ad0',()=>g.rect(-600,1180,2400,600),9);ship(g,1080,1200,.75,t,'sco',{sail:'#d8e0f0',hull:'#3a3a5a'});
 box(g,'#c9935a',160,760,460,560,10,10);P(g,'#c8303c',()=>{g.moveTo(130,780);g.lineTo(650,780);g.lineTo(390,640)},10);shade(g,()=>g.rect(200,820,380,240),()=>tartan(g,190,810,400,260));
 char(g,390,1330,1,{...SCOT(0),eye:.35,brow:.4,mouth:talk('toll',t),look:[.6,.1],hl:[-140,-170],hr2:[140,-170]},t);box(g,'#a8763a',140,1180,500,60,6,9);
 at(g,820,800,1,.04,()=>{box(g,'#f4efe2',-150,-150,300,300,10,9);text(g,'TOLL',0,-100,54,{c:'#a3273f',st:0});text(g,'10 s.',0,-30,54,{c:INK,st:0});text(g,'or',0,26,36,{c:INK,st:0});haggis(g,0,90,.55)});
 const hp=back(prog(t,w('toll','haggis')-.15,w('toll','haggis')+.15));if(hp>0)haggis(g,390,1130,hp*.9,S(t*3)*.1)});R.glitch(g,lt,5);R.chip(g,t)}],
// every ship pays: queue of ships, coins fly
[s('pays'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1100,'#2a0f5c','#8d3fd1','#ffb36b');g.fillRect(-600,-600,2400,2000);T.stars(g,t,40,400);sea(g,t,900,'#3a5aa4');
 const F=['sco','spa','tar','sco'];for(let i=0;i<6;i++){const z=i/5;ship(g,lerp(-200,1300,((i/6+lt*.08)%1)),lerp(1000,1300,(i%3)/2),lerp(.32,.5,(i%3)/2),t,F[i%4],{sail:['#f4ecd8','#f0d0d0','#d0e8f0'][i%3]})}
 for(let i=0;i<10;i++){const a=(t*.8+i/10)%1,r=rng(i+9);coin(g,lerp(r()*1080,820,a),lerp(1100,640,a)-S(a*Math.PI)*200,.9,a*8)}
 at(g,820,640,1+.05*S(t*6),0,()=>{chest(g,0,40,1.2,1);glow(g,0,-40,200,'rgba(255,220,100,.6)')});text(g,'SHORTCUT',300,560,76,{c:R.GOLD,st:16})});R.glitch(g,lt,6);R.chip(g,t)}],
// Edinburgh, money capital: castle with skyscrapers, tourist in a tartan Panama hat
[s('bank'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1150,'#2a0f5c','#8d3fd1','#ffb36b');g.fillRect(-600,-600,2400,2000);T.stars(g,t,40,400);
 for(let i=0;i<6;i++){const h=[600,820,700,900,640,760][i],x=-40+i*200;box(g,['#4a4a7a','#5a3a6a','#3a4a6a'][i%3],x,1050-h,150,h,4,8);g.fillStyle='rgba(255,220,120,.8)';for(let r=0;r<h/70-1;r++)for(let c=0;c<3;c++)if(S(i*7+r*3+c)>-.3)g.fillRect(x+18+c*42,1080-h+r*70,26,36)}
 castle(g,540,1080,.95,'#8a8aa0');text(g,'BANK OF CALEDONIA',540,280,62,{c:R.GOLD,st:14});P(g,'#5a5a6a',()=>g.rect(-600,1080,2400,900),10)});
 const hp=prog(t,w('bank','panama')-.3,w('bank','panama')+.1);cam(g,540,845,1+.25*ease(hp),0,()=>{char(g,560,1330,.95,{robe:'#f4efe2',trim:'#e8c04a',sleeve:'#f4efe2',skin:'#d99a6c',hair:'#1f1410',seed:3,smile:1,eye:1.1,look:[-.4,-.4],hl:[-130,-460],hr2:[150,-200],hatFn:g=>hatT(g,0,-70,.9,-.08)},t)});
 R.glitch(g,lt,7);R.chip(g,t)}],
// back in our timeline: rainy Edinburgh, umbrella
[s('end'),(g,lt,du,t)=>{cam(g,540,845,1.06-.05*prog(lt,0,du),0,()=>{rainBg(g,t);
 at(g,800,820,1,-.04,()=>{box(g,'#f4efe2',-190,-150,380,290,8,9);text(g,'PANAMA',0,-90,50,{c:INK,st:0});text(g,'CANAL OPENS',0,-38,40,{c:INK,st:0});text(g,'1914',0,16,54,{c:'#a3273f',st:0});g.fillStyle='rgba(27,16,20,.4)';for(let i=0;i<3;i++)g.fillRect(-160,60+i*22,i==2?200:320,12)});
 char(g,330,1330,1,{...SCOT(1),eye:.3,brow:.2,look:[.4,0],hl:[-120,-160],hr2:[100,-520],armsFront:1},t);
 at(g,420,760,1,.05,()=>{g.strokeStyle=INK;g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.lineTo(0,260);g.stroke();P(g,'#2f4f8a',()=>{g.moveTo(-230,10);g.quadraticCurveTo(0,-200,230,10);for(let i=3;i>=-3;i--){g.quadraticCurveTo(i*66+33,-20,i*66,10)}},9)});
 rain(g,t,90)});R.chip(g,t,false)}],
];
K.run(shots,{head:['SCOTLAND BET','ON PANAMA',100,R.CY],until:'door',events:[[0,'whoosh',.6],[w('hook','jungle'),'splash',.5],[s('door')-.1,'whoosh',.5],[w('door','door'),'creak',.6],[s('ships'),'whoosh',.5],[w('ships','wigs'),'pop',.5],[w('ships','mirrors'),'pop',.5],[w('ships','wool'),'pop',.5],[s('nobody'),'whoosh',.4],[s('nobody')+.7,'cricket',.6],[w('fever','spain'),'boom',.35],[s('union'),'whoosh',.4],[e('union')-.1,'gavel',.4],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('pack'),'whoosh',.5],[s('pack')+1.5,'splash',.4],[s('port'),'whoosh',.5],[s('rich'),'whoosh',.4],[w('rich','no')+.05,'slam',.4],[s('canal'),'rumble',.5],[s('toll'),'whoosh',.4],[e('toll'),'ding',.4],[s('pays'),'whoosh',.4],[s('bank'),'whoosh',.5],[s('end'),'whoosh',.5],[e('end')-.2,'ding',.4]]});
