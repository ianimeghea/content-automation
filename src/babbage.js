const L=require('./lib'),T=require('./toon'),K=require('./kit')('babbage'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,cam,char,grad,glow,puff,rng}=T,{s,e,w,talk,rays}=K;
const BR='#d9a441',BD='#a8742a',CR='#f4ecd8',RED='#c8303c';
// ---------- costume bits (head coords: face ~94x106 around 0,0)
const tophat=(c='#22202a',b='#5a1a2a')=>g=>{box(g,c,-70,-262,140,180,10,9);box(g,c,-118,-104,236,28,14,9);box(g,b,-70,-130,140,24,0,6)};
const chops=c=>g=>{for(const k of[-1,1])P(g,c,()=>{g.moveTo(k*92,-30);g.quadraticCurveTo(k*112,40,k*70,86);g.quadraticCurveTo(k*60,40,k*74,-20)},6)};
const shirt=(c='#5a1a2a')=>g=>{P(g,'#fff',()=>{g.moveTo(-54,-338);g.lineTo(0,-250);g.lineTo(54,-338)},6);P(g,c,()=>{g.moveTo(-30,-322);g.quadraticCurveTo(0,-300,30,-322);g.lineTo(18,-282);g.lineTo(0,-296);g.lineTo(-18,-282)},6)};
const BAB={robe:'#3a3328',trim:'#8a6a3a',sleeve:'#3a3328',skin:'#f0c09a',hair:'#a9a39a',seed:5,vest:shirt('#2f4f6f'),hatFn:chops('#a9a39a')};
const PEEL={robe:'#1f2a44',trim:'#c9a227',sleeve:'#1f2a44',skin:'#f2b48e',hair:'#b5652e',seed:8,vest:shirt('#1b1014'),hatFn:chops('#b5652e')};
const ADA={robe:'#5b3a7a',trim:'#e8d6f0',sleeve:'#5b3a7a',skin:'#f6cfae',hair:'#2e1c14',seed:3,hatFn:g=>{for(const k of[-1,1])for(let i=0;i<3;i++)E(g,'#2e1c14',k*(100+i*4),-10+i*38,22,26,6);P(g,'#2e1c14',()=>{g.moveTo(-96,-30);g.quadraticCurveTo(-90,-118,0,-110);g.quadraticCurveTo(90,-118,96,-30);g.quadraticCurveTo(40,-84,0,-60);g.quadraticCurveTo(-40,-84,-96,-30)},7)}};
const BANK={robe:'#26222e',trim:'#c9a227',sleeve:'#26222e',skin:'#f0a888',hair:'#4a3020',seed:12,vest:shirt(RED),hatFn:g=>{tophat()(g);K.stache(g,'#4a3020');g.strokeStyle='#c9a227';g.lineWidth=7;g.beginPath();g.arc(38,-16,38,0,TAU);g.stroke();g.beginPath();g.moveTo(74,-6);g.quadraticCurveTo(96,60,70,120);g.stroke()}};
const QUEEN={robe:'#1d1a22',trim:'#e8e0d0',sleeve:'#1d1a22',skin:'#f4d0b8',hair:'#bdb6ac',seed:2,hatFn:g=>{P(g,'#f4f0e8',()=>{g.moveTo(-112,40);g.quadraticCurveTo(-130,-110,0,-118);g.quadraticCurveTo(130,-110,112,40);g.quadraticCurveTo(100,-60,0,-70);g.quadraticCurveTo(-100,-60,-112,40)},7);at(g,0,-118,.8,0,()=>{P(g,'#f3b92e',()=>{g.moveTo(-60,10);g.lineTo(-70,-60);g.lineTo(-30,-26);g.lineTo(0,-76);g.lineTo(30,-26);g.lineTo(70,-60);g.lineTo(60,10)},7);E(g,RED,0,-12,10,10,4)})}};
const CLERK=i=>({robe:['#4f5b6e','#6b4a34','#3e5a4a'][i%3],trim:'#c9a227',sleeve:['#4f5b6e','#6b4a34','#3e5a4a'][i%3],skin:['#f2b98b','#d99a6c','#f6c79c'][i%3],hair:['#3a2418','#7a4a24','#1f1410'][i%3],seed:i*5+1,vest:shirt(),hatFn:i%2?tophat('#3a3440'):null});
// ---------- props
// Babbage-style engine: columns of number wheels in a brass frame. origin bottom centre, ~620 tall at k=1
function engine(g,x,y,k,t,sp=1,o={}){at(g,x,y,k,0,()=>{const cols=o.cols||3,cw=120,wd=cols*cw;
 box(g,'#6b4226',-wd/2-60,-40,wd+120,40,6,9);box(g,BD,-wd/2-40,-640,wd+80,36,8,9);
 for(const q of[-1,1])box(g,BR,q*(wd/2+20)-16,-610,32,574,6,8);
 for(let c=0;c<cols;c++){const cx=-wd/2+cw/2+c*cw;box(g,'#7a5a30',cx-8,-606,16,566,4,5);
  for(let r=0;r<7;r++){const yy=-560+r*76,v=Math.floor(t*sp*(c+1)*1.7+r*3+c*7),roll=(t*sp*(c+1)*1.7)%1;
   P(g,r%2?BR:'#e8b85a',()=>g.ellipse(cx,yy,50,26,0,0,TAU),7);box(g,CR,cx-24,yy-20,48,40,6,5);
   g.save();g.beginPath();g.rect(cx-24,yy-20,48,40);g.clip();const dy=sp>0?-ease(clamp(roll*3-2))*40:0;text(g,String(((v%10)+10)%10),cx,yy+dy+3,34,{c:INK,st:0});text(g,String(((v+1)%10+10)%10),cx,yy+dy+43,34,{c:INK,st:0});g.restore()}}
 // crank
 at(g,wd/2+40,-330,1,t*sp*3,()=>{g.strokeStyle=INK;g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(80,0);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=10;g.stroke();E(g,'#8a5a2b',80,0,18,18,6)});E(g,BD,wd/2+40,-330,24,24,7);
 if(o.web){g.strokeStyle='rgba(240,240,240,.75)';g.lineWidth=3;for(let i=0;i<6;i++){g.beginPath();g.moveTo(-wd/2-40,-604);g.lineTo(-wd/2-40+Math.cos(i*.3)*170*o.web,-604+S(i*.3)*170*o.web);g.stroke()}for(let j=1;j<4;j++){g.beginPath();for(let i=0;i<6;i++)g.lineTo(-wd/2-40+Math.cos(i*.3)*j*42*o.web,-604+S(i*.3)*j*42*o.web);g.stroke()}}
 if(o.stack){box(g,'#4a4a52',wd/2-30,-860,60,220,6,8);for(let i=0;i<4;i++){const a=(t*1.3+i/4)%1;g.globalAlpha=1-a;E(g,'#ecebf2',wd/2-a*60,-880-a*200,20+a*46,18+a*40,0);g.globalAlpha=1}}
 if(o.horn){at(g,-wd/2-40,-560,1,-.5+S(t*8)*.05,()=>P(g,'#e0b050',()=>{g.moveTo(0,-14);g.lineTo(-120,-90);g.quadraticCurveTo(-170,0,-120,90);g.lineTo(0,14)},8))}})}
