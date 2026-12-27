const L=require('./lib'),T=require('./toon'),K=require('./kit')('axle'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,cam,char,grad,glow,puff,rng}=T,{s,e,w,talk}=K;
// ---------- cast
const bowl=c=>g=>P(g,c,()=>{g.moveTo(-100,-10);g.quadraticCurveTo(-112,-118,0,-120);g.quadraticCurveTo(112,-118,100,-10);g.lineTo(80,-44);g.lineTo(40,-58);g.lineTo(0,-50);g.lineTo(-40,-58);g.lineTo(-80,-44)},8);
const strap=g=>{bowl('#1a1210')(g);P(g,'#c9a26a',()=>g.roundRect(-104,-74,208,26,10),7)};
const MESO=(i,o={})=>({robe:['#f1ead8','#e9dcc0','#f4efe2'][i%3],trim:['#b8482e','#2f7f8a','#d89a2a'][i%3],sleeve:['#a86a40','#b8764a','#9a5e38'][i%3],skin:['#a86a40','#b8764a','#9a5e38'][i%3],seed:i*5+1,hatFn:bowl('#1a1210'),...o});
const bundle=(c='#c9a26a')=>g=>{box(g,c,-170,-640,340,330,40,10);g.strokeStyle='rgba(60,30,10,.45)';g.lineWidth=8;for(const y of[-560,-470,-390]){g.beginPath();g.moveTo(-160,y);g.lineTo(160,y);g.stroke()}g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(-120,-640);g.lineTo(-90,-470);g.moveTo(120,-640);g.lineTo(90,-470);g.stroke()};
const PORTER=(i,o={})=>MESO(i,{hatFn:strap,back:bundle(['#c9a26a','#8fae5a','#d98a5a'][i%3]),...o});
const helmet=g=>{P(g,'#e8d8a8',()=>{g.moveTo(-96,-40);g.quadraticCurveTo(-96,-150,0,-152);g.quadraticCurveTo(96,-150,96,-40)},9);P(g,'#e8d8a8',()=>g.ellipse(0,-42,138,22,0,0,TAU),8)};
const ARCH=(i,o={})=>({robe:'#c9b07a',trim:'#7a5a2a',sleeve:'#c9b07a',skin:i?'#f0b48a':'#c98a5c',hair:i?'#b84a2a':'#2a1a12',seed:i*9+3,hatFn:helmet,...o});
// ---------- props
// wheeled clay dog, origin on the ground under its middle, ~300 long. roll = distance rolled (px)
function dog(g,x,y,k,t,o={}){at(g,x,y,k,0,()=>{if(o.flip)g.scale(-1,1);const c=o.jag?'#e3a23c':'#c8693a',d=o.jag?'#a8502a':'#9a4a26',r=o.roll||0,bob=o.bob?Math.abs(S(t*9))*6:0;
 g.fillStyle='rgba(10,4,20,.25)';g.beginPath();g.ellipse(0,4,170,18,0,0,TAU);g.fill();
 g.translate(0,-bob);
 P(g,c,()=>{g.moveTo(-150,-130);g.quadraticCurveTo(-205,-190,-175,-232);g.quadraticCurveTo(-160,-200,-130,-160)},8);// tail
 for(const q of[-1,1])box(g,d,q*105-18,-110,36,70,10,7);
 P(g,c,()=>g.ellipse(0,-130,165,62,0,0,TAU),9);g.fillStyle='rgba(255,240,200,.3)';g.beginPath();g.ellipse(-30,-158,90,14,0,0,TAU);g.fill();
 if(o.jag){g.fillStyle='#5a2a14';for(const[a,b]of[[-90,-130],[-30,-110],[30,-140],[80,-115],[-60,-160],[10,-165]]){g.beginPath();g.arc(a,b,11,0,TAU);g.fill()}}
 else{g.strokeStyle='#f3e3c0';g.lineWidth=6;for(let i=0;i<5;i++){g.beginPath();g.arc(-80+i*40,-130,9,0,TAU);g.stroke()}}
 at(g,150,-200,1,o.tilt||0,()=>{for(const q of[-1,1])P(g,d,()=>{g.moveTo(q*22-30,-40);g.lineTo(q*44-30,-98);g.lineTo(q*58-20,-30)},7);
  P(g,c,()=>g.ellipse(-10,0,74,64,0,0,TAU),9);P(g,c,()=>g.ellipse(52,22,46,32,0,0,TAU),8);E(g,INK,90,12,12,10,0);
  for(const q of[-1,1]){E(g,'#fff7e6',-20+q*28,-12,18,20,6);g.fillStyle=INK;g.beginPath();g.arc(-16+q*28+(o.look||0)*6,-10,7,0,TAU);g.fill()}
  if(o.shades){box(g,INK,-56,-30,74,30,10,0);box(g,INK,-2,-30,60,30,10,0);g.fillStyle=INK;g.fillRect(-60,-22,120,8)}
  g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(30,44);g.quadraticCurveTo(60,62,92,40);g.stroke();
  if(o.jag){g.fillStyle='#5a2a14';for(const[a,b]of[[-50,-40],[-60,10],[10,-44]]){g.beginPath();g.arc(a,b,7,0,TAU);g.fill()}}});
 const ws=o.ws??1;if(ws>0)for(const q of[-1,1])at(g,q*105,-42,ws,r/42,()=>{E(g,'#d8b07a',0,0,42,42,9);E(g,'#a8743a',0,0,14,14,6);g.strokeStyle='rgba(60,30,10,.6)';g.lineWidth=6;g.beginPath();g.moveTo(-30,0);g.lineTo(30,0);g.stroke()})})}
