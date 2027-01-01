const L=require('./lib'),T=require('./toon'),K=require('./kit')('actium'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,cam,char,grad,glow,puff,flame,dust,rng}=T,{s,e,w,talk}=K;
// ---------- cast (Actium, 31 BC)
const laurel=g=>{for(let i=0;i<9;i++){const a=Math.PI*(1.1+i*.1),x=Math.cos(a)*104,y=S(a)*98-16;at(g,x,y,1,a+Math.PI/2,()=>P(g,i%2?'#6aa84f':'#83c25f',()=>g.ellipse(0,0,14,28,0,0,TAU),5))}};
// Cleopatra: black bob with blunt fringe, gold diadem with a little cobra, broad collar
const cleoHair=(crown)=>g=>{const H='#17111f';for(const k of[-1,1])P(g,H,()=>{g.moveTo(k*70,-80);g.quadraticCurveTo(k*124,-40,k*118,86);g.lineTo(k*76,86);g.quadraticCurveTo(k*92,0,k*70,-60)},8);
 P(g,H,()=>{g.moveTo(-100,-66);g.quadraticCurveTo(-104,-132,0,-132);g.quadraticCurveTo(104,-132,100,-66);g.lineTo(-100,-66)},8);g.strokeStyle='rgba(120,110,170,.5)';g.lineWidth=5;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*26,-120);g.lineTo(i*28,-72);g.stroke()}
 box(g,'#f3c13a',-100,-98,200,22,10,7);for(const k of[-1,1])E(g,'#2f8fb0',k*60,-87,8,8,4);
 at(g,0,-104,1,0,()=>{P(g,'#f3c13a',()=>{g.moveTo(-10,10);g.quadraticCurveTo(-26,-30,0,-46);g.quadraticCurveTo(26,-30,10,10)},6);E(g,'#d8304c',0,-24,6,6,0)});
 if(crown)at(g,0,-170,.9,0,()=>{P(g,'#f3c13a',()=>{g.moveTo(-80,40);g.lineTo(-96,-40);g.lineTo(-44,0);g.lineTo(0,-70);g.lineTo(44,0);g.lineTo(96,-40);g.lineTo(80,40)},9);E(g,'#2f8fb0',0,10,14,14,5)})};
