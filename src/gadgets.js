const L=require('./lib'),T=require('./toon'),K=require('./kit')('gadgets'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,shade,at,cam,char,grad,glow,puff,rng}=T,{s,e,w,talk}=K;
// ---------- cast
// Qing winter court hat: dark upturned brim, red fringe dome, gold finial
const qhat=(fin='#f3b92e')=>g=>{P(g,'#c8202f',()=>{g.moveTo(-104,-66);g.quadraticCurveTo(-96,-176,0,-182);g.quadraticCurveTo(96,-176,104,-66)},9);g.strokeStyle='rgba(120,10,20,.55)';g.lineWidth=5;for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(i*14,-176);g.quadraticCurveTo(i*26,-120,i*32,-76);g.stroke()}
 P(g,'#2a1c18',()=>{g.moveTo(-122,-40);g.quadraticCurveTo(-128,-96,-100,-92);g.quadraticCurveTo(0,-72,100,-92);g.quadraticCurveTo(128,-96,122,-40);g.quadraticCurveTo(0,-70,-122,-40)},9);E(g,fin,0,-196,18,22,6);E(g,fin,0,-226,9,12,5)};
const skull=c=>g=>{P(g,c,()=>{g.moveTo(-98,-44);g.quadraticCurveTo(-96,-150,0,-152);g.quadraticCurveTo(96,-150,98,-44);g.quadraticCurveTo(0,-70,-98,-44)},9);E(g,'#c8202f',0,-156,12,12,5)};
const thinStache=g=>{g.strokeStyle=INK;g.lineCap='round';g.lineWidth=8;for(const k of[-1,1]){g.beginPath();g.moveTo(k*8,42);g.quadraticCurveTo(k*40,36,k*58,62);g.stroke()}P(g,'#2a1c18',()=>{g.moveTo(-12,96);g.quadraticCurveTo(0,140,12,96)},5)};
const dragonPatch=g=>{E(g,'#e6a91e',0,-215,64,64,6);g.strokeStyle='#2f5f8a';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(-40,-180);g.bezierCurveTo(-60,-240,10,-270,20,-225);g.bezierCurveTo(28,-190,-20,-190,-6,-230);g.stroke();E(g,'#c8202f',30,-248,10,10,0);
 g.strokeStyle='rgba(47,95,138,.85)';g.lineWidth=10;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-150+i*76,-40);g.quadraticCurveTo(-112+i*76,-72,-74+i*76,-40);g.stroke()}};
const EMP={robe:'#f2c230',trim:'#2f5f8a',sleeve:'#f2c230',skin:'#f0c090',nose:'#e0a070',seed:4,vest:dragonPatch,hatFn:(g,t)=>{thinStache(g);qhat()(g)}};
const wig=g=>{for(const k of[-1,1])for(const y of[-20,24])E(g,'#f2f0ea',k*100,y,24,20,6)};
const sash=g=>{P(g,'#3a7ac8',()=>{g.moveTo(-84,-330);g.lineTo(-40,-334);g.lineTo(120,-80);g.lineTo(84,-60)},6);E(g,'#f3c94a',0,-230,22,22,6)};
const ENV={robe:'#24305a',trim:'#f3c94a',sleeve:'#24305a',skin:'#f2c4a0',hair:'#f2f0ea',seed:7,vest:sash,hatFn:wig};
const tophat=g=>{box(g,'#1d1a22',-74,-260,148,170,8,9);box(g,'#a3273f',-74,-130,148,22,0,6);P(g,'#1d1a22',()=>g.ellipse(0,-92,124,22,0,0,TAU),9)};
const sideburns=g=>{for(const k of[-1,1])P(g,'#8a4a22',()=>{g.moveTo(k*92,-30);g.quadraticCurveTo(k*104,40,k*70,62);g.quadraticCurveTo(k*76,20,k*72,-30)},6)};
const MER={robe:'#6a3a22',trim:'#e8d8b8',sleeve:'#6a3a22',skin:'#f2b090',hair:'#8a4a22',seed:11,hatFn:g=>{sideburns(g);tophat(g)}};
const ART=(i,o={})=>({robe:['#2f5f8a','#3a6a4a','#7a3a3a','#5a4a7a'][i%4],trim:'#e8d8b8',sleeve:['#2f5f8a','#3a6a4a','#7a3a3a','#5a4a7a'][i%4],skin:['#f0c090','#e0a878','#f2c49a'][i%3],seed:i*5+3,hatFn:skull(['#1d1a22','#2a2a3a','#3a2418'][i%3]),...o});
const OFF=(i,o={})=>({...ART(i),robe:['#2a3a5a','#4a2a4a'][i%2],sleeve:['#2a3a5a','#4a2a4a'][i%2],trim:'#f3b92e',hatFn:qhat(['#4a8ac8','#d8d8e0'][i%2]),...o});
// ---------- props
function orrery(g,x,y,k,t,sp=1){at(g,x,y,k,0,()=>{box(g,'#8a5a2b',-120,-40,240,40,10,9);P(g,'#c98a3c',()=>{g.moveTo(-26,-40);g.lineTo(26,-40);g.lineTo(14,-260);g.lineTo(-14,-260)},8);
 g.strokeStyle='rgba(60,30,10,.5)';g.lineWidth=5;for(const r of[110,180,250]){g.beginPath();g.ellipse(0,-300,r,r*.32,0,0,TAU);g.stroke()}
 const pl=[[110,'#9fd3ff',22,2.2],[180,'#6aa84f',30,1.3],[250,'#e8743a',26,.8]];const dr=[];
 for(const[r,c,z,v]of pl){const a=t*v*sp;dr.push([S(a),()=>{g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(0,-300);g.lineTo(Math.cos(a)*r,-300+S(a)*r*.32);g.stroke();g.strokeStyle='#e0b050';g.lineWidth=5;g.stroke();E(g,c,Math.cos(a)*r,-300+S(a)*r*.32,z,z,7)}])}
 dr.filter(d=>d[0]<0).forEach(d=>d[1]());glow(g,0,-300,140,'rgba(255,210,90,.6)');E(g,'#ffcf3a',0,-300,46,46,9);g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(-14,-316,12,16,-.5,0,TAU);g.fill();dr.filter(d=>d[0]>=0).forEach(d=>d[1]())})}
