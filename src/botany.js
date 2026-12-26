const L=require('./lib'),T=require('./toon'),K=require('./kit')('botany'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,shade,at,cam,char,grad,glow,puff,dust,rng}=T,{s,e,w,talk}=K;
// ---------- hats and cast
const tricorn=(c='#1d1a2a',tr='#e6b53a')=>g=>{const f=()=>{g.moveTo(-138,-62);g.quadraticCurveTo(-118,-186,0,-180);g.quadraticCurveTo(118,-186,138,-62);g.quadraticCurveTo(70,-104,0,-96);g.quadraticCurveTo(-70,-104,-138,-62)};P(g,c,f,9);
 g.strokeStyle=tr;g.lineWidth=8;g.beginPath();g.moveTo(-128,-70);g.quadraticCurveTo(-70,-108,0,-100);g.quadraticCurveTo(70,-108,128,-70);g.stroke();E(g,tr,58,-120,12,12,5)};
const beret=(c='#1d1a2a')=>g=>{P(g,c,()=>g.ellipse(-10,-98,118,46,-.14,0,TAU),8);E(g,c,30,-144,12,9,5)};
const stache=c=>g=>K.stache(g,c);
const both=(...f)=>(g,t)=>f.forEach(h=>h(g,t));
const cork=g=>{P(g,'#c9a46a',()=>g.ellipse(0,-92,170,34,0,0,TAU),8);P(g,'#c9a46a',()=>{g.moveTo(-96,-96);g.quadraticCurveTo(-90,-196,0,-198);g.quadraticCurveTo(90,-196,96,-96)},8);box(g,'#7a4a2a',-96,-118,192,20,4,5);
 for(let i=0;i<5;i++){const x=-140+i*70;g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(x,-80);g.lineTo(x,-30);g.stroke();box(g,'#b8864a',x-9,-32,18,28,5,5)}};
const LP={robe:'#2f4f8f',trim:'#d8304c',sleeve:'#2f4f8f',skin:'#efb084',hair:'#ebe7df',hatFn:tricorn(),seed:5};
const BR={robe:'#c22a2a',trim:'#f3ede0',sleeve:'#c22a2a',skin:'#f2b98b',hair:'#ebe7df',hatFn:tricorn('#14101c','#f3ede0'),seed:8};
const SCI=i=>({robe:['#6d7d54','#8a5a3c','#5b6b9a'][i%3],trim:'#e8c07a',sleeve:['#6d7d54','#8a5a3c','#5b6b9a'][i%3],skin:['#f2c49a','#e9a77c','#f6c79c'][i%3],hair:['#ebe7df','#6b4a34','#3a2418'][i%3],seed:i*5+1});
const BAKER={robe:'#f3ede0',trim:'#2f5f8a',sleeve:'#f3ede0',skin:'#efb084',hatFn:both(beret('#1d1a2a'),stache('#3a2418')),seed:3};
// ---------- props
// waving flag, hoist at x,y. kind: 'fr' (white royal flag, 1788) or 'uk' (1606 union flag)
function flag(g,x,y,kind,t,s=1){at(g,x,y,s,0,()=>{const wv=(u,v)=>[u,v+S(t*6-u*.05)*u*.07];const f=()=>{for(let i=0;i<=10;i++)g.lineTo(...wv(i*15,0));for(let i=10;i>=0;i--)g.lineTo(...wv(i*15,100))};
 shade(g,f,()=>{if(kind=='fr'){g.fillStyle='#f6f3ea';g.fillRect(0,-30,160,160);for(const[a,b]of[[40,30],[110,30],[75,75]]){const[u,v]=wv(a,b);g.fillStyle='#d9a628';g.beginPath();g.arc(u,v,9,0,TAU);g.fill();g.beginPath();g.arc(u-9,v-6,6,0,TAU);g.arc(u+9,v-6,6,0,TAU);g.fill()}}
  else{g.fillStyle='#1f3f8f';g.fillRect(0,-30,160,160);g.save();g.transform(1,.1,0,1,0,-4);g.strokeStyle='#fff';g.lineWidth=18;g.beginPath();g.moveTo(0,0);g.lineTo(150,100);g.moveTo(150,0);g.lineTo(0,100);g.stroke();g.lineWidth=30;g.beginPath();g.moveTo(75,-10);g.lineTo(75,110);g.moveTo(0,50);g.lineTo(150,50);g.stroke();g.strokeStyle='#c8102e';g.lineWidth=16;g.stroke();g.restore()}
  g.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<5;i++){const[u]=wv(i*30+15,0);g.fillRect(u,-30,8,160)}});P(g,null,f,7)})}
