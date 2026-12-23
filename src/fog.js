const L=require('./lib'),T=require('./toon'),K=require('./kit')('fog'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,shade,at,cam,char,grad,glow,puff,rng}=T,{s,e,w,talk,rays}=K;
// ---------- cast
const tricorn=(c='#1d1a22',b='#e9c77a')=>g=>{P(g,c,()=>{g.moveTo(-150,-56);g.quadraticCurveTo(-140,-150,-70,-176);g.quadraticCurveTo(0,-138,70,-176);g.quadraticCurveTo(140,-150,150,-56);g.quadraticCurveTo(0,-118,-150,-56)},9);g.strokeStyle=b;g.lineWidth=7;g.beginPath();g.moveTo(-142,-64);g.quadraticCurveTo(0,-122,142,-64);g.stroke();E(g,b,0,-112,12,12,4)};
const wig=g=>{for(const k of[-1,1])for(const y of[-20,24])E(g,'#f2f0ea',k*100,y,24,20,6)};
const knit=c=>g=>{P(g,c,()=>{g.moveTo(-98,-50);g.quadraticCurveTo(-96,-150,0,-152);g.quadraticCurveTo(96,-150,98,-50)},9);box(g,'#e9e2d0',-104,-70,208,36,16,7);E(g,c,0,-160,24,22,6)};
const WASH={robe:'#2b4c8c',trim:'#e9c77a',sleeve:'#2b4c8c',skin:'#f2c4a0',hair:'#f2f0ea',seed:5,hatFn:(g,t)=>{wig(g);tricorn()(g)}};
const SKN=['#f2c4a0','#d99a6c','#e9b088','#c98a5c'];
const RED=(i,o={})=>({robe:'#c8202f',trim:'#f4efe2',sleeve:'#c8202f',skin:SKN[i%4],hair:['#3a2418','#6b4a34','#1f1410'][i%3],seed:i*7+1,hatFn:tricorn('#1d1a22','#f4efe2'),...o});
const COL=(i,o={})=>({robe:['#6a5a3a','#4a5a7a','#7a4a3a'][i%3],trim:'#e8d8b8',sleeve:['#6a5a3a','#4a5a7a','#7a4a3a'][i%3],skin:SKN[(i+1)%4],hair:['#4a3020','#2a1a12','#8a5a32'][i%3],seed:i*5+2,hatFn:i%2?knit(['#b8343c','#3a6a8a'][i%4>>1]):tricorn('#2a2420','#c9b48a'),...o});
const monocle=g=>{g.strokeStyle='#f3c94a';g.lineWidth=7;g.beginPath();g.arc(38,-16,36,0,TAU);g.stroke();g.beginPath();g.moveTo(72,-6);g.quadraticCurveTo(90,60,70,120);g.stroke()};
const OFF={...RED(0),trim:'#f3c94a',skin:'#f0b08a',hair:'#d8d4cc',seed:9,hatFn:(g,t)=>{K.stache(g,'#d8d4cc');monocle(g);tricorn('#1d1a22','#f3c94a')(g)}};
// ---------- sets
function sky(g,c){g.fillStyle=grad(g,-300,1000,...c);g.fillRect(-600,-600,2400,2000)}
function manhattan(g,c='#2a3350',y=840){P(g,c,()=>{g.moveTo(-600,y);for(let i=0;i<22;i++){const x=-600+i*110,h=[40,70,30,110,50,60,160,40,70,90,30][i%11];g.lineTo(x,y-h);if(i%7==6){g.lineTo(x+30,y-h-90);g.lineTo(x+60,y-h)}g.lineTo(x+110,y-h)}g.lineTo(1700,y);g.lineTo(1700,y+20);g.lineTo(-600,y+20)},6)}
function water(g,t,c=['#2f5a86','#1e3a5f'],y=850,wv='rgba(255,255,255,.35)'){g.fillStyle=grad(g,y,1900,...c);g.fillRect(-600,y,2400,1400);g.strokeStyle=wv;g.lineWidth=7;for(let r=0;r<9;r++){g.beginPath();const yy=y+30+r*r*14;for(let x=-600;x<1700;x+=50)g.lineTo(x-((t*30*(1+r*.3))%100),yy+S(x*.015+t*2+r)*6);g.stroke()}}
function shore(g,c='#5a6a3a',y=1180,x1=1700){P(g,c,()=>{g.moveTo(-600,y+30);g.quadraticCurveTo(200,y-30,x1,y);g.lineTo(x1,2200);g.lineTo(-600,2200)},10)}
function fogLayer(g,t,a,x0=0,seed=1){if(a<=0)return;const r=rng(seed);g.save();g.globalAlpha=a;for(let i=0;i<26;i++){const x=x0+((r()*1800+t*(40+r()*50))%1900)-500,y=r()*1500+150,rx=220+r()*180;g.fillStyle=`rgba(236,238,240,${.5+r()*.3})`;g.beginPath();g.ellipse(x,y,rx,rx*.42,0,0,TAU);g.fill()}g.fillStyle='rgba(232,235,238,.62)';g.fillRect(-600,-600,2400,2600);g.restore()}
function altSky(g,t){sky(g,['#2a0f5c','#8d3fd1','#ffb36b']);T.stars(g,t,30,450)}
// rowboat: origin at waterline, ~640 wide. crew = array of char opts. ph = oar phase
function boat(g,x,y,k,t,crew=[],o={}){const rk=S(t*2+(o.seed||0))*.025;at(g,x,y+S(t*2.3+(o.seed||0))*6,k,rk,()=>{
 crew.forEach((c,i)=>{const n=crew.length,cx=n>1?lerp(-210,210,i/(n-1)):0;char(g,cx,40,.48,{noShadow:1,hl:[-130,-170],hr2:[130,-170],...c},t)});
 const ro=S(t*(o.row??3)+(o.seed||0));if(o.oars!==0)for(const q of[-1,1]){g.strokeStyle=INK;g.lineWidth=18;g.lineCap='round';g.beginPath();g.moveTo(q*120,-40);g.lineTo(q*(330+ro*30),70+ro*10);g.stroke();g.strokeStyle='#c9a06a';g.lineWidth=8;g.stroke();if(o.muffle){E(g,'#e8dcc0',q*190,-10,16,12,5)}}
 const hull=()=>{g.moveTo(-320,-40);g.lineTo(320,-40);g.quadraticCurveTo(300,50,230,70);g.lineTo(-240,70);g.quadraticCurveTo(-310,40,-320,-40)};P(g,o.c||'#8a5a32',hull,10);shade(g,hull,()=>{g.fillStyle='rgba(0,0,0,.18)';g.fillRect(-340,20,680,60);g.strokeStyle='rgba(40,20,10,.4)';g.lineWidth=5;g.beginPath();g.moveTo(-310,0);g.lineTo(310,0);g.stroke()});box(g,'#b07a42',-330,-52,660,20,8,7)})}