// punched card, centre origin
function card(g,x,y,k,r,seed=1){at(g,x,y,k,r,()=>{box(g,'#efe0b8',-80,-50,160,100,6,6);const q=rng(seed);g.fillStyle=INK;for(let i=0;i<4;i++)for(let j=0;j<7;j++)if(q()>.55){g.beginPath();g.arc(-60+j*20,-30+i*20,5,0,TAU);g.fill()}})}
function coinbag(g,x,y,k,r=0){at(g,x,y,k,r,()=>{P(g,'#c9a46a',()=>{g.moveTo(-60,0);g.quadraticCurveTo(-80,-90,-20,-110);g.lineTo(-30,-140);g.lineTo(30,-140);g.lineTo(20,-110);g.quadraticCurveTo(80,-90,60,0);g.quadraticCurveTo(0,14,-60,0)},8);text(g,'£',0,-52,64,{c:'#7a4a10',st:0})})}
function cat(g,x,y,k,t){at(g,x,y,k,0,()=>{P(g,'#f29a3a',()=>g.ellipse(0,40,90,70,0,0,TAU),8);for(const q of[-1,1])P(g,'#f29a3a',()=>{g.moveTo(q*30,-50);g.lineTo(q*70,-140);g.lineTo(q*90,-40)},8);P(g,'#f29a3a',()=>g.ellipse(0,-40,86,70,0,0,TAU),8);
 for(const q of[-1,1]){E(g,'#fff',q*32,-50,18,20,5);E(g,INK,q*32+3*S(t*2),-48,7,11,0)}P(g,'#e46a8a',()=>{g.moveTo(-10,-22);g.lineTo(10,-22);g.lineTo(0,-10)},4);g.strokeStyle=INK;g.lineWidth=4;for(const q of[-1,1])for(const d of[-8,6]){g.beginPath();g.moveTo(q*30,-14+d*.4);g.lineTo(q*110,-24+d*1.6);g.stroke()}
 g.beginPath();g.moveTo(-14,0);g.quadraticCurveTo(0,10,14,0);g.stroke();g.lineWidth=16;g.strokeStyle=INK;g.beginPath();g.moveTo(80,60);g.quadraticCurveTo(160,40+S(t*4)*30,150,-40);g.stroke();g.strokeStyle='#f29a3a';g.lineWidth=8;g.stroke()})}