function palm(g,x,y,k,t,c='#3f8f4a'){at(g,x,y,k,S(t*1.2+x)*.02,()=>{g.strokeStyle=INK;g.lineWidth=40;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(30,-200,10,-420);g.stroke();g.strokeStyle='#8a6a3a';g.lineWidth=24;g.stroke();
 for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.55+S(t*1.5+i)*.04;at(g,10,-420,1,a,()=>P(g,i%2?c:'#56a85a',()=>{g.moveTo(0,0);g.quadraticCurveTo(110,-50,230,20);g.quadraticCurveTo(110,10,0,0)},7))}})}
function bush(g,x,y,k,c='#3f8f4a'){at(g,x,y,k,0,()=>{for(const[a,b,r]of[[-90,-50,80],[0,-90,100],[90,-50,80]])E(g,c,a,b,r,r*.8,8)})}
function mountains(g,y,c1='#7aa06a',c2='#5f8a5a'){P(g,c1,()=>{g.moveTo(-600,y);g.lineTo(-200,y-380);g.lineTo(100,y-160);g.lineTo(420,y-520);g.lineTo(760,y-220);g.lineTo(1000,y-420);g.lineTo(1700,y)},9);P(g,c2,()=>{g.moveTo(-600,y);g.lineTo(-300,y-200);g.lineTo(140,y-60);g.lineTo(600,y-260);g.lineTo(1100,y-90);g.lineTo(1700,y)},8)}
function pyramid(g,x,y,k,c='#d9c39a'){at(g,x,y,k,0,()=>{for(let i=0;i<5;i++){const wd=620-i*110;box(g,i%2?'#cbb38a':c,-wd/2,-(i+1)*90,wd,92,0,9)}P(g,'#bfa57a',()=>{g.moveTo(-60,0);g.lineTo(60,0);g.lineTo(30,-450);g.lineTo(-30,-450)},8);g.strokeStyle='rgba(60,40,20,.4)';g.lineWidth=5;for(let i=1;i<15;i++){g.beginPath();g.moveTo(-60+i*2,-i*30);g.lineTo(60-i*2,-i*30);g.stroke()}
 box(g,'#e9dcc0',-90,-570,180,120,6,9);box(g,'#b8482e',-110,-600,220,40,6,8);box(g,'#3a2418',-30,-530,60,80,6,6)})}