function telescope(g,x,y,k,r){at(g,x,y,k,r,()=>{box(g,'#7a4a22',0,-16,120,32,6,7);box(g,'#c9a03a',110,-22,90,44,6,7);E(g,'#cfe6f0',200,0,8,20,4)})}
function bubble(g,x,y,p,txt,z=64,col=INK){const b=back(p);if(p<=0)return;at(g,x,y,b,0,()=>{g.font=`${z}px PopX`;const wd=Math.max(200,g.measureText(txt).width+80);box(g,'#fff',-wd/2,-70,wd,140,40,9);P(g,'#fff',()=>{g.moveTo(-30,60);g.lineTo(-60,140);g.lineTo(20,62)},9);g.fillStyle='#fff';g.fillRect(-40,52,70,22);text(g,txt,0,4,z,{c:col,st:0})})}
function sun(g,x,y,k,t,shades){glow(g,x,y,420*k,'rgba(255,220,120,.7)');g.save();g.globalAlpha=.4;K.rays(g,'rgba(255,240,170,.5)',x,y,t,20);g.restore();at(g,x,y,k,S(t*2)*.05,()=>{E(g,'#ffd84a',0,0,140,140,10);if(shades){for(const q of[-1,1])P(g,'#1b1014',()=>g.roundRect(q*58-46,-50,92,58,20),6);g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(-14,-30);g.lineTo(14,-30);g.stroke();g.fillStyle='rgba(255,255,255,.6)';g.fillRect(-86,-42,26,10);g.fillRect(30,-42,26,10)}else for(const q of[-1,1])E(g,INK,q*44,-20,12,16,0);g.strokeStyle=INK;g.lineWidth=10;g.lineCap='round';g.beginPath();g.arc(0,20,60,.2,Math.PI-.2);g.stroke()})}
function sign(g,x,y,k,l1,l2,c='#e8d29a',r=0){at(g,x,y,k,r,()=>{box(g,'#6b4226',-12,-20,24,220,4,7);g.font='54px PopX';const wd=Math.max(g.measureText(l1).width,l2?g.measureText(l2).width:0)+70;box(g,c,-wd/2,-150,wd,l2?160:110,14,9);text(g,l1,0,l2?-110:-95,54,{c:INK,st:0});if(l2)text(g,l2,0,-46,54,{c:'#a3273f',st:0})})}
function fortWall(g){g.fillStyle=grad(g,-300,1200,'#c8ccd0','#e8eaec');g.fillRect(-600,-600,2400,2000);for(let i=-6;i<16;i++){const x=i*80;P(g,i%2?'#8a5a32':'#9a6a3a',()=>{g.moveTo(x,1120);g.lineTo(x,560);g.lineTo(x+40,500);g.lineTo(x+80,560);g.lineTo(x+80,1120)},7)}P(g,'#7a6a4a',()=>g.rect(-600,1110,2400,900),10)}
const CREW=[COL(0),COL(1),COL(2),COL(3)];
function dawnSet(g,lt,du,t,su){sky(g,['#f2a07a','#ffcf9a','#fff0c8']);sun(g,300,880-su*140,.8,t,0);manhattan(g,'#8a6a7a',880);water(g,t,['#d89a7a','#7a6a8a'],890,'rgba(255,240,220,.5)');
 shore(g,'#6a7a3a',1150);boat(g,260,1080,.6,t,[],{oars:0});
 for(let i=0;i<3;i++){const x=330+i*165;char(g,x,1380,.62,{...COL(i),look:[.7,-.1],eye:1.2,brow:.6,sweat:1,hl:[-60,-560],hr2:[60,-560],armsFront:1,heldR:g=>{at(g,-60,-40,1,0,()=>{g.strokeStyle='#5a3a1a';g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.lineTo(0,-120);g.stroke();for(let j=0;j<6;j++)E(g,['#4a7a3a','#5a8a3a'][j%2],Math.cos(j)*60,-150+S(j*2)*40,60,40,6)})}},t)}
 at(g,850,1120,.6,0,()=>{char(g,0,0,1,{...RED(1),flip:1,eye:.1,mouth:.8*Math.abs(S(lt*1.5)),hl:[-160,-470],hr2:[150,-300]},t);telescope(g,-160,-470,1.2,-2.6)})}
