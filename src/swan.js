const L=require('./lib'),T=require('./toon'),K=require('./kit')('swan'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,cam,char,grad,glow,puff,rng}=T,{s,e,w,talk}=K;
// ---------- cast
const crown=(c='#f3b92e',r=0)=>g=>at(g,0,-96,1,r,()=>{P(g,c,()=>{g.moveTo(-70,10);g.lineTo(-82,-70);g.lineTo(-40,-30);g.lineTo(0,-92);g.lineTo(40,-30);g.lineTo(82,-70);g.lineTo(70,10)},8);for(const[x,y,cc]of[[0,-20,'#d8304c'],[-44,-6,'#2f7fd8'],[44,-6,'#2f7fd8']])E(g,cc,x,y,11,11,5);for(const x of[-82,0,82])E(g,'#fff3c8',x,x?-72:-94,9,9,5)});
const curls=c=>g=>{P(g,c,()=>{g.moveTo(-104,30);g.quadraticCurveTo(-130,-60,-80,-104);g.quadraticCurveTo(0,-150,80,-104);g.quadraticCurveTo(130,-60,104,30);g.quadraticCurveTo(96,-40,60,-62);g.quadraticCurveTo(0,-40,-60,-62);g.quadraticCurveTo(-96,-40,-104,30)},8);for(const[x,y]of[[-96,-40],[-70,-92],[-20,-112],[30,-112],[78,-90],[100,-40]])E(g,c,x,y,28,26,6)};
const stache=g=>{for(const k of[-1,1])P(g,'#1f1410',()=>{g.moveTo(0,40);g.quadraticCurveTo(k*40,30,k*76,50);g.quadraticCurveTo(k*40,64,0,52)},6);P(g,'#1f1410',()=>{g.moveTo(-14,96);g.quadraticCurveTo(0,124,14,96)},5)};
const both=(...f)=>(g,t)=>f.forEach(h=>h&&h(g,t));
const cape=g=>{P(g,'#8f1832',()=>{g.moveTo(-100,-350);g.quadraticCurveTo(-210,-160,-200,0);g.lineTo(200,0);g.quadraticCurveTo(210,-160,100,-350)},9);g.fillStyle='#f6f1e6';P(g,'#f6f1e6',()=>g.roundRect(-206,-26,412,30,14),6);g.fillStyle=INK;for(let i=0;i<8;i++)g.fillRect(-186+i*52,-16,8,12)};
const vestK=g=>{P(g,'#f6f1e6',()=>{g.moveTo(-90,-336);g.quadraticCurveTo(0,-250,90,-336);g.lineTo(70,-300);g.quadraticCurveTo(0,-230,-70,-300)},6);g.fillStyle='#f3b92e';for(let i=0;i<4;i++){g.beginPath();g.arc(0,-250+i*50,9,0,TAU);g.fill()}g.strokeStyle='#5ab0e8';g.lineWidth=16;g.beginPath();g.moveTo(-80,-320);g.lineTo(70,-120);g.stroke()};
const KING=(o={})=>({robe:'#24407a',trim:'#f3b92e',sleeve:'#24407a',skin:'#f4c49e',hatFn:both(curls('#1f1410'),stache,crown()),back:cape,vest:vestK,seed:3,...o});
const glasses=g=>{g.strokeStyle=INK;g.lineWidth=6;for(const k of[-1,1]){g.beginPath();g.arc(k*38,-16,30,0,TAU);g.stroke()}g.beginPath();g.moveTo(-8,-16);g.lineTo(8,-16);g.stroke()};
const bald=c=>g=>{for(const k of[-1,1])P(g,c,()=>{g.moveTo(k*96,30);g.quadraticCurveTo(k*112,-40,k*80,-70);g.quadraticCurveTo(k*70,-20,k*86,30)},6)};
const MIN={robe:'#2a2a34',trim:'#8f1832',sleeve:'#2a2a34',skin:'#f2c0a0',hatFn:both(bald('#d8d4cc'),glasses),seed:8,vest:g=>{P(g,'#fff',()=>{g.moveTo(-40,-340);g.lineTo(0,-230);g.lineTo(40,-340)},5)}};
const tophat=c=>g=>{box(g,c,-62,-250,124,150,6,8);box(g,c,-104,-112,208,24,10,8);g.fillStyle='#8f1832';g.fillRect(-60,-140,120,18)};
const DOC=i=>({robe:['#1f1f28','#3a2f2a','#2a3340'][i],trim:'#e9e1cf',sleeve:['#1f1f28','#3a2f2a','#2a3340'][i],skin:['#f2b98b','#efc4a0','#e8a886'][i],beard:['#9a9aa0','#6b4a34','#d8d4cc'][i],hatFn:tophat('#14101c'),seed:i*4+1});
const TOUR=i=>({robe:['#7b2f6a','#2f6f5a','#c9663a','#4f5f9a','#a3273f'][i%5],trim:'#f3cf62',sleeve:['#7b2f6a','#2f6f5a','#c9663a','#4f5f9a','#a3273f'][i%5],skin:['#f2b98b','#d99a6c','#f6c79c','#c98a5c'][i%4],hair:['#4a3020','#a35c26','#1f1410','#d8b66a'][i%4],seed:i*5+2,
 hatFn:i%3==0?g=>{P(g,'#f4e6c4',()=>g.ellipse(0,-92,150,26,0,0,TAU),7);P(g,'#f4e6c4',()=>g.roundRect(-70,-160,140,76,30),7);g.fillStyle='#c22a44';g.fillRect(-70,-110,140,16)}:i%3==1?g=>{box(g,'#3a2a20',-56,-200,112,100,30,7);box(g,'#3a2a20',-96,-112,192,20,10,7)}:null});