function realBg(g,t,o={}){g.fillStyle=grad(g,-300,1150,'#62b6e0','#bfe4ef','#ffe7b0');g.fillRect(-600,-600,2400,1900);E(g,'#fff6c8',o.sx??840,280,80,80,0);glow(g,o.sx??840,280,400,'rgba(255,240,170,.55)');K.clouds(g,t,4,90);
 mountains(g,1060);if(o.pyr)pyramid(g,o.pyr,1080,.55);P(g,'#d9a86a',()=>g.rect(-600,1080,2400,1600),10);const r=rng(5);for(let i=0;i<18;i++)E(g,'rgba(140,90,40,.25)',r()*1600-260,1140+r()*700,16+r()*28,5+r()*8,0);
 if(o.trees!==0){palm(g,-40,1110,1.1,t);palm(g,1110,1120,1,t,'#4a9a50');bush(g,60,1120,.9);bush(g,1010,1120,.8,'#4a9a50')}}
function altBg(g,t){g.fillStyle=grad(g,-300,1150,'#1d0f4a','#7d3fc0','#ff9f6b');g.fillRect(-600,-600,2400,1900);T.stars(g,t,40,500);E(g,'#ffe0a8',860,300,76,76,0);glow(g,860,300,420,'rgba(255,170,120,.55)');mountains(g,1060,'#5a3a8a','#4a2f72')}
function ground(g,c='#c98a5a'){P(g,c,()=>g.rect(-600,1080,2400,1600),10)}
function wheel(g,x,y,r,a,c='#a8743a',sp=6){at(g,x,y,1,a,()=>{E(g,c,0,0,r,r,9);g.strokeStyle=INK;g.lineWidth=8;for(let i=0;i<sp;i++){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(i/sp*TAU)*r,S(i/sp*TAU)*r);g.stroke()}E(g,'#5a3a1a',0,0,r*.22,r*.22,6)})}
function barrow(g,x,y,k,t,a){at(g,x,y,k,0,()=>{g.strokeStyle=INK;g.lineWidth=22;g.lineCap='round';g.beginPath();g.moveTo(-260,-40);g.lineTo(80,-80);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=10;g.stroke();
 P(g,'#a8743a',()=>{g.moveTo(-170,-90);g.lineTo(110,-90);g.lineTo(60,-30);g.lineTo(-130,-30)},9);for(let i=0;i<3;i++)box(g,'#cbb38a',-150+i*80,-160,76,72,8,7);wheel(g,100,-46,46,a)})}
function cart(g,x,y,k,t,c='#b8482e',o={}){at(g,x,y,k,0,()=>{if(o.dogcart){P(g,'#c8693a',()=>{g.moveTo(-200,-90);g.lineTo(200,-90);g.quadraticCurveTo(220,-230,120,-240);g.lineTo(-200,-200)},9);at(g,210,-250,.9,0,()=>{P(g,'#c8693a',()=>g.ellipse(0,0,70,60,0,0,TAU),9);for(const q of[-1,1]){E(g,'#fff7e6',q*26,-10,15,17,5);E(g,INK,q*26+4,-8,6,6,0)}E(g,INK,60,14,12,10,0)})}
 else P(g,c,()=>g.roundRect(-200,-210,400,130,14),9);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(-190,-190,380,14);
 for(const q of[-1,1])wheel(g,q*130,-60,62,t*(o.sp||6));if(o.rider)o.rider(g)})}
