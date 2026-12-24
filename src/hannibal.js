const L=require('./lib'),T=require('./toon'),K=require('./kit')('hannibal'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,shade,at,cam,char,grad,glow,puff,rng}=T,{s,e,w,talk}=K;
// ---------- cast
// bronze Carthaginian helmet with a white plume; Roman iron helmet with a red brush
const helm=(c,plume,cheek=1)=>g=>{P(g,plume,()=>{g.moveTo(-60,-140);g.quadraticCurveTo(-20,-250,110,-210);g.quadraticCurveTo(40,-190,40,-140)},8);
 P(g,c,()=>{g.moveTo(-104,-30);g.quadraticCurveTo(-104,-160,0,-160);g.quadraticCurveTo(104,-160,104,-30);g.lineTo(86,-40);g.quadraticCurveTo(0,-78,-86,-40)},9);
 g.fillStyle='rgba(255,240,190,.4)';g.beginPath();g.ellipse(-44,-118,22,12,-.5,0,TAU);g.fill();if(cheek)for(const k of[-1,1])P(g,c,()=>{g.moveTo(k*104,-34);g.lineTo(k*96,46);g.quadraticCurveTo(k*76,52,k*72,-36)},7)};
const CAR={robe:'#7a1f3d',trim:'#f3b92e',sleeve:'#7a1f3d',skin:'#c98b5e',nose:'#b8774a',hair:'#1f1410',beard:'#1f1410',seed:4,hatFn:helm('#d39a3a','#f3ede0')};
const MAH={robe:'#2f5f8a',trim:'#f3b92e',sleeve:'#2f5f8a',skin:'#b87a50',nose:'#a8693e',hair:'#2a1a12',seed:9,hatFn:helm('#b9b2a2','#c8202f')};
const ROM=(i,o={})=>({robe:'#b3262f',trim:'#f3b92e',sleeve:'#b3262f',skin:['#efb084','#d99a6c','#f6c79c'][i%3],seed:i*5+1,hatFn:helm('#a7adb8','#d8302c',0),...o});
const CIV=(i,o={})=>({robe:['#8a5a8a','#6b3a7a','#9a4a9a','#7a2f6a'][i%4],trim:'#f3b92e',sleeve:['#8a5a8a','#6b3a7a','#9a4a9a','#7a2f6a'][i%4],skin:['#c98b5e','#e0a878','#a8693e','#f2c49a'][i%4],hair:['#1f1410','#4a3020','#2a1a12','#6b4a34'][i%4],seed:i*7+3,...o});
const crown=g=>{P(g,'#f3c94a',()=>{g.moveTo(-70,-90);g.lineTo(-70,-150);g.lineTo(-35,-115);g.lineTo(0,-165);g.lineTo(35,-115);g.lineTo(70,-150);g.lineTo(70,-90)},8);for(const x of[-35,0,35])E(g,'#d8304c',x,-104,8,8,4)};
// ---------- props
// side-view elephant facing right, origin between the feet, ~560 wide, ~470 tall. o: {walk, trunk, cap, howdah}
function eleph(g,x,y,k,t,o={}){at(g,x,y,o.flip?-k:k,o.rot||0,()=>{const wk=o.walk||0,ph=t*wk,G=o.c||'#9a9aa6',D='#7e7e8c';
 g.fillStyle='rgba(10,4,20,.3)';g.beginPath();g.ellipse(20,4,250,26,0,0,TAU);g.fill();
 const leg=(lx,c,a)=>{const sw=wk?S(ph+a)*18:0;P(g,c,()=>g.roundRect(lx-34+sw,-170,68,170-Math.max(0,wk?S(ph+a)*10:0),22),9);E(g,'#efe6d0',lx+sw,-10,26,9,0)};
 leg(-120,D,Math.PI);leg(110,D,0);
 P(g,G,()=>{g.moveTo(-220,-210);g.quadraticCurveTo(-230,-410,-40,-420);g.quadraticCurveTo(150,-430,190,-300);g.quadraticCurveTo(200,-170,120,-140);g.lineTo(-170,-140);g.quadraticCurveTo(-225,-150,-220,-210)},10);
 shade(g,()=>{g.moveTo(-220,-210);g.quadraticCurveTo(-230,-410,-40,-420);g.quadraticCurveTo(150,-430,190,-300);g.quadraticCurveTo(200,-170,120,-140);g.lineTo(-170,-140)},()=>{g.fillStyle='rgba(40,20,60,.18)';g.fillRect(-260,-220,500,100)});
 g.strokeStyle=INK;g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(-222,-260);g.quadraticCurveTo(-262,-210+S(t*3)*10,-250,-150);g.stroke();
 leg(-70,G,0);leg(150,G,Math.PI);
 if(o.howdah)o.howdah(g,t);
 // head, trunk, ear
 const tr=o.trunk??S(t*2)*.5;
 g.lineCap='round';for(const[c,lw]of[[INK,66],[G,48]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(250,-300);g.bezierCurveTo(320,-240,300-tr*30,-150,300+tr*60,-60-tr*90);g.stroke()}
 g.strokeStyle='rgba(40,20,60,.3)';g.lineWidth=4;for(let i=0;i<5;i++){const q=.3+i*.14;g.beginPath();const px=lerp(270,300+tr*60,q),py=lerp(-280,-60-tr*90,q);g.moveTo(px-18,py);g.lineTo(px+18,py);g.stroke()}
 P(g,G,()=>g.ellipse(230,-320,110,100,0,0,TAU),10);
 P(g,'#fff8e8',()=>{g.moveTo(258,-246);g.quadraticCurveTo(300,-200,340,-226);g.quadraticCurveTo(300,-222,276,-262)},6);
 const ef=S(t*4)*.08;at(g,165,-320,1,ef,()=>{P(g,G,()=>{g.moveTo(0,-80);g.quadraticCurveTo(-120,-110,-120,10);g.quadraticCurveTo(-110,110,10,70);g.quadraticCurveTo(30,0,0,-80)},9);P(g,'#e6a6b0',()=>{g.moveTo(-6,-56);g.quadraticCurveTo(-96,-80,-94,8);g.quadraticCurveTo(-86,78,-4,50)},0)});
 E(g,'#fff',262,-350,22,26,6);g.fillStyle=INK;g.beginPath();g.arc(268+(o.look||0)*6,-348,9,0,TAU);g.fill();g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(240,-386-(o.brow||0)*10);g.lineTo(286,-380);g.stroke();
 if(o.cap)o.cap(g,t)},k)}
// rider seated on an elephant's back: draws elephant then a half-size character
function rider(g,x,y,k,t,eo,co){eleph(g,x,y,k,t,{...eo,howdah:(g,t)=>{P(g,'#c8202f',()=>{g.moveTo(-150,-410);g.quadraticCurveTo(-20,-450,110,-410);g.lineTo(130,-280);g.lineTo(-170,-280)},8);g.fillStyle='#f3b92e';for(let i=0;i<5;i++)g.fillRect(-140+i*60,-300,30,14);char(g,-20,-330,.55,{noShadow:1,sit:1,...co},t)}})}
function alps(g,t,snow=1){g.fillStyle=grad(g,-300,1100,'#8fc6ec','#d6ecf6','#fbf4e4');g.fillRect(-600,-600,2400,1900);E(g,'#fff6c8',860,260,70,70,0);glow(g,860,260,360,'rgba(255,240,170,.5)');
 const mt=(x,y,h,wd,c)=>{P(g,c,()=>{g.moveTo(x-wd,y);g.lineTo(x,y-h);g.lineTo(x+wd,y)},9);P(g,'#fbfdff',()=>{g.moveTo(x-wd*.3,y-h*.7);g.lineTo(x,y-h);g.lineTo(x+wd*.3,y-h*.7);g.lineTo(x+wd*.12,y-h*.62);g.lineTo(x,y-h*.72);g.lineTo(x-wd*.14,y-h*.6)},7)};
 mt(120,1000,620,380,'#8a93b4');mt(760,1000,760,420,'#7a84a6');mt(420,1050,520,360,'#9aa3c2');P(g,'#f4f8fc',()=>{g.moveTo(-600,1120);g.quadraticCurveTo(540,960,1700,1100);g.lineTo(1700,2000);g.lineTo(-600,2000)},10);
 if(snow){const r=rng(5);g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<60;i++){const x=(r()*1300+S(t+i)*30+t*20)%1300-100,y=(r()*1500+t*(60+r()*60))%1500;g.beginPath();g.arc(x,y,3+r()*5,0,TAU);g.fill()}}}