// ---------- props
// Neuschwanstein-ish castle, origin at its base centre, ~900 tall at k=1. sp = extra spires
function castle(g,x,y,k,o={}){const wc=o.wall||'#f2ede2',sh=o.shade||'#cfc6b4',rf=o.roof||'#5d6f86';at(g,x,y,k,0,()=>{
 const tower=(tx,ty,tw,th,rh)=>{box(g,wc,tx-tw/2,ty-th,tw,th,0,8);g.fillStyle=sh;g.fillRect(tx+tw*.18,ty-th+4,tw*.3,th-8);P(g,rf,()=>{g.moveTo(tx-tw/2-14,ty-th);g.lineTo(tx,ty-th-rh);g.lineTo(tx+tw/2+14,ty-th)},8);for(let i=0;i<Math.floor(th/120);i++)P(g,o.lit?'#ffd864':'#2a2f45',()=>{g.moveTo(tx-10,ty-th+70+i*120);g.lineTo(tx-10,ty-th+40+i*120);g.arc(tx,ty-th+40+i*120,10,Math.PI,0);g.lineTo(tx+10,ty-th+70+i*120)},5)};
 box(g,wc,-330,-260,660,260,0,9);for(let i=0;i<11;i++)box(g,wc,-330+i*62,-290,34,34,0,6);
 tower(-300,-200,110,420,170);
 box(g,wc,-190,-660,300,660,0,9);g.fillStyle=sh;g.fillRect(40,-656,66,652);P(g,rf,()=>{g.moveTo(-206,-660);g.lineTo(-40,-820);g.lineTo(126,-660)},9);
 for(let r=0;r<3;r++)for(let c=0;c<3;c++)P(g,o.lit?'#ffd864':'#2a2f45',()=>{const wx=-150+c*90,wy=-600+r*150;g.moveTo(wx,wy+80);g.lineTo(wx,wy+30);g.arc(wx+22,wy+30,22,Math.PI,0);g.lineTo(wx+44,wy+80)},6);
 tower(200,-120,140,760,240);tower(-80,-640,70,180,120);tower(90,-640,60,140,110);
 for(let i=0;i<(o.sp||0);i++)tower(-160+i*(260/Math.max(1,(o.sp||1)-1)),-660,40+(i%2)*14,140+((i*53)%3)*60+(i==Math.floor((o.sp||0)/2)?140:0),90);
 P(g,'#7a4a2a',()=>{g.moveTo(-60,0);g.lineTo(-60,-110);g.arc(0,-110,60,Math.PI,0);g.lineTo(60,0)},8);
 if(o.flag){g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(200,-1120);g.lineTo(200,-1190);g.stroke();P(g,'#5ab0e8',()=>{g.moveTo(200,-1190);g.quadraticCurveTo(250,-1200+S(o.t*6)*8,300,-1188);g.lineTo(300,-1150);g.quadraticCurveTo(250,-1160+S(o.t*6)*8,200,-1150)},5);g.fillStyle='#fff';g.fillRect(222,-1184,18,14);g.fillRect(258,-1172,18,14)}})}
// mountain/cliff under a castle, origin at peak, w wide
function crag(g,x,y,wd,c='#8a8f9a',snow=1){P(g,c,()=>{g.moveTo(x-wd,y+1300);g.lineTo(x-wd*.35,y+120);g.lineTo(x-wd*.15,y);g.lineTo(x+wd*.2,y);g.lineTo(x+wd*.4,y+160);g.lineTo(x+wd,y+1300)},10);g.fillStyle='rgba(30,20,50,.18)';g.beginPath();g.moveTo(x+wd*.2,y);g.lineTo(x+wd*.4,y+160);g.lineTo(x+wd,y+1300);g.lineTo(x+wd*.2,y+1300);g.fill();
 if(snow)P(g,'#f6f8fb',()=>{g.moveTo(x-wd*.15,y);g.lineTo(x+wd*.2,y);g.lineTo(x+wd*.28,y+70);g.lineTo(x+wd*.1,y+40);g.lineTo(x-wd*.05,y+80);g.lineTo(x-wd*.24,y+60)},6)}
function alps(g,y,c0='#9aa7c4',c1='#b9c4dc'){for(const[x,h,c]of[[-100,420,c1],[260,560,c0],[640,480,c1],[1000,600,c0],[1300,430,c1]]){P(g,c,()=>{g.moveTo(x-380,y);g.lineTo(x,y-h);g.lineTo(x+380,y)},8);P(g,'#f6f8fb',()=>{g.moveTo(x-90,y-h+110);g.lineTo(x,y-h);g.lineTo(x+90,y-h+110);g.lineTo(x+30,y-h+80);g.lineTo(x,y-h+120);g.lineTo(x-40,y-h+84)},6)}}
function sky(g,t,c0='#5fb7e8',c1='#bfe6f2',c2='#fff1c9'){g.fillStyle=grad(g,-300,1150,c0,c1,c2);g.fillRect(-600,-600,2400,1900);E(g,'#fff6c8',880,260,76,76,0);glow(g,880,260,380,'rgba(255,240,170,.5)');K.clouds(g,t,4,120)}
function altBg(g,t){g.fillStyle=grad(g,-300,1150,'#22104e','#7a35c0','#ffa36b');g.fillRect(-600,-600,2400,1900);T.stars(g,t,40,500);E(g,'#ffe0a8',860,300,72,72,0);glow(g,860,300,400,'rgba(255,170,120,.5)')}
function meadow(g,y,c='#6faa4c',d='#5a9440'){P(g,c,()=>{g.moveTo(-600,y);g.quadraticCurveTo(540,y-70,1700,y);g.lineTo(1700,2200);g.lineTo(-600,2200)},10);const r=rng(7);for(let i=0;i<26;i++)E(g,d,r()*1600-260,y+60+r()*600,20+r()*24,7,0)}
function swan(g,x,y,k,t,o={}){at(g,x,y,k*(o.flip?-1:1),0,()=>{const bob=S(t*3+(o.seed||0))*4;g.translate(0,bob);
 P(g,o.c||'#fbfbf8',()=>{g.moveTo(-150,-10);g.quadraticCurveTo(-170,-110,-60,-90);g.quadraticCurveTo(40,-130,120,-60);g.quadraticCurveTo(150,-10,100,10);g.quadraticCurveTo(0,40,-150,-10)},8);
 g.strokeStyle=INK;g.lineWidth=40;g.lineCap='round';g.beginPath();g.moveTo(80,-60);g.quadraticCurveTo(160,-120,110,-200);g.quadraticCurveTo(80,-250,130,-270);g.stroke();g.strokeStyle=o.c||'#fbfbf8';g.lineWidth=26;g.stroke();
 E(g,o.c||'#fbfbf8',140,-272,30,24,7);P(g,'#f08a2a',()=>{g.moveTo(160,-284);g.lineTo(210,-268);g.lineTo(160,-258)},5);g.fillStyle=INK;g.beginPath();g.arc(146,-280,6,0,TAU);g.fill();
 g.strokeStyle='rgba(60,60,90,.35)';g.lineWidth=6;for(const q of[-60,-20,20]){g.beginPath();g.moveTo(q-40,-70);g.quadraticCurveTo(q,-40,q+40,-60);g.stroke()}if(o.held)o.held(g)},k)}