// ---------- shots
const shots=[
// hook: night crossing, then the fog swallows the boat
[0,(g,lt,du,t)=>{const fa=prog(t,w('hook','fog')-.7,w('hook','fog')+.2);cam(g,540,845,1.05+.05*prog(lt,0,du),0,()=>{sky(g,['#0e1630','#2a3a66','#5a5a80']);T.stars(g,t,40,600);E(g,'#fff6d8',820,330,60,60,0);glow(g,820,330,260,'rgba(255,240,200,.4)');manhattan(g,'#141a30');water(g,t,['#1e3354','#0e1a30']);
 boat(g,540,1180,1.1,t,[COL(1,{mouth:0,look:[.6,0]}),{...WASH,look:[-.5,-.2],brow:.5,sweat:1},COL(0,{look:[.5,0]})],{muffle:1});
 at(g,1080,900,1,0,()=>{P(g,'#3a2a2a',()=>{g.moveTo(-340,0);g.lineTo(200,0);g.lineTo(160,110);g.lineTo(-300,110)},9);for(const q of[-200,-40])box(g,'#3a2a2a',q,-460,22,460,2,7);for(const q of[-200,-40])P(g,'#d8d0c0',()=>g.rect(q-90,-400,200,150),7);for(let i=0;i<4;i++)E(g,INK,-280+i*100,60,14,14,0)});
 fogLayer(g,t,fa,-300,3)})}],
// trap: Washington cornered at the river, redcoats march in
[s('trap'),(g,lt,du,t)=>{const m=out(prog(lt,.1,1.4));cam(g,540,845,1,0,()=>{sky(g,['#7fb0d8','#c8dcec','#f2e6c8']);K.clouds(g,t,4,160);water(g,t,['#4a7aa8','#2f5a86'],880);manhattan(g,'#5a6a8a',880);shore(g,'#7a8a4a',1060);
 sign(g,660,1110,.65,'BROOKLYN','','#e8d29a',-.05);
 for(let i=0;i<5;i++)char(g,lerp(1500,700,m)+i*95,1340-(i%2)*40,.62,{...RED(i),flip:1,walk:m<1?10:0,look:[-.7,0],brow:1,hl:[-150,-330],hr2:[150,-330],armsFront:1,back:g=>{g.strokeStyle=INK;g.lineWidth=16;g.beginPath();g.moveTo(-160,-140);g.lineTo(-160,-700);g.stroke();g.strokeStyle='#8a5a32';g.lineWidth=8;g.stroke();P(g,'#d8dce0',()=>{g.moveTo(-168,-700);g.lineTo(-160,-790);g.lineTo(-152,-700)},5)}},t);
 char(g,430,1380,.8,{...WASH,look:[.8,0],brow:1,eye:1.2,sweat:1,hl:[-150,-200],hr2:[150,-200]},t);char(g,250,1340,.66,{...COL(1),look:[.8,-.1],eye:1.3,brow:1},t)});R.year(g,'1776',prog(lt,0,.3),false)}],
[w('trap','trapped'),(g,lt,du,t)=>{cam(g,540,860,1,.01*S(t*3),()=>{sky(g,['#7fb0d8','#c8dcec','#f2e6c8']);water(g,t,['#4a7aa8','#2f5a86'],1000);char(g,460,1700,1.6,{...WASH,look:[-.9,.3],brow:1,eye:1.35,sweat:1,mouth:.15,hl:[-170,-260],hr2:[170,-260]},t);
 const p=out(prog(lt,0,.6));for(let i=0;i<4;i++)at(g,lerp(1300,1000,p),560+i*190,1,-.1+i*.05,()=>{g.strokeStyle=INK;g.lineWidth=22;g.beginPath();g.moveTo(0,0);g.lineTo(-260,0);g.stroke();g.strokeStyle='#8a5a32';g.lineWidth=12;g.stroke();P(g,'#e8ecf0',()=>{g.moveTo(-250,-12);g.lineTo(-400,0);g.lineTo(-250,12)},6)});
 at(g,200,900,1+.1*S(t*8),0,()=>text(g,'!!',0,0,120,{c:'#ffd93d',st:20}))})}],
// boats: the silent crossing at night
[s('boats'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{sky(g,['#0e1630','#22305a','#3a4a70']);T.stars(g,t,50,600);E(g,'#fff6d8',230,300,50,50,0);manhattan(g,'#141a30',820);water(g,t,['#1e3354','#0e1a30'],830);
 const dx=lt*60;boat(g,260+dx,980,.62,t,[COL(2),COL(0),COL(3)],{muffle:1,seed:2});boat(g,860+dx*.8,1060,.7,t,[COL(1),COL(2)],{muffle:1,seed:4});
 boat(g,430+dx*1.2,1250,1,t,[COL(3,{hatFn:knit('#b8343c')}),{...COL(0),hl:[-30,-420],pointL:1,look:[0,0]},COL(1,{hatFn:knit('#3a6a8a')})],{muffle:1,seed:1});
 bubble(g,330+dx*1.2,700,prog(lt,.5,.8),'shhh!',60)})}],