function pole(g,x,y0,y1,kind,t,s=1){g.strokeStyle=INK;g.lineWidth=16*s;g.lineCap='round';g.beginPath();g.moveTo(x,y0);g.lineTo(x,y1);g.stroke();g.strokeStyle='#b07a42';g.lineWidth=8*s;g.stroke();E(g,'#e6b53a',x,y1-8*s,12*s,12*s,5);flag(g,x+4*s,y1,kind,t,s)}
// tall ship, origin at waterline centre, ~800 wide at k=1
function ship(g,x,y,k,t,o={}){at(g,x,y,k,S(t*1.4+(o.ph||0))*.025,()=>{const hull=()=>{g.moveTo(-420,-140);g.lineTo(-300,-120);g.lineTo(330,-120);g.lineTo(420,-150);g.quadraticCurveTo(400,20,300,50);g.lineTo(-310,50);g.quadraticCurveTo(-400,0,-420,-140)};
 const ms=[[-200,-500],[40,-640],[250,-470]];for(const[mx,mt]of ms){g.strokeStyle=INK;g.lineWidth=20;g.beginPath();g.moveTo(mx,-120);g.lineTo(mx,mt);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=10;g.stroke()}
 g.strokeStyle='rgba(27,16,20,.6)';g.lineWidth=3;for(const[mx,mt]of ms){g.beginPath();g.moveTo(mx,mt);g.lineTo(mx-140,-130);g.moveTo(mx,mt);g.lineTo(mx+140,-130);g.stroke()}
 const sc=o.sail||'#f4ecd8',fu=o.furl;for(const[mx,mt]of ms){const h=(-120-mt);for(let j=0;j<2;j++){const top=mt+20+j*h*.45,bot=top+h*.38,ww=(j?130:105)*(mx==40?1.1:1);if(fu){box(g,sc,mx-ww,top,ww*2,22,10,6);continue}
  P(g,sc,()=>{g.moveTo(mx-ww,top);g.lineTo(mx+ww,top);g.quadraticCurveTo(mx+ww+30,(top+bot)/2,mx+ww,bot);g.lineTo(mx-ww,bot);g.quadraticCurveTo(mx-ww+30,(top+bot)/2,mx-ww,top)},7);g.fillStyle='rgba(120,90,60,.15)';g.fillRect(mx+ww*.3,top+6,ww*.6,bot-top-12)}}
 P(g,o.hull||'#6b3f22',hull,10);shade(g,hull,()=>{g.fillStyle=o.trim||'#e6b53a';g.fillRect(-500,-92,1000,20);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-500,10,1000,60);g.fillStyle='#2a1810';for(let i=0;i<7;i++)g.fillRect(-270+i*85,-58,34,30)});
 if(o.name)text(g,o.name,30,-15,40,{c:'#f3ede0',st:8,sk:INK});
 if(o.flag){g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(-400,-140);g.lineTo(-400,-260);g.stroke();flag(g,-400,-260,o.flag,t,.75);flag(g,40,-640,o.flag,t,.6)}
 if(o.deck)o.deck(g)})}
function sea(g,t,y0,c='#3d8fc0'){g.fillStyle=c;g.fillRect(-600,y0,2400,1400);for(let r=0;r<6;r++){g.strokeStyle='rgba(255,255,255,.38)';g.lineWidth=6;g.beginPath();for(let x=-600;x<1700;x+=40)g.lineTo(x-((t*50*(1+r*.3))%80),y0+26+r*64+S(x*.02+t*2+r)*7);g.stroke()}g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(-600,y0);g.lineTo(1700,y0);g.stroke()}
function gum(g,x,y,k,c='#7f9a5a'){at(g,x,y,k,0,()=>{P(g,'#e8e2d2',()=>{g.moveTo(-26,0);g.quadraticCurveTo(-10,-200,-40,-420);g.lineTo(-10,-420);g.quadraticCurveTo(10,-260,40,-430);g.lineTo(60,-420);g.quadraticCurveTo(26,-200,26,0)},8);g.fillStyle='rgba(150,130,110,.4)';g.fillRect(-6,-300,10,90);
 for(const[a,b,r]of[[-60,-450,90],[60,-470,100],[0,-560,95],[-120,-380,60],[130,-400,62]])E(g,c,a,b,r,r*.62,8);g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(-20,-590,50,22,0,0,TAU);g.fill()})}
function realSky(g,t){g.fillStyle=grad(g,-300,1000,'#6ab8e6','#c4e8f2','#fff0c8');g.fillRect(-600,-600,2400,2000);E(g,'#fff6c8',860,300,78,78,0);glow(g,860,300,420,'rgba(255,240,170,.55)');K.clouds(g,t,4,80)}
function altSky(g,t){g.fillStyle=grad(g,-300,1000,'#2a0f5c','#a04ad0','#ffb86e');g.fillRect(-600,-600,2400,2000);T.stars(g,t,40,450);E(g,'#ffe0a8',840,330,78,78,0);glow(g,840,330,420,'rgba(255,170,120,.55)')}
// beach: sea from y=880, sand from y=1060
function beach(g,t,alt,o={}){alt?altSky(g,t):realSky(g,t);P(g,alt?'#6a4a8a':'#7a9a6a',()=>{g.moveTo(-600,880);g.quadraticCurveTo(-200,760,200,860);g.lineTo(200,880)},0);sea(g,t,880,alt?'#5763c8':'#3d8fc0');
 const sd=()=>{g.moveTo(-600,1060);g.quadraticCurveTo(540,1010,1700,1060);g.lineTo(1700,2000);g.lineTo(-600,2000)};P(g,alt?'#efb98e':'#f0d39a',sd,9);shade(g,sd,()=>{const r=rng(5);for(let i=0;i<26;i++)E(g,alt?'rgba(170,90,90,.25)':'rgba(170,120,60,.25)',r()*1600-260,1100+r()*800,14+r()*24,5+r()*6,0)});
 if(o.trees!==0){gum(g,-30,1140,1.05,alt?'#6aa07a':'#7f9a5a');gum(g,1110,1170,1.15,alt?'#6aa07a':'#7f9a5a')}}