function field(g,t,o={}){g.fillStyle=grad(g,-300,1100,o.s0||'#6fb6e6','#c8e6f0','#fff0c4');g.fillRect(-600,-600,2400,1900);K.clouds(g,t,4,120);
 P(g,'#c9b46a',()=>{g.moveTo(-600,1000);g.quadraticCurveTo(300,940,1700,990);g.lineTo(1700,2000);g.lineTo(-600,2000)},9);P(g,o.g||'#9fbf5a',()=>{g.moveTo(-600,1080);g.quadraticCurveTo(540,1030,1700,1080);g.lineTo(1700,2000);g.lineTo(-600,2000)},10);
 const r=rng(3);for(let i=0;i<24;i++)E(g,'rgba(70,110,40,.35)',r()*1600-260,1120+r()*700,14+r()*24,6,0)}
// a distant walled city with temples on a hill
function city(g,x,y,k,c='#e9dcc0',roof='#c4553a'){at(g,x,y,k,0,()=>{P(g,'#b9a27a',()=>{g.moveTo(-460,0);g.quadraticCurveTo(-200,-200,60,-210);g.quadraticCurveTo(300,-200,460,0)},8);
 for(const[tx,ty,s]of[[-200,-150,.5],[60,-210,.62],[260,-150,.45]])at(g,tx,ty,s,0,()=>{P(g,roof,()=>{g.moveTo(-200,-260);g.lineTo(0,-340);g.lineTo(200,-260)},9);box(g,c,-190,-260,380,260,0,8);for(let i=0;i<4;i++)box(g,'#fff8e8',-150+i*90,-230,36,200,4,5)});
 box(g,'#d7c49c',-470,-90,940,90,0,9);for(let i=0;i<12;i++)box(g,'#d7c49c',-466+i*80,-124,46,40,0,7);box(g,'#5a3a2a',-50,-70,100,70,40,8)})}