function envlp(g,x,y,k,r,c=CR){at(g,x,y,k,r,()=>{box(g,c,-60,-40,120,80,6,6);g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(-58,-38);g.lineTo(0,6);g.lineTo(58,-38);g.stroke();E(g,RED,0,6,11,11,4)})}
// ---------- sets
function study(g,t,alt){g.fillStyle=alt?grad(g,-300,1200,'#2a1450','#5a2f86'):grad(g,-300,1200,'#7a4a2e','#b07a4a');g.fillRect(-600,-600,2400,1900);
 for(let i=0;i<3;i++){const x=40+i*380;box(g,alt?'#3a2060':'#5a3420',x,250,240,420,6,8);P(g,alt?'#9a7ad0':'#f6d99a',()=>g.rect(x+20,270,200,380),6);g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(x+120,270);g.lineTo(x+120,650);g.moveTo(x+20,460);g.lineTo(x+220,460);g.stroke()}
 if(alt)glow(g,540,700,700,'rgba(92,225,230,.25)');T.floor(g,1170,alt?'#5a3a7a':'#8a5a3a',alt?'#45285f':'#744a2e')}
function london(g,t){g.fillStyle=grad(g,-300,1150,'#9fb8c8','#e8d8b8','#f4c98a');g.fillRect(-600,-600,2400,1900);E(g,'#fff0c0',820,300,80,80,0);glow(g,820,300,380,'rgba(255,230,160,.5)');K.clouds(g,t,4,120);
 // skyline: Big Ben style clock tower and roofs
 const sk='#7a6a6a';for(let i=-2;i<8;i++){const x=i*170,h=140+((i*53)%90);P(g,sk,()=>{g.moveTo(x,1000);g.lineTo(x,1000-h);g.lineTo(x+80,1000-h-50);g.lineTo(x+160,1000-h);g.lineTo(x+160,1000)},6);box(g,'#4a3a3a',x+110,1000-h-60,22,50,2,4)}
 at(g,150,1000,1,0,()=>{box(g,'#c9a46a',-60,-560,120,560,4,8);box(g,'#c9a46a',-76,-640,152,90,6,8);E(g,CR,0,-595,40,40,6);g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(0,-595);g.lineTo(0,-622);g.moveTo(0,-595);g.lineTo(18,-588);g.stroke();P(g,'#5a4a3a',()=>{g.moveTo(-76,-640);g.lineTo(0,-780);g.lineTo(76,-640)},8)});
 T.floor(g,1000,'#b8a88a','#a8987a')}
function altSky(g,t){g.fillStyle=grad(g,-300,1150,'#1a1040','#6a2f9a','#ff9a6b');g.fillRect(-600,-600,2400,1900);T.stars(g,t,40,500);E(g,'#ffe0a8',860,330,70,70,0);glow(g,860,330,380,'rgba(255,170,120,.5)')}
function altCity(g,t){altSky(g,t);for(let i=-2;i<8;i++){const x=i*170,h=200+((i*71)%160);box(g,'#3a2a50',x,1000-h,160,h,4,6);for(let j=0;j<3;j++)box(g,S(t*2+i*3+j)>-.5?'#ffd864':'#6a4a3a',x+30+(j%2)*60,1000-h+30+j*60,40,40,4,4);box(g,'#4a4a52',x+120,1000-h-90,24,90,2,5);const a=(t*.8+i*.37)%1;g.globalAlpha=1-a;E(g,'#d8d0e8',x+132-a*40,1000-h-100-a*120,14+a*30,12+a*24,0);g.globalAlpha=1}
 // the alt clock tower has a punch-card face
 at(g,150,1000,1,0,()=>{box(g,'#9a7ad0',-60,-620,120,620,4,8);box(g,'#9a7ad0',-76,-700,152,90,6,8);card(g,0,-655,.6,0,4);P(g,'#4a3a6a',()=>{g.moveTo(-76,-700);g.lineTo(0,-840);g.lineTo(76,-700)},8)})}