const collar=g=>{for(const[c,r]of[['#2f8fb0',150],['#f3c13a',122],['#d8304c',100],['#f3c13a',82]])P(g,c,()=>{g.moveTo(-r*.62,-340);g.quadraticCurveTo(0,-340+r*1.05,r*.62,-340);g.lineTo(0,-346)},6)};
const CLEO={robe:'#f4ecd8',trim:'#d4a017',sleeve:'#c98a5c',skin:'#c98a5c',nose:'#b0704a',seed:5,hatFn:cleoHair(0),vest:collar};
const curls=c=>g=>{for(let i=0;i<9;i++){const a=Math.PI*(1.05+i/8*.9);E(g,c,Math.cos(a)*96,S(a)*96-20,30,30,6)}};
const cuirass=g=>{P(g,'#c8923c',()=>{g.moveTo(-84,-336);g.quadraticCurveTo(-118,-200,-96,-110);g.lineTo(96,-110);g.quadraticCurveTo(118,-200,84,-336);g.quadraticCurveTo(0,-356,-84,-336)},8);g.strokeStyle='rgba(90,50,10,.5)';g.lineWidth=6;for(const k of[-1,1]){g.beginPath();g.arc(k*36,-270,34,Math.PI*.1,Math.PI*.9);g.stroke()}g.beginPath();g.moveTo(0,-230);g.lineTo(0,-130);g.stroke();for(let i=-3;i<=3;i++)box(g,'#a3273f',i*28-12,-112,24,60,4,5)};
const cape=g=>P(g,'#b8283f',()=>{g.moveTo(-90,-340);g.quadraticCurveTo(-190,-160,-170,-10);g.lineTo(170,-10);g.quadraticCurveTo(190,-160,90,-340)},9);
const ANT={robe:'#a3273f',trim:'#f3b92e',sleeve:'#e0a070',skin:'#e0a070',hair:'#3a2418',beard:null,seed:8,hatFn:curls('#3a2418'),vest:cuirass,back:cape};
const OCT={robe:'#f3ede0',trim:'#7b1e5a',sleeve:'#f3ede0',skin:'#f4c09a',hair:'#c9953c',seed:11,hatFn:g=>{curls('#c9953c')(g);laurel(g)}};
const TOGA=(i,o={})=>({robe:'#f3ede0',trim:['#7b2f6a','#a3273f','#2f5f8a'][i%3],sleeve:'#f3ede0',skin:['#efb084','#d99a6c','#f6c79c'][i%3],hair:['#3a2418','#8d8d92','#1f1410'][i%3],beard:i%3==1?'#8d8d92':null,seed:i*7+2,...o});
const GREEN={skin:'#a8c97a',nose:'#8fb060'};
// ---------- props
// war galley, origin at the waterline centre, ~820 long at k=1, faces right. o: sail, hull, crew(g), row, flag, broken, white
function galley(g,x,y,k,t,o={}){at(g,x,y,o.flip?-k:k,o.r||0,()=>{const hull=o.hull||'#7a4526',sl=o.sail||'#f1e2c0';
 g.save();if(o.broken)g.rotate(-.18);
 if(!o.nosail){g.strokeStyle=INK;g.lineWidth=22;g.lineCap='round';g.beginPath();g.moveTo(0,-80);g.lineTo(0,-560);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=10;g.stroke()}
 if(!o.nosail){const bl=16+8*S(t*2+(o.seed||0));g.strokeStyle=INK;g.lineWidth=18;g.beginPath();g.moveTo(-230,-540);g.lineTo(230,-540);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=8;g.stroke();
  P(g,o.white?'#fff':sl,()=>{g.moveTo(-220,-534);g.lineTo(220,-534);g.quadraticCurveTo(230+bl,-400,210,-250);g.quadraticCurveTo(0,-230+bl,-210,-250);g.quadraticCurveTo(-230+bl,-400,-220,-534)},9);
  if(o.stripe&&!o.white){g.save();g.beginPath();g.rect(-240,-534,480,300);g.clip();g.fillStyle=o.stripe;for(const xx of[-150,-30,90])g.fillRect(xx,-540,60,320);g.restore();g.strokeStyle=INK;g.lineWidth=9;g.beginPath();g.moveTo(-220,-534);g.lineTo(220,-534);g.quadraticCurveTo(230+bl,-400,210,-250);g.quadraticCurveTo(0,-230+bl,-210,-250);g.quadraticCurveTo(-230+bl,-400,-220,-534);g.stroke()}
  if(o.emblem)at(g,0,-390,o.flip?-1:1,0,()=>o.emblem(g,0,0),1)}
 if(o.flag){g.strokeStyle=INK;g.lineWidth=10;g.beginPath();g.moveTo(0,-560);g.lineTo(0,-660);g.stroke();P(g,o.flag,()=>{g.moveTo(0,-660);g.quadraticCurveTo(60,-650+S(t*6)*10,120,-660);g.lineTo(120,-600);g.quadraticCurveTo(60,-610+S(t*6+1)*10,0,-600)},7)}
 g.restore();
 if(o.crew)o.crew(g);
 // oars
 const n=9;for(let i=0;i<n;i++){const ox=-300+i*68,ph=o.row?S(t*o.row+i*.15):0;g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(ox,-50);g.lineTo(ox-40-ph*40,90+Math.abs(ph)*0);g.stroke();g.strokeStyle='#d9b27a';g.lineWidth=5;g.stroke()}
 P(g,hull,()=>{g.moveTo(-360,-100);g.quadraticCurveTo(-420,-150,-400,-230);g.quadraticCurveTo(-380,-250,-370,-220);g.quadraticCurveTo(-380,-150,-320,-110);g.lineTo(300,-110);g.lineTo(340,-70);g.lineTo(420,-20);g.lineTo(330,10);g.quadraticCurveTo(300,40,240,44);g.lineTo(-300,44);g.quadraticCurveTo(-350,20,-360,-100)},10);
 box(g,o.band||'#e0b050',-330,-112,640,22,6,6);for(let i=0;i<n;i++)E(g,'#3a2010',-300+i*68,-50,12,10,4);
 P(g,'#b8893c',()=>{g.moveTo(330,-30);g.lineTo(440,-14);g.lineTo(330,4)},7);E(g,'#fff',276,-64,20,14,6);E(g,INK,282,-64,8,8,0);
 if(o.broken){g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(-60,-110);g.lineTo(-40,-50);g.lineTo(-80,0);g.moveTo(120,-110);g.lineTo(100,-40);g.stroke()}},k)}