function scope(g,x,y,k,r=-.5,legs=1){at(g,x,y,k,0,()=>{if(legs){g.strokeStyle=INK;g.lineCap='round';for(const q of[-1,0,1]){g.lineWidth=20;g.beginPath();g.moveTo(0,-300);g.lineTo(q*130,0);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=9;g.stroke();g.strokeStyle=INK}}
 at(g,0,-300,1,r,()=>{box(g,'#2f5f8a',-170,-34,250,68,12,9);box(g,'#c9a03a',70,-44,140,88,12,9);box(g,'#c9a03a',-210,-22,50,44,8,7);E(g,'#cfe6f0',210,0,14,40,6);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-150,-24,180,10)});E(g,'#c9a03a',0,-300,22,22,7)})}
function pump(g,x,y,k,t,p=1){at(g,x,y,k,0,()=>{box(g,'#6b4226',-150,-50,300,50,8,9);box(g,'#c9a03a',120,-260,40,210,6,8);const h=S(t*6)*30;g.strokeStyle=INK;g.lineWidth=14;g.beginPath();g.moveTo(140,-260);g.lineTo(140,-300+h);g.lineTo(220,-300+h);g.stroke();
 g.fillStyle='rgba(200,235,255,.35)';g.beginPath();g.moveTo(-110,-50);g.lineTo(-110,-230);g.quadraticCurveTo(-110,-320,-10,-320);g.quadraticCurveTo(90,-320,90,-230);g.lineTo(90,-50);g.fill();g.strokeStyle=INK;g.lineWidth=8;g.stroke();
 T.candle(g,-10,-50,.35,t,2);g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=10;g.beginPath();g.moveTo(-80,-230);g.quadraticCurveTo(-78,-290,-30,-300);g.stroke()})}
function coach(g,x,y,k,t,sp=0){at(g,x,y,k,0,()=>{P(g,'#f2c230',()=>{g.moveTo(-230,-110);g.quadraticCurveTo(-250,-330,-130,-340);g.lineTo(150,-340);g.quadraticCurveTo(250,-330,230,-110)},10);box(g,'#bfe3f2',-150,-300,120,110,12,7);box(g,'#bfe3f2',30,-300,120,110,12,7);
 E(g,'#c8202f',0,-150,40,30,6);P(g,'#2a1c18',()=>g.roundRect(-250,-370,500,36,14),8);E(g,'#f3b92e',0,-390,24,20,6);
 for(const q of[-1,1])at(g,q*170,-60,1,t*sp,()=>{E(g,'#c8202f',0,0,74,74,10);g.strokeStyle=INK;g.lineWidth=8;for(let i=0;i<6;i++){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(i*1.047)*70,S(i*1.047)*70);g.stroke()}E(g,'#f3b92e',0,0,16,16,6)})})}
function crate(g,x,y,k,r,lab,c='#c99a5c'){at(g,x,y,k,r,()=>{box(g,c,-110,-180,220,180,8,9);g.strokeStyle='rgba(80,40,10,.5)';g.lineWidth=6;for(const q of[-60,-120]){g.beginPath();g.moveTo(-104,q);g.lineTo(104,q);g.stroke()}if(lab)text(g,lab,0,-92,lab.length>6?30:40,{c:'#a3273f',st:0})})}
function bubble(g,x,y,p,txt,z=60,col=INK){if(p<=0)return;at(g,x,y,back(p),0,()=>{g.font=`${z}px PopX`;const wd=Math.max(200,g.measureText(txt).width+80);box(g,'#fff',-wd/2,-70,wd,140,40,9);P(g,'#fff',()=>{g.moveTo(-30,60);g.lineTo(-60,140);g.lineTo(20,62)},9);g.fillStyle='#fff';g.fillRect(-40,52,70,22);text(g,txt,0,4,z,{c:col,st:0})})}
function seal(g,x,y,p,txt,r=-.12,c='#c8202f',z=64){if(p<=0)return;const k=lerp(2.4,1,out(clamp(p*1.6)));at(g,x,y,k,r,()=>{g.globalAlpha*=clamp(p*3);g.font=`${z}px PopX`;const hw=Math.max(160,g.measureText(txt).width/2+40),hh=z*.85+16;g.strokeStyle=c;g.lineWidth=12;g.beginPath();g.roundRect(-hw,-hh,hw*2,hh*2,14);g.stroke();text(g,txt,0,4,z,{c,st:0})})}
// ---------- sets
function palace(g,t,alt){g.fillStyle=alt?grad(g,-300,1200,'#3a1250','#7a2a6a'):grad(g,-300,1200,'#8a1a22','#b0302c');g.fillRect(-600,-600,2400,1900);
 for(let i=-1;i<5;i++){const x=i*300+120;box(g,alt?'#4a1a5a':'#6a1018',x-90,520,180,330,8,8);g.strokeStyle=alt?'#5CE1E6':'#f3b92e';g.lineWidth=5;for(let j=1;j<4;j++){g.beginPath();g.moveTo(x-90,520+j*82);g.lineTo(x+90,520+j*82);g.stroke();g.beginPath();g.moveTo(x-90+j*45,520);g.lineTo(x-90+j*45,850);g.stroke()}}
 if(alt)glow(g,540,600,700,'rgba(92,225,230,.18)');
 for(let i=-1;i<6;i++){const x=i*300-30;box(g,'#c8202f',x-36,180,72,1010,4,9);g.fillStyle='rgba(60,0,10,.3)';g.fillRect(x+8,186,24,998);box(g,'#f3b92e',x-50,170,100,40,6,8);box(g,'#f3b92e',x-50,1150,100,40,6,8)}
 box(g,'#2f5f8a',-600,120,2400,70,0,9);g.fillStyle='#f3b92e';for(let i=0;i<24;i++){g.beginPath();g.arc(-560+i*100,155,14,0,TAU);g.fill()}
 T.floor(g,1190,alt?'#8a6aa0':'#d8b46a',alt?'#6a4a88':'#b88a48')}