function kanga(g,x,y,k,t,o={}){const hop=o.hop?Math.abs(S(t*o.hop))*70:0,c=o.c||'#c98a4b',b='#efcc9c';at(g,x,y-hop*k,k,0,()=>{g.scale(o.flip?-1:1,1);g.rotate(o.lean||0);
 for(const[cc,ww]of[[INK,62],[c,44]]){g.strokeStyle=cc;g.lineWidth=ww;g.lineCap='round';g.beginPath();g.moveTo(-50,-120);g.quadraticCurveTo(-170,-40,-270,-14);g.stroke()}
 P(g,c,()=>g.ellipse(40,-12,96,22,0,0,TAU),8);P(g,c,()=>g.ellipse(-10,-110,92,108,-.2,0,TAU),9);const bd=()=>g.ellipse(25,-235,78,128,.18,0,TAU);P(g,c,bd,9);shade(g,bd,()=>{g.fillStyle=b;g.beginPath();g.ellipse(55,-215,44,96,.18,0,TAU);g.fill()});
 const ar=o.arm??0;for(const q of[0,1]){g.strokeStyle=INK;g.lineWidth=30;g.lineCap='round';g.beginPath();g.moveTo(70+q*10,-300);g.lineTo(122+q*16+ar*20,-252-ar*90);g.stroke();g.strokeStyle=c;g.lineWidth=16;g.stroke()}
 if(o.held)at(g,130,-250-ar*90,1,0,()=>o.held(g));
 at(g,60,-385,1,o.tilt||0,()=>{for(const q of[-1,1])P(g,c,()=>g.ellipse(-20+q*24,-62,20,50,q*.25,0,TAU),7);P(g,c,()=>g.ellipse(0,0,62,56,0,0,TAU),9);P(g,b,()=>g.ellipse(58,18,52,34,.15,0,TAU),8);E(g,INK,104,10,13,11,0);
  const ey=o.eye??1;E(g,'#fff',16,-12,20,22*Math.min(ey,1.3),6);g.fillStyle=INK;g.beginPath();g.arc(22+(o.look||[0,0])[0]*7,-10+(o.look||[0,0])[1]*7,8,0,TAU);g.fill();
  if(o.mouth){g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.arc(70,34,18,.2,Math.PI-.4);g.stroke()}if(o.hat)o.hat(g)});})}
function croissant(g,x,y,k=1,r=0,c='#e2a548'){at(g,x,y,k,r,()=>{for(const i of[-2,2,-1,1,0]){const a=i*.48,rx=50-Math.abs(i)*10,ry=42-Math.abs(i)*8;at(g,S(a)*92,92-Math.cos(a)*92,1,a,()=>{P(g,i%2?'#d8953a':c,()=>g.ellipse(0,0,rx,ry,0,0,TAU),7)})}g.fillStyle='rgba(255,240,200,.45)';g.beginPath();g.ellipse(-10,-24,22,8,-.2,0,TAU);g.fill()})}
function snail(g,x,y,k,t,o={}){at(g,x,y,k,0,()=>{g.scale(o.flip?-1:1,1);const sq=S(t*4+(o.ph||0))*6;P(g,'#b8a080',()=>{g.moveTo(-70-sq,0);g.quadraticCurveTo(-40,-30,40,-26);g.quadraticCurveTo(80,-40,84,-70);g.lineTo(100,-70);g.quadraticCurveTo(104,-10,70,0)},6);
 for(const q of[0,18]){g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(84+q*.4,-66);g.lineTo(80+q,-110);g.stroke();E(g,'#fff',80+q,-112,8,8,4)}
 P(g,o.shell||'#9a5a2a',()=>g.arc(0,-60,52,0,TAU),7);g.strokeStyle=INK;g.lineWidth=5;g.beginPath();for(let a=0;a<12;a+=.2)g.lineTo(S(a)*a*4,-60+Math.cos(a)*a*4);g.stroke()})}
function bubble(g,x,y,w,h,lines,p,o={}){if(p<=0)return;at(g,x,y,back(p),0,()=>{box(g,'#fff',-w/2,-h/2,w,h,40,9);P(g,'#fff',()=>{const tx=o.tail??-60;g.moveTo(tx-30,h/2-6);g.lineTo(tx-60,h/2+70);g.lineTo(tx+30,h/2-6)},9);g.fillStyle='#fff';g.fillRect((o.tail??-60)-34,h/2-18,68,22);
 lines.forEach((l,i)=>text(g,l,0,-((lines.length-1)*(o.z||60))/2+i*(o.z||60),o.z?o.z*.9:54,{c:o.c||INK,st:0}))})}
function sign(g,x,y,lines,o={}){at(g,x,y,o.k||1,o.r||0,()=>{const ww=o.w||300,hh=o.h||(lines.length*56+40);g.strokeStyle=INK;g.lineWidth=20;g.beginPath();g.moveTo(0,0);g.lineTo(0,-hh-80);g.stroke();g.strokeStyle='#8a5a2b';g.lineWidth=10;g.stroke();
 box(g,o.c||'#f4e6c4',-ww/2,-hh-120,ww,hh,10,8);lines.forEach((l,i)=>text(g,l,0,-hh-120+46+i*56,o.z||44,{c:o.tc||INK,st:0}))})}