const eagle=(g,x,y)=>at(g,x,y,1,0,()=>{E(g,'#a3273f',0,0,70,70,7);text(g,'SPQR',0,4,38,{c:'#FFD93D',st:8,sk:INK})});
const ankh=(g,x,y)=>at(g,x,y,1,0,()=>{E(g,'#f3c13a',0,-20,56,56,7);P(g,'#d8304c',()=>{g.moveTo(-40,10);g.quadraticCurveTo(0,-70,40,10);g.quadraticCurveTo(0,-10,-40,10)},5)});
function sea(g,t,y=1050,alt=0,sp=1){g.fillStyle=alt?grad(g,y,1900,'#3b4fb8','#22237a'):grad(g,y,1900,'#2f8fc0','#175c8e');g.fillRect(-900,y,2900,1500);for(let r=0;r<6;r++){g.strokeStyle='rgba(255,255,255,.45)';g.lineWidth=7;g.beginPath();for(let x=-900;x<2000;x+=40)g.lineTo(x-((t*120*sp*(1+r*.2))%80),y+30+r*r*34+S(x*.02+t*3+r)*8);g.stroke()}}
function sky(g,t,o={}){g.fillStyle=grad(g,-300,1100,'#5fb3e3','#b9e2f0','#ffe3a8');g.fillRect(-900,-600,2900,1800);E(g,'#fff6c8',o.sx??820,o.sy??330,80,80,0);glow(g,o.sx??820,o.sy??330,400,'rgba(255,235,160,.55)');K.clouds(g,t,5,o.cy??120)}
function altSky(g,t){g.fillStyle=grad(g,-300,1100,'#2a0f5c','#8d3fd1','#ffb36b');g.fillRect(-900,-600,2900,1800);T.stars(g,t,40,500);E(g,'#ffe0a8',820,330,80,80,0);glow(g,820,330,420,'rgba(255,170,120,.55)')}
function hills(g,y,c='#c9a86a',c2='#a8884e'){P(g,c2,()=>{g.moveTo(-900,y);g.quadraticCurveTo(-300,y-220,200,y-40);g.quadraticCurveTo(600,y-260,1100,y-60);g.quadraticCurveTo(1500,y-180,2000,y);g.lineTo(2000,y+60);g.lineTo(-900,y+60)},8);P(g,c,()=>{g.moveTo(-900,y+10);g.quadraticCurveTo(0,y-110,500,y+10);g.lineTo(-900,y+60)},0)}
function boat(g,x,y,k,t,row=8){at(g,x,y,k,0,()=>{for(const q of[-1,1]){const ph=S(t*row);g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(q*30,-70);g.lineTo(q*(150+ph*30),40);g.stroke();g.strokeStyle='#d9b27a';g.lineWidth=5;g.stroke()}P(g,'#9a6a3a',()=>{g.moveTo(-170,-60);g.lineTo(170,-60);g.quadraticCurveTo(150,20,100,30);g.lineTo(-110,30);g.quadraticCurveTo(-160,10,-170,-60)},9);box(g,'#e0b050',-170,-70,340,16,6,5)})}
function splash(g,x,y,t,n=6){for(let i=0;i<n;i++){const a=(t*1.8+i/n)%1;g.globalAlpha=1-a;E(g,'#eaf6ff',x+(i%2?1:-1)*(20+a*80),y-a*60+a*a*50,10+a*14,8+a*10,0);g.globalAlpha=1}}
function smoke(g,x,y,t,s=1){for(let i=0;i<5;i++){const a=(t*.5+i/5)%1;g.globalAlpha=(1-a)*.7;E(g,'#5a5060',x+S(i*2+t)*20*s+a*60*s,y-a*300*s,(30+a*60)*s,(26+a*50)*s,0);g.globalAlpha=1}}
function pin(g,x,y,p){if(p<=0)return;at(g,x,y-60*(1-out(p)),1,0,()=>{P(g,'#d8304c',()=>{g.moveTo(0,0);g.quadraticCurveTo(-46,-60,-40,-90);g.arc(0,-90,40,Math.PI,0);g.quadraticCurveTo(46,-60,0,0)},8);E(g,'#fff',0,-92,15,15,5)})}
// parchment map of the Mediterranean, centre origin ~880x700. q = dotted route to Egypt
function map(g,x,y,k,t,o={}){at(g,x,y,k,o.r||0,()=>{P(g,'#f1e2bb',()=>g.roundRect(-440,-350,880,700,16),10);g.save();g.beginPath();g.rect(-436,-346,872,692);g.clip();g.fillStyle='#8fc7dc';g.fillRect(-440,-350,880,700);
 const land='#e2c98f';P(g,land,()=>{g.moveTo(-440,-350);g.lineTo(440,-350);g.lineTo(440,-170);g.quadraticCurveTo(300,-150,260,-60);g.lineTo(200,-120);g.quadraticCurveTo(150,-20,120,10);g.quadraticCurveTo(90,-60,40,-80);g.quadraticCurveTo(-20,-200,-140,-150);g.quadraticCurveTo(-220,-60,-260,60);g.quadraticCurveTo(-300,-40,-330,-130);g.quadraticCurveTo(-380,-200,-440,-200)},7);
 P(g,o.egypt?o.egypt:land,()=>{g.moveTo(-440,350);g.lineTo(-440,230);g.quadraticCurveTo(-100,200,120,240);g.quadraticCurveTo(250,230,330,250);g.lineTo(440,180);g.lineTo(440,350)},7);
 g.strokeStyle='#4aa3c9';g.lineWidth=10;g.beginPath();g.moveTo(230,350);g.quadraticCurveTo(200,300,230,246);g.stroke();
 E(g,land,180,150,60,22,6);E(g,land,-20,100,34,16,6);
 if(o.q>0){g.strokeStyle='#a3273f';g.lineWidth=10;g.setLineDash([4,24]);g.lineCap='round';g.beginPath();const N=40;for(let i=0;i<=N*o.q;i++){const u=i/N;g.lineTo(lerp(-140,200,u)+S(u*Math.PI)*80,lerp(-40,220,u))}g.stroke();g.setLineDash([])}
 text(g,'GREECE',-40,-250,44,{c:'#7a5a2a',st:0});text(g,'EGYPT',10,300,44,{c:o.egypt?'#fff':'#7a5a2a',st:0});g.restore();
 pin(g,-150,-46,o.pin??1);if((o.pin??1)>.5)text(g,'ACTIUM',-150,20,40,{c:INK,st:10,sk:'#fff8e6'})})}