function note(g,x,y,k,r){at(g,x,y,k,r,()=>{E(g,INK,0,0,22,16,0,-.4);g.fillStyle=INK;g.fillRect(16,-90,8,90);P(g,INK,()=>{g.moveTo(24,-90);g.quadraticCurveTo(60,-70,50,-30);g.quadraticCurveTo(46,-60,24,-66)},0)})}
function bill(g,x,y,k,r,amt){at(g,x,y,k,r,()=>{box(g,'#f4ead0',-90,-60,180,120,6,6);g.fillStyle='rgba(27,16,20,.4)';for(let i=0;i<3;i++)g.fillRect(-66,-34+i*22,i==2?70:132,9);text(g,amt||'OWED',30,36,30,{c:'#b02030',st:0})})}
function paper(g,x,y,k,r,l1,l2,c='#b02030'){at(g,x,y,k,r,()=>{box(g,'#f6f0e0',-170,-220,340,440,6,8);text(g,l1,0,-150,40,{c:INK,st:0});g.fillStyle='rgba(27,16,20,.35)';for(let i=0;i<6;i++)g.fillRect(-130,-90+i*36,i%3==2?160:260,12);if(l2)at(g,0,150,1,-.18,()=>{g.strokeStyle=c;g.lineWidth=10;g.strokeRect(-150,-46,300,92);text(g,l2,0,4,58,{c,st:0})})})}
function ticket(g,x,y,k,r){at(g,x,y,k,r,()=>{P(g,'#ffd864',()=>{g.moveTo(-150,-70);g.lineTo(150,-70);g.lineTo(150,-20);g.arc(150,0,20,-Math.PI/2,Math.PI/2,true);g.lineTo(150,70);g.lineTo(-150,70);g.lineTo(-150,20);g.arc(-150,0,20,Math.PI/2,-Math.PI/2,true)},8);g.setLineDash([10,10]);g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(80,-60);g.lineTo(80,60);g.stroke();g.setLineDash([]);text(g,'CASTLE',-34,-22,40,{c:'#8f1832',st:0});text(g,'1 MARK',-34,28,36,{c:INK,st:0});text(g,'ADMIT',116,0,20,{c:INK,st:0,sc:1})})}
function globe(g,x,y,k,t,i){at(g,x,y,k,0,()=>{box(g,'#7a4a2a',-70,-10,140,50,12,7);g.save();g.beginPath();g.arc(0,-90,80,0,TAU);g.fillStyle='rgba(190,225,255,.55)';g.fill();g.clip();castle(g,0,-20,.12);const r=rng(i+3);g.fillStyle='#fff';for(let j=0;j<14;j++){g.beginPath();g.arc(r()*160-80,((r()*160+t*40)%160)-170,4,0,TAU);g.fill()}g.restore();g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.arc(0,-90,80,0,TAU);g.stroke();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(-36,-126,14,24,-.5,0,TAU);g.fill()})}
function shelf(g,y){box(g,'#8a5a2b',-100,y,1280,30,4,8)}
function speech(g,x,y,b,l1,l2,tail=1,wd=520){if(b<=0)return;at(g,x,y,b,0,()=>{box(g,'#fff',-wd/2,-90,wd,180,40,9);P(g,'#fff',()=>{g.moveTo(tail*40,80);g.lineTo(tail*110,170);g.lineTo(tail*120,80)},9);g.fillStyle='#fff';g.fillRect(tail>0?36:-124,70,90,22);text(g,l1,0,l2?-30:0,54,{c:INK,st:0});if(l2)text(g,l2,0,36,54,{c:'#8f1832',st:0})})}
function room(g,c0,c1,f0,f1){g.fillStyle=grad(g,-300,1200,c0,c1);g.fillRect(-600,-600,2400,1900);T.floor(g,1170,f0,f1)}
function curtain(g,t){for(const q of[-1,1])P(g,'#8f1832',()=>{const x0=q<0?-100:1180;g.moveTo(x0,-300);g.lineTo(540+q*330,-300);g.quadraticCurveTo(540+q*260,400,540+q*400+S(t)*6,1200);g.lineTo(x0,1200)},10)}
function coaster(g,t,p){g.strokeStyle=INK;g.lineWidth=26;g.beginPath();for(let x=-200;x<=1300;x+=20){const y=900+S(x*.008)*180+S(x*.019)*60;x==-200?g.moveTo(x,y):g.lineTo(x,y)}g.stroke();g.strokeStyle='#e83a5a';g.lineWidth=12;g.stroke();
 for(let x=-200;x<=1300;x+=80){const y=900+S(x*.008)*180+S(x*.019)*60;g.strokeStyle='#7a4a2a';g.lineWidth=12;g.beginPath();g.moveTo(x,y+10);g.lineTo(x,1400);g.stroke()}
 for(let i=0;i<3;i++){const x=((t*380+i*110)%1700)-250,y=900+S(x*.008)*180+S(x*.019)*60,a=Math.atan(.008*180*Math.cos(x*.008)+.019*60*Math.cos(x*.019));at(g,x,y-34,1,a,()=>{box(g,['#5ab0e8','#ffd864','#7CF2C4'][i],-48,-30,96,56,12,7);E(g,'#f2b98b',0,-52,22,22,5);g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(-18,-70);g.lineTo(-30,-110);g.moveTo(18,-70);g.lineTo(30,-110);g.stroke()})}}