function dthrone(g,x,y,k){at(g,x,y,k,0,()=>{T.throne(g,0,0,1);for(const q of[-1,1])at(g,q*170,-600,1,0,()=>{g.strokeStyle=INK;g.lineWidth=26;g.lineCap='round';g.beginPath();g.moveTo(0,40);g.bezierCurveTo(q*60,-30,q*-20,-90,q*40,-130);g.stroke();g.strokeStyle='#f3b92e';g.lineWidth=12;g.stroke();P(g,'#f3b92e',()=>g.ellipse(q*50,-140,34,24,q*.4,0,TAU),7);E(g,INK,q*58,-146,6,6,0)})})}
function sky(g,c){g.fillStyle=grad(g,-300,1150,...c);g.fillRect(-600,-600,2400,2000)}
function altSky(g,t){sky(g,['#2a0f5c','#8d3fd1','#ffb36b']);T.stars(g,t,40,480);E(g,'#ffe0a8',860,330,70,70,0);glow(g,860,330,380,'rgba(255,170,120,.5)')}
function sea(g,t,c=['#2f6a9a','#174070'],y=1000){g.fillStyle=grad(g,y,1900,...c);g.fillRect(-600,y,2400,1400);g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=7;for(let r=0;r<8;r++){g.beginPath();const yy=y+30+r*r*16;for(let x=-600;x<1700;x+=50)g.lineTo(x-((t*40*(1+r*.3))%100),yy+S(x*.015+t*2+r)*7);g.stroke()}}
function karst(g,c,y,seed=1,h=1){const r=rng(seed);g.fillStyle=c;for(let i=0;i<9;i++){const x=-500+i*260+r()*80,hh=(260+r()*260)*h,ww=110+r()*60;P(g,c,()=>{g.moveTo(x-ww,y);g.bezierCurveTo(x-ww,y-hh*.8,x-ww*.5,y-hh,x,y-hh);g.bezierCurveTo(x+ww*.5,y-hh,x+ww,y-hh*.8,x+ww,y)},7)}g.fillRect(-600,y-4,2400,800)}
// three-masted ship, origin at waterline, ~900 wide
function ship(g,x,y,k,t,o={}){at(g,x,y+S(t*2)*8,k,S(t*1.6)*.02,()=>{for(const m of[-260,0,240]){g.strokeStyle=INK;g.lineWidth=20;g.beginPath();g.moveTo(m,-60);g.lineTo(m,-640);g.stroke();g.strokeStyle='#8a5a32';g.lineWidth=9;g.stroke();
  for(const[yy,wd]of[[-600,150],[-430,190],[-250,210]]){const b=o.slack?0:24+S(t*2+m)*6;P(g,o.sail||'#f4efe2',()=>{g.moveTo(m-wd/2,yy);g.lineTo(m+wd/2,yy);g.quadraticCurveTo(m+wd/2+b,yy+75,m+wd/2,yy+150);g.lineTo(m-wd/2,yy+150);g.quadraticCurveTo(m-wd/2+b,yy+75,m-wd/2,yy)},7)}}
 at(g,240,-650,1,0,()=>{P(g,'#c8202f',()=>{g.moveTo(0,0);g.lineTo(130+S(t*7)*8,10);g.lineTo(130,70);g.lineTo(0,80)},6);P(g,'#24305a',()=>g.rect(0,0,56,40),4);g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(0,20);g.lineTo(56,20);g.moveTo(28,0);g.lineTo(28,40);g.stroke()});
 if(o.deck)o.deck(g);
 const hull=()=>{g.moveTo(-460,-90);g.lineTo(420,-90);g.lineTo(500,-150);g.quadraticCurveTo(470,40,330,70);g.lineTo(-380,70);g.quadraticCurveTo(-470,20,-460,-90)};P(g,'#6b3a1e',hull,10);shade(g,hull,()=>{g.fillStyle='#f3c94a';g.fillRect(-480,-60,1000,16);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(-480,20,1000,60);for(let i=0;i<7;i++)box(g,'#2a1810',-360+i*110,-30,40,30,4,5)})})}