function pyramid(g,x,y,k,o={}){at(g,x,y,k,0,()=>{P(g,'#e8c06a',()=>{g.moveTo(-300,0);g.lineTo(0,-330);g.lineTo(300,0)},10);P(g,'#c9983c',()=>{g.moveTo(0,-330);g.lineTo(300,0);g.lineTo(60,0)},0);g.strokeStyle=INK;g.lineWidth=10;g.beginPath();g.moveTo(-300,0);g.lineTo(0,-330);g.lineTo(300,0);g.lineTo(-300,0);g.stroke();g.strokeStyle='rgba(120,80,20,.35)';g.lineWidth=5;for(let i=1;i<6;i++){const yy=-i*55,hw=300*(1-i/6);g.beginPath();g.moveTo(-hw,yy);g.lineTo(hw,yy);g.stroke()}
 if(o.laurel!==0)at(g,0,-340,.55,0,laurel);if(o.label)text(g,o.label,0,-80,o.lz||56,{c:'#fff',st:12,sk:INK})})}
function pharos(g,x,y,k,t){at(g,x,y,k,0,()=>{box(g,'#efe3c8',-110,-380,220,380,6,9);box(g,'#e3d5b4',-80,-620,160,240,6,9);box(g,'#efe3c8',-50,-760,100,140,6,9);box(g,'#e0b050',-70,-790,140,30,6,7);for(let i=0;i<3;i++)box(g,'#3e4a5a',-20,-330+i*100,40,60,20,6)});flame(g,x,y-790*k,k*1.3,t,2)}
function temple(g,x,y,k,c='#efe3c8'){at(g,x,y,k,0,()=>{P(g,c,()=>{g.moveTo(-330,-560);g.lineTo(0,-700);g.lineTo(330,-560)},10);box(g,c,-330,-560,660,50,0,9);for(let i=0;i<5;i++)T.column(g,-260+i*130,-505,-40,64,c,'#cdbb98');box(g,c,-360,-40,720,40,0,9)})}
function palm(g,x,y,k,t){at(g,x,y,k,S(t*1.5+x)*.03,()=>{g.strokeStyle=INK;g.lineWidth=34;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(20,-160,0,-320);g.stroke();g.strokeStyle='#9a6a3a';g.lineWidth=20;g.stroke();for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.55;P(g,i%2?'#4f9a3a':'#6ab84f',()=>{g.moveTo(0,-320);g.quadraticCurveTo(Math.cos(a)*120,-320+S(a)*120-40,Math.cos(a)*200,-320+S(a)*140+60);g.quadraticCurveTo(Math.cos(a)*100,-320+S(a)*60,0,-320)},6)}})}
function phone(g){box(g,'#22222a',-26,-48,52,96,10,6);box(g,'#7fd3ff',-18,-38,36,70,4,0)}
function scroll(g,x,y,k,r=0,c='#f1e2bb'){at(g,x,y,k,r,()=>{box(g,c,-70,-24,140,48,6,6);for(const q of[-1,1])E(g,'#c9a46a',q*72,0,16,30,6)})}
function bucket(g){P(g,'#8a8f9a',()=>{g.moveTo(-40,-40);g.lineTo(40,-40);g.lineTo(30,30);g.lineTo(-30,30)},6);g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.arc(0,-40,40,Math.PI,0);g.stroke()}
// ---------- shots
const sh=[
// hook: the fleets clash, then Cleopatra's purple sail slips away
[0,(g,lt,du,t)=>cam(g,540,845,1.12-.06*prog(lt,0,du),0,()=>{sky(g,t,{sx:880,sy:300});hills(g,980);sea(g,t,1000);
 for(let i=0;i<3;i++)galley(g,-80+i*420,1040+(i%2)*40,.55,t+i,{sail:'#c23a3a',row:5,flip:1,seed:i,emblem:(g,x,y)=>eagle(g,x,y)});smoke(g,200,980,t,1.2);smoke(g,760,1000,t+.5,1);
 galley(g,lerp(580,660,prog(lt,0,du)),1290+S(t*2)*8,1.05,t,{sail:'#7b2fb0',stripe:'#f3c13a',row:7,band:'#f3c13a',emblem:ankh,crew:g=>char(g,-150,-110,.6,{...CLEO,look:[.6,-.2],smile:1,hl:[-120,-130],hr2:[150,-470-Math.abs(S(t*8))*40],armsFront:1},t)});splash(g,200,1330,t)})],
[w('hook','sailed'),(g,lt,du,t)=>cam(g,540,900,1.3,0,()=>{sky(g,t,{sx:200});sea(g,t,1150,0,2);galley(g,200,1520,1.6,t,{sail:'#c23a3a',emblem:eagle,row:0,nosail:1,crew:g=>char(g,60,-110,.5,{...ANT,look:[.9,-.2],eye:1.35,brow:1,mouth:.7,hl:[-160,-470],hr2:[170,-480]},t)});
 const x=lerp(640,820,prog(lt,0,du));galley(g,x,1230+S(t*2)*8,.55,t,{sail:'#7b2fb0',stripe:'#f3c13a',row:9,band:'#f3c13a',emblem:ankh});splash(g,x-220,1250,t);
 at(g,x-30,780,back(prog(lt,.25,.6)),.06,()=>{box(g,'#fff',-120,-50,240,100,20,8);text(g,'BYE!',0,4,64,{c:'#7b2fb0',st:0})})})],
// 31 BC, Actium
[s('year'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1500,'#b57a44','#e0b27a');g.fillRect(-600,-600,2400,3200);map(g,540,880,1.08,t,{pin:prog(lt,.5,.9),r:-.02});for(let i=0;i<5;i++)at(g,380-i*40+S(t*2+i)*4,760+(i%2)*40,.09,0,()=>galley(g,0,0,1,t,{sail:i<2?'#7b2fb0':'#c23a3a',nosail:0}))});R.year(g,'31 BC',prog(lt,0,.35),false)}],
// the two sides
[s('sides'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{sky(g,t);sea(g,t,1020);g.fillStyle='rgba(123,47,176,.18)';g.fillRect(-600,-600,1140,2400);g.fillStyle='rgba(194,58,58,.18)';g.fillRect(540,-600,1200,2400);
 const a=out(prog(lt,0,.4)),b=out(prog(t,w('sides','Octavian')-.2,w('sides','Octavian')+.2));char(g,lerp(-200,170,a),1360,.9,{...CLEO,look:[.6,0],smile:.6,brow:-.2,hl:[-120,-200],hr2:[110,-380],armsFront:1},t);char(g,lerp(-100,420,a),1380,.92,{...ANT,look:[.6,0],smile:1,hl:[-120,-160],hr2:[140,-470],pointR:0},t);
 char(g,lerp(1300,860,b),1370,.95,{...OCT,flip:1,look:[.6,0],smile:.5,brow:-.5,eye:.75,hl:[-120,-200],hr2:[120,-200]},t);
 const v=back(prog(lt,.5,.8));if(v>0)at(g,620,600,v,-.08,()=>text(g,'VS',0,0,160,{c:'#FFD93D',st:28}))})],