function firework(g,x,y,p,c){if(p<=0||p>=1)return;g.save();g.globalAlpha*=1-p*p;for(let i=0;i<14;i++){const a=i/14*TAU,r=out(p)*160;g.fillStyle=c;g.beginPath();g.arc(x+Math.cos(a)*r,y+S(a)*r+p*p*40,8,0,TAU);g.fill()}g.restore()}
function lake(g,y,t,c='#4a90c4'){g.fillStyle=c;g.fillRect(-600,y,2400,1300);g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=6;for(let r=0;r<6;r++){g.beginPath();for(let x=-600;x<1700;x+=40)g.lineTo(x-((t*40*(1+r*.3))%80),y+40+r*80+S(x*.02+t*2+r)*7);g.stroke()}}
function camera(g){box(g,'#2a2a34',-40,-30,80,56,10,6);E(g,'#5ab0e8',0,-2,16,16,5)}
// ---------- shots
const shots=[
// HOOK: the king hugs his castle model while bills pile up around him
[0,(g,lt,du,t)=>{const pile=prog(lt,.3,du);cam(g,540,860,1.08-.05*prog(lt,0,du),0,()=>{sky(g,t);alps(g,1100);crag(g,820,720,340,'#8a8f9a',0);castle(g,820,740,.42,{flag:1,t});meadow(g,1120);
 const r=rng(5);for(let i=0;i<Math.floor(pile*26);i++){const a=r(),b=r();bill(g,140+a*800,1360-b*260-(i%5)*20,.8,(r()-.5)*.8,['OWED','UNPAID','DEBT'][i%3])}
 for(let i=0;i<5;i++){const f=(lt*.8+i*.23)%1;bill(g,120+i*200+S(t*2+i)*40,lerp(420,1250,f),.75,S(t*3+i)*.6,['OWED','DEBT'][i%2])}
 char(g,400,1360,1.05,{...KING(),smile:1,eye:.6,look:[.6,-.3],hl:[-60,-200],hr2:[150,-220],armsFront:1},t);at(g,560,1190,1,0,()=>castle(g,0,0,.2))})}],
[w('hook','what'),(g,lt,du,t)=>{cam(g,540,860,1.25,0,()=>{sky(g,t,'#7a8fc4','#c3cde6','#f4e2c9');castle(g,720,1290,.9,{flag:1,t});meadow(g,1290);
 char(g,360,1500,1.15,{...KING(),eye:1.3,brow:1,smile:1,look:[.9,-.6],hl:[-200,-520],hr2:[230,-560]},t);
 const b=back(prog(lt,.1,.5));if(b>0)at(g,860,450,b,S(t*3)*.08,()=>text(g,'?',0,0,260,{c:R.GOLD,st:26}))})}],
// LUDWIG: swans, operas, towers
[s('ludwig'),(g,lt,du,t)=>cam(g,540,845,1.05,0,()=>{lake(g,1060,t,'#3a86b8');sky(g,t,'#89c2e6','#cfe8f0','#fff1c9');g.save();g.beginPath();g.rect(-600,1060,2400,1300);g.clip();lake(g,1060,t,'#3a86b8');g.restore();alps(g,1060);
 P(g,'#6faa4c',()=>{g.moveTo(-600,1180);g.quadraticCurveTo(300,1150,560,1260);g.quadraticCurveTo(620,1400,520,2000);g.lineTo(-600,2000)},10);swan(g,860,1300,1.1,t,{flip:1});swan(g,1000,1160,.6,t,{flip:1,seed:2});char(g,330,1360,1,{...KING(),smile:1,eye:.7,look:[1,-.1],hl:[-150,-240],hr2:[210,-330],pointR:1},t);
 if(lt>.2)K.stars(g,860,1000,140,t,4)})],
[w('ludwig','operas'),(g,lt,du,t)=>{cam(g,540,880,1.05,0,()=>{g.fillStyle=grad(g,-300,1200,'#2a0f2a','#5a1a3a');g.fillRect(-600,-600,2400,1900);K.rays(g,'rgba(255,220,150,.12)',540,300,t);P(g,'#3a2010',()=>g.rect(-600,1080,2400,900),9);box(g,'#b0703a',-200,1080,1480,40,0,8);curtain(g,t);
 for(let i=0;i<4;i++){const f=(lt*.6+i*.25)%1;note(g,260+i*190+S(t*2+i)*30,lerp(1000,300,f),1.1,S(t+i)*.3)}
 char(g,540,1400,1.05,{...KING(),eye:.08,smile:1,look:[0,-.4],hl:[-210,-500],hr2:[210,-500],tilt:S(t*2)*.08},t);for(let i=0;i<3;i++){const p=prog(lt,.1+i*.2,.5+i*.2);if(p>0&&p<1)at(g,700+i*60,700-p*80,1,0,()=>text(g,'♥',0,0,50,{c:'#ff6a8a',st:8,a:1-p}))}})}],
[w('ludwig','towers'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{sky(g,t);meadow(g,1150);
 const n=Math.floor(prog(lt,0,du*.9)*6)+1;for(let i=0;i<n;i++){const b=back(prog(lt,i*du*.15,i*du*.15+.3));at(g,180+i*150,1170,b,0,()=>{box(g,'#f2ede2',-50,-300-i*60,100,300+i*60,0,8);P(g,'#5d6f86',()=>{g.moveTo(-64,-300-i*60);g.lineTo(0,-450-i*60);g.lineTo(64,-300-i*60)},8);P(g,'#2a2f45',()=>g.roundRect(-14,-240-i*60,28,50,12),5)})}
 char(g,920,1380,.8,{...KING(),smile:1,eye:1.1,look:[-.8,-.5],hl:[-170,-420],hr2:[150,-260],armsFront:1},t)})}],