// steam junk: origin at waterline, ~700 wide
function junk(g,x,y,k,t){at(g,x,y+S(t*2.4)*6,k,S(t*1.8)*.02,()=>{for(const[m,h]of[[-120,420],[120,340]]){g.strokeStyle=INK;g.lineWidth=16;g.beginPath();g.moveTo(m,-70);g.lineTo(m,-70-h);g.stroke();P(g,'#c8402f',()=>{g.moveTo(m,-70-h);g.quadraticCurveTo(m+150,-60-h,m+170,-110);g.lineTo(m,-100)},8);g.strokeStyle='rgba(40,0,0,.55)';g.lineWidth=5;for(let j=1;j<5;j++){const yy=-70-h+j*(h-30)/5;g.beginPath();g.moveTo(m,yy);g.lineTo(m+160,yy+10);g.stroke()}}
 box(g,'#2a2a30',-20,-330,60,250,6,8);box(g,'#c9a03a',-28,-340,76,24,6,6);for(let i=0;i<5;i++){const a=(t*1.3+i/5)%1;g.globalAlpha=1-a;E(g,'#ecebf2',10-a*220,-360-a*200,22+a*60,18+a*50,0);g.globalAlpha=1}
 const hull=()=>{g.moveTo(-340,-120);g.quadraticCurveTo(-300,-70,-200,-70);g.lineTo(220,-70);g.quadraticCurveTo(320,-80,360,-150);g.quadraticCurveTo(330,30,220,50);g.lineTo(-220,50);g.quadraticCurveTo(-320,20,-340,-120)};P(g,'#8a4a22',hull,10);shade(g,hull,()=>{g.fillStyle='#f3b92e';g.fillRect(-360,-50,740,14)});
 for(const q of[-1,1])at(g,q*120,-6,1,t*3,()=>{E(g,'#c8202f',0,0,46,46,8);g.strokeStyle=INK;g.lineWidth=7;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-46*Math.cos(i*.785),-46*S(i*.785));g.lineTo(46*Math.cos(i*.785),46*S(i*.785));g.stroke()}})})}
// steam train with a pagoda roof, origin at rail, faces left
function train(g,x,y,k,t){at(g,x,y,k,0,()=>{for(let c=1;c<3;c++){const cx=c*430;box(g,'#2f5f8a',cx,-230,400,200,14,9);P(g,'#3a8a4a',()=>{g.moveTo(cx-30,-230);g.quadraticCurveTo(cx+200,-290,cx+430,-230);g.lineTo(cx+400,-260);g.quadraticCurveTo(cx+200,-310,cx,-260)},8);for(let j=0;j<3;j++)box(g,'#ffd864',cx+40+j*120,-190,80,80,8,6);for(const q of[80,320])E(g,'#2a2a30',cx+q,-20,40,40,8)}
 box(g,'#c8202f',0,-250,380,220,14,9);P(g,'#3a8a4a',()=>{g.moveTo(180,-250);g.quadraticCurveTo(290,-300,420,-240);g.lineTo(400,-290);g.quadraticCurveTo(290,-340,160,-290);g.lineTo(120,-310)},8);box(g,'#2a2a30',40,-380,70,140,6,8);E(g,'#f3b92e',75,-384,46,14,6);E(g,'#fff4b0',-6,-140,22,32,7);P(g,'#2a2a30',()=>{g.moveTo(0,-60);g.lineTo(-70,-10);g.lineTo(0,-10)},7);
 for(const q of[70,200,320])at(g,q,-30,1,-t*8,()=>{E(g,'#2a2a30',0,0,50,50,8);g.strokeStyle='#f3b92e';g.lineWidth=6;g.beginPath();g.moveTo(-44,0);g.lineTo(44,0);g.moveTo(0,-44);g.lineTo(0,44);g.stroke()});
 for(let i=0;i<6;i++){const a=(t*1.6+i/6)%1;g.globalAlpha=1-a;E(g,'#ecebf2',75+a*520,-400-a*140,24+a*60,20+a*50,0);g.globalAlpha=1}})}
function dragonPlanet(g,x,y,k,t){at(g,x,y,k,0,()=>{glow(g,0,0,420,'rgba(120,200,255,.45)');const body=(front)=>{g.lineCap='round';for(const[c,wd]of[[INK,64],['#3aa86a',44]]){g.strokeStyle=c;g.lineWidth=wd;g.beginPath();g.ellipse(0,0,330,110,-.25,front?0:Math.PI,front?Math.PI:TAU);g.stroke()}
  if(front){g.fillStyle='#f3c94a';for(let i=0;i<7;i++){const a=.25+i*.38,px=Math.cos(a)*330,py=S(a)*110;const c=Math.cos(-.25),s2=S(-.25);P(g,'#f3c94a',()=>{const X=px*c-py*s2,Y=px*s2+py*c;g.moveTo(X-14,Y-24);g.lineTo(X,Y-58);g.lineTo(X+14,Y-24)},5)}}};
 body(0);E(g,'#4a7ad8',0,0,210,210,10);shade(g,()=>g.arc(0,0,210,0,TAU),()=>{g.fillStyle='#6a9af0';for(const[a,b,r]of[[-70,-60,60],[60,40,80],[-20,120,40]]){g.beginPath();g.ellipse(a,b,r,r*.6,.3,0,TAU);g.fill()}g.fillStyle='rgba(10,20,60,.3)';g.beginPath();g.ellipse(120,60,160,240,0,0,TAU);g.fill()});body(1);
 const hx=Math.cos(-.25)*330,hy=S(-.25)*330*.0-80;at(g,-hx+40,95,-1.6,.15,()=>{P(g,'#3aa86a',()=>{g.moveTo(-20,-40);g.quadraticCurveTo(-120,-70,-150,-10);g.quadraticCurveTo(-120,40,-20,40)},9);E(g,'#fff',-80,-26,16,16,5);E(g,INK,-84,-26,6,6,0);g.strokeStyle='#c8202f';g.lineWidth=6;g.beginPath();g.moveTo(-150,-10);g.quadraticCurveTo(-200,-40+S(t*5)*10,-230,0);g.stroke();
  for(const q of[-1,1]){g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(-60,-50);g.quadraticCurveTo(-40,-110,q*10,-120);g.stroke()}},1.6)})}