function tent(g,x,y,k,c='#efe6d2'){at(g,x,y,k,0,()=>{P(g,c,()=>{g.moveTo(-150,0);g.lineTo(0,-210);g.lineTo(150,0)},9);P(g,'#3a2a20',()=>{g.moveTo(-40,0);g.lineTo(0,-120);g.lineTo(40,0)},6)})}
function cockatoo(g,x,y,k,t){at(g,x,y,k,0,()=>{const fl=S(t*12)*.6;E(g,'#fbfbf4',0,0,60,34,7);E(g,'#fbfbf4',56,-20,30,28,7);P(g,'#f5d03a',()=>{g.moveTo(50,-44);g.quadraticCurveTo(60,-100,90,-90);g.quadraticCurveTo(70,-70,70,-40)},5);P(g,'#3a3a40',()=>{g.moveTo(84,-22);g.lineTo(108,-14);g.lineTo(84,-6)},4);E(g,INK,64,-24,5,5,0);
 at(g,-10,-10,1,fl,()=>P(g,'#f0f0e6',()=>{g.moveTo(-10,0);g.quadraticCurveTo(-60,-90,-110,-70);g.quadraticCurveTo(-70,-20,-10,10)},6))})}
function telescope(g){at(g,0,0,1,-.25,()=>{box(g,'#c98a3c',-10,-14,150,28,8,6);box(g,'#e0b050',130,-18,40,36,6,6)})}
function potplant(g){box(g,'#b0583a',-30,-10,60,50,6,6);for(const a of[-.6,0,.6])at(g,0,-10,1,a,()=>P(g,'#5fa04a',()=>g.ellipse(0,-50,16,44,0,0,TAU),5))}
function realSea(g,t,o={}){realSky(g,t);sea(g,t,o.y||1050,o.c)}
// ---------- shots
const G=(g,lt,t,n,yr,yp)=>{if(yr)R.year(g,yr,yp??prog(lt,0,.3));R.glitch(g,lt,n);R.chip(g,t)};
const shots=[
// hook: French frigate sails in
[0,(g,lt,du,t)=>cam(g,540,845,1.04-.04*prog(lt,0,3),0,()=>{realSea(g,t,{y:1040});P(g,'#8aa86a',()=>{g.moveTo(-600,1040);g.quadraticCurveTo(-200,930,140,1000);g.lineTo(240,1040)},8);
 ship(g,lerp(1250,640,out(prog(lt,0,2.6))),1230,1.15,t,{flag:'fr',name:'BOUSSOLE',deck:g=>char(g,-280,-120,.5,{...LP,look:[-1,0],smile:1,eye:1,hl:[-130,-290],hr2:[-150,-330],heldR:g=>at(g,0,0,1,Math.PI,telescope),armsFront:1},t)});cockatoo(g,lerp(-100,700,prog(lt,0,3.5)),560+S(t*3)*30,.8,t)})],
// "too late": the flag is already planted
[w('hook','just')-.1,(g,lt,du,t)=>cam(g,540,860,1.12,0,()=>{beach(g,t,0,{trees:0});gum(g,880,1120,1);pole(g,640,1110,560,'uk',t,1.6);tent(g,880,1110,.9,'#e8dcc0');sign(g,450,1110,['TAKEN'],{w:240,z:56,c:'#fff4d0',tc:'#c8102e',r:-.06});
 char(g,190,1440,1.05,{...LP,look:[1,-.4],eye:1.35,brow:1,mouth:.55,hl:[-140,-220],hr2:[170,-200],heldR:telescope,sweat:1},t)})],
// two ships, science voyage
[s('ships'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{realSea(g,t,{y:1000});ship(g,lerp(300,360,lt/du),1150,.78,t,{flag:'fr',name:'BOUSSOLE'});ship(g,lerp(780,840,lt/du),1340,.92,t,{flag:'fr',name:'ASTROLABE',ph:2})})],
[w('ships','science')-.1,(g,lt,du,t)=>cam(g,540,860,1.05,0,()=>{realSky(g,t);box(g,'#a8743c',-600,1100,2400,900,0,9);g.strokeStyle='rgba(60,30,10,.35)';g.lineWidth=6;for(let i=0;i<8;i++){g.beginPath();g.moveTo(-600,1160+i*80);g.lineTo(1700,1160+i*80);g.stroke()}box(g,'#7a4a24',-600,1050,2400,50,0,8);
 const bx=lerp(1000,600,prog(lt,0,1.6)),by=620+S(t*4)*40;cockatoo(g,bx,by,.9,t);
 char(g,180,1360,.85,{...SCI(1),look:[.4,-1],eye:1.1,smile:.6,hl:[-140,-150],hr2:[60,-430],heldR:telescope,armsFront:1},t);
 char(g,540,1380,.9,{...SCI(0),look:[0,.3],smile:1,eye:.8,hl:[-90,-280],hr2:[90,-280],heldL:potplant,armsFront:1},t);
 const sw=S(t*7)*.6;char(g,880,1360,.85,{...SCI(2),look:[-.3,-1],eye:1.3,brow:1,mouth:.4,hl:[-100,-200],hr2:[60,-470],heldR:g=>at(g,0,0,1,-1.2+sw,()=>{g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(0,0);g.lineTo(0,-200);g.stroke();g.strokeStyle='#b07a42';g.lineWidth=6;g.stroke();g.strokeStyle=INK;g.lineWidth=5;g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(0,-250,50,50,0,0,TAU);g.fill();g.stroke()})},t);
 text(g,'SCIENCE!',540,470,96,{c:'#FFD93D',st:20,a:prog(lt,.2,.4)})})],
// the British were already there
[s('brits'),(g,lt,du,t)=>cam(g,540,845,1.08-.05*prog(lt,0,du),0,()=>{beach(g,t,0,{trees:0});ship(g,180,930,.38,t,{flag:'uk',hull:'#3a2a22',trim:'#c8102e',furl:1});ship(g,560,915,.3,t,{flag:'uk',hull:'#3a2a22',trim:'#c8102e',furl:1,ph:1});ship(g,900,935,.36,t,{flag:'uk',hull:'#3a2a22',trim:'#c8102e',furl:1,ph:2});
 for(let i=0;i<4;i++)tent(g,120+i*270,1130,.55+(i%2)*.1,'#efe6d2');pole(g,560,1140,780,'uk',t,1.1);
 for(let i=0;i<3;i++)char(g,[190,640,930][i],1380+(i==1?40:0),.62+(i==1?.08:0),{...BR,seed:i*3+2,look:[i?-.6:.6,0],smile:1,eye:.7,hl:[-110,-160],hr2:[i==0?150:110,i==0?-420+Math.abs(S(t*8))*40:-160]},t)})],
[w('brits','beaten')-.15,(g,lt,du,t)=>cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-200,1400,'#e8c98f','#c9935a');g.fillRect(-600,-600,2400,2600);at(g,540,880,back(prog(lt,0,.3)),-.03,()=>{box(g,'#fbf6ea',-400,-430,800,800,16,10);box(g,'#b3263a',-400,-430,800,140,16,10);text(g,'JANUARY 1788',0,-360,70,{c:'#fff',st:12,sk:INK});
 const D=['M','T','W','T','F','S','S'];D.forEach((d,i)=>text(g,d,-330+i*110,-240,40,{c:'#8a6a4a',st:0}));for(let r=0;r<3;r++)for(let c=0;c<7;c++){const n=13+r*7+c;if(n>31)continue;text(g,String(n),-330+c*110,-140+r*150,56,{c:INK,st:0})}
 // 18th (Friday) and 26th (Saturday)
 const p1=prog(lt,.25,.55),p2=prog(lt,.7,1);const ring=(x,y,p,c)=>{if(p<=0)return;g.strokeStyle=c;g.lineWidth=12;g.beginPath();g.ellipse(x,y,56,52,0,-1.6,-1.6+TAU*p);g.stroke()};
 ring(-330+5*110,-140,p1,'#c8102e');ring(-330+6*110,10,p2,'#2f4f8f');if(p1>0)flag(g,-330+5*110-20,-215,'uk',t,.32*back(p1));if(p2>0)flag(g,-330+6*110-20,-65,'fr',t,.32*back(p2));
 if(lt>1.05){const a=prog(lt,1.05,1.3);text(g,'~1 WEEK',-60,250,70,{c:'#b3263a',st:12,sk:'#fff',a})}})})],