// BUILT: Neuschwanstein on its cliff... then the bill
[s('built'),(g,lt,du,t)=>{const z=lerp(1,1.12,ease(prog(lt,0,du)));cam(g,540,845,z,0,()=>{sky(g,t);alps(g,1050);crag(g,540,940,420,'#8a8f9a',0);
 const up=prog(lt,0,du*.8);g.save();g.beginPath();g.rect(-600,lerp(960,280,up),2400,2000);g.clip();castle(g,540,960,.56,{flag:1,t});g.restore();
 if(up<1){g.strokeStyle='#8a5a2b';g.lineWidth=10;const yy=lerp(960,280,up);for(let i=0;i<6;i++){g.beginPath();g.moveTo(300+i*90,yy+120);g.lineTo(300+i*90,yy-60);g.stroke()}box(g,'#8a5a2b',260,yy-70,520,18,2,6)}
 P(g,'#4a8a3a',()=>{g.moveTo(-600,1250);g.quadraticCurveTo(540,1150,1700,1250);g.lineTo(1700,2200);g.lineTo(-600,2200)},10);for(let i=0;i<9;i++)at(g,-80+i*150,1240+(i%2)*40,1,0,()=>P(g,'#2f6a3a',()=>{g.moveTo(-40,0);g.lineTo(0,-150);g.lineTo(40,0)},6))});
 if(lt>.8)text(g,'NEUSCHWANSTEIN',540,330,72,{c:'#fff',st:18,a:prog(lt,.8,1.1)})}],
[w('built','debt')-.25,(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{room(g,'#5a3a5a','#3a2440','#8a5a3a','#6a4028');
 const h=ease(prog(lt,0,du*.8));const r=rng(9);for(let i=0;i<Math.floor(10+h*40);i++){const a=r(),b=r();bill(g,120+a*840,1300-b*h*560,.85,(r()-.5)*.9,['OWED','DEBT','UNPAID','MARKS'][i%4])}
 char(g,540,1460-h*120,1,{...KING(),eye:1.3,brow:1,sweat:1,mouth:.2,look:[0,-.6],hl:[-190,-560],hr2:[190,-560]},t)});
 const n=Math.round(lerp(0,8,prog(lt,0,du*.7)));text(g,'DEBT: '+n+',000,000 MARKS',540,330,64,{c:'#ff6a6a',st:16});text(g,'(roughly)',540,410,40,{c:'#fff',st:10})}],
// NEXT: an even wilder castle on the drawing table
[s('next'),(g,lt,du,t)=>{cam(g,540,860,1.05,0,()=>{room(g,'#d9a873','#b88555','#8a5a3a','#74482c');box(g,'#7a4a2a',140,1090,800,40,6,9);for(const q of[-1,1])box(g,'#5a3420',540+q*360-18,1130,36,220,4,8);
 const u=out(prog(lt,0,.6));at(g,540,820,1,-.03,()=>{box(g,'#f4e6c4',-380,-460*u,760,460*u+260,8,9);if(u>.6){g.save();g.beginPath();g.rect(-380,-460,760,720);g.clip();g.globalAlpha=prog(lt,.2,.6);castle(g,0,240,.5,{wall:'rgba(255,255,255,0)',shade:'rgba(0,0,0,0)',roof:'rgba(47,79,154,.25)',sp:6});g.restore();g.save();if(0)castle(g,0,240,.62,{wall:'rgba(255,255,255,0)',shade:'rgba(0,0,0,0)',roof:'rgba(47,79,154,.25)',sp:6});g.restore();g.strokeStyle='#2f4f9a';g.lineWidth=5;g.setLineDash([12,8]);g.beginPath();g.moveTo(-300,240);g.lineTo(300,240);g.stroke();g.setLineDash([]);text(g,'FALKENSTEIN',0,-400,48,{c:'#2f4f9a',st:0});text(g,'(bigger)',-230,180,32,{c:'#b02030',st:0})}});
 char(g,880,1480,1,{...KING(),smile:1,eye:1.2,look:[-.9,-.5],hl:[-200,-430],hr2:[150,-260],pointL:1},t)})}],