function hall(g,t){g.fillStyle=grad(g,-300,1200,'#3a1f5a','#6a3f86');g.fillRect(-600,-600,2400,1900);for(let i=-1;i<5;i++)T.column(g,-30+i*286,150,1170,70,'#9a86b8','#7a66a0');P(g,'#2a1a40',()=>g.rect(-600,-600,2400,700),0);box(g,'#2a1a40',150,420,780,90,12,8);text(g,'BANK OF ENGLAND',540,468,60,{c:R.GOLD,st:12,sk:INK});T.floor(g,1170,'#5a3a7a','#45285f')}
function headline(g,t,lt){}
function museum(g,t){const bu=w('end','built');g.fillStyle=grad(g,-300,1200,'#e9e2d6','#cfc4b2');g.fillRect(-600,-600,2400,1900);for(let i=0;i<3;i++){box(g,'#8a6a3a',-170+i*480,310,300,380,4,8);box(g,['#5a7a6a','#7a5a4a','#4a5a7a'][i],-150+i*480,330,260,340,2,5)}{const lt2=t>w('end','century')?1:0;at(g,460,480,.85,0,()=>T.head(g,{...BAB,look:lt2?[0,-.9]:[.3,0],smile:-.2,brow:-.3-.4*lt2,eye:lt2?.7:1,sweat:lt2},t))}T.floor(g,1180,'#a89a86','#958774');
 engine(g,540,1180,.85,t,t>bu+.6?.8:0,{cols:4});for(const q of[-1,1]){box(g,'#c9a227',540+q*340-8,1080,16,160,4,6);E(g,'#c9a227',540+q*340,1080,16,16,5)}g.strokeStyle='#8f1832';g.lineWidth=14;g.beginPath();g.moveTo(200,1100);g.quadraticCurveTo(540,1160,880,1100);g.stroke();
 at(g,540,1260,1,0,()=>{box(g,'#f4efe2',-210,-46,420,92,6,6);text(g,'DIFFERENCE ENGINE No.2',0,-16,28,{c:INK,st:0});text(g,'DESIGNED 1849 · BUILT 1991',0,20,26,{c:'#8f1832',st:0})});
 // visitor photographing it with a phone
 char(g,860,1440,.85,{robe:'#3e6fa0',trim:'#f3b92e',sleeve:'#3e6fa0',skin:'#d99a6c',hair:'#1f1410',seed:6,look:[-.6,-.2],eye:.7,brow:.2,hl:[-130,-330],hr2:[-60,-360],armsFront:1,heldL:g=>{box(g,'#222',-30,-50,60,100,10,6);box(g,'#8fd3ff',-22,-40,44,76,4,0)}},t);
 const fl=prog(t,w('end','late'),w('end','late')+.25);if(fl>0&&fl<1){g.fillStyle=`rgba(255,255,255,${.6*(1-fl)})`;g.fillRect(-600,-600,2400,2600)}}
// ---------- shots
const shots=[
// hook: a working engine in Victorian London... rejected
[0,(g,lt,du,t)=>{const no=w('hook','no');cam(g,540,900,1.22-.05*prog(lt,0,3),0,()=>{london(g,t);glow(g,540,880,460,'rgba(255,220,140,.6)');engine(g,540,1260,.95,t,t<no?1.5:0);
 for(const q of[-1,1])char(g,540+q*350,1400,.75,{...CLERK(q>0?1:0),smile:1,eye:1.2,look:[-q*.8,-.2],hl:[-130,-380],hr2:[130,-380],armsFront:1},t)});
 const p=back(prog(t,no-.12,no+.08));if(p>0)at(g,540,860,lerp(2.4,1,clamp(p))*1,-.18,()=>{g.globalAlpha=clamp(p*2);g.strokeStyle=RED;g.lineWidth=26;g.beginPath();g.roundRect(-330,-120,660,240,30);g.stroke();text(g,'REJECTED',0,8,120,{c:RED,st:0});g.globalAlpha=1})}],
// Babbage and his engine
[s('babbage'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{study(g,t);engine(g,720,1260,1.05,t,1);char(g,250,1330,1,{...BAB,look:[.8,-.3],smile:1,eye:1.1,brow:.3,hl:[-140,-200],hr2:[180,-360],pointR:1},t);
 at(g,560,1300,1,0,()=>{box(g,'#f4efe2',-20,-90,170,80,6,6);text(g,'DO NOT',65,-66,26,{c:RED,st:0});text(g,'OIL THE CAT',65,-34,26,{c:INK,st:0})})})],
[w('babbage','calculating')-.1,(g,lt,du,t)=>cam(g,540,900,1.9-.15*prog(lt,0,du),.02,()=>{study(g,t);engine(g,540,1300,1.05,t,2.5);K.stars(g,540,760,330,t,6)})],
// money: bags of coins into the hopper, then years pass
[s('money'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{study(g,t);engine(g,760,1260,.85,t,.4);
 for(let i=0;i<5;i++){const p=prog(lt,i*.25,.4+i*.25);if(p>0&&p<1)coinbag(g,lerp(300,700,p),lerp(700,900,p)-S(p*Math.PI)*260,.8,p*5)}
 for(let i=0;i<Math.floor(prog(lt,.3,1.5)*5);i++)coinbag(g,760-110+i*55,1290-(i%2)*30,.55,(i-2)*.15);
 char(g,230,1330,1,{robe:'#1f2a44',trim:'#c9a227',sleeve:'#1f2a44',skin:'#e9b08a',hair:'#3a2418',seed:14,vest:shirt(),hatFn:tophat(),look:[.8,0],smile:.4,hl:[-120,-200],hr2:[190,-460],armsFront:1},t)});
 const n=Math.round(lerp(0,17000,ease(prog(lt,0,1.3))));text(g,'£'+n.toLocaleString('en-GB'),540,330,140,{c:R.GOLD,st:28})}],