[w('sides','Hundreds'),(g,lt,du,t)=>cam(g,540,845,1.15-.1*prog(lt,0,du),0,()=>{sky(g,t,{sx:540,sy:280});sea(g,t,880);for(let r=0;r<2;r++)for(let i=0;i<5;i++){const k=.22+r*.12,x=-100+i*300+(r%2)*150,y=930+r*150;galley(g,x+S(t+i)*10,y,k,t,{sail:'#c23a3a',emblem:eagle,row:4,flip:1,seed:i})}
 for(let i=0;i<4;i++)galley(g,-60+i*380,1300,.5,t,{sail:'#7b2fb0',stripe:'#f3c13a',band:'#f3c13a',row:4,emblem:ankh,seed:i})})],
// Cleopatra's sixty ships break through
[s('gap'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{sky(g,t);sea(g,t,900);for(const[x,y,k,f]of[[60,1000,.36,0],[1020,1000,.36,1],[150,1180,.5,0],[930,1180,.5,1]])galley(g,x,y,k,t,{sail:'#c23a3a',emblem:eagle,row:0,flip:f,seed:x});
 for(let i=0;i<4;i++){const q=clamp(prog(lt,0,du+.3)*1.3-i*.2);if(q<=0)continue;const k=lerp(.62,.2,q);galley(g,540+(i%2?130:-130)*(1-q),lerp(1420,930,ease(q)),k,t,{sail:'#7b2fb0',stripe:'#f3c13a',band:'#f3c13a',row:9,emblem:ankh,seed:i})}
 const c=Math.round(lerp(0,60,prog(lt,.1,1.2)));at(g,540,380,1,0,()=>{text(g,String(c),0,0,150,{c:'#FFD93D',st:28});text(g,'SHIPS',0,100,60,{st:14})})})],
[w('gap','headed'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1100,'#f7a35c','#ffd59a','#ffe9c0');g.fillRect(-600,-600,2400,1800);E(g,'#fff0b0',540,880,140,140,0);glow(g,540,880,500,'rgba(255,200,120,.6)');sea(g,t,900);
 const p=prog(lt,0,du);galley(g,lerp(560,620,p),lerp(1300,1060,p),lerp(1,.5,p),t,{sail:'#7b2fb0',stripe:'#f3c13a',band:'#f3c13a',row:6,emblem:ankh,crew:g=>char(g,-140,-110,.55,{...CLEO,flip:1,look:[-.2,-.2],smile:1,eye:.6,hl:[-140,-200],hr2:[120,-200]},t)});
 at(g,130,1380,.8,S(t*2)*.05,()=>{g.strokeStyle=INK;g.lineWidth=16;g.beginPath();g.moveTo(0,0);g.lineTo(0,-300);g.stroke();P(g,'#f4efe2',()=>{g.moveTo(-20,-300);g.lineTo(200,-300);g.lineTo(250,-250);g.lineTo(200,-200);g.lineTo(-20,-200)},8);text(g,'EGYPT',100,-248,50,{c:INK,st:0});E(g,'#c9a46a',0,0,60,20,6)})})],