// MAD: doctors stamp the verdict without looking up from the papers
[s('mad'),(g,lt,du,t)=>{const st=w('mad','unfit');cam(g,540,845,1,0,()=>{room(g,'#3a4a5a','#2a3440','#5a4a3a','#4a3a2a');box(g,'#4a2e1e',60,1090,960,50,6,9);
 for(let i=0;i<3;i++)char(g,220+i*320,1330,.9,{...DOC(i),eye:.5,look:[0,.9],brow:-.3,hl:[-150,-330],hr2:i==1?[120,-330-Math.max(0,S(prog(t,st-.4,st)*Math.PI))*200]:[150,-330],armsFront:1},t);
 paper(g,540,1190,.5,.04,'TESTIMONY',t>st?'UNFIT':null);for(const q of[-1,1])paper(g,540+q*320,1200,.45,q*.08,'HEARSAY');
 at(g,880,520,1,.05,()=>{box(g,'#c9a46a',-150,-170,300,340,10,10);box(g,'#7a8fc4',-120,-140,240,280,6,6);g.save();g.beginPath();g.rect(-120,-140,240,280);g.clip();char(g,0,330,.5,{...KING(),smile:1,eye:.7},t);g.restore();text(g,'NOT PRESENT',0,200,30,{c:'#fff',st:8})})});
 R.year(g,'1886',prog(lt,0,.3),false)}],
[w('mad','rule'),(g,lt,du,t)=>{cam(g,540,860,1.15,0,()=>{room(g,'#3a4a5a','#2a3440','#5a4a3a','#4a3a2a');T.throne(g,540,1200,.9);
 const f=prog(lt,0,.9),fx=lerp(0,520,f),fy=-S(f*Math.PI)*380+f*f*500;
 char(g,540,1360,1,{...KING({hatFn:both(curls('#1f1410'),stache)}),eye:1.35,brow:1,mouth:.6,look:[.6,-.6],hl:[-200,-560],hr2:[200,-560]},t);
 at(g,540+fx,845+fy-80,1.05,f*9,()=>crown()(g));if(f>.5)puff(g,1060,1320,prog(lt,.85,1.5),8,40)})}],
// REROLL
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// MAIL: the doctors' report flies out of the mail coach... a swan eats it
[s('mail'),(g,lt,du,t)=>{const fl=prog(t,w('mail','lost')-.5,w('mail','lost')+.5);cam(g,540,845,1,0,()=>{altBg(g,t);alps(g,1000,'#6a5a9a','#8a7ab4');box(g,'#b9a68a',-600,990,2400,90,0,9);lake(g,1080,t,'#3a5aa4');
 const cx=lerp(-300,1400,prog(lt,0,du));at(g,cx,1010,.9,0,()=>{box(g,'#f3b92e',-200,-260,400,220,20,9);text(g,'POST',0,-150,64,{c:INK,st:0});for(const q of[-1,1])at(g,q*130,-30,1,t*5,()=>{E(g,'#8a5a2b',0,0,56,56,9);g.strokeStyle=INK;g.lineWidth=7;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-50*Math.cos(i*.785),-50*S(i*.785));g.lineTo(50*Math.cos(i*.785),50*S(i*.785));g.stroke()}})});
 const sx=600,sy=1250;if(fl<1){const px=lerp(cx+60,sx+120,fl),py=lerp(900,sy-260,fl)-S(fl*Math.PI)*350;at(g,px,py,.55,fl*12,()=>{box(g,'#f6f0e0',-120,-80,240,160,6,8);text(g,'REPORT',0,0,44,{c:'#b02030',st:0})})}
 swan(g,sx,sy,1.2,t,{held:fl>=1&&lt<du?g=>{if(prog(t,w('mail','lost')+.5,w('mail','lost')+1)<1)at(g,190,-270,.4,.3,()=>box(g,'#f6f0e0',-60,-40,120,80,4,6))}:null});if(fl>=1)K.stars(g,sx+120,sy-300,100,t,5)});R.glitch(g,lt,1);R.chip(g,t)}],
// FALK: Falkenstein towers over the Alps
[s('falk'),(g,lt,du,t)=>{const z=lerp(1.15,.98,ease(prog(lt,0,du)));cam(g,540,860,z,0,()=>{altBg(g,t);alps(g,1180,'#5a4a8a','#7a6aa4');P(g,'#3a2a5a',()=>g.rect(-600,1170,2400,1000),9);crag(g,540,880,380,'#6a6a8a',1);castle(g,540,900,.5,{sp:5,flag:1,t,lit:1,roof:'#4a5a9a'});glow(g,540,200,420,'rgba(255,220,150,.25)');
 for(let i=0;i<3;i++){const f=(t*.15+i*.33)%1;at(g,lerp(-200,1300,f),300+i*90,.6,0,()=>{for(const q of[0,1,2])E(g,'rgba(255,255,255,.8)',q*70,q==1?-26:0,64,42,0)})}});R.year(g,'1890',prog(lt,0,.3));R.glitch(g,lt,2);R.chip(g,t)}],
// TICKETS: a queue at the castle gate, the king sells tickets himself
[s('tickets'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);castle(g,760,1120,.9,{lit:1,roof:'#4a5a9a'});P(g,'#b9a68a',()=>g.rect(-600,1110,2400,900),10);
 at(g,240,1120,1,0,()=>{box(g,'#8f1832',-170,-420,340,420,10,9);P(g,'#f3b92e',()=>{g.moveTo(-200,-420);g.lineTo(0,-520);g.lineTo(200,-420)},9);box(g,'#3a2030',-130,-360,260,190,10,7);text(g,'TICKETS',0,-460,40,{c:INK,st:0})});
 g.save();g.beginPath();g.rect(110,760,260,190);g.clip();char(g,240,1260,.6,{...KING(),smile:1,eye:.9,look:[1,0],hl:[-120,-260],hr2:[200,-330],heldR:g=>ticket(g,30,0,.4,0)},t);g.restore();
 const q=prog(lt,0,du);for(let i=3;i>=0;i--)char(g,520+i*170-q*60,1370,.62,{...TOUR(i),smile:1,eye:1,look:[-.8,0],walk:i?0:0,hl:[-120,-200],hr2:[120,-200]},t);
 const b=back(prog(t,w('tickets','tickets')-.1,w('tickets','tickets')+.3));if(b>0)ticket(g,620,520,b*1.4,-.08)});R.glitch(g,lt,3);R.chip(g,t)}],