function speed(g,t,n=7,y0=700,c='rgba(255,255,255,.7)'){g.strokeStyle=c;g.lineWidth=7;g.lineCap='round';for(let i=0;i<n;i++){const y=y0+i*90,x=1200-((t*1400+i*230)%1700);g.beginPath();g.moveTo(x,y);g.lineTo(x+180,y);g.stroke()}}
function pot(g,x,y,k,c='#c8693a'){at(g,x,y,k,0,()=>{P(g,c,()=>{g.moveTo(-30,-110);g.quadraticCurveTo(-80,-60,-50,0);g.lineTo(50,0);g.quadraticCurveTo(80,-60,30,-110)},7);box(g,c,-38,-122,76,18,6,6);g.strokeStyle='#f3e3c0';g.lineWidth=6;g.beginPath();g.moveTo(-58,-56);g.lineTo(58,-56);g.stroke()})}
function tortilla(g,x,y,k,a){at(g,x,y,k,a,()=>{E(g,'#f3d27a',0,0,46,18,6);g.fillStyle='#c8913a';for(const[p,q]of[[-18,-4],[10,4],[22,-6]]){g.beginPath();g.ellipse(p,q,6,3,0,0,TAU);g.fill()}})}
function gear(g,x,y,r,a,c,n=16){at(g,x,y,1,a,()=>{P(g,c,()=>{for(let i=0;i<n*2;i++){const A=i/(n*2)*TAU,q=i%2?r:r*1.12;g.lineTo(Math.cos(A-.08)*q,S(A-.08)*q);g.lineTo(Math.cos(A+.08)*q,S(A+.08)*q)}},9);E(g,'#7a5a3a',0,0,r*.22,r*.22,7)})}
function calendar(g,x,y,k,t){at(g,x,y,k,0,()=>{const tick=Math.floor(t*1.6),ph=(t*1.6)%1,a=(tick+out(clamp(ph*4)))*TAU/20;
 gear(g,-330,-150,110,-a*2.6,'#b8a07a',10);gear(g,330,-250,90,-a*3.2,'#b8a07a',9);
 gear(g,0,-330,300,0,'#d9c39a',20);E(g,'#cbb38a',0,-330,250,250,8);for(let i=0;i<20;i++){const A=i/20*TAU;at(g,Math.cos(A)*205,-330+S(A)*205,1,A+Math.PI/2,()=>box(g,i%5?'#b8482e':'#2f7f8a',-18,-18,36,36,6,5))}
 E(g,'#e9dcc0',0,-330,150,150,8);for(let i=0;i<8;i++){const A=i/8*TAU;at(g,0,-330,1,A,()=>P(g,'#f3b92e',()=>{g.moveTo(-22,-70);g.lineTo(0,-130);g.lineTo(22,-70)},6))}E(g,'#f3b92e',0,-330,70,70,8);
 at(g,0,-330,1,a,()=>{P(g,'#3a2418',()=>{g.moveTo(-14,10);g.lineTo(0,-235);g.lineTo(14,10)},7)});E(g,INK,0,-330,16,16,0);
 for(let i=0;i<3;i++)box(g,'#bfa57a',-360+i*40,-20+i*0,720-i*80,40,4,8)})}
function coin(g,x,y,k,t){at(g,x,y,k,0,()=>{const sx=Math.cos((1-out(clamp(t/1.3)))*4*Math.PI),f=Math.abs(sx)<.12?.12*Math.sign(sx||1):sx;glow(g,0,0,460,'rgba(255,210,90,.55)');g.save();g.scale(f,1);E(g,'#c9921e',14,10,300,300,0);E(g,'#f5c542',0,0,300,300,12);E(g,'#e0aa2a',0,0,250,250,6);
 if(sx>0){dog(g,-20,100,.8,t,{roll:0});text(g,'IN DOG',0,-170,62,{c:'#8a5a10',st:0});text(g,'WE ROLL',0,172,62,{c:'#8a5a10',st:0})}else{text(g,'1',0,-20,220,{c:'#8a5a10',st:0});text(g,'WHEEL',0,140,64,{c:'#8a5a10',st:0})}g.restore()})}