function london(g,t,alt){sky(g,alt?['#3a2a5a','#6a5a8a','#9a8aa8']:['#7a8090','#a8aeb8','#c8ccd2']);for(let i=-1;i<5;i++){const x=i*300-50;box(g,['#6a4a3a','#5a4a4a','#7a5a44'][(i+3)%3],x,300,300,900,0,8);for(let j=0;j<3;j++)box(g,'#2a3040',x+60+(j%2)*120,380+j*120*0,70,90,4,5);box(g,'#3a3040',x+120,180,40,130,4,6)}
 P(g,'#5a5a62',()=>g.rect(-600,1190,2400,800),9);g.strokeStyle='rgba(220,225,235,.45)';g.lineWidth=3;const r=rng(5);for(let i=0;i<70;i++){const x=(r()*1600+t*80)%1600-300,y=(r()*1800+t*900)%1800-100;g.beginPath();g.moveTo(x,y);g.lineTo(x-10,y+40);g.stroke()}}
// ---------- shots
const RSKY=['#8ec7ea','#cfe8f2','#fff1d0'];
const shots=[
// hook: envoy presents a sparkling telescope; the emperor is not impressed
[0,(g,lt,du,t)=>cam(g,540,860,1.04-.03*prog(lt,0,3),0,()=>{palace(g,t);dthrone(g,760,1200,.82);char(g,760,1340,.88,{...EMP,sit:1,look:[-.7,.2],eye:.55,brow:.4,hl:[-120,-130],hr2:[120,-130]},t);
 const up=out(prog(lt,.2,.8));char(g,300,1380,.9,{...ENV,lean:.1,sit:1,smile:1,eye:1.15,look:[.7,-.3],hl:[150,-250-up*60],hr2:[250,-270-up*60]},t);scope(g,520,1335-up*54,.55,-.15,0);K.stars(g,520,1170-up*54,150,t,6)})],
[w('hook','emperor'),(g,lt,du,t)=>{const no=prog(t,w('hook','no')-.15,w('hook','no')+.1);cam(g,540,880,1.3,0,()=>{palace(g,t);dthrone(g,540,1500,1.1);char(g,540,1620,1.2,{...EMP,sit:1,look:[-.3,0],eye:.5,brow:-.2+no*.8,mouth:talk('hook',t)*.2,hl:[-150,-180],hr2:[100+no*60,-200-no*300],pointR:0},t)});
 bubble(g,760,520,prog(t,w('hook','no')-.05,w('hook','no')+.2),'NO THANKS.',66)}],
// ship: the embassy sails, crates labelled upside down
[s('ship'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{sky(g,RSKY);K.clouds(g,t,5,120);E(g,'#fff6c8',200,330,70,70,0);sea(g,t,['#3a7ab0','#1a4a7a'],1010);
 ship(g,lerp(420,620,prog(lt,0,du)),1120,1.05,t,{deck:g=>{crate(g,-200,-90,.8,0,'GIFTS');crate(g,-30,-90,.8,Math.PI,'THIS WAY UP');crate(g,-120,-230,.8,.05,'GIFTS');crate(g,140,-90,.8,0,'FRAGILE')}})});R.year(g,'1793',prog(lt,0,.3),false)}],
[w('ship','Qianlong'),(g,lt,du,t)=>{cam(g,540,860,1.08+.04*prog(lt,0,du),0,()=>{palace(g,t);char(g,540,1380,1.1,{...EMP,smile:.6,look:[0,0],eye:.8,hl:[-130,-150],hr2:[130,-150]},t);
 for(const q of[-1,1])char(g,540+q*370,1320,.75,{...OFF((q+1)/2),flip:q>0,look:[-q*.6,0],eye:.6},t);at(g,540,500,back(prog(lt,0,.3)),0,()=>{box(g,'#2f5f8a',-290,-50,580,100,14,9);text(g,'QIANLONG EMPEROR',0,2,50,{c:'#f3c94a',st:0})})})}],