[w('money','waited'),(g,lt,du,t)=>{const p=ease(prog(lt,0,du-.2)),yr=Math.round(lerp(1823,1842,p));cam(g,540,845,1,0,()=>{study(g,t);engine(g,760,1260,.85,t,0,{web:p,cols:2});
 char(g,280,1330,1,{...BAB,hair:p>.5?'#e8e4dc':'#a9a39a',hatFn:chops(p>.5?'#e8e4dc':'#a9a39a'),beard:p>.3?(p>.5?'#e8e4dc':'#a9a39a'):null,eye:lerp(1.1,.45,p),brow:.8*p,look:[.6,.3],hl:[-120,-140],hr2:[120,-140],sweat:p>.6},t)});
 const r=rng(3);for(let i=0;i<6;i++){const a=(lt*1.2+i/6)%1;at(g,540+(r()-.5)*700+a*200,300+a*900,.9,a*6,()=>box(g,CR,-50,-40,100,80,6,5))} at(g,540,330,1,S(t*30)*.03*(p<1),()=>{box(g,CR,-200,-110,400,220,14,9);box(g,RED,-200,-110,400,60,14,9);text(g,'YEAR',0,-80,40,{c:'#fff',st:0});text(g,String(yr),0,40,110,{c:INK,st:0})});
}],
// punch cards and Ada
[s('cards'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{study(g,t);at(g,720,1260,1,0,()=>{box(g,'#7a5a30',-220,-640,440,640,14,9);for(let r=0;r<4;r++)for(let c=0;c<4;c++)at(g,-150+c*100,-540+r*120,1,t*(r%2?2:-2)*(c+1)*.4,()=>{E(g,BR,0,0,40,40,7);for(let i=0;i<6;i++){g.fillStyle=INK;g.beginPath();g.arc(Math.cos(i)*40,S(i)*40,6,0,TAU);g.fill()}})});
 for(let i=0;i<9;i++){const a=((t*.35+i/9)%1);const x=lerp(470,90,a),y=lerp(820,420,a)+S(a*TAU)*30;card(g,x,y,.85,-.5+a*.6,i+2)}
 const ap=out(prog(t,w('cards','Ada')-.3,w('cards','Ada')+.2));if(ap>0){char(g,lerp(-200,250,ap),1340,1,{...ADA,look:[.6,.4],smile:1,eye:.9,hl:[-120,-200],hr2:[150,-260],heldR:g=>{at(g,0,0,1,-.3,()=>{box(g,CR,-30,-60,90,190,4,6);g.fillStyle='rgba(27,16,20,.55)';for(let i=0;i<6;i++)g.fillRect(-20,-40+i*26,i%2?50:70,8)})}},t)}})],