// Antony jumps ship
[s('follow'),(g,lt,du,t)=>cam(g,540,845,1,.01*S(t*4),()=>{sky(g,t);sea(g,t,1050);const j=prog(lt,.2,1.1);galley(g,760,1250,1.05,t,{sail:'#c23a3a',emblem:eagle,row:0,crew:g=>{for(let i=0;i<3;i++)char(g,-260+i*120,-110,.42,{...TOGA(i),robe:'#a3273f',sleeve:'#e0a070',vest:cuirass,look:[-.8,.3],eye:1.3,brow:1,mouth:.5,hl:[-140,-440],hr2:[140,-440]},t)}});
 boat(g,270+prog(lt,1.1,du)*-80,1300,1,t,lt>1.1?10:0);const ax=lerp(560,270,ease(j))+prog(lt,1.1,du)*-80,ay=lerp(1040,1250,j)-S(j*Math.PI)*280;char(g,ax,ay,.55,{...ANT,flip:1,look:[-.8,0],eye:1.2,brow:.6,sweat:1,hl:[-180,-470],hr2:[180,-470],lean:-.2*(1-j)},t);if(lt>1.1)splash(g,320,1330,t)})],
// fleet surrenders, Egypt becomes Roman, Octavian crowned
[s('lost'),(g,lt,du,t)=>cam(g,540,845,1.05,0,()=>{sky(g,t,{sx:200});g.fillStyle='rgba(60,60,80,.25)';g.fillRect(-600,-600,2400,2400);sea(g,t,960);for(let i=0;i<4;i++){const k=.34+(i%2)*.14;galley(g,170+i*250,1060+(i%2)*200,k,t,{sail:'#7b2fb0',white:prog(lt,.15+i*.12,.3+i*.12)>.5,band:'#f3c13a',nosail:0,seed:i})}
 const f=back(prog(lt,.3,.7));if(f>0)at(g,540,520,f,-.05,()=>{box(g,'#fff',-220,-70,440,140,20,9);text(g,'WE GIVE UP',0,4,62,{c:INK,st:0})})})],
[w('lost','Egypt'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1500,'#b57a44','#e0b27a');g.fillRect(-600,-600,2400,3200);const p=prog(lt,0,.5);map(g,540,880,1.08,t,{pin:0,egypt:p>.5?'#c23a3a':null});if(p>.5)at(g,800,1080,back(prog(lt,.25,.6)),.1,()=>{box(g,'#fff',-150,-50,300,100,14,8);text(g,'SPQR',0,4,60,{c:'#c23a3a',st:0})})})}],
[w('lost','Octavian'),(g,lt,du,t)=>cam(g,540,860,1.15,0,()=>{g.fillStyle=grad(g,-300,1300,'#7a2a3a','#c9683f');g.fillRect(-600,-600,2400,2400);K.rays(g,'rgba(255,220,120,.2)',540,650,t,24);T.throne(g,540,1330,.95);
 char(g,540,1340,1,{...OCT,sit:1,smile:1,eye:.7,brow:-.6,hl:[-150,-220],hr2:[150,-320],heldR:g=>{}},t);const p=back(prog(lt,.3,.7));if(p>0)at(g,540,430,p,0,()=>{box(g,'#f3c13a',-310,-60,620,120,20,9);text(g,'EMPEROR',0,4,80,{c:INK,st:0})})})],
// REROLL
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// Cleopatra turns the ships around
[s('turn'),(g,lt,du,t)=>{cam(g,540,880,1.2,0,()=>{altSky(g,t);sea(g,t,1150,1);galley(g,540,1560,1.7,t,{sail:'#7b2fb0',stripe:'#f3c13a',band:'#f3c13a',row:0,nosail:1,crew:g=>char(g,0,-110,.62,{...CLEO,mouth:talk('turn',t),brow:-.8,eye:1,look:[.3,0],hl:[-140,-200],hr2:[170,-480],pointR:1,lean:.04},t)})});
 const p=prog(t,w('turn','winning')-.3,w('turn','winning')+.2);if(p>0)at(g,780,420,back(p),.08,()=>{box(g,'#ffd93d',-200,-60,400,120,20,9);text(g,'U-TURN',0,4,72,{c:INK,st:0})});R.glitch(g,lt,1);R.chip(g,t)}],
// Octavian flees
[s('flee'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altSky(g,t);sea(g,t,950,1,2);for(const[x,y,k]of[[160,1020,.4],[900,1060,.45]]){galley(g,x,y,k,t,{sail:'#c23a3a',broken:1,emblem:eagle,seed:x});smoke(g,x,y-200*k*2,t+x,.9)}
 for(let i=0;i<3;i++)galley(g,-160+i*240+lt*60,1400,.42,t,{sail:'#7b2fb0',stripe:'#f3c13a',band:'#f3c13a',row:6,emblem:ankh,seed:i});
 const bx=lerp(560,980,ease(prog(t,w('flee','flees')-.2,e('flee')+.6)));boat(g,bx,1240,1.1,t,14);char(g,bx,1190,.66,{...OCT,flip:1,eye:1.35,brow:1,mouth:.8,sweat:1,hl:[-180,-300+S(t*14)*40],hr2:[180,-300-S(t*14)*40]},t);splash(g,bx-150,1220,t)});R.glitch(g,lt,2);R.chip(g,t)}],