function sign(g,x,y,k,s1,c,r=0){at(g,x,y,k,r,()=>{g.strokeStyle=INK;g.lineWidth=18;g.beginPath();g.moveTo(0,0);g.lineTo(0,160);g.stroke();box(g,'#fff4d8',-150,-90,300,110,16,9);text(g,s1,0,-34,64,{c,st:0})})}
// ---------- shots
const shots=[
// hook: a clay dog rolls across a Veracruz courtyard
[0,(g,lt,du,t)=>cam(g,540,860,1.05-.03*prog(lt,0,3),0,()=>{realBg(g,t,{pyr:330});box(g,'#a8743a',80,1100,920,60,10,9);const x=lerp(-200,470,out(prog(lt,0,2.2)));dog(g,x,1100,.95,t,{roll:x,bob:1});
 char(g,860,1330,.82,{...MESO(0),look:[-.8,.2],eye:1.25,brow:1,mouth:.35,hl:[-150,-200],hr2:[130,-420]},t)})],
[w('hook','clay'),(g,lt,du,t)=>{cam(g,540,860,1.35,0,()=>{realBg(g,t,{trees:0});box(g,'#a8743a',-100,1100,1300,80,10,9);const x=540+S(lt*2.2)*120;dog(g,x,1100,1.15,t,{roll:x,look:1});K.stars(g,560,880,330,t)})}],
// toys: the potter's workshop
[s('toys'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#d7a66c','#b8804c');g.fillRect(-600,-600,2400,1900);
 P(g,'#c9a24a',()=>{g.moveTo(-600,-300);g.lineTo(1700,-300);g.lineTo(1700,330);g.lineTo(-600,330)},10);g.strokeStyle='rgba(90,60,20,.5)';g.lineWidth=6;for(let x=-560;x<1700;x+=36){g.beginPath();g.moveTo(x,-300);g.lineTo(x-20,330);g.stroke()}
 box(g,'#7a4a26',40,640,1000,26,4,8);for(let i=0;i<4;i++)dog(g,150+i*250,640,.55,t,{jag:i%2,roll:0});pot(g,1000,640,.7);
 box(g,'#8a5a2b',360,1080,720,40,6,9);for(const q of[400,1040])box(g,'#6b4226',q-14,1120,28,220,4,8);T.floor(g,1300,'#c98a5a','#b87a4a');
 const wp=back(prog(t,w('toys','wheels')-.35,w('toys','wheels')));dog(g,780,1080-(1-Math.min(wp,1))*0,.9,t,{roll:0,look:-1,ws:wp});
 char(g,280,1330,1,{...MESO(1),look:[.9,.3],smile:1,eye:.9,hl:[-150,-200],hr2:[380,-250],armsFront:1},t);if(wp>0&&wp<1.2)K.stars(g,780,1040,140,t,5)})],
[w('toys','jaguars'),(g,lt,du,t)=>cam(g,540,880,1.2,0,()=>{g.fillStyle=grad(g,-300,1200,'#d7a66c','#b8804c');g.fillRect(-600,-600,2400,1900);box(g,'#8a5a2b',-200,1080,1500,50,6,9);T.floor(g,1300,'#c98a5a','#b87a4a');
 const f=lt/du,p=f*700;dog(g,lerp(640,1000,f),1080,.85,t,{roll:p,bob:1,look:-1});dog(g,lerp(160,560,f),1080,.9,t,{jag:1,roll:p,bob:1,look:1});})],
// maybe: two archaeologists disagree
[s('maybe'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#e9dfcf','#cbbba2');g.fillRect(-600,-600,2400,1900);T.floor(g,1180,'#a88d6a','#937a5a');box(g,'#5a4636',360,1000,360,40,6,9);for(const q of[390,690])box(g,'#4a3626',q-12,1040,24,180,4,7);
 const lk=S(t*3)>0?1:-1;dog(g,540,1000,.85,t,{roll:0,look:-lk,tilt:-lk*.12});
 const a=prog(t,s('maybe')+.1,s('maybe')+.4),b=prog(t,w('maybe','sacred')-.2,w('maybe','sacred')+.1);
 char(g,170,1330,.95,{...ARCH(0),mouth:a>0&&b<1?.5*Math.abs(S(t*14)):0,brow:-.6,look:[.7,0],hl:[-150,-200],hr2:[150,-470],heldR:g=>a>0?sign(g,0,-60,back(a)*.8,'TOY!','#b8482e',.1):null,armsFront:1},t);
 char(g,910,1330,.95,{...ARCH(1),mouth:b>0?.5*Math.abs(S(t*14)):0,brow:-.6,look:[-.7,0],hl:[-150,-470],hr2:[150,-200],heldL:g=>b>0?sign(g,0,-60,back(b)*.8,'RITUAL!','#2f7f8a',-.1):null,armsFront:1},t);
 if(prog(t,w('maybe','still'),w('maybe','still')+.2)>0)for(const[x,y,c]of[[380,520,0],[700,500,1]])text(g,'?',x,y+S(t*4+c)*10,130,{c:'#fff',st:22})})],