// polite: tea with the British
[s('polite'),(g,lt,du,t)=>cam(g,540,860,1.1,0,()=>{beach(g,t,0,{trees:0});gum(g,960,1130,.9);const bw=Math.abs(S(t*3))*.1;
 char(g,280,1420,1,{...LP,look:[.8,0],smile:1,eye:.6,lean:bw,hl:[-140,-200],hr2:[150,-300],heldR:g=>{E(g,'#fff',0,-10,30,22,6);box(g,'#fff',-26,-40,52,40,8,6)}},t);
 char(g,800,1420,1,{...BR,look:[-.8,0],smile:1,eye:.6,lean:-bw,hl:[-150,-300],hr2:[140,-200],heldL:g=>{E(g,'#fff',0,-10,30,22,6);box(g,'#fff',-26,-40,52,40,8,6)}},t);
 for(const q of[0,1]){const a=(t*.8+q*.5)%1;g.globalAlpha=1-a;E(g,'#fff',[150,940][q],620-a*120,12+a*14,10+a*12,0);g.globalAlpha=1}
 text(g,'BONJOUR.',260,560,60,{c:'#fff',st:12,a:prog(lt,.1,.3)});text(g,'GOOD DAY.',820,560,60,{c:'#fff',st:12,a:prog(lt,.5,.7)})})],
[w('polite','camped')-.1,(g,lt,du,t)=>cam(g,540,845,1,0,()=>{beach(g,t,0);for(let i=0;i<3;i++)tent(g,260+i*280,1160+(i%2)*40,.8,'#f6f0de');pole(g,540,1150,760,'fr',t,1);
 at(g,780,1340,1,0,()=>{box(g,'#f4e6c4',-210,-250,420,200,10,8);g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(0,-60);g.lineTo(0,0);g.stroke();const n=Math.min(42,Math.floor(prog(lt,0,du*.9)*42));g.lineWidth=5;for(let i=0;i<n;i++){const gr=Math.floor(i/5),gx=-180+(gr%4)*95,gy=-235+Math.floor(gr/4)*90;if(i%5==4){g.beginPath();g.moveTo(gx-4,gy+10);g.lineTo(gx+34,gy+40);g.stroke()}else{g.beginPath();g.moveTo(gx+(i%5)*8,gy);g.lineTo(gx+(i%5)*8,gy+48);g.stroke()}}});
 text(g,'6 WEEKS',540,500,100,{c:'#FFD93D',st:20,a:prog(lt,.1,.3)})})],