[w('boats','nine'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{sky(g,['#0e1630','#22305a','#3a4a70']);T.stars(g,t,50,600);manhattan(g,'#141a30',760);water(g,t,['#1e3354','#0e1a30'],770);
 for(let i=0;i<9;i++){const r=i%3,x=((i*420+lt*260)%1800)-380;boat(g,x,900+r*190,.42+r*.12,t,[COL(i),COL(i+1),COL(i+2)],{muffle:1,seed:i})}});
 const p=ease(prog(lt,0,du-.3));text(g,Math.round(lerp(0,9000,p)).toLocaleString('en-US'),540,400,170,{c:'#ffd93d',st:30});text(g,'MEN · ONE NIGHT',540,520,58,{st:14})}],
// dawn: last troops on the shore, sentry yawns
[s('dawn'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>dawnSet(g,lt,du,t,out(prog(lt,0,du))))],
// fog rolls in and hides them; sentry stares into nothing, a boat sneaks behind him
[s('fog'),(g,lt,du,t)=>{const fa=prog(t,s('fog')+.2,w('fog','hid'));cam(g,540,845,1,0,()=>{dawnSet(g,lt+3,du,t,1);fogLayer(g,t,fa,lerp(-1400,0,ease(fa)),5)})}],
[w('fog','hid'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{sky(g,['#c8ccd0','#dfe2e4']);water(g,t,['#a8b0b8','#8a949e'],1000,'rgba(255,255,255,.4)');
 const bx=lerp(1350,-350,prog(lt,0,du+.4));g.save();g.globalAlpha=.42;boat(g,bx,960,.75,t,[COL(0,{look:[-.5,0]}),{...WASH,look:[.5,0]},COL(2)],{muffle:1,seed:3});g.restore();fogLayer(g,t,.55,0,7);
 char(g,560,1420,1.2,{...RED(2),look:[-.9,0],brow:-.6,eye:.55,hl:[-180,-520],hr2:[150,-300],armsFront:1},t);telescope(g,560-216,1420-624,1.4,Math.PI+.1)});
 bubble(g,780,420,prog(lt,.3,.6),'?',90)}],