// gifts: the planetarium, then the rest pop in
[s('gifts'),(g,lt,du,t)=>{cam(g,540,860,1.15,0,()=>{palace(g,t);orrery(g,540,1300,1.3,t,1.2);K.stars(g,540,910,360,t,7)})}],
[w('gifts','telescope'),(g,lt,du,t)=>{const a=back(prog(lt,0,.25)),b=back(prog(t,w('gifts','air')-.1,w('gifts','air')+.15)),c=out(prog(t,w('gifts','carriages')-.3,w('gifts','carriages')+.4));cam(g,540,860,1,0,()=>{palace(g,t);
 coach(g,lerp(1600,790,c),1250,.72,t,c<1?-3:0);if(a>0)at(g,200,1320,a,0,()=>scope(g,0,0,.95,-.6));if(b>0)at(g,470,1330,b,0,()=>pump(g,0,0,1.1,t));
 char(g,lerp(1500,690,c),1000,.26,{...OFF(0),noShadow:1,smile:1,eye:1.1,look:[.5,0]},t)})}],
// ask: the scroll of requests rolls out
[s('ask'),(g,lt,du,t)=>{const u=ease(prog(lt,.1,1.2));cam(g,540,860,1,0,()=>{palace(g,t);char(g,200,1330,.85,{...ENV,smile:1,look:[.6,.2],hl:[-130,-220],hr2:[190,-330],pointR:1},t);
 at(g,380,940,1,0,()=>{box(g,'#f4ead0',-20,0,520,lerp(40,470,u),8,8);g.save();g.beginPath();g.rect(-20,0,520,lerp(40,470,u));g.clip();text(g,'REQUESTS',240,60,52,{c:'#a3273f',st:0});
  const L1=prog(t,w('ask','trade')-.3,w('ask','trade')),L2=prog(t,w('ask','embassy')-.3,w('ask','embassy'));text(g,'1. MORE TRADE',240,160,40,{c:INK,st:0,a:.4+.6*L1});text(g,'2. EMBASSY IN',240,240,40,{c:INK,st:0,a:.4+.6*L2});text(g,'BEIJING',240,290,40,{c:INK,st:0,a:.4+.6*L2});text(g,'3. LOWER TAXES',240,350,40,{c:INK,st:0,a:.4});text(g,'4. PLEASE?',240,420,40,{c:INK,st:0,a:.4});g.restore();
  E(g,'#c99a5c',240,lerp(40,470,u),280,26,8)});
 char(g,1000,1340,.62,{...OFF(1),flip:1,eye:.2,mouth:.5*Math.abs(S(lt*1.2)),look:[-.5,.4],hl:[-110,-150],hr2:[120,-470]},t)})}],
// letter: the emperor writes, the seal slams
[s('letter'),(g,lt,du,t)=>{cam(g,540,860,1.05,0,()=>{palace(g,t);box(g,'#6a1a12',140,1120,800,60,8,9);for(const q of[180,860])box(g,'#6a1a12',q,1180,40,200,4,8);
 char(g,540,1330,1,{...EMP,look:[.2,.6],eye:.6,brow:.5,smile:-.4,hl:[-150,-210],hr2:[150+S(t*12)*20,-210],armsFront:1,heldR:g=>{g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(0,0);g.lineTo(20,-110);g.stroke();g.strokeStyle='#c98a3c';g.lineWidth=5;g.stroke()}},t);box(g,'#f4ead0',300,1080,480,50,4,6)})}],
[w('letter','no'),(g,lt,du,t)=>{cam(g,540,845,1,S(lt)*.01,()=>{palace(g,t);at(g,540,880,back(prog(lt,0,.3)),-.03,()=>{box(g,'#f4ead0',-360,-420,720,840,10,10);E(g,'#c99a5c',0,-420,380,30,8);E(g,'#c99a5c',0,420,380,30,8);
 text(g,'TO KING GEORGE III',0,-320,40,{c:'#a3273f',st:0});text(g,'WE HAVE',0,-190,74,{c:INK,st:0});text(g,'NO USE',0,-90,100,{c:INK,st:0});text(g,'FOR YOUR',0,10,74,{c:INK,st:0});text(g,'MANUFACTURES',0,100,70,{c:INK,st:0});
 seal(g,120,290,prog(t,w('letter','manu')-.05,w('letter','manu')+.25),'NO',-.15,'#c8202f',90)})})}],
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// ALT: the emperor looks through the telescope
[s('peek'),(g,lt,du,t)=>{cam(g,540,860,1,0,()=>{palace(g,t,1);char(g,400,1330,.95,{...EMP,look:[.9,0],eye:.4,brow:.7,hl:[-110,-180],hr2:[160,-300]},t);scope(g,760,1180,1.4,-.45);
 for(let i=0;i<2;i++)char(g,[110,980][i],1350,.6,{...OFF(i),flip:i>0,look:[i?-.8:.8,-.3],eye:1.2,brow:.6},t)});R.glitch(g,lt,1);R.chip(g,t)}],
[w('peek','telescope'),(g,lt,du,t)=>{g.fillStyle='#05030f';g.fillRect(0,0,1080,1920);g.save();g.beginPath();g.arc(540,860,430,0,TAU);g.clip();g.fillStyle='#0b0820';g.fillRect(0,0,1080,1920);T.stars(g,t,90,1400);
 at(g,540,860,1+.1*prog(lt,0,du),lt*.05,()=>{E(g,'#e8d8a8',-120,-60,170,170,9);for(const[a,b,r]of[[-170,-90,34],[-60,-10,24],[-130,20,18]])E(g,'#cfbf8a',a,b,r,r,5);at(g,190,170,1,-.35,()=>{g.strokeStyle=INK;g.lineWidth=24;g.beginPath();g.ellipse(0,0,140,34,0,0,TAU);g.stroke();g.strokeStyle='#e8a04a';g.lineWidth=12;g.stroke();E(g,'#f2c25a',0,0,70,70,8)})});g.restore();
 g.strokeStyle=INK;g.lineWidth=30;g.beginPath();g.arc(540,860,430,0,TAU);g.stroke();g.strokeStyle='#c9a03a';g.lineWidth=14;g.stroke();R.glitch(g,lt,2);R.chip(g,t)}],