function tent(g,t){g.fillStyle=grad(g,-300,1250,'#8a4a2e','#c98a4e','#e8b878');g.fillRect(-600,-600,2400,1900);
 for(let i=-2;i<6;i++){g.fillStyle=i%2?'rgba(255,240,200,.12)':'rgba(80,20,10,.12)';g.beginPath();g.moveTo(540,-300);g.lineTo(i*240-200,1200);g.lineTo(i*240+40,1200);g.fill()}
 box(g,'#5a3424',-600,1170,2400,900,0,10);g.fillStyle='#7a2f3a';g.fillRect(-600,1230,2400,40);T.candle(g,960,1170,.55,t,1);T.candle(g,120,1170,.5,t,2)}
function plate(g,x,y,k=1){at(g,x,y,k,0,()=>{E(g,'#f4efe2',0,0,90,26,7);E(g,'#c98a3c',-20,-14,34,22,6);E(g,'#8a3a6a',24,-16,22,16,5);E(g,'#6aa84f',4,-26,14,10,4)})}
function bag(g,x,y,k=1,r=0){at(g,x,y,k,r,()=>{P(g,'#b08a4a',()=>{g.moveTo(-50,-60);g.quadraticCurveTo(-90,30,-50,60);g.lineTo(50,60);g.quadraticCurveTo(90,30,50,-60);g.quadraticCurveTo(0,-40,-50,-60)},8);box(g,'#8a5a2b',-40,-76,80,22,8,6);E(g,'#f5c542',-14,-90,18,8,5);E(g,'#f5c542',18,-92,18,8,5)})}
function ship(g,x,y,k,t,sail='#7a2f6a',seed=0,ban){at(g,x,y+S(t*2.5+seed)*6,k,S(t*2+seed)*.03,()=>{P(g,'#6b4226',()=>{g.moveTo(-260,-60);g.lineTo(260,-60);g.quadraticCurveTo(250,40,170,60);g.lineTo(-190,60);g.quadraticCurveTo(-270,10,-260,-60)},9);E(g,'#fff',190,-20,14,12,5);g.fillStyle=INK;g.beginPath();g.arc(194,-20,6,0,TAU);g.fill();
 box(g,'#4a2a1a',-10,-420,20,360,4,6);P(g,sail,()=>{g.moveTo(-170,-400);g.quadraticCurveTo(0,-380+S(t*3+seed)*14,170,-400);g.lineTo(150,-120);g.quadraticCurveTo(0,-90,-150,-120)},9);
 g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=14;g.beginPath();g.moveTo(-160,-300);g.quadraticCurveTo(0,-280,160,-300);g.stroke();if(ban)at(g,0,-230,1,0,()=>{box(g,'#fff4d8',-120,-44,240,88,12,7);text(g,ban,0,4,52,{c:'#c8202f',st:0})})})}