// empty forts
[s('empty'),(g,lt,du,t)=>{cam(g,540,845,1.04-.04*prog(lt,0,du),0,()=>{fortWall(g);fogLayer(g,t,.3*(1-prog(lt,0,du)),0,9);
 at(g,780,1160,1,0,()=>{box(g,'#6b4226',-12,-420,24,420,4,7);at(g,0,-360,1,.06,()=>{box(g,'#f4efe2',-150,-80,300,160,8,8);text(g,'GONE',0,-28,52,{c:INK,st:0});text(g,'ROWING',0,30,52,{c:'#a3273f',st:0})})});
 at(g,610,1240,.8,0,()=>{P(g,'#3a3a40',()=>{g.moveTo(-80,-80);g.lineTo(80,-80);g.quadraticCurveTo(84,30,0,36);g.quadraticCurveTo(-84,30,-80,-80)},8);for(let i=0;i<3;i++){const a=(t*.8+i/3)%1;g.globalAlpha=(1-a)*.8;E(g,'#fff',-20+i*20,-120-a*160,16+a*30,14+a*24,0);g.globalAlpha=1}});
 char(g,300,1400,1,{...OFF,look:[.6,-.1],brow:1,eye:1.3,mouth:.3,hl:[-150,-240],hr2:[170,-430],pointR:1},t)})}],
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// ---------- alt timeline
[s('clear'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{sky(g,['#3a6ad8','#8ab8ff','#ffd8a0']);sun(g,780,420,1.1,t,1);manhattan(g,'#4a5a8a',900);water(g,t,['#3a7ad0','#245a9a'],910);
 const dx=lt*50;boat(g,420+dx,1200,1.25,t,[COL(1,{look:[.7,-.4],eye:1.3,sweat:1}),{...WASH,look:[.7,-.4],eye:1.3,sweat:1,brow:1},COL(0,{look:[.7,-.4],eye:1.3})],{seed:2});
 const cl=prog(lt,.3,du);at(g,lerp(240,-200,cl),330,.8,0,()=>{for(const q of[0,1,2])E(g,'#fff',q*70,q==1?-30:0,70,46,6);for(const q of[-1,1])E(g,'#fff',q*16+70,-10,10,12,4)})});
 const v=back(prog(t,w('clear','clear')-.2,w('clear','clear')+.1));if(v>0)at(g,540,560,v,-.04,()=>{box(g,'#ffd93d',-330,-60,660,120,20,9);text(g,'VISIBILITY: 100%',0,4,62,{c:INK,st:0})});R.glitch(g,lt,1);R.chip(g,t)}],
[s('caught'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{sky(g,['#3a6ad8','#8ab8ff','#ffd8a0']);water(g,t,['#3a7ad0','#245a9a'],900);boat(g,300,1040,.75,t,[COL(1,{eye:1.3,sweat:1}),{...WASH,eye:1.3,sweat:1},COL(2,{eye:1.3})],{seed:1});
 shore(g,'#6a8a3a',1180,1700);for(let i=0;i<4;i++){const x=530+i*120,y=1330+(i%2)*30;char(g,x,y,.48,{...RED(i),flip:1,look:[-.8,-.2],eye:1.1,smile:1,hl:[-150,-420],hr2:[120,-300]},t);telescope(g,x-75,y-210,.7,Math.PI+.25+.05*S(t*3+i))}});R.glitch(g,lt,2);R.chip(g,t)}],
[w('caught','Washington'),(g,lt,du,t)=>{const up=out(prog(lt,.1,.7));cam(g,540,845,1,0,()=>{sky(g,['#3a6ad8','#8ab8ff','#ffd8a0']);water(g,t,['#3a7ad0','#245a9a'],1100);shore(g,'#6a8a3a',1240);
 char(g,240,1400,.95,{...RED(1),look:[.6,-.3],smile:1,hl:[-150,-240],hr2:[170,-560-up*30]},t);char(g,840,1400,.95,{...RED(3),flip:1,look:[.6,-.3],smile:1,hl:[-150,-240],hr2:[170,-560-up*30]},t);
 char(g,540,1330-up*90,1,{...WASH,noShadow:1,tilt:.12,eye:1.25,brow:1,sweat:1,mouth:.3,hl:[-260,-470-up*20],hr2:[260,-470-up*20]},t);
 const st=back(prog(t,w('caught','captured')-.1,w('caught','captured')+.2));if(st>0)at(g,540,420,st*1.1,-.12,()=>{g.strokeStyle='#d8303c';g.lineWidth=14;g.strokeRect(-300,-70,600,140);text(g,'CAPTURED',0,6,96,{c:'#d8303c',st:0})})});R.glitch(g,lt,3);R.chip(g,t)}],