// new capital: Alexandria
[s('capital'),(g,lt,du,t)=>{cam(g,540,845,1.08-.06*prog(lt,0,du),0,()=>{altSky(g,t);sea(g,t,1120,1);pharos(g,860,1120,.9,t);pyramid(g,160,1130,.75,{laurel:0});temple(g,440,1130,.62,'#efe3c8');for(const x of[40,640])palm(g,x,1190,.75,t);P(g,'#e6c78f',()=>g.rect(-600,1170,2400,900),9);char(g,330,1400,.62,{...CLEO,hatFn:cleoHair(1),smile:1,eye:.8,hl:[-120,-200],hr2:[150,-470],armsFront:1},t);char(g,600,1410,.62,{...ANT,hatFn:g=>{curls('#3a2418')(g);laurel(g)},smile:1,hl:[-150,-470],hr2:[120,-200],armsFront:1},t);
 const b=back(prog(lt,.5,.9));if(b>0)at(g,420,560,b,0,()=>{g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(-250,-60);g.lineTo(250,-60);g.stroke();P(g,'#a3273f',()=>{g.moveTo(-230,-60);g.lineTo(230,-60);g.lineTo(230,60);g.lineTo(0,90);g.lineTo(-230,60)},8);text(g,'NEW CAPITAL',0,8,52,{c:'#FFD93D',st:0})})});R.year(g,'30 BC',prog(lt,0,.3));R.glitch(g,lt,3);R.chip(g,t)}],
// senators commute by sea
[s('commute'),(g,lt,du,t)=>{cam(g,540,845,1,S(t*1.6)*.03,()=>{altSky(g,t);sea(g,t,1100,1,1.5);galley(g,560,1330+S(t*1.6)*20,1.1,t,{sail:'#f3ede0',emblem:eagle,row:5,r:S(t*1.6)*.04,crew:g=>{for(let i=0;i<4;i++)char(g,-290+i*170,-110,.48,{...TOGA(i),...(i%2?GREEN:{}),eye:i%2?.5:1.1,mouth:i%2?.3:0,brow:.3,hl:[-140,-200],hr2:[140,-200],tilt:S(t*1.6+i)*.1},t)}});
 at(g,540,420,1,S(t*2)*.03,()=>{box(g,'#f4efe2',-300,-70,600,140,12,9);text(g,'ROME → EGYPT',0,-18,56,{c:INK,st:0});text(g,'EVERY VOTE',0,40,40,{c:'#a3273f',st:0})})});R.glitch(g,lt,4);R.chip(g,t)}],
[s('sea'),(g,lt,du,t)=>{cam(g,540,880,1.25,S(t*1.6)*.04,()=>{altSky(g,t);sea(g,t,1250,1,1.5);box(g,'#7a4526',-100,1300,1300,300,0,10);box(g,'#e0b050',-100,1290,1300,26,6,6);char(g,520,1420,1.05,{...TOGA(1),...GREEN,beard:null,hair:'#9a9aa0',mouth:talk('sea',t),eye:1.2,brow:-1,sweat:1,hl:[-170,-470-Math.abs(S(t*8))*40],hr2:[120,-180],heldR:g=>at(g,0,20,1.2,0,()=>bucket(g)),armsFront:1},t)});R.glitch(g,lt,5);R.chip(g,t)}],
// pyramids for emperors
[s('tombs'),(g,lt,du,t)=>{const px=lerp(0,900,ease(prog(t,w('tombs','Each')-.3,e('tombs')+.3)));cam(g,540+px,845,1,0,()=>{altSky(g,t);P(g,'#e6c78f',()=>g.rect(-900,1200,3600,900),9);for(const[i,x,k]of[[0,260,.45],[1,640,.75],[2,1080,1.1],[3,1560,1.7]])pyramid(g,x,1220,k,{label:['I','II','III','IV'][i],lz:60/k});
 for(let i=0;i<3;i++)char(g,20+i*100+px,1370,.4,{...TOGA(i),smile:1,look:[.8,-.5],hl:[-140,-200],hr2:[140,-470],pointR:1},t)});R.glitch(g,lt,6);R.chip(g,t)}],