// why: no animals to pull a cart
[s('why'),(g,lt,du,t)=>{const up=ease(prog(t,w('why','mountains')-.3,w('why','mountains')+.5));cam(g,lerp(600,540,up),lerp(1060,720,up),lerp(1.25,.9,up),0,()=>{realBg(g,t,{trees:0});mountains(g,1060,'#6a9a5a','#4f8a4f');for(let i=0;i<7;i++)palm(g,-120+i*220,1110,.7+(i%2)*.15,t,i%2?'#3f8f4a':'#2f7a3f');
 at(g,420,1290,1.15,0,()=>{g.strokeStyle=INK;g.lineWidth=22;g.beginPath();g.moveTo(120,-80);g.lineTo(380,-60);g.moveTo(120,-120);g.lineTo(380,-110);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=10;g.stroke();
  g.setLineDash([18,16]);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=8;g.beginPath();g.ellipse(330,-170,120,70,0,0,TAU);g.moveTo(420,-200);g.lineTo(480,-260);g.lineTo(520,-220);g.stroke();g.setLineDash([]);text(g,'?',330,-180,110,{c:'#fff',st:18});text(g,'NO HORSES',330,-300,40,{c:'#fff',st:10});
  cart(g,-60,0,.9,0,'#a8743a',{sp:0})});
 sign(g,330,1060,.75,'NO OXEN','#b8482e',-.06)});}],
[s('backs'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{realBg(g,t,{trees:0});P(g,'#c98a5a',()=>{g.moveTo(-600,1500);g.lineTo(1700,900);g.lineTo(1700,2000);g.lineTo(-600,2000)},10);palm(g,980,960,.8,t);
 for(let i=0;i<3;i++){const x=170+i*300+lt*40,y=1450-(x)*.26;char(g,x,y,.68,{...PORTER(i),walk:9,flip:1,look:[.6,-.2],eye:.8,brow:.6,sweat:1,hl:[-120,-560],hr2:[120,-560],armsFront:0},t)}
 const d=prog(lt,.2,du);const x=lerp(1150,-200,d);dog(g,x,1400,.8,t,{flip:1,roll:-x,shades:1,bob:1});})],
// reroll
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// alt: the porter notices the dog
[s('porter'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);ground(g,'#a8704a');palm(g,-20,1110,1,t,'#2f6a5a');palm(g,1100,1110,.9,t,'#2f6a5a');const x=lerp(1200,640,out(prog(lt,0,1.4)));dog(g,x,1300,.75,t,{flip:1,roll:-x,look:1});
 char(g,330,1330,1,{...PORTER(0),look:[.8,.6],eye:lt>1.3?1.3:.8,brow:lt>1.3?1:.4,sweat:1,hl:[-120,-560],hr2:[120,-560]},t)});R.glitch(g,lt,1);R.chip(g,t)}],
[s('unfair'),(g,lt,du,t)=>{cam(g,540,900,1.3,.01*S(t*18),()=>{altBg(g,t);ground(g,'#a8704a');char(g,400,1560,1.1,{...PORTER(0),mouth:talk('unfair',t),eye:1.2,brow:-1,hl:[-120,-600],hr2:[300,-280],pointR:1},t);dog(g,800,1420,.85,t,{flip:1,roll:0,shades:1})});R.glitch(g,lt,2);R.chip(g,t)}],
// 600: wheelbarrows to the pyramid
[s('barrows'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);pyramid(g,720,1110,1.1);P(g,'#bfa57a',()=>{g.moveTo(-600,1330);g.lineTo(560,790);g.lineTo(640,790);g.lineTo(-200,1330)},9);ground(g,'#a8704a');P(g,'#bfa57a',()=>{g.moveTo(-600,1330);g.lineTo(560,790);g.lineTo(640,790);g.lineTo(-200,1330)},9);
 for(let i=0;i<3;i++){const f=((lt*.22+i/3)%1),x=lerp(-260,520,f),y=lerp(1330,820,f);at(g,x,y,.75+(1-f)*.3,0,()=>{at(g,0,0,1,-.43,()=>barrow(g,0,0,1,t,t*5));char(g,-300,120,.62,{...MESO(i),flip:1,walk:10,smile:1,eye:1,hl:[-140,-160],hr2:[140,-160],armsFront:1,noShadow:1},t)})}
 char(g,860,1330,.8,{...PORTER(1),back:null,hatFn:bowl('#1a1210'),smile:1,eye:.5,hl:[-160,-300],hr2:[160,-300],armsFront:1},t)});R.year(g,'600 AD',prog(lt,0,.3));R.glitch(g,lt,3);R.chip(g,t)}],