[w('polite','sailed')-.1,(g,lt,du,t)=>cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1050,'#5a4a9a','#e07a5a','#ffd28a');g.fillRect(-600,-600,2400,2000);E(g,'#ffe6a0',540,1000,140,140,0);glow(g,540,1000,600,'rgba(255,190,120,.6)');sea(g,t,1050,'#4a6aa8');
 const p=prog(lt,0,du+.6);ship(g,lerp(620,880,p),1120,lerp(.75,.35,p),t,{flag:'fr'});text(g,'AU REVOIR!',540,520,80,{c:'#fff',st:16,a:prog(lt,.15,.35)})})],
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// alt: the French arrive first
[s('first'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{beach(g,t,1);ship(g,lerp(1200,640,out(prog(lt,0,1.8))),960,.5,t,{flag:'fr',name:'BOUSSOLE',sail:'#f6e6ff'});kanga(g,300,1320,.95,t,{look:[1,-.3],eye:1.2,tilt:.12})});G(g,lt,t,2,'1788')}],
[w('first','flag')-.2,(g,lt,du,t)=>{cam(g,540,860,1.1,0,()=>{beach(g,t,1,{trees:0});gum(g,1000,1110,.9,'#6aa07a');const pl=out(prog(lt,0,.25));pole(g,640,1100+(1-pl)*-200,lerp(400,560,pl),'fr',t,1.4);puff(g,640,1110,prog(lt,.2,.9),8,40,'#f6d0a8');
 char(g,370,1420,1.02,{...LP,look:[.6,-.6],smile:1,eye:.7,hl:[-150,-220],hr2:[200,-480],armsFront:1},t);kanga(g,900,1360,.9,t,{flip:1,look:[-1,-.5],eye:1.3,tilt:-.1});
 const q=back(prog(lt,.8,1.1));if(q>0)at(g,860,800,q,0,()=>text(g,'?',0,0,140,{c:'#fff',st:22}));text(g,'JUST IN CASE',540,470,64,{c:R.CY,st:14,a:prog(t,w('first','case')-.2,w('first','case'))})});G(g,lt,t,3)}],
// alt: British fleet finds croissants
[s('beach'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{beach(g,t,1,{trees:0});ship(g,lerp(-200,330,out(prog(lt,0,1.6))),940,.42,t,{flag:'uk',hull:'#3a2a22',trim:'#c8102e',sail:'#f6e6ff'});pole(g,960,1110,640,'fr',t,1);
 at(g,560,1370,1,0,()=>{box(g,'#8a5a2b',-330,-260,660,260,10,9);for(let i=0;i<6;i++)box(g,i%2?'#f3ede0':'#2f5f8a',-340+i*113,-560,113,90,0,6);box(g,'#8a5a2b',-330,-480,24,230,4,6);box(g,'#8a5a2b',306,-480,24,230,4,6);text(g,'CROISSANTS',0,-130,62,{c:'#fff4d8',st:12,sk:INK})});
 char(g,560,1110,.8,{...BAKER,look:[-.6,-.1],smile:1,eye:.8,hl:[-180,-330],hr2:[130,-200],heldL:g=>croissant(g,0,-40,.6,-.3)},t);for(let i=0;i<5;i++)croissant(g,320+i*120,1100,.5,i*.3);
 kanga(g,180,1380,.75,t,{look:[1,-.2],eye:.7,mouth:1,held:g=>croissant(g,0,-20,.45,.4)})});G(g,lt,t,4)}],
// alt: officer looks for another country
[s('officer'),(g,lt,du,t)=>{cam(g,540,880,1.2,.01*S(t*3),()=>{beach(g,t,1,{trees:0});pole(g,880,1110,700,'fr',t,1);tent(g,200,1110,.7,'#f6f0de');
 char(g,360,1500,1.15,{...BR,mouth:talk('officer',t),eye:1.15,brow:-.4,sweat:1,look:[.9,.2],hl:[-150,-220],hr2:[300,-420],armsFront:1},t);
 at(g,790,1020,.85,-.08,()=>{box(g,'#f1e2b8',-240,-130,480,200,10,8);g.fillStyle='#e6d2a0';g.fillRect(-240,-130,480,26);P(g,'#7fae6a',()=>{g.moveTo(-60,-90);g.quadraticCurveTo(10,-80,20,-30);g.quadraticCurveTo(-20,-10,-40,-40)},6);P(g,'#7fae6a',()=>{g.moveTo(-50,-20);g.quadraticCurveTo(-10,0,-30,40);g.quadraticCurveTo(-110,60,-90,20)},6);text(g,'N.Z.?',120,-20,48,{c:'#b3263a',st:0})})});G(g,lt,t,5)}],