// the library never burns
[s('library'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altSky(g,t);g.fillStyle=grad(g,-300,1200,'#4a2a6a','#3a2050');g.fillRect(-600,-600,2400,2400);for(let i=0;i<3;i++)T.column(g,60+i*480,-100,1180,60,'#7a5a9a','#5a3a7a');for(let r=0;r<4;r++){box(g,'#6b4226',-40,420+r*180,1160,22,4,7);for(let i=0;i<10;i++)scroll(g,40+i*112,400+r*180,.6,S(i*3+r)*.2,['#f1e2bb','#e8d39c'][i%2])}
 T.floor(g,1180,'#8a6a9a','#6a4a7a');box(g,'#8a5a2b',160,1000,760,200,10,10);box(g,'#a06a3a',140,980,800,40,10,8);scroll(g,700,960,.9,0);
 char(g,380,1010,.75,{robe:'#2f5f8a',trim:'#f3b92e',sleeve:'#2f5f8a',skin:'#c98a5c',hair:'#d8d4cc',seed:3,brow:-.6,eye:.7,hl:[-140,-200],hr2:[180,-400+Math.abs(S(t*7))*-60],heldR:g=>box(g,'#c23a3a',-20,-40,40,60,6,6)},t);
 const p=back(prog(t,w('library','charging')-.2,w('library','charging')+.2));if(p>0)at(g,600,430,p,-.07,()=>{box(g,'#fff',-300,-90,600,180,14,9);text(g,'LATE FEE',0,-30,62,{c:'#c23a3a',st:0});text(g,'412 YEARS OVERDUE',0,40,40,{c:INK,st:0})})});R.glitch(g,lt,7);R.chip(g,t)}],
// today: selfies at the pyramid
[s('today'),(g,lt,du,t)=>{cam(g,540,845,1.04-.04*prog(lt,0,du),0,()=>{altSky(g,t);P(g,'#e6c78f',()=>g.rect(-600,1150,2400,900),9);pyramid(g,540,1160,1.55,{});at(g,540,470,1,S(t*2)*.02,()=>{box(g,'#f4efe2',-330,-80,660,160,14,9);text(g,'PYRAMID OF',0,-28,44,{c:INK,st:0});text(g,'ANTONY XL',0,34,64,{c:'#a3273f',st:0})});palm(g,60,1200,.8,t);
 const TOUR=[{robe:'#ff8a3a',sleeve:'#ff8a3a',skin:'#f6c79c',hair:'#c98a3c'},{robe:'#2fb0a0',sleeve:'#2fb0a0',skin:'#8a5a3c',hair:'#1f1410'},{robe:'#e84a7a',sleeve:'#e84a7a',skin:'#e9a77c',hair:'#5a3a2a'}];
 for(let i=0;i<3;i++){const x=220+i*300;char(g,x,1420,.64,{...TOUR[i],trim:'#fff',seed:i*5,smile:1,eye:.8,tilt:-.1,look:[.5,-.3],hl:[-120,-200],hr2:[150,-560],heldR:phone,armsFront:1,hatFn:i==1?K.cap('#f3c13a','#fff'):null},t)}
 const f=(t*1.3)%1;if(f<.12){g.fillStyle=`rgba(255,255,255,${.5*(1-f/.12)})`;g.fillRect(-600,-600,2400,2400)}});R.glitch(g,lt,8);R.chip(g,t)}],
// back in our timeline
[s('end'),(g,lt,du,t)=>{cam(g,540,845,1.08-.06*prog(lt,0,du),0,()=>{g.fillStyle=grad(g,-300,1100,'#f7a35c','#ffd59a','#ffe9c0');g.fillRect(-600,-600,2400,1800);E(g,'#fff0b0',540,900,150,150,0);glow(g,540,900,520,'rgba(255,200,120,.6)');sea(g,t,920);
 const p=prog(lt,0,du);galley(g,lerp(560,700,p),lerp(1050,980,p),lerp(.42,.28,p),t,{sail:'#7b2fb0',stripe:'#f3c13a',band:'#f3c13a',row:6,emblem:ankh});boat(g,lerp(300,520,p),1330,.9,t,12);char(g,lerp(300,520,p),1290,.5,{...ANT,eye:.8,brow:.8,sweat:1,hl:[-180,-300+S(t*12)*40],hr2:[180,-300-S(t*12)*40]},t);
 const b=back(prog(t,w('end','History')-.2,w('end','History')+.2));if(b>0)at(g,540,430,b,0,()=>{box(g,'#2a8a4a',-220,-70,440,140,14,9);text(g,'EXIT',0,6,96,{c:'#fff',st:0})})});R.chip(g,t,false)}],
];
K.run(sh,{head:['CLEOPATRA','LEFT EARLY',104,R.CY],until:'year',events:[[0,'whoosh',.5],[w('hook','sailed'),'splash',.5],[s('year'),'pop',.5],[s('sides'),'whoosh',.4],[s('sides')+.6,'slam',.4],[w('sides','Hundreds'),'rumble',.5],[s('gap'),'whoosh',.5],[w('gap','headed'),'whoosh',.4],[s('follow')+1.1,'splash',.6],[s('lost')+.3,'pop',.4],[w('lost','Egypt'),'pop',.5],[w('lost','Octavian')+.3,'choir',.4],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('turn'),'whoosh',.4],[s('flee'),'whoosh',.4],[s('flee')+.2,'boom',.3],[s('capital'),'whoosh',.4],[s('commute'),'creak',.4],[s('sea')+.1,'splash',.3],[s('tombs'),'whoosh',.4],[s('library'),'whoosh',.4],[w('library','charging'),'gavel',.4],[s('today'),'whoosh',.4],[s('end'),'rewind',.4],[e('end')-.2,'ding',.4]]});