function sea(g,t,y=1060){g.fillStyle='#2f7fbf';g.fillRect(-600,y,2400,1200);for(let r=0;r<6;r++){g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=7;g.beginPath();for(let x=-600;x<1700;x+=40)g.lineTo(x-((t*120*(1+r*.3))%80),y+40+r*80+S(x*.02+t*3+r)*9);g.stroke()}}
function altBg(g,t,o={}){g.fillStyle=grad(g,-300,1150,'#2a0f5c','#a0408a','#ffb36b');g.fillRect(-600,-600,2400,1900);T.stars(g,t,40,450);E(g,'#ffe0a8',o.mx??860,o.my??300,74,74,0);glow(g,o.mx??860,o.my??300,400,'rgba(255,170,120,.5)')}
function street(g,t){altBg(g,t,{mx:200});for(let i=0;i<4;i++){const x=-60+i*330;box(g,['#e8c89c','#d9a88a','#e0bfa0','#c99a7a'][i],x,560+(i%2)*60,300,560-(i%2)*60,6,9);P(g,'#c4553a',()=>{g.moveTo(x-20,560+(i%2)*60);g.lineTo(x+150,470+(i%2)*60);g.lineTo(x+320,560+(i%2)*60)},9);box(g,'#5a3a6a',x+40,700+(i%2)*40,70,90,8,6);box(g,'#5a3a6a',x+190,700+(i%2)*40,70,90,8,6)}
 P(g,'#cbb89a',()=>g.rect(-600,1120,2400,900),10);g.strokeStyle='rgba(90,60,40,.3)';g.lineWidth=5;for(let i=0;i<14;i++){g.beginPath();g.moveTo(-600+i*170,1120);g.lineTo(-900+i*240,1920);g.stroke()}}