[s('lovely'),(g,lt,du,t)=>{cam(g,540,900,1.3,0,()=>{sky(g,['#3a6ad8','#8ab8ff','#ffd8a0']);sun(g,800,560,.55,t,1);water(g,t,['#3a7ad0','#245a9a'],1050);shore(g,'#6a8a3a',1250);
 char(g,860,1360,.7,{...WASH,look:[-.6,.2],brow:-.8,eye:.7,mouth:0},t);
 char(g,420,1500,1.05,{...OFF,mouth:talk('lovely',t),smile:1,eye:.85,brow:.3,hl:[-150,-240],hr2:[130,-450],armsFront:1,heldR:g=>{at(g,10,-30,1,0,()=>{P(g,'#fff',()=>{g.moveTo(-40,-40);g.lineTo(40,-40);g.lineTo(30,20);g.lineTo(-30,20)},7);E(g,'#fff',0,30,60,12,6);g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.arc(48,-10,18,-1.4,1.4);g.stroke();for(let i=0;i<2;i++){const a=(t*.9+i/2)%1;g.globalAlpha=1-a;g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(-10+i*20,-50-a*60);g.quadraticCurveTo(10+i*20,-70-a*60,-10+i*20,-100-a*60);g.stroke();g.globalAlpha=1}})}},t)});R.glitch(g,lt,4);R.chip(g,t)}],
// 1777: the revolution fizzles like a dud firework
[s('fizzle'),(g,lt,du,t)=>{const f=prog(t,w('fizzle','fizzles')-.3,w('fizzle','fizzles')+.6);cam(g,540,845,1,0,()=>{altSky(g,t);P(g,'#4a6a3a',()=>g.rect(-600,1180,2400,900),10);
 at(g,560,1180,1,f*.5,()=>{P(g,'#c8202f',()=>g.roundRect(-70,-560*(1-f*.35),140,560*(1-f*.35),20),10);shade(g,()=>g.roundRect(-70,-560,140,560,20),()=>{g.fillStyle='#f4efe2';for(let i=0;i<4;i++)g.fillRect(-80,-500+i*130,160,40)});P(g,'#2b4c8c',()=>{const h=560*(1-f*.35);g.moveTo(-80,-h);g.lineTo(0,-h-120);g.lineTo(80,-h)},10);at(g,0,-260*(1-f*.35),1,-Math.PI/2,()=>text(g,'REVOLUTION',0,0,62,{c:'#fff',st:12,sk:INK}))});
 const h=560*(1-f*.35)+120,sp=1-f;if(sp>0){glow(g,560+f*240,1180-h,120,'rgba(255,200,80,.8)',sp);K.stars(g,560+f*240,1180-h,60*sp,t,6)}puff(g,620,1180-h+40,prog(f,.5,1),8,50,'#b8b0c0',4);
 for(let i=0;i<2;i++)char(g,[180,920][i],1400,.7,{...COL(i),look:[i?-.6:.6,-.5],eye:f>.6?.7:1.2,brow:f>.6?-.8:.6,mouth:f>.6?0:.3},t)});
 if(f>.7)at(g,540,430,back(prog(f,.7,1)),0,()=>text(g,'pfft.',0,0,110,{c:'#fff',st:22}));R.year(g,'1777',prog(lt,0,.3));R.glitch(g,lt,5);R.chip(g,t)}],
// 4th of July: just a workday
[s('july'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1200,'#4a3a6a','#7a5a8a');g.fillRect(-600,-600,2400,2000);T.floor(g,1200,'#6a4a5a','#5a3a4a');
 at(g,770,620,1,.02*S(t),()=>{box(g,'#f4efe2',-190,-230,380,420,10,9);box(g,'#c8202f',-190,-230,380,100,10,9);text(g,'JULY',0,-180,64,{c:'#fff',st:0});text(g,'4',0,-20,170,{c:INK,st:0});text(g,'Tea report due',0,120,34,{c:'#a3273f',st:0,f:'PopS'})});
 box(g,'#8a5a32',80,1050,560,40,6,9);for(const q of[110,580])box(g,'#6b4226',q,1090,30,200,4,7);
 for(let i=0;i<5;i++)box(g,'#f4efe2',110,1000-i*44,170,40,4,6);char(g,390,1290,.85,{...COL(1,{hatFn:wig}),hair:'#f2f0ea',robe:'#5a5a6a',sleeve:'#5a5a6a',eye:.45,brow:-.5,mouth:0,look:[0,.5],hl:[-150,-200],hr2:[150-20*Math.abs(S(t*6)),-260],armsFront:1},t);
 at(g,590,1048,1,0,()=>{box(g,'#6a5a5a',-26,-90,52,90,8,6);at(g,-6,-90,1,-.3,()=>{box(g,'#c8202f',-12,-150,24,150,4,6);P(g,'#2b4c8c',()=>{g.moveTo(-14,-150);g.lineTo(0,-190);g.lineTo(14,-150)},5)});at(g,12,-90,1,.2,()=>{box(g,'#e8c04a',-5,-130,10,130,2,4)})})});R.glitch(g,lt,6);R.chip(g,t)}],