// alt: vineyards, a kangaroo stomps grapes
[s('vines'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altSky(g,t);for(const[y,c]of[[860,'#7a5aa8'],[980,'#8a6ab0']])P(g,c,()=>{g.moveTo(-600,y+80);g.quadraticCurveTo(200,y-120,700,y);g.quadraticCurveTo(1100,y+60,1700,y-40);g.lineTo(1700,2000);g.lineTo(-600,2000)},8);
 for(let r=0;r<3;r++){g.strokeStyle='#5a3a2a';g.lineWidth=6;g.beginPath();g.moveTo(-600,930+r*90);g.lineTo(1700,930+r*90);g.stroke();for(let i=0;i<9;i++){const x=-60+i*150+(r%2)*75,y=920+r*90;E(g,'#4f8a4a',x,y-10,52,30,6);for(const[a,b]of[[0,0],[-12,0],[12,0],[-6,12],[6,12],[0,24]])E(g,'#7a2a8a',x+a,y+14+b,9,9,3)}}
 at(g,600,1380,1.2,0,()=>{P(g,'#8a5a2b',()=>{g.moveTo(-200,-260);g.lineTo(200,-260);g.lineTo(170,0);g.lineTo(-170,0)},9);for(const y of[-210,-60])box(g,'#4a4a52',-200,y,400,18,4,5);E(g,'#7a1f5a',0,-262,196,26,6)});
 const st=Math.abs(S(t*7));kanga(g,600,1070-st*40,1,t,{look:[0,-.2],eye:1,mouth:1,arm:1,hat:beret('#7a1f5a')});for(let i=0;i<6;i++){const a=(t*1.8+i/6)%1,x=600+(i%2?1:-1)*(100+a*260);g.globalAlpha=1-a;E(g,'#8a2a7a',x,1060-S(a*Math.PI)*160,14,14,4);g.globalAlpha=1}
 sign(g,170,1400,['CHÂTEAU','KANGOUROU'],{w:300,z:40,c:'#f6e6ff'})});G(g,lt,t,6,'1800')}],
// alt: beach petanque
[s('boules'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{beach(g,t,1);const p=prog(lt,.1,1.1);E(g,'#d8304c',700,1300,16,16,5);for(const[x,y]of[[620,1310],[790,1280]])E(g,'#b8bcc8',x,y,30,30,7);
 const bx=lerp(260,660,p),by=1250-S(p*Math.PI)*260+(p>=1?50:0);E(g,'#d8dce8',bx,by,30,30,7);
 char(g,190,1380,.9,{...SCI(1),hatFn:beret('#2f4f8f'),lean:.25,look:[1,0],smile:1,eye:.8,hl:[-160,-160],hr2:[180,-140+p*-160]},t);
 kanga(g,880,1360,.9,t,{flip:1,look:[-1,.6],eye:1.2,tilt:-.25,hat:beret('#b3263a')});text(g,'PÉTANQUE',540,470,90,{c:'#FFD93D',st:18,a:prog(lt,.1,.3)})});G(g,lt,t,7,'1850')}],
// alt: snails on the barbie
[s('snails'),(g,lt,du,t)=>{cam(g,540,860,1.1,0,()=>{altSky(g,t);box(g,'#6aa07a',-600,1080,2400,900,0,9);for(let i=0;i<12;i++)box(g,'#c99a6a',-200+i*120,860,90,240,4,6);
 at(g,620,1380,1,0,()=>{for(const q of[-1,1])box(g,'#3a3a42',q*150-10,-200,20,200,4,6);P(g,'#2a2a32',()=>{g.moveTo(-250,-300);g.lineTo(250,-300);g.quadraticCurveTo(240,-170,0,-170);g.quadraticCurveTo(-240,-170,-250,-300)},9);g.strokeStyle='#8a8a92';g.lineWidth=6;for(let i=0;i<9;i++){g.beginPath();g.moveTo(-230+i*57,-300);g.lineTo(-230+i*57,-290);g.stroke()}box(g,'#8a8a92',-260,-310,520,16,4,6);glow(g,0,-320,280,'rgba(255,140,60,.55)');for(let i=0;i<5;i++)T.flame(g,-180+i*90,-300,.45,t,i);
  for(let i=0;i<4;i++)snail(g,-170+i*110,-316,.6,t,{ph:i});const es=prog(lt,.3,du);snail(g,200+es*120,-316+es*220,.6,t,{ph:9});for(let i=0;i<4;i++){const a=(t*.9+i/4)%1;g.globalAlpha=(1-a)*.7;E(g,'#e8e0f0',-150+i*100+S(t+i)*20,-360-a*300,30+a*40,24+a*30,0);g.globalAlpha=1}});
 char(g,250,1420,1,{...BAKER,robe:'#4f7f8c',sleeve:'#4f7f8c',trim:'#e8c07a',look:[.7,.2],smile:1,eye:.8,hl:[-150,-200],hr2:[200,-330],heldR:g=>{g.strokeStyle=INK;g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.lineTo(90,-40);g.stroke()},vest:g=>{box(g,'#f3ede0',-70,-260,140,240,10,6);text(g,'EMBRASSEZ',0,-200,22,{c:INK,st:0});text(g,'LE CHEF',0,-170,22,{c:'#b3263a',st:0})}},t)});G(g,lt,t,8)}],