function sign(g,x,y,k,l1,l2,c='#f4efe2',tc=INK,r=0){at(g,x,y,k,r,()=>{box(g,'#6b4226',-12,-20,24,300,4,7);box(g,c,-180,-170,360,170,14,9);text(g,l1,0,l2?-118:-86,l2?52:62,{c:tc,st:0});if(l2)text(g,l2,0,-52,52,{c:tc,st:0})})}
// ---------- shots
const shots=[
// hook: Hannibal on his elephant in sight of Rome... then turns round
[0,(g,lt,du,t)=>cam(g,540,845,1.04-.04*prog(lt,0,3),0,()=>{field(g,t);city(g,820,1010,.75);rider(g,400,1380,1.2,t,{walk:lt<1.2?5:0,look:1},{...CAR,look:[.9,-.1],smile:.6,brow:.4,hl:[-130,-240],hr2:[190,-380],pointR:1})})],
[w('hook','didn'),(g,lt,du,t)=>cam(g,540,845,1.12,0,()=>{field(g,t);city(g,820,1010,.75);const tn=prog(lt,0,.35);rider(g,lerp(560,420,prog(lt,.3,du)),1380,1.2,t,{walk:5,flip:true},{...CAR,look:[.6,0],eye:.7,smile:.3,hl:[-200,-420],hr2:[200,-420]});
 at(g,820,560,back(prog(lt,.15,.45)),.06,()=>{box(g,'#fff',-150,-70,300,140,30,8);text(g,'NAH.',0,4,80,{c:'#c8202f',st:0})})})],
// alps
[s('alps'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{alps(g,t);const hat=(g,t)=>{P(g,'#c8202f',()=>{g.moveTo(150,-400);g.quadraticCurveTo(220,-520,300,-410)},7);E(g,'#fff',228,-500,20,20,5);g.fillStyle='#fff';g.fillRect(146,-414,158,16)};
 for(let i=0;i<2;i++)eleph(g,lerp(560,760,prog(lt,0,du))+i*230-60,880-i*70,.34,t,{walk:6,rot:-.12,cap:hat});
 rider(g,lerp(330,520,prog(lt,0,du)),1360,1.05,t,{walk:6,rot:-.06,cap:hat},{...CAR,hatFn:(g,t)=>{helm('#d39a3a','#f3ede0')(g);for(const x of[-60,-10,40])E(g,'#fff',x,-150,26,13,0)},eye:1.1,brow:-.4,mouth:.3,look:[.6,-.3],hl:[-150,-200],hr2:[150,-200],sweat:1});
 at(g,880,520,1,.08,()=>{sign(g,0,0,.8,'ITALY →','','#f4efe2','#2f5f8a')})})],
// cannae: Romans flee, helmets fly, Hannibal grins on elephant
[s('cannae'),(g,lt,du,t)=>cam(g,540,845,1,.004*S(t*30),()=>{field(g,t,{g:'#b8b05a'});T.dust(g,t,40,'#e9d3b4',.6,4);
 for(let i=0;i<4;i++){const run=prog(lt,.3+i*.12,du);char(g,[620,900,760,1010][i]+run*260,[1230,1230,1330,1330][i],.62,{...ROM(i),flip:false,walk:12,eye:1.35,brow:1,mouth:.7,lean:.15,hl:[-170,-470],hr2:[170,-470],hatFn:run>.25?null:ROM(i).hatFn,hair:'#4a3020'},t);
  if(run>.25&&run<1){const q=prog(run,.25,1);at(g,[620,900,760,1010][i]+260*.25+q*200,[1230,1230,1330,1330][i]-300-q*500+q*q*700,.5,q*8,()=>helm('#a7adb8','#d8302c',0)(g))}}
 rider(g,250,1340,.95,t,{trunk:-.9+S(t*6)*.2},{...CAR,smile:1,eye:.9,hl:[-180,-430],hr2:[190,-450],armsFront:1});
 if(lt>.2)at(g,250,520,back(prog(lt,.2,.5)),-.05,()=>{box(g,'#8a5a2b',-210,-60,420,120,24,9);text(g,'216 BC',0,4,72,{c:'#fff',st:12,sk:INK})})})],
// maharbal: march now, dinner in five days
[s('dine'),(g,lt,du,t)=>cam(g,540,860,1.08,0,()=>{tent(g,t);char(g,300,1340,1,{...MAH,mouth:talk('dine',t)*.8+.15*Math.abs(S(t*9)),eye:1.2,brow:1,look:[.9,-.2],hl:[-170,-420],hr2:[200,-470],pointR:1},t);
 char(g,820,1340,.95,{...CAR,flip:true,look:[-.8,0],brow:-.3,hl:[-140,-220],hr2:[140,-220]},t);
 })],
[w('dine','march'),(g,lt,du,t)=>cam(g,420,780,1.35,0,()=>{tent(g,t);char(g,820,1340,.95,{...CAR,flip:true,look:[-.8,0],brow:-.3,hl:[-140,-220],hr2:[140,-220]},t);
 char(g,380,1340,1,{...MAH,mouth:talk('dine',t)*.8+.15*Math.abs(S(t*9)),eye:1.25,brow:1,smile:0,look:[.9,-.2],hl:[-170,-300],hr2:[190,-500],heldL:g=>{box(g,'#f4efe2',-14,-120,28,150,6,5)},heldR:g=>{box(g,'#c9c9d0',-8,-150,16,160,4,5);for(const k of[-20,0,20])box(g,'#c9c9d0',k-5,-200,10,56,4,4)},armsFront:1},t);
 const p=back(prog(t,w('dine','five')-.4,w('dine','five')));if(p>0)at(g,250,500,p*.8,-.04,()=>{box(g,'#fff',-230,-110,460,220,36,9);P(g,'#fff',()=>{g.moveTo(40,100);g.lineTo(110,180);g.lineTo(120,100)},9);g.fillStyle='#fff';g.fillRect(36,92,90,22);text(g,'ROMA',0,-56,44,{c:INK,st:0});plate(g,-110,30,.9);text(g,'5 DAYS',80,30,44,{c:'#c8202f',st:0})})})],
// think about it: Hannibal on cushions, grapes, hourglass
[s('think'),(g,lt,du,t)=>cam(g,540,860,1.15-.05*prog(lt,0,du),0,()=>{tent(g,t);box(g,'#a3273f',260,1180,560,140,40,9);box(g,'#f3b92e',240,1300,600,30,10,7);char(g,540,1330,1,{...CAR,sit:1,eye:.45,smile:.5,look:[.4,-.6],hl:[-150,-180],hr2:[70,-290],hdx:0,armsFront:1},t);
 at(g,860,1180,1,0,()=>{box(g,'#8a5a2b',-60,-20,120,20,4,6);box(g,'#8a5a2b',-60,-220,120,20,4,6);g.fillStyle='rgba(210,240,255,.55)';g.beginPath();g.moveTo(-46,-200);g.lineTo(46,-200);g.lineTo(0,-110);g.lineTo(46,-20);g.lineTo(-46,-20);g.lineTo(0,-110);g.fill();g.strokeStyle=INK;g.lineWidth=6;g.stroke();const sd=prog(lt,0,du);g.fillStyle='#e6c070';g.beginPath();g.moveTo(-36*(1-sd),-190+sd*80);g.lineTo(36*(1-sd),-190+sd*80);g.lineTo(0,-114);g.fill();g.beginPath();g.moveTo(-40,-24);g.lineTo(40,-24);g.lineTo(0,-24-sd*70);g.fill()});
 for(let i=0;i<3;i++){const z=prog(lt,.2+i*.25,.6+i*.25);if(z>0)E(g,'#fff',380-i*40,700-i*70,10+i*10+z*4,10+i*10+z*4,6)}
 const b=back(prog(lt,.9,1.2));if(b>0)at(g,300,380,b,0,()=>{E(g,'#fff',0,0,190,120,8);text(g,'MAYBE',0,-26,50,{c:INK,st:0});text(g,'TUESDAY?',0,32,50,{c:'#2f5f8a',st:0})});
 if(lt>du-1)char(g,lerp(1300,980,out(prog(lt,du-1,du-.5))),1340,.8,{...MAH,flip:true,eye:.6,brow:-1,mouth:0,hl:[-140,-500],hr2:[120,-200],armsFront:1},t)})],
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// yes: elephant charges to Rome's gate
[s('yes'),(g,lt,du,t)=>{cam(g,540,845,1,.003*S(t*30),()=>{altBg(g,t);P(g,'#b8a06a',()=>g.rect(-600,1040,2400,1000),10);city(g,700,1060,1.05,'#e9dcc0');const x=lerp(-60,330,out(prog(lt,0,1.4)));rider(g,x,1360,.9,t,{walk:prog(lt,0,1.4)<1?8:0,trunk:-1+S(t*5)*.2},{...CAR,smile:1,eye:1.2,brow:.6,hl:[-150,-240],hr2:[190,-470],armsFront:1});puff(g,x-200,1340,prog(lt,.1,1.2),10,60,'#e8d6b0')});
 R.year(g,'216 BC',prog(lt,0,.3));R.glitch(g,lt,1);R.chip(g,t)}],
[w('yes','dinner'),(g,lt,du,t)=>{cam(g,540,880,1.08,0,()=>{altBg(g,t);city(g,540,860,1.3,'#e9dcc0');P(g,'#b9a27a',()=>g.rect(-600,1100,2400,900),9);
 eleph(g,930,1190,.6,t,{flip:true,trunk:.6+S(t*3)*.3,cap:(g,t)=>{P(g,'#fff',()=>{g.moveTo(210,-250);g.lineTo(330,-250);g.lineTo(270,-150)},6)}});
 char(g,500,1400,.95,{...CAR,smile:1,eye:.7,hl:[-160,-260],hr2:[150,-440],heldR:g=>{box(g,'#f3b92e',-10,-80,20,90,6,5);P(g,'#f3b92e',()=>{g.moveTo(-34,-150);g.lineTo(34,-150);g.lineTo(10,-80);g.lineTo(-10,-80)},6)}},t);
 char(g,210,1420,.7,{...ROM(1),hatFn:null,hair:'#4a3020',eye:1.3,brow:1,sweat:1,mouth:.3,hl:[-120,-300],hr2:[190,-330],armsFront:1,heldR:g=>plate(g,20,-20,1)},t);
 box(g,'#a3273f',220,1250,820,50,10,8);box(g,'#f4efe2',200,1200,860,70,10,8);plate(g,420,1196,1.2);plate(g,680,1196,1.2);bag(g,880,1150,.6)});R.glitch(g,lt,2);R.chip(g,t)}],
// rent
[s('rent'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t,{mx:880});P(g,'#9fbf5a',()=>g.rect(-600,1080,2400,900),10);at(g,560,1080,.5,0,()=>city(g,0,0,1,'#d8ccb0'));
 sign(g,560,830,.6,'ROMA','pop. 400');const p=out(prog(t,w('rent','rent')-.4,w('rent','rent')+.2));
 char(g,250,1360,.95,{...CAR,hatFn:null,hair:'#1f1410',smile:1,eye:.7,look:[.8,0],hl:[-150,-480],hr2:[170,-300],heldL:g=>{box(g,'#f4efe2',-60,-150,120,160,6,6);text(g,'RENT',0,-110,34,{c:'#c8202f',st:0});g.fillStyle='rgba(27,16,20,.5)';for(let i=0;i<3;i++)g.fillRect(-42,-74+i*22,84,8)}},t);
 char(g,830,1360,.95,{...ROM(0),robe:'#f3ede0',sleeve:'#f3ede0',trim:'#7b2f6a',hatFn:null,hair:'#9a9aa0',flip:true,sweat:1,eye:1.2,brow:-.6,look:[.9,0],hr2:[lerp(150,260,p),-300],hl:[-140,-200]},t);
 bag(g,lerp(650,450,p),lerp(1040,1060,p),.8,S(t*5)*.1)});R.glitch(g,lt,3);R.chip(g,t)}],