// Boston gets its tea back
[s('tea'),(g,lt,du,t)=>{const up=ease(prog(lt,.1,du-.2));cam(g,540,845,1,0,()=>{altSky(g,t);manhattan(g,'#3a2a5a',900);water(g,t,['#3a5aa0','#24386a'],910);
 P(g,'#7a5a3a',()=>g.rect(-600,1260,2400,800),10);for(let i=0;i<9;i++)box(g,'#5a3a22',-40+i*140,1260,24,140,0,6);
 const cy=lerp(1260+60,860,up);at(g,860,1260,1,0,()=>{box(g,'#4a4a52',-30,-760,60,760,4,9);box(g,'#4a4a52',-500,-780,560,44,4,9);g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(-440,-740);g.lineTo(-440,cy-80-1260);g.stroke()});
 at(g,420,cy,1,S(t*2)*.05,()=>{box(g,'#a8743c',-110,-80,220,160,10,9);text(g,'TEA',0,4,70,{c:'#3a2010',st:0});if(up<.95)for(let i=0;i<4;i++){const a=(t*2+i/4)%1;g.fillStyle='#8fd3ff';g.beginPath();g.arc(-80+i*50,80+a*120,8,0,TAU);g.fill()}});
 at(g,540,580,1,0,()=>{box(g,'#f4efe2',-380,-60,760,120,10,9);text(g,'SORRY ABOUT THE TEA',0,4,54,{c:'#a3273f',st:0})});
 char(g,170,1450,.75,{...COL(2),look:[.6,-.4],smile:1,eye:1.1,hl:[-150,-450],hr2:[150,-450]},t);
 const fy=out(prog(lt,.4,.9))*(1-prog(lt,du-.6,du));at(g,840,1200-fy*80,1,0,()=>{E(g,'#ff9a3c',0,0,60,36,7);P(g,'#ff9a3c',()=>{g.moveTo(-50,0);g.lineTo(-100,-30);g.lineTo(-100,30)},6);E(g,'#fff',28,-8,10,11,4);g.fillStyle=INK;g.beginPath();g.arc(30,-8,5,0,TAU);g.fill()})});R.glitch(g,lt,7);R.chip(g,t)}],
// cricket for five days
[s('cricket'),(g,lt,du,t)=>{const day=1+Math.min(4,Math.floor(prog(t,s('cricket')+.5,w('cricket','five')+.1)*4.99));cam(g,540,845,1,0,()=>{altSky(g,t);
 for(let r=0;r<3;r++)for(let i=0;i<9;i++){const x=40+i*125+(r%2)*60,y=640+r*90;E(g,SKN[(i+r)%4],x,y,34,38,6);const zz=day>2&&(i+r)%2==0;for(const q of[-1,1]){if(zz){g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(x+q*12-7,y-4);g.lineTo(x+q*12+7,y-4);g.stroke()}else E(g,INK,x+q*12,y-4,4,5,0)}if(zz)text(g,'z',x+40,y-50-((t*30+i*10)%30),44,{c:'#fff',st:9})}
 P(g,'#4a2a5a',()=>g.rect(-600,860,2400,30),6);g.fillStyle=grad(g,880,1900,'#5aa84a','#3a8a3a');g.fillRect(-600,880,2400,1100);box(g,'#d8c890',420,960,240,420,0,0);
 at(g,860,420,1,0,()=>{box(g,'#1b2a1b',-170,-100,340,200,14,9);text(g,'DAY',0,-44,50,{c:'#ffd93d',st:0});text(g,String(day),0,36,96,{c:'#fff',st:0})});
 at(g,540,1000,.9,0,()=>{for(const q of[-26,0,26])box(g,'#f4efe2',q-6,-130,12,130,3,5)});
 char(g,420,1360,.95,{robe:'#f4efe2',trim:'#2b4c8c',sleeve:'#f4efe2',skin:'#e9b088',seed:8,hatFn:K.cap('#2b4c8c','#2b4c8c'),eye:day>3?.4:1,mouth:0,look:[.4,0],hl:[-130,-200],hr2:[200,-320],armsFront:1,heldR:g=>{at(g,0,0,1,.5,()=>{box(g,'#e8c88a',-18,0,36,220,10,7);box(g,'#3a2a2a',-12,-80,24,90,6,6)})}},t)});R.glitch(g,lt,8);R.chip(g,t)}],