// EVERY: castles on every mountain, then the gift shop
[s('every'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);const pk=[[90,640,.3],[380,520,.36],[680,600,.32],[960,500,.38],[230,860,.26],[820,880,.28]];
 pk.forEach(([x,y,k],i)=>{crag(g,x,y,260*k/.3,['#5a4a8a','#6a5a9a'][i%2],1);const b=back(prog(lt,.1+i*.18,.4+i*.18));if(b>0)castle(g,x,y+20,k*b,{lit:1,roof:'#4a5a9a',flag:i%2,t})});
 P(g,'#4a3a6a',()=>g.rect(-600,1200,2400,900),10)});R.glitch(g,lt,4);R.chip(g,t)}],
[w('every','gift')-.15,(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{room(g,'#7a3a8a','#4a2a6a','#8a5a3a','#6a4028');for(const y of[560,860])shelf(g,y);
 for(let i=0;i<5;i++)globe(g,140+i*200,560,.9,t,i);for(let i=0;i<5;i++)at(g,140+i*200,860,.8,0,()=>{crown('#f3d34a',S(t*2+i)*.05)(g)});
 box(g,'#f3b92e',300,300,480,110,16,9);text(g,'GIFT SHOP',540,356,62,{c:INK,st:0});
 char(g,540,1420,1,{...TOUR(2),smile:1,eye:1.2,look:[0,-.3],hl:[-200,-460],hr2:[200,-460],hatFn:crown('#f3d34a'),heldR:g=>globe(g,0,40,.6,t,9)},t)});R.glitch(g,lt,5);R.chip(g,t)}],
// OUT: the minister with a map where every peak is taken
[s('out'),(g,lt,du,t)=>{cam(g,540,860,1.1,.01*S(t*14),()=>{altBg(g,t);P(g,'#4a3a6a',()=>g.rect(-600,1200,2400,900),10);
 at(g,700,760,1,.05,()=>{box(g,'#f4e6c4',-260,-240,520,420,10,9);text(g,'MOUNTAINS',0,-190,40,{c:INK,st:0});for(let i=0;i<8;i++){const x=-180+(i%4)*120,y=-80+Math.floor(i/4)*150;P(g,'#a99a7a',()=>{g.moveTo(x-48,y+40);g.lineTo(x,y-50);g.lineTo(x+48,y+40)},5);if(lt>.15+i*.08){g.strokeStyle='#d02030';g.lineWidth=10;g.beginPath();g.moveTo(x-40,y-40);g.lineTo(x+40,y+40);g.moveTo(x+40,y-40);g.lineTo(x-40,y+40);g.stroke()}}});
 char(g,330,1400,1.05,{...MIN,mouth:talk('out',t),eye:1.35,brow:1,sweat:1,look:[.6,-.3],hl:[-200,-560],hr2:[230,-480]},t)});R.glitch(g,lt,6);R.chip(g,t)}],
// MORE: the king orders new mountains; workers pile one up
[s('more'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);const h=ease(prog(lt,.05,du*.55));P(g,'#7a6a5a',()=>{g.moveTo(560,1200);g.lineTo(800,1200-h*520);g.lineTo(1040,1200)},9);if(h>.95)castle(g,800,1200-h*520+10,.2*back(prog(lt,du*.6,du*.8)),{lit:1});
 for(let i=0;i<3;i++){const ph=(t*1.2+i*.33)%1;char(g,620+i*150,1330,.45,{...TOUR(i+5),robe:'#6b4a34',sleeve:'#6b4a34',hatFn:null,hair:'#3a2418',eye:1,hl:[-110,-430+Math.abs(S(t*5+i))*100],hr2:[110,-430+Math.abs(S(t*5+i))*100],armsFront:1},t);E(g,'#7a6a5a',620+i*150,1330-250+Math.abs(S(t*5+i))*50,30,20,5)}
 P(g,'#4a3a6a',()=>g.rect(-600,1320,2400,900),10);
 char(g,320,1420,1.12,{...KING(),mouth:talk('more',t),eye:1.25,brow:-.8,look:[.9,-.4],hl:[-180,-300],hr2:[260,-560],pointR:1},t)});R.glitch(g,lt,7);R.chip(g,t)}],
// SWANS: giant swan boats glide down a canal through Munich
[s('swans'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);
 for(let i=0;i<6;i++){const x=-60+i*220,hh=380+((i*97)%160);box(g,['#e9c48f','#d9a873','#f2d6a8'][i%3],x,1060-hh,200,hh,0,8);P(g,['#a3273f','#7a4a2a'][i%2],()=>{g.moveTo(x-10,1060-hh);g.lineTo(x+100,1060-hh-90);g.lineTo(x+210,1060-hh)},8);for(let r=0;r<2;r++)for(let c=0;c<2;c++)box(g,'#ffd864',x+40+c*80,1060-hh+60+r*110,40,60,4,5)}
 for(const q of[300,620])at(g,q,720,1,0,()=>{box(g,'#c98a5a',-60,-420,120,420,0,8);P(g,'#4a8a5a',()=>{g.moveTo(-70,-420);g.quadraticCurveTo(-90,-520,0,-560);g.quadraticCurveTo(90,-520,70,-420)},8);E(g,'#4a8a5a',0,-570,18,18,5)});
 g.fillStyle='#3a5aa4';g.fillRect(-600,1060,2400,900);lake(g,1060,t,'#3a5aa4');
 for(let i=0;i<2;i++){const x=lerp(-500,1500,((lt/du)*.7+i*.55)%1.3);swan(g,x,1300-i*90,1.4-i*.5,t,{seed:i,held:g=>{for(let j=0;j<3;j++){E(g,TOUR(j+i).skin,-90+j*60,-140,26,26,5);g.fillStyle=TOUR(j+i).robe;g.fillRect(-110+j*60,-118,40,40)}}})}
 box(g,'#2a2a34',800,400,240,90,10,7);text(g,'TRAM',920,446,50,{c:'#fff',st:0});g.strokeStyle='#d02030';g.lineWidth=12;g.beginPath();g.moveTo(800,400);g.lineTo(1040,490);g.stroke()});R.glitch(g,lt,8);R.chip(g,t)}],