// merchant ships
[s('ships'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altBg(g,t);sea(g,t,1000);const r=rng(9);for(let i=0;i<5;i++){const z=i/4;ship(g,((i*340+lt*80*(1+z))%1500)-200,1010+z*30,.38+z*.15,t,['#7a2f6a','#c8202f','#2f5f8a'][i%3],i)}
 ship(g,lerp(1400,540,out(prog(lt,0,1.2))),1320,1.35,t,'#7a2f6a',7,'SALE!')});R.glitch(g,lt,4);R.chip(g,t)}],
// purple for everyone
[s('purple'),(g,lt,du,t)=>{cam(g,540,900,1+.12*ease(prog(lt,0,du)),0,()=>{street(g,t);at(g,260,700,1,0,()=>{box(g,'#7a2f6a',-170,-80,340,110,10,8);text(g,'PURPLE',0,-38,44,{c:'#fff',st:0});text(g,'½ PRICE',0,4,40,{c:R.GOLD,st:0})});
 for(let i=0;i<3;i++)char(g,200+i*340,1360+(i==1?30:0),.85,{...CIV(i),hatFn:crown,smile:1,eye:.8,look:[i==2?-.6:.6,0],hl:[-140,-220],hr2:[150,i==1?-470:-230],armsFront:1,flip:i==2},t);
 });R.glitch(g,lt,5);R.chip(g,t)}],