// Peel pulls the plug (literally)
[s('peel'),(g,lt,du,t)=>{const pl=w('peel','plug'),pp=prog(t,pl-.35,pl+.05),dr=prog(t,pl,e('peel')+.4);cam(g,540,845,1,0,()=>{london(g,t);
 char(g,850,1010,.62,{...BAB,look:[-.8,0],eye:dr>0?1.4:1,brow:dr>0?1:0,mouth:dr>0?.8:0,hl:dr>0?[-170,-520]:[-150,-300],hr2:dr>0?[170,-520]:[150,-300],armsFront:1},t);at(g,620,1180,.85,0,()=>{const lv=lerp(250,12,dr);P(g,'#e8e4dc',()=>{g.moveTo(-380,-300);g.lineTo(380,-300);g.quadraticCurveTo(380,0,250,0);g.lineTo(-250,0);g.quadraticCurveTo(-380,0,-380,-300)},10);g.save();g.beginPath();g.moveTo(-370,-290);g.lineTo(370,-290);g.quadraticCurveTo(370,-10,250,-10);g.lineTo(-250,-10);g.quadraticCurveTo(-370,-10,-370,-290);g.clip();g.fillStyle='#f3c94a';g.fillRect(-400,-10-lv,800,lv);for(let i=0;i<14;i++)E(g,'#e0a820',-330+i*50,-10-lv+6+S(t*6+i)*3,22,10,4);if(dr>0&&dr<1){g.strokeStyle='#e0a820';g.lineWidth=8;for(let i=0;i<3;i++){g.beginPath();g.arc(0,-40,30+i*30+((t*80)%30),Math.PI*1.1,Math.PI*1.9);g.stroke()}}g.restore();
  for(const q of[-1,1])box(g,'#c9a227',q*300-20,0,40,50,8,7);text(g,'FUNDING',0,-150,80,{c:INK,st:14,sk:'#fff'})});
 const hy=lerp(1170,700,ease(pp));g.strokeStyle='#8a8a92';g.lineWidth=10;g.setLineDash([14,8]);g.beginPath();g.moveTo(620,hy);g.lineTo(620,1150);g.stroke();g.setLineDash([]);E(g,'#2a2a30',620,hy+6,46,22,7);
 char(g,170,1350,.92,{...PEEL,look:[.7,-.3],smile:.4,brow:-.5,eye:.75,lean:-.05,hl:[-120,-150],hr2:[(620-170)/.92,(hy-1350)/.92],armsFront:1},t);
})}],
[s('still'),(g,lt,du,t)=>cam(g,540,900,1.3,.01*S(t*14),()=>{london(g,t);box(g,'#5a3420',200,1200,680,60,8,9);for(let i=0;i<6;i++)at(g,300+i*90,1190-Math.abs(S(t*9+i))*30*(talk('still',t)>0),1,i*.2,()=>box(g,CR,-40,-50,80,100,4,5));
 char(g,540,1480,1.1,{...PEEL,mouth:talk('still',t),eye:1.2,brow:-1,skin:'#f29a7e',hl:[-170,-300-Math.abs(S(t*9))*120],hr2:[160,-160],armsFront:1},t)})],
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// alt: Peel signs the cheque
[s('cheque'),(g,lt,du,t)=>{const sg=prog(t,w('cheque','signs'),w('cheque','cheque')+.4);cam(g,540,845,1,0,()=>{study(g,t,1);
 at(g,540,700,1,-.03,()=>{box(g,'#eaf6ff',-400,-180,800,360,10,10);text(g,'PAY MR BABBAGE',-60,-110,50,{c:INK,st:0});text(g,'WHATEVER HE NEEDS',-30,-30,48,{c:R.PU,st:0});g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(40,110);g.lineTo(360,110);g.stroke();
  g.strokeStyle='#1b2a8a';g.lineWidth=7;g.beginPath();const n=Math.floor(sg*40);for(let i=0;i<=n;i++){const a=i/40;g.lineTo(60+a*280,90-S(a*30)*24-a*20)}g.stroke()});
 char(g,260,1330,1,{...PEEL,look:[.6,-.6],smile:.8,eye:.9,hl:[-130,-200],hr2:[190,-560+S(t*20)*10*(sg>0&&sg<1)],armsFront:1},t);
 const ch=sg>=1;char(g,820,1330,1,{...BAB,look:[-.5,-.5],smile:ch?1:.2,eye:ch?1.3:1,brow:ch?.5:0,hl:ch?[-150,-500-Math.abs(S(t*10))*40]:[-120,-150],hr2:ch?[150,-500-Math.abs(S(t*10+1))*40]:[120,-150],armsFront:1},t);if(ch)K.stars(g,820,800,240,t,6)});R.glitch(g,lt,1);R.chip(g,t)}],