// ALT: "I'll take ten!"
[s('ten'),(g,lt,du,t)=>{const j=Math.abs(S(lt*7))*30*(1-prog(lt,1.4,2));cam(g,540,860,1.02,0,()=>{palace(g,t,1);dthrone(g,540,1330,.9);char(g,540,1380-j,1,{...EMP,mouth:talk('ten',t),eye:1.35,brow:1,look:[0,-.1],hl:[-190,-560],hr2:[190,-560],armsFront:1},t);
 orrery(g,200,1380,.55,t,3);scope(g,880,1380,.5,-.7)});const b=back(prog(t,w('ten','ten')-.1,w('ten','ten')+.2));if(b>0)at(g,830,560,b,.12,()=>{E(g,R.GOLD,0,0,120,120,10);text(g,'×10',0,6,90,{c:'#a3273f',st:0})});R.glitch(g,lt,3);R.chip(g,t)}],
// ALT: palace workshops copy everything
[s('copy'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{palace(g,t,1);for(let r=0;r<2;r++)for(let i=0;i<4;i++){const z=r?1:.62,x=150+i*260+(r?0:130),y=r?1330:1080;if(r==0)orrery(g,x,y,z*.55,t*(1+i*.2),1.5)}
 for(let i=0;i<3;i++){const x=180+i*340,hit=Math.abs(S(t*7+i*2));char(g,x,1310,.82,{...ART(i),look:[.5,.5],eye:.8,brow:.5,smile:.6,hl:[-120,-210],hr2:[130,-330-hit*110],heldR:g=>{box(g,'#8a5a2b',-6,-110,12,110,4,5);box(g,'#4a4a52',-34,-130,68,36,6,6)}},t)}
 box(g,'#6b4226',-60,1200,1200,60,6,9);for(let i=0;i<3;i++)pump(g,300+i*340,1200,.42,t+i)});R.year(g,'1795',prog(lt,0,.3));R.glitch(g,lt,4);R.chip(g,t)}],
// ALT: steam junks on the Grand Canal
[s('canal'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altSky(g,t);karst(g,'#5a3a7a',1000,3,.9);karst(g,'#3a6a5a',1060,7,.6);g.fillStyle=grad(g,1060,1900,'#4a8ab0','#2a5a80');g.fillRect(-600,1060,2400,900);
 junk(g,lerp(860,180,prog(lt,0,du)),1270,.95,t);at(g,540,1060,1,0,()=>{P(g,'#c9b48a',()=>{g.moveTo(-500,0);g.quadraticCurveTo(0,-360,500,0);g.lineTo(420,0);g.quadraticCurveTo(0,-270,-420,0)},9)});
 for(let i=0;i<4;i++){const a=-.9+i*.6,x=540+Math.sin(a)*380,y=1060-Math.cos(a)*250;char(g,x,y,.32,{...ART(i),smile:1,eye:1.1,noShadow:1,hl:[-120,-480-Math.abs(S(t*6+i))*60],hr2:[110,-160],armsFront:1},t)}
 g.strokeStyle='rgba(255,255,255,.4)';g.lineWidth=6;for(let r=0;r<5;r++){g.beginPath();for(let x=-600;x<1700;x+=50)g.lineTo(x-((t*50)%100),1120+r*r*30+S(x*.02+t*2)*6);g.stroke()}});R.glitch(g,lt,5);R.chip(g,t)}],
// ALT: Beijing to Canton by rail
[s('rail'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altSky(g,t);karst(g,'#5a3a7a',1020,9,1.1);P(g,'#6a8a4a',()=>g.rect(-600,1100,2400,900),9);
 for(let i=-1;i<6;i++){const x=i*260;P(g,'#c9b48a',()=>{g.moveTo(x,1080);g.lineTo(x+260,1080);g.lineTo(x+260,1400);g.lineTo(x+210,1400);g.quadraticCurveTo(x+130,1240,x+50,1400);g.lineTo(x,1400)},8)}box(g,'#c9b48a',-600,1040,2400,46,0,9);
 train(g,lerp(1100,-1100,prog(lt,0,du+.6)),1040,.9,t);at(g,860,1480,1,.05,()=>{box(g,'#6b4226',-12,-300,24,300,4,7);box(g,'#f4ead0',-200,-330,300,90,10,8);text(g,'← BEIJING',-50,-285,40,{c:INK,st:0});box(g,'#f4ead0',-100,-220,300,90,10,8);text(g,'CANTON →',50,-175,40,{c:INK,st:0})})});R.year(g,'1830',prog(lt,0,.3));R.glitch(g,lt,6);R.chip(g,t)}],