// punic school
[s('punic'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#4a2a6a','#7a4a8a');g.fillRect(-600,-600,2400,1900);box(g,'#2a4a3a',120,420,840,460,14,12);box(g,'#8a5a2b',100,400,880,30,6,8);
 const n=Math.floor(prog(lt,.1,du*.7)*6);g.strokeStyle='#f4f4ee';g.lineWidth=12;g.lineCap='round';const gl=[[[0,0],[40,-60],[80,0],[0,0]],[[0,-60],[0,0],[60,0]],[[10,-60],[60,-30],[10,0]],[[0,-60],[60,-60],[30,0]],[[0,0],[30,-60],[60,0],[60,-60]],[[0,-30],[60,-30],[30,-60],[30,0]]];
 for(let i=0;i<n;i++){g.beginPath();gl[i].forEach(([a,b],j)=>{const x=220+i*110+a,y=650+b;j?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()}text(g,'PUNIC 101',540,500,64,{c:'#f4f4ee',st:0});
 T.floor(g,1170,'#8a6a9a','#6a4a7a');char(g,330,1360,.95,{...CIV(1),robe:'#7a2f6a',hatFn:helm('#d39a3a','#f3ede0'),beard:'#3a2418',smile:.6,look:[.6,-.5],hl:[-130,-200],hr2:[170,-560],pointR:1},t);
 at(g,800,1320,1,0,()=>{P(g,'#8a5a2b',()=>{g.moveTo(-90,-200);g.lineTo(90,-200);g.lineTo(70,0);g.lineTo(-70,0)},9);at(g,0,-210,1,.3,()=>{box(g,'#a3273f',-80,-40,160,80,6,7);text(g,'LATIN',0,2,40,{c:'#fff',st:0})});const fx=S(t*4)*50,fy=-300+S(t*7)*20;E(g,INK,fx,fy,8,6,0);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.beginPath();g.ellipse(fx-6,fy-8,8,5,-.5,0,TAU);g.ellipse(fx+6,fy-8,8,5,.5,0,TAU);g.stroke()})});R.glitch(g,lt,6);R.chip(g,t)}],
// elephant bus
[s('bus'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{street(g,t);const x=lerp(1400,560,out(prog(lt,0,1.6)));eleph(g,x,1420,1.05,t,{walk:prog(lt,0,1.6)<1?6:0,howdah:(g,t)=>{box(g,'#f3c94a',-210,-640,380,230,16,9);box(g,'#c8202f',-220,-660,400,40,10,8);for(let i=0;i<3;i++){box(g,'#bfe3f2',-190+i*120,-600,100,110,10,6);at(g,-140+i*120,-520,.32,0,()=>T.head(g,{...CIV(i+1),smile:1,eye:.9},t))}box(g,'#2f5f8a',100,-720,90,70,10,7);text(g,'9',145,-684,52,{c:'#fff',st:0})}});
 sign(g,140,1290,.7,'STOP','9 · 12 · 40','#2f5f8a','#fff')});R.year(g,'1000 AD',prog(lt,0,.3));R.glitch(g,lt,7);R.chip(g,t)}],
// commuter
[s('late'),(g,lt,du,t)=>{cam(g,540,860,1.15,0,()=>{street(g,t);sign(g,270,1230,.7,'ELEPHANT 9','EVERY 10 MIN','#2f5f8a','#fff');char(g,600,1380,1.05,{...CIV(3),robe:'#7a2f6a',sleeve:'#7a2f6a',mouth:talk('late',t),eye:.55,brow:-.8,look:[.7,0],hl:[-60,-250],hr2:[60,-260],armsFront:1},t);
 const r=prog(lt,0,du);g.globalAlpha=.6;for(let i=0;i<30;i++){g.strokeStyle='#9fc8ff';g.lineWidth=4;const x=(i*67+t*60)%1300-100,y=(i*131+t*900)%1500;g.beginPath();g.moveTo(x,y);g.lineTo(x-8,y+40);g.stroke()}g.globalAlpha=1;eleph(g,930,1120,.2,t,{walk:0})});R.glitch(g,lt,8);R.chip(g,t)}],