// alt 1850: bank full of steam computers
[s('banks'),(g,lt,du,t)=>{cam(g,540,845,1+.04*prog(lt,0,du),0,()=>{hall(g,t);for(let i=0;i<3;i++)engine(g,180+i*360,1200,.6,t+i,1.5,{stack:1});
 at(g,540,1290,1,0,()=>{box(g,'#f4efe2',-180,-80,360,90,6,7);text(g,'CLERKS WANTED',0,-36,36,{c:INK,st:0});g.strokeStyle=RED;g.lineWidth=10;g.beginPath();g.moveTo(-170,-30);g.lineTo(170,-50);g.stroke()});
 char(g,880,1440,.75,{...CLERK(2),eye:.1,mouth:0,lean:-.15,hl:[-100,-100],hr2:[100,-100]},t);const z=(t*.8)%1;g.globalAlpha=1-z;text(g,'z',940+z*40,1060-z*80,50+z*20,{c:'#fff',st:8});g.globalAlpha=1});R.year(g,'1850',prog(lt,0,.3));R.glitch(g,lt,2);R.chip(g,t)}],
// alt: the banker gets a waltz
[s('waltz'),(g,lt,du,t)=>{const wl=w('waltz','waltz');cam(g,540,880,1.1,0,()=>{hall(g,t);engine(g,780,1240,.7,t,wl>t?1:3,{horn:1});
 for(let i=0;i<6;i++){const a=((t*.6+i/6)%1);if(t>wl-.6)at(g,500-a*360,820-a*260+S(t*4+i)*30,1,S(t*3+i)*.3,()=>{g.globalAlpha=1-a;E(g,INK,0,0,20,15,0,-.4);g.fillStyle=INK;g.fillRect(16,-70,7,70);if(i%2)g.fillRect(16,-70,36,10);g.globalAlpha=1})}
 // paper tape of music instead of numbers
 at(g,560,1060,1,0,()=>{box(g,CR,-30,0,60,220,2,5);for(let i=0;i<4;i++){E(g,INK,-6,30+i*50,9,7,0);g.fillStyle=INK;g.fillRect(2,0+i*50,4,30)}});
 char(g,320,1460,1.1,{...BANK,mouth:talk('waltz',t),eye:1.2,brow:-.9,skin:'#f08a70',hl:[-160,-260],hr2:[170,-450-Math.abs(S(t*8))*40],pointR:1},t)});R.glitch(g,lt,3);R.chip(g,t)}],
// alt 1870: the Victorian internet
[s('net'),(g,lt,du,t)=>{const vi=w('net','Victorian');cam(g,540,845,1,0,()=>{altCity(g,t);const px=[-60,330,720,1110],wy=[560,600,560,600];
 for(let i=0;i<px.length;i++){box(g,'#5a3a2a',px[i]-12,wy[i],24,1000-wy[i]+260,4,7);box(g,'#5a3a2a',px[i]-70,wy[i],140,20,4,6)}
 for(const dy of[0,40]){g.strokeStyle=INK;g.lineWidth=5;g.beginPath();for(let i=0;i<px.length-1;i++){g.moveTo(px[i]+(dy?40:-40),wy[i]+dy);g.quadraticCurveTo((px[i]+px[i+1])/2,Math.max(wy[i],wy[i+1])+80+dy,px[i+1]+(dy?40:-40),wy[i+1]+dy)}g.stroke()}
 for(let i=0;i<5;i++){const a=(t*.5+i/5)%1,sx=a*3,k=Math.floor(sx),f=sx-k;if(k<3){const x=lerp(px[k],px[k+1],f)+(i%2?40:-40),y=lerp(wy[k],wy[k+1],f)+(i%2?40:0)+S(f*Math.PI)*80-30;envlp(g,x,y,.9,S(t*5+i)*.2)}}
 engine(g,260,1330,.72,t,1.2,{stack:1});engine(g,820,1330,.72,t+2,1.2,{stack:1});
 const p=back(prog(t,vi-.15,vi+.2));if(p>0)at(g,540,1080,p,-.04,()=>{box(g,R.PU,-360,-70,720,140,20,9);text(g,'THE WORLD WIDE WIRE',0,4,52,{c:'#fff',st:0})})});R.year(g,'1870',prog(lt,0,.3));R.glitch(g,lt,4);R.chip(g,t)}],