// white roads and racing handcarts
[s('roads'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);ground(g,'#3f7a4a');for(let i=0;i<6;i++){palm(g,-200+i*90,1090+i*2,.5,t,'#2f6a4a');palm(g,880+i*90,1090,.5,t,'#2f6a4a')}
 P(g,'#f4efe2',()=>{g.moveTo(470,1080);g.lineTo(610,1080);g.lineTo(1300,2000);g.lineTo(-220,2000)},10);g.strokeStyle='rgba(180,170,150,.6)';g.lineWidth=6;for(let i=0;i<8;i++){const y=1100+Math.pow(i/8,1.6)*900;g.beginPath();g.moveTo(540-(y-1000)*.85,y);g.lineTo(540+(y-1000)*.85,y);g.stroke()}
 const C=['#b8482e','#2f7f8a','#d89a2a'];for(let i=0;i<3;i++){const z=clamp(((lt*.3+i*.34)%1)),y=1100+z*300,k=.3+z*.85,x=540+(i-1)*(40+z*300);cart(g,x,y,k,t,C[i],{dogcart:i==1,rider:g=>char(g,0,-200,.55,{...MESO(i),smile:1,eye:1.2,hl:[-140,-400],hr2:[140,-400],noShadow:1},t)})}
 speed(g,t,6,760)});R.glitch(g,lt,4);R.chip(g,t)}],
// pots everywhere
[s('pots'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);ground(g,'#a8704a');const n=Math.floor(lerp(2,28,prog(lt,0,du-.3)));
 for(let i=0;i<n;i++){const c=i%6,r=Math.floor(i/6);pot(g,620+c*80-(r%2)*40,1080-r*120,.7,['#c8693a','#d89a2a','#b8482e'][i%3])}
 at(g,450,1180,1,0,()=>{box(g,'#6b4226',-160,0,320,70,10,8);at(g,0,-10,1,0,()=>{g.save();g.scale(1,.32);gear(g,0,0,150,t*12,'#8a5a2b',12);g.restore()});pot(g,0,-20,1.2,'#c8693a');g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=6;for(let i=0;i<3;i++){const a=t*12+i*2;g.beginPath();g.ellipse(0,-70,90,26,0,a,a+1);g.stroke()}});
 char(g,150,1340,.8,{...MESO(2),look:[.7,.2],eye:1.2,smile:1,hl:[-120,-160],hr2:[300,-250],armsFront:1},t);
 char(g,930,1360,.7,{...MESO(0),look:[-.7,-.6],eye:1.35,brow:1,mouth:.5,sweat:1,hl:[-160,-500],hr2:[160,-500]},t)});R.glitch(g,lt,5);R.chip(g,t)}],
// 900: water mill, tortillas
[s('mills'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);ground(g,'#3f7a4a');g.fillStyle='#3b7bc4';g.fillRect(-600,1180,2400,300);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=7;for(let r=0;r<3;r++){g.beginPath();for(let x=-600;x<1700;x+=40)g.lineTo(x-((t*300)%80),1220+r*80+S(x*.03+t*5)*8);g.stroke()}
 box(g,'#e9dcc0',540,760,420,440,10,10);P(g,'#c9a24a',()=>{g.moveTo(500,780);g.lineTo(750,600);g.lineTo(1000,780)},10);box(g,'#3a2418',600,880,110,90,6,7);
 wheel(g,380,1080,250,t*1.6,'#8a5a2b',10);for(let i=0;i<10;i++){const A=t*1.6+i/10*TAU;at(g,380+Math.cos(A)*250,1080+S(A)*250,1,A,()=>box(g,'#a8743a',-14,-40,28,80,4,6))}
 box(g,'#8a5a2b',940,800,90,40,6,7);for(let i=0;i<9;i++){const f=(t*1.1+i/9)%1;tortilla(g,lerp(990,640,f),810-S(f*Math.PI)*300+f*300,.8,f*14+i)}box(g,'#8a5a2b',560,1140,170,30,6,8);const nst=Math.floor(lerp(1,16,prog(lt,0,du)));for(let i=0;i<nst;i++)tortilla(g,645,1128-i*13,.9,0);
 char(g,880,1400,.72,{...MESO(1),eye:1.3,brow:1,mouth:.4,look:[.3,-.6],hl:[-90,-480],hr2:[90,-480]},t)});R.year(g,'900 AD',prog(lt,0,.3));R.glitch(g,lt,6);R.chip(g,t)}],