// tourists at the ruins of Rome
[s('ruins'),(g,lt,du,t)=>{cam(g,540,845,1.04-.04*prog(lt,0,du),0,()=>{altBg(g,t,{mx:200});P(g,'#9fbf5a',()=>g.rect(-600,1080,2400,900),10);for(const[x,h]of[[640,300],[760,180],[880,260]])T.column(g,x,1080-h,1080,58,'#e8dcc0','#cdbb98');box(g,'#e8dcc0',600,1050,330,40,4,8);
 ;at(g,980,1140,.6,0,()=>{E(g,'#f4efe2',0,0,70,44,7);E(g,'#f4efe2',64,-40,30,26,7);E(g,INK,72,-46,4,4,0);for(const k of[-30,30])box(g,INK,k-5,30,10,50,4,0);P(g,'#c8a060',()=>{g.moveTo(56,-62);g.lineTo(50,-90);g.lineTo(66,-64)},4)});
 for(let i=0;i<2;i++){const tee=g=>{box(g,'#fff',-56,-260,112,70,10,5);text(g,'I ♥',0,-238,26,{c:INK,st:0});text(g,'CARTHAGE',0,-208,20,{c:'#c8202f',st:0})};char(g,190+i*280,1400,.8,{...CIV(i+2),robe:['#f3b92e','#3a8ac8'][i],sleeve:['#f3b92e','#3a8ac8'][i],vest:i?null:tee,smile:1,eye:1,look:[i?-.5:.5,-.2],hl:[-120,-460],hr2:[120,-460],armsFront:1,heldR:g=>{box(g,'#2a2a30',-50,-30,90,60,8,6);E(g,'#7a8a9a',-6,0,18,18,4)}},t)}
 sign(g,800,1330,.85,'ROMA','pop. 212');const f=prog(t,w('ruins','rome')-.1,w('ruins','rome')+.1);if(f>0&&f<1){g.fillStyle=`rgba(255,255,255,${.7*(1-f)})`;g.fillRect(-600,-600,2400,2600)}});R.glitch(g,lt,9);R.chip(g,t)}],
// back in our timeline: Maharbal, forever
[s('end'),(g,lt,du,t)=>{cam(g,540,860,1.08-.05*prog(lt,0,du),0,()=>{tent(g,t);char(g,320,1340,.95,{...CAR,eye:.6,brow:-.6,look:[.8,.2],sweat:prog(lt,1.5,2)>0,hl:[-140,-220],hr2:[140,-220]},t);
 char(g,780,1340,1,{...MAH,flip:true,smile:prog(lt,0,1)>.5?1:0,eye:.7,brow:.6,look:[-.8,0],hl:[-140,-200],hr2:[150,-440],armsFront:1},t);
 const yrs=Math.round(lerp(0,2241,ease(prog(t,w('end','rome'),e('end')-.8))));if(t>w('end','rome')-.3)text(g,yrs.toLocaleString('en-US')+' YEARS',540,380,110,{c:'#e9c48f',st:24});if(t>w('end','rome')-.3)text(g,'OF "TOLD YOU SO"',540,480,56,{st:12});
 const b=back(prog(t,w('end','told')-.3,w('end','told')));if(b>0)at(g,780,640,b,.05,()=>{box(g,'#fff',-170,-70,340,140,30,8);text(g,'TOLD YOU.',0,4,58,{c:'#c8202f',st:0})})});R.chip(g,t,false)}],
];
K.run(shots,{head:['HANNIBAL VS','ROME',112,R.CY],until:'alps',events:[[0,'whoosh',.5],[w('hook','didn'),'slam',.5],[s('alps'),'whoosh',.5],[s('cannae'),'rumble',.6],[s('cannae')+.6,'boom',.4],[s('dine'),'whoosh',.4],[s('think'),'tick',.5],[s('think')+.5,'tick',.4],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('yes'),'rumble',.6],[w('yes','dinner')-.05,'ding',.5],[s('rent'),'whoosh',.4],[s('ships'),'whoosh',.4],[s('ships')+.9,'splash',.5],[s('purple'),'pop',.5],[s('punic'),'whoosh',.4],[s('bus'),'rumble',.5],[s('late'),'whoosh',.3],[s('ruins'),'whoosh',.4],[s('end'),'rewind',.5],[e('end')-.2,'ding',.4]]});