// PARK: Bavaria, the theme-park kingdom
[s('park'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);for(let i=0;i<4;i++)firework(g,200+i*230,300+(i%2)*120,((lt*.7+i*.27)%1),['#ffd864','#7CF2C4','#ff6a8a','#5ab0e8'][i]);
 castle(g,540,1150,.85,{lit:1,flag:1,t,sp:3,roof:'#4a5a9a'});coaster(g,t);P(g,'#4a3a6a',()=>g.rect(-600,1300,2400,900),10);
 const b=back(prog(lt,.2,.6));if(b>0)at(g,540,1235,b,0,()=>{box(g,'#8f1832',-330,-70,660,140,20,10);text(g,'LUDWIGLAND',0,4,80,{c:R.GOLD,st:12,sk:INK})});
 for(let i=0;i<4;i++)char(g,140+i*260,1600,.5,{...TOUR(i),smile:1,eye:1.2,look:[0,-.6],hl:[-120,-430],hr2:[120,-430]},t)});R.year(g,'1900',prog(lt,0,.3));R.glitch(g,lt,9);R.chip(g,t)}],
// END: our timeline. Real Neuschwanstein, today, mobbed by tourists
[s('end'),(g,lt,du,t)=>{cam(g,540,845,1.05-.05*prog(lt,0,du),0,()=>{sky(g,t);alps(g,1050);crag(g,540,940,420,'#8a8f9a',0);castle(g,540,960,.56,{flag:1,t});P(g,'#4a8a3a',()=>{g.moveTo(-600,1250);g.quadraticCurveTo(540,1150,1700,1250);g.lineTo(1700,2200);g.lineTo(-600,2200)},10);
 const n=Math.floor(prog(lt,.2,du*.6)*14);for(let i=0;i<n;i++){const r=rng(i+20);char(g,40+r()*1000,1300+r()*120,.42,{...TOUR(i),smile:1,eye:1,look:[(r()-.5),-.6],hl:[-90,-480],hr2:[120,-200],heldL:g=>camera(g)},t)}});
 const p=prog(t,w('end','million')-.6,w('end','million'));if(p>0){box(g,'rgba(10,6,24,.72)',150,250,780,240,30,0);text(g,(p<1?Math.round(lerp(0,1000000,ease(p))).toLocaleString('en-US'):'1,000,000+'),540,330,110,{c:R.GOLD,st:24});text(g,'VISITORS A YEAR',540,440,54,{st:14})}R.chip(g,t,false)}],
// PLAN: the king's portrait, smug, over a chart that goes up
[s('plan'),(g,lt,du,t)=>{cam(g,540,845,1.02+.04*prog(lt,0,du),0,()=>{room(g,'#5a7a5a','#3a5a4a','#8a5a3a','#6a4028');
 at(g,540,700,1,0,()=>{box(g,'#f3b92e',-300,-380,600,700,16,12);box(g,'#3a5a8a',-250,-330,500,600,6,7);g.save();g.beginPath();g.rect(-250,-330,500,600);g.clip();char(g,0,560,1.05,{...KING(),smile:1,eye:.8,look:[.4,.1],brow:lt>1.2?-.6:0,smile:1.3,hl:[-150,-200],hr2:[150,-200]},t);g.restore()});
 box(g,'#f4efe2',220,1110,640,260,10,9);text(g,'CASTLE INCOME',540,1150,40,{c:INK,st:0});const p=ease(prog(lt,.2,2));g.strokeStyle='#2f8a4a';g.lineWidth=14;g.lineCap='round';g.beginPath();for(let i=0;i<=20*p;i++){const x=260+i*28,y=1340-i*i*.4-S(i)*8;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();if(lt>1){const r=rng(4);for(let i=0;i<12;i++){const f=((lt-1)*.9+r())%1;at(g,100+r()*880,lerp(-100,1050,f),1,f*8+i,()=>{E(g,'#f5c542',0,0,30,30,7);text(g,'M',0,2,30,{c:'#b07d10',st:0})})}}});R.chip(g,t,false)}],
];
K.run(shots,{head:['THE CASTLE-','CRAZY KING',100,R.CY],until:'ludwig',events:[[0,'whoosh',.5],[w('hook','what'),'pop',.5],[s('ludwig'),'whoosh',.4],[w('ludwig','operas'),'choir',.4],[w('ludwig','towers'),'pop',.4],[s('built'),'rumble',.4],[w('built','debt')-.25,'slam',.4],[s('next'),'creak',.4],[s('mad'),'whoosh',.4],[w('mad','unfit')+.05,'gavel',.5],[w('mad','rule'),'pop',.5],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('mail'),'whoosh',.4],[w('mail','lost')+.5,'pop',.5],[s('falk'),'choir',.4],[s('tickets'),'whoosh',.4],[w('tickets','tickets'),'ding',.5],[s('every'),'whoosh',.4],[w('every','gift')-.15,'ding',.4],[s('out'),'whoosh',.3],[s('more')+.1,'slam',.3],[s('swans'),'splash',.4],[s('park'),'whoosh',.4],[s('end'),'rewind',.4],[s('plan'),'whoosh',.4],[e('plan')-.2,'ding',.4]]});