// ALT: a new planet, named after a dragon
[s('planet'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altSky(g,t);P(g,'#4a3a5a',()=>g.rect(-600,1150,2400,900),9);at(g,540,1150,1,0,()=>{P(g,'#e8dcc0',()=>{g.moveTo(-300,0);g.lineTo(-300,-260);g.arc(0,-260,300,Math.PI,0);g.lineTo(300,0)},10);P(g,'#2a1c38',()=>{g.moveTo(-50,-540);g.lineTo(50,-540);g.lineTo(60,-260);g.lineTo(-60,-260)},7)});
 scope(g,560,1080,1.4,-.9,0);char(g,300,1380,.8,{...ART(1),look:[.6,-.6],eye:1.3,brow:1,mouth:.5,hl:[-120,-200],hr2:[200,-620],pointR:1},t);char(g,830,1380,.75,{...ART(2),flip:1,look:[-.4,-.7],eye:1.2,smile:1,hl:[-200,-600],hr2:[120,-200],pointL:1},t)});R.glitch(g,lt,7);R.chip(g,t)}],
[w('planet','new'),(g,lt,du,t)=>{g.fillStyle='#0b0820';g.fillRect(0,0,1080,1920);T.stars(g,t,90,1500);dragonPlanet(g,580,860,1.2*back(prog(lt,0,.4)),t);const b=back(prog(t,w('planet','dragon')-.25,w('planet','dragon')+.05));if(b>0)at(g,540,1290,b,-.03,()=>{box(g,'#3aa86a',-250,-55,500,110,20,9);text(g,'PLANET DRAGON',0,4,54,{c:'#fff',st:10,sk:INK})});R.glitch(g,lt,8);R.chip(g,t)}],
// ALT: London shops, everything made in China
[s('shops'),(g,lt,du,t)=>{const st=prog(t,w('shops','made')-.1,w('shops','made')+.15);cam(g,540,845,1,0,()=>{london(g,t,1);at(g,540,1190,1,0,()=>{box(g,'#2a4a3a',-420,-760,840,760,10,10);box(g,'#f3c94a',-400,-740,800,100,8,8);text(g,'GADGET SHOP',0,-688,64,{c:INK,st:0});box(g,'#d8eef6',-360,-600,720,440,8,8);
 orrery(g,-200,-180,.45,t,2);scope(g,40,-180,.42,-.5);pump(g,240,-180,.5,t);for(let i=0;i<3;i++)crate(g,-240+i*240,0,.75,0,'',['#c99a5c','#b88a4c','#c99a5c'][i]);
 for(let i=0;i<3;i++)seal(g,-240+i*240,-90,clamp((st-.3-i*.1)*2),'CHINA',-.1+i*.08,'#c8202f',42);seal(g,0,-420,st,'MADE IN CHINA',-.08,'#e0202f',62)})});R.glitch(g,lt,9);R.chip(g,t)}],
[s('sell'),(g,lt,du,t)=>{cam(g,540,880,1.2,0,()=>{london(g,t,1);at(g,800,1250,1,0,()=>{for(let i=0;i<2;i++)crate(g,-100+i*200,0,.8,0,'WOOL');box(g,'#e8e2d0',-170,-370,340,170,10,8);text(g,'BRITISH WOOL',0,-315,38,{c:INK,st:0});text(g,'90% OFF',0,-250,50,{c:'#c8202f',st:0})});
 char(g,420,1520,1.2,{...MER,mouth:talk('sell',t),eye:1.35,brow:-1,sweat:1,look:[.3,-.1],hl:[-190,-500-Math.abs(S(t*8))*40],hr2:[180,-500-Math.abs(S(t*8+1))*40],armsFront:1},t)});R.glitch(g,lt,10);R.chip(g,t)}],
// back in our timeline: a long boat ride home
[s('end'),(g,lt,du,t)=>{cam(g,540,900,1.25-.1*prog(lt,0,du),0,()=>{sky(g,['#f2906a','#ffc08a','#ffe8b8']);E(g,'#fff0c0',800,980,110,110,0);glow(g,800,980,460,'rgba(255,200,120,.6)');sea(g,t,['#c87a6a','#5a4a7a'],1010);
 ship(g,lerp(560,470,prog(lt,0,du)),1110,.78,t,{deck:g=>{char(g,-100,-90,.7,{...ENV,look:[-.2,.5],eye:.45,brow:-.4,smile:-.6,hl:[-120,-160],hr2:[150,-200],heldR:g=>at(g,10,-30,1,0,()=>{box(g,'#f4ead0',-50,-70,100,140,6,6);E(g,'#c8202f',20,40,16,16,4)})},t);
  }})});R.chip(g,t,false)}],
];
K.run(shots,{head:['CHINA SAID','NO THANKS',100,R.CY],until:'ship',events:[[0,'whoosh',.5],[w('hook','emperor'),'whoosh',.4],[w('hook','no')+.05,'gavel',.5],[s('ship'),'splash',.4],[w('ship','Qianlong'),'choir',.35],[s('gifts'),'ding',.5],[w('gifts','telescope'),'pop',.5],[w('gifts','air'),'pop',.5],[w('gifts','carriages'),'whoosh',.4],
 [s('ask'),'creak',.4],[s('letter'),'whoosh',.4],[w('letter','manu')+.05,'slam',.45],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('peek'),'whoosh',.4],[w('peek','telescope'),'ding',.5],[w('ten','ten'),'pop',.6],
 [s('copy'),'whoosh',.4],[s('canal'),'whoosh',.4],[s('rail'),'whoosh',.4],[s('planet'),'whoosh',.4],[w('planet','new'),'choir',.4],[w('planet','dragon')-.2,'pop',.4],[s('shops'),'whoosh',.4],[w('shops','made')+.4,'slam',.35],[s('sell'),'pop',.4],[s('end'),'whoosh',.5],[e('end')-.2,'ding',.4]]});