// alt: croissant opera house, baguette bridge
[s('opera'),(g,lt,du,t)=>{cam(g,540,845,1.06-.05*prog(lt,0,du),0,()=>{g.fillStyle=grad(g,-300,1000,'#1a0a40','#6a2aa0','#ff9a6a');g.fillRect(-600,-600,2400,2000);T.stars(g,t,60,600);sea(g,t,1050,'#3a3a9a');
 const bY=x=>{const u=(x+600)/1000;return 830-4*u*(1-u)*230};P(g,'#c98a3a',()=>{g.moveTo(-600,bY(-600)-40);g.quadraticCurveTo(-100,600-40-30,400,bY(400)-40);g.quadraticCurveTo(440,bY(400),400,bY(400)+40);g.quadraticCurveTo(-100,640,-600,bY(-600)+40)},10);g.strokeStyle='#f0d090';g.lineWidth=12;g.lineCap='round';for(let i=0;i<7;i++){const x=-520+i*130,y=bY(x);g.beginPath();g.moveTo(x-30,y+14);g.lineTo(x+30,y-18);g.stroke()}
 for(let i=0;i<6;i++){g.strokeStyle=INK;g.lineWidth=6;const x=-480+i*150;g.beginPath();g.moveTo(x,bY(x)+40);g.lineTo(x,1050);g.stroke()}
 ship(g,lerp(1200,-200,prog(lt,0,du+2)),1130,.3,t,{flag:'fr',sail:'#f6e6ff'});box(g,'#c9b49a',420,1000,560,60,4,8);croissant(g,700,860,2.6,0,'#f0c070');glow(g,700,940,420,'rgba(255,220,150,.35)');
 for(let i=0;i<3;i++){const a=(t*.6+i/3)%1;if(a>.5){const p=prog(a,.5,1),fx=[200,560,900][i],fy=420+i*40;for(let j=0;j<12;j++){const an=j/12*TAU;g.globalAlpha=1-p;E(g,['#FFD93D','#5CE1E6','#ff7ab8'][i],fx+Math.cos(an)*p*130,fy+S(an)*p*130,8,8,0);g.globalAlpha=1}}}});G(g,lt,t,9)}],
// alt: bonjour, mate
[s('bonjour'),(g,lt,du,t)=>{cam(g,540,870,1.12,0,()=>{beach(g,t,1,{trees:0});gum(g,960,1110,.95,'#6aa07a');const wv=S(t*9)*60;
 char(g,380,1450,1.05,{robe:'#3f7a8c',trim:'#e8c07a',sleeve:'#e9a77c',skin:'#e9a77c',hair:'#c98a3c',seed:2,smile:1,eye:.75,look:[.3,0],hatFn:cork,hl:[-150,-200],hr2:[150+wv*.3,-470]},t);
 kanga(g,830,1400,.82,t,{flip:1,look:[-.6,0],eye:.75,mouth:1,arm:1,hat:beret('#1d1a2a')});
 bubble(g,420,520,560,150,['BONJOUR, MATE!'],prog(t,w('bonjour','bonjour')-.2,w('bonjour','bonjour')+.05),{z:66,tail:-80})});G(g,lt,t,11)}],
// our timeline again: he sails away; his letters go home with the British
[s('end'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1050,'#7a8aa8','#d8c8b0','#efe0c0');g.fillRect(-600,-600,2400,2000);sea(g,t,1050,'#5a7a98');const p=prog(lt,0,2.4);
 ship(g,lerp(560,760,p),1110,lerp(.7,.18,p),t,{flag:'fr'});g.fillStyle=`rgba(230,225,215,${.6*p})`;g.fillRect(-600,600,2400,520);const v=prog(t,w('end','vanished')-.1,w('end','vanished')+.2);if(v>0)at(g,540,560,back(v),-.04,()=>{text(g,'NEVER',0,0,110,{c:'#fff',st:22});text(g,'SEEN AGAIN',0,110,110,{c:'#e9c48f',st:22})});R.chip(g,t,false)})],
[w('end','letters')-.15,(g,lt,du,t)=>cam(g,540,860,1.05-.04*prog(lt,0,du),0,()=>{realSea(g,t,{y:1060});ship(g,560,1260,.95,t,{flag:'uk',hull:'#3a2a22',trim:'#c8102e',name:'',deck:g=>{at(g,-60,-120,1,0,()=>{P(g,'#c9a46a',()=>{g.moveTo(-90,0);g.quadraticCurveTo(-110,-150,-30,-170);g.lineTo(30,-170);g.quadraticCurveTo(110,-150,90,0)},8);text(g,'POST',0,-70,40,{c:INK,st:0})})}});
 const q=back(prog(lt,.5,.8));if(q>0)at(g,540,560,q,-.05,()=>{box(g,'#fbf3de',-260,-150,520,300,12,9);P(g,null,()=>{g.moveTo(-260,-150);g.lineTo(0,30);g.lineTo(260,-150)},7);E(g,'#b3263a',0,30,40,40,7);text(g,'⚜',0,32,40,{c:'#f3d27a',st:0});text(g,'TO: FRANCE',0,110,40,{c:INK,st:0})});R.chip(g,t,false)})],
];
K.run(shots,{head:['FRANCE REACHED','AUSTRALIA',100,R.CY],until:'ships',events:[[0,'whoosh',.5],[0.2,'creak',.4],[w('hook','just')-.1,'slam',.5],[s('ships'),'whoosh',.4],[w('ships','science')-.1,'pop',.5],[s('brits'),'whoosh',.4],[w('brits','beaten')-.15,'tick',.5],[s('polite'),'ding',.3],[w('polite','camped')-.1,'whoosh',.4],[w('polite','sailed')-.1,'creak',.5],
 [s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('first'),'whoosh',.5],[w('first','flag')-.2,'slam',.6],[s('beach'),'whoosh',.4],[s('officer'),'pop',.4],[s('vines'),'whoosh',.4],[s('vines')+.3,'splash',.4],[s('boules'),'whoosh',.4],[s('boules')+1.1,'tick',.5],[s('snails'),'whoosh',.4],[s('opera'),'whoosh',.4],[s('opera')+.6,'boom',.3],[s('bonjour'),'pop',.5],[s('end'),'whoosh',.4],[w('end','letters')-.15,'pop',.4],[e('end')-.2,'ding',.4]]});