// 1200: clockwork calendar
[s('clock'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);P(g,'#cbb38a',()=>g.rect(-600,1080,2400,1600),10);calendar(g,540,1110,1.1,t);
 char(g,180,1340,.7,{...MESO(2),look:[.6,-.6],eye:1,smile:1,hl:[-120,-160],hr2:[140,-160]},t);const x=lerp(1250,-250,prog(lt,.3,du));char(g,x,1380,.72,{...MESO(0),walk:16,eye:1.3,brow:1,mouth:.5,sweat:1,look:[-.8,-.4],hl:[-200,-300],hr2:[200,-300]},t)});R.year(g,'1200 AD',prog(lt,0,.3));R.glitch(g,lt,7);R.chip(g,t)}],
// the dog on every coin
[s('coin'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);K.rays(g,'rgba(255,220,120,.16)',540,820,t);coin(g,540,820,back(prog(lt,0,.4))*1.15,lt);K.stars(g,540,820,380,t)});R.glitch(g,lt,8);R.chip(g,t)}],
// back to our timeline: the museum
[s('end'),(g,lt,du,t)=>{cam(g,600,900,1.4-.15*prog(lt,0,du),0,()=>{g.fillStyle=grad(g,-300,1200,'#e9dfcf','#cbbba2');g.fillRect(-600,-600,2400,1900);for(let i=0;i<3;i++)box(g,'#b8a68a',-200+i*500,260,300,380,4,8);T.floor(g,1180,'#a88d6a','#937a5a');
 box(g,'#5a4636',330,1000,420,200,8,9);const bump=w('end','going'),p=prog(t,bump-.5,bump),q=prog(t,bump,bump+.25),dx=p*40-Math.sin(q*Math.PI)*16;dog(g,520+dx,1000,.62,t,{roll:dx,look:1});
 g.fillStyle='rgba(200,235,255,.22)';g.fillRect(340,700,400,302);g.strokeStyle=INK;g.lineWidth=8;g.strokeRect(340,700,400,302);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=10;g.beginPath();g.moveTo(370,750);g.lineTo(430,710);g.stroke();
 if(q>0&&q<1)K.stars(g,700,880,50,t,5);
 box(g,'#f4efe2',380,1080,320,80,6,6);text(g,'WHEELED DOG',540,1106,30,{c:INK,st:0});text(g,'VERACRUZ, c. 600 AD',540,1140,24,{c:INK,st:0,f:'PopS'});
 char(g,930,1330,.9,{robe:'#2f3a5a',trim:'#f3b92e',sleeve:'#2f3a5a',skin:'#c98a5c',hair:'#1f1410',seed:6,eye:.25,smile:.2,hl:[-120,-160],hr2:[110,-160]},t)});R.chip(g,t,false)}],
];
K.run(shots,{head:['MEXICO HAD','WHEELS',110,R.CY],until:'toys',events:[[0,'whoosh',.5],[w('hook','clay'),'pop',.5],[s('toys')-.1,'whoosh',.4],[w('toys','wheels'),'pop',.5],[w('toys','jaguars'),'whoosh',.4],[s('maybe')+.2,'pop',.4],[w('maybe','sacred'),'pop',.4],[s('why'),'whoosh',.4],[s('backs'),'creak',.4],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('porter'),'whoosh',.4],[s('unfair'),'slam',.35],[s('barrows'),'whoosh',.4],[s('roads'),'whoosh',.5],[s('pots'),'pop',.4],[s('mills'),'splash',.35],[s('clock'),'tick',.6],[s('clock')+.6,'tick',.6],[s('clock')+1.2,'tick',.6],[s('coin'),'ding',.6],[s('end'),'whoosh',.4],[w('end','going')+.02,'pop',.4]]});