// alt: cats
[s('cats'),(g,lt,du,t)=>{cam(g,540,860,1+.05*prog(lt,0,du),0,()=>{study(g,t,1);
 at(g,540,760,1,0,()=>{box(g,'#7a5a30',-320,-300,640,520,24,10);box(g,'#f4ecd8',-270,-250,540,400,8,8);g.save();g.beginPath();g.rect(-270,-250,540,400);g.clip();g.strokeStyle='rgba(27,16,20,.18)';g.lineWidth=3;for(let i=0;i<40;i++){g.beginPath();g.moveTo(-270,-250+i*10);g.lineTo(270,-250+i*10);g.stroke()}cat(g,0,0,1.25,t);g.restore();
  for(const q of[-1,1])E(g,BR,q*250,190,24,24,7);text(g,'♥ '+Math.round(lerp(1,9999,ease(prog(lt,.3,du)))),0,190,48,{c:RED,st:8,sk:INK})});
 for(let i=0;i<7;i++){const a=prog(lt,.4+i*.22,.9+i*.22);if(a>0)at(g,lerp(540,[150,930,120,960,230,860,540][i],out(a)),lerp(1100,[1180,1200,1330,1320,1440,1450,1400][i],out(a)),.8,(i-3)*.12,()=>{box(g,CR,-90,-80,180,160,6,6);cat(g,0,10,.6,t+i)})}});R.glitch(g,lt,5);R.chip(g,t)}],
// alt 1900: the Queen's junk mail
[s('queen'),(g,lt,du,t)=>{const am=w('queen','amused');cam(g,540,860,1,0,()=>{altSky(g,t);at(g,540,0,1,0,()=>{for(let i=-1;i<5;i++)T.column(g,-30+i*286,150,1170,70,'#c9b0e0','#a890c8')});T.floor(g,1170,'#7a3a5a','#5a2a44');
 T.throne(g,540,1250,.9);
 const tx=[['YOU HAVE WON','A DUKEDOM!'],['HOT CRUMPETS','IN YOUR AREA'],['A PRINCE','NEEDS £5'],['CLICK','THIS LEVER!']];
 for(let i=0;i<14;i++){const p=prog(lt,.1+i*.12,.6+i*.12);if(p>0){const r=rng(i+5),x=lerp(540,140+r()*800,out(p)),y=lerp(-100,1150+r()*250,out(p));envlp(g,x,y,1.1,(r()-.5)*1.2+(1-p)*4,i%3?CR:'#ffe7a0')}}
 char(g,540,1330,1,{...QUEEN,look:[0,.1],eye:t>am-.4?.55:.9,brow:t>am-.4?-.5:0,smile:-.3,hl:[-140,-180],hr2:[140,-180]},t);
 for(let i=0;i<4;i++){const p=back(prog(lt,.6+i*.35,1+i*.35));if(p>0)at(g,[250,830,250,830][i],[480,560,760,830][i],p,[-.1,.08,.06,-.06][i],()=>{box(g,'#fff7d8',-200,-74,400,148,14,8);text(g,tx[i][0],0,-28,44,{c:R.PU,st:0});text(g,tx[i][1],0,30,44,{c:RED,st:0})})}});R.year(g,'1900',prog(lt,0,.3));R.glitch(g,lt,6);R.chip(g,t)}],
// our timeline: the museum
[s('end'),(g,lt,du,t)=>{cam(g,540,860,1.08-.06*prog(lt,0,du),0,()=>museum(g,t));R.chip(g,t,false)}],
[w('end','It'),(g,lt,du,t)=>{const q=ease(prog(lt,.85,2));cam(g,lerp(560,520,q),lerp(960,700,q),1.62,0,()=>{museum(g,t);if(lt<.9)K.stars(g,540,800,300,t,6)});R.chip(g,t,false)}],
];
K.run(shots,{head:['BRITAIN SAID NO','TO COMPUTERS',96,R.CY],until:'babbage',events:[[0,'whoosh',.5],[w('hook','no')-.05,'slam',.6],[s('babbage')-.1,'whoosh',.5],[w('babbage','calculating')-.1,'tick',.6],[s('money'),'whoosh',.4],[s('money')+.6,'ding',.4],[w('money','waited'),'rewind',.4],[s('cards'),'whoosh',.4],[s('peel'),'whoosh',.4],[e('peel')+.05,'pop',.7],[s('still'),'slam',.4],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('cheque')+.1,'whoosh',.5],[e('cheque'),'ding',.5],[s('banks'),'whoosh',.5],[s('waltz'),'whoosh',.4],[s('net'),'whoosh',.5],[s('cats'),'pop',.5],[s('queen'),'whoosh',.4],[s('end'),'whoosh',.5],[w('end','late'),'tick',.5]]});