// 2026: colour with a U
[s('colour'),(g,lt,du,t)=>{const dn=ease(prog(t,w('colour','colour')-.3,w('colour','U')+.05));cam(g,540,845,1,0,()=>{altSky(g,t);
 for(let i=0;i<7;i++){const x=-80+i*180,h=[420,620,500,700,460,580,380][i];box(g,['#3a2a6a','#4a3a7a','#2a2a5a'][i%3],x,1180-h,150,h,4,8);g.fillStyle='rgba(255,220,120,.6)';for(let j=0;j<h/80-1;j++)for(const q of[25,85])g.fillRect(x+q,1180-h+30+j*80,36,40)}
 P(g,'#3a3a44',()=>g.rect(-600,1180,2400,900),10);
 at(g,540,720,1,0,()=>{box(g,'#1b1014',-420,-150,840,300,20,10);g.font='150px PopX';const word=dn>.98?'COLOUR':'COLOR';text(g,word,dn>.98?0:-20,10,150,{c:'#ff5ab0',st:14,sk:'#fff'});glow(g,0,0,400,'rgba(255,90,176,.25)')});
 if(dn<.98){const ux=164,uy=lerp(-200,700,dn);g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(540+ux,-200);g.lineTo(540+ux,uy-90);g.stroke();text(g,'U',540+ux,uy,150,{c:'#5CE1E6',st:14,sk:'#fff'})}
 at(g,880,1180,.9,0,()=>{box(g,'#c8202f',-60,-300,120,300,10,8);for(let j=0;j<3;j++)for(const q of[-1,1])box(g,'#ffd8a0',q*28-20,-260+j*70,40,50,4,4)});
 box(g,'#ffd02a',60,1240,300,110,30,8);for(const q of[110,310])E(g,INK,q,1350,34,34,0)});R.year(g,'2026',prog(lt,0,.3));R.glitch(g,lt,9);R.chip(g,t)}],
// our timeline: the fog takes a bow
[s('end'),(g,lt,du,t)=>{cam(g,540,845,1.08-.06*prog(lt,0,du),0,()=>{sky(g,['#c8a890','#e8d0b8','#f0e6d8']);manhattan(g,'#9a8a9a',900);water(g,t,['#9aa4b0','#7a8494'],910,'rgba(255,255,255,.4)');fogLayer(g,t,.35,0,11);
 boat(g,400,1220,.95,t,[COL(1,{smile:1}),{...WASH,smile:1,look:[.8,-.4],hl:[-130,-170],hr2:[160,-520]},COL(2,{smile:1})],{muffle:1});
 at(g,740,560+S(t*1.5)*14,.95,0,()=>{for(const[x,y,r]of[[-110,30,90],[0,-30,120],[110,30,90],[0,60,110]])E(g,'#f4f6f8',x,y,r*1.1,r*.8,0);g.strokeStyle='rgba(27,16,20,.35)';g.lineWidth=8;g.beginPath();g.ellipse(0,10,230,140,0,0,TAU);g.stroke();
  for(const q of[-1,1])E(g,INK,q*44,-10,12,16,0);g.strokeStyle=INK;g.lineWidth=9;g.lineCap='round';g.beginPath();g.arc(0,10,40,.3,Math.PI-.3);g.stroke();tricorn()(g);
  const m=back(prog(t,w('end','ally')-.2,w('end','ally')+.2));if(m>0)at(g,0,130,m,0,()=>{P(g,'#c8202f',()=>{g.moveTo(-30,-60);g.lineTo(30,-60);g.lineTo(18,0);g.lineTo(-18,0)},6);E(g,'#f3c94a',0,40,50,50,8);text(g,'#1',0,44,44,{c:INK,st:0})})})});R.chip(g,t,false)}],
];
K.run(shots,{head:['SAVED','BY FOG?',100,R.CY],until:'trap',events:[[0,'whoosh',.5],[w('hook','fog')-.5,'whoosh',.4],[s('trap'),'whoosh',.5],[w('trap','trapped'),'slam',.35],[s('boats'),'creak',.35],[w('boats','nine'),'whoosh',.4],[s('dawn'),'whoosh',.4],[s('fog')+.3,'rumble',.35],[w('fog','hid'),'whoosh',.3],[s('empty'),'cricket',.6],[s('empty')+.9,'cricket',.5],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('clear'),'whoosh',.5],[w('clear','clear')-.15,'ding',.4],[s('caught'),'whoosh',.4],[w('caught','captured')+.25,'slam',.4],[s('lovely'),'whoosh',.3],[s('fizzle'),'whoosh',.4],[e('fizzle')+.05,'pop',.4],[s('july'),'whoosh',.4],[s('tea'),'splash',.5],[s('cricket'),'whoosh',.4],[s('colour'),'whoosh',.4],[w('colour','U'),'pop',.5],[s('end'),'whoosh',.5],[e('end')+.1,'ding',.4]]});
