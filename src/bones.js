const L=require('./lib'),T=require('./toon'),K=require('./kit')('bones');const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,cam,char,grad,glow,puff,rng}=T,{s,e,w,talk,poster,rays}=K;
const BONE='#efe3c2',BONE2='#d8c79c',RED='#c8303c',GOLD='#f3b92e';
// ---------- costume bits (head coords: face ~94x106 around 0,0)
const shirt=(c=RED)=>g=>{P(g,'#fff',()=>{g.moveTo(-54,-338);g.lineTo(0,-250);g.lineTo(54,-338)},6);P(g,c,()=>{g.moveTo(-30,-322);g.quadraticCurveTo(0,-300,30,-322);g.lineTo(18,-282);g.lineTo(0,-296);g.lineTo(-18,-282)},6)};
const tophat=(c='#22202a',b='#5a1a2a')=>g=>{box(g,c,-70,-262,140,180,10,9);box(g,c,-118,-104,236,28,14,9);box(g,b,-70,-130,140,24,0,6)};
const goatee=c=>g=>{K.stache(g,c);P(g,c,()=>{g.moveTo(-26,92);g.quadraticCurveTo(0,82,26,92);g.quadraticCurveTo(14,150,0,158);g.quadraticCurveTo(-14,150,-26,92)},6)};
const slick=c=>g=>P(g,c,()=>{g.moveTo(-98,-10);g.quadraticCurveTo(-104,-110,-10,-112);g.quadraticCurveTo(96,-114,100,-10);g.quadraticCurveTo(80,-66,20,-70);g.quadraticCurveTo(-30,-92,-70,-52);g.quadraticCurveTo(-90,-36,-98,-10)},7);
const specs=g=>{g.strokeStyle='#c9a227';g.lineWidth=6;for(const k of[-1,1]){g.beginPath();g.arc(k*38,-16,34,0,TAU);g.stroke()}g.beginPath();g.moveTo(-6,-18);g.lineTo(6,-18);g.stroke()};
// Cope: young, dark slick hair, moustache + goatee, green coat
const COPE={robe:'#35573f',trim:'#c9a227',sleeve:'#35573f',skin:'#f2b98b',seed:4,vest:shirt(RED),hatFn:g=>{slick('#2a1a12')(g);goatee('#2a1a12')(g)}};
// Marsh: big, bald, bushy ginger beard, navy coat
const MARSH={robe:'#263457',trim:'#c9a227',sleeve:'#263457',skin:'#f4c4a0',beard:'#b0693a',hat:'tonsure',hair2:'#b0693a',seed:9,vest:shirt('#2f6b8a')};
const SCI=i=>({robe:['#4f5b6e','#6b4a34','#5a4a6e'][i%3],trim:'#c9a227',sleeve:['#4f5b6e','#6b4a34','#5a4a6e'][i%3],skin:['#f2b98b','#d99a6c','#f6c79c'][i%3],beard:['#c9c6cc','#8d8d92','#e8e4dc'][i%3],hat:'tonsure',hair2:['#c9c6cc','#8d8d92','#e8e4dc'][i%3],seed:i*5+2,vest:shirt('#1b1014'),hatFn:specs});
const DIG=i=>({robe:['#8a5a34','#6d7d54','#7a4b3e'][i%3],trim:'#5a3a20',sleeve:'#c9b48a',skin:['#d99a6c','#f2b98b','#c98a5c'][i%3],hair:['#3a2418','#7a4a24','#1f1410'][i%3],seed:i*7+3,hatFn:g=>{K.stache(g,'#3a2418');P(g,'#a8743a',()=>g.ellipse(0,-88,150,30,0,0,TAU),8);P(g,'#a8743a',()=>{g.moveTo(-80,-92);g.quadraticCurveTo(-84,-180,0,-176);g.quadraticCurveTo(84,-180,80,-92)},8);box(g,'#5a3a20',-80,-116,160,20,0,5)}});
// ---------- bones
const qb=(p0,p1,p2,u)=>[(1-u)*(1-u)*p0[0]+2*(1-u)*u*p1[0]+u*u*p2[0],(1-u)*(1-u)*p0[1]+2*(1-u)*u*p1[1]+u*u*p2[1]];
// chain of vertebrae along a quadratic curve, radius r0 -> r1
function spine(g,p0,p1,p2,n,r0,r1,c=BONE){for(let i=n;i>=0;i--){const u=i/n,[x,y]=qb(p0,p1,p2,u),r=lerp(r0,r1,u);E(g,c,x,y,r,r*.82,Math.max(4,r*.28))}}
function ribs(g,x0,x1,y,dep,n){g.lineCap='round';for(let i=0;i<n;i++){const x=lerp(x0,x1,i/(n-1)),d=dep*(1-Math.pow((i/(n-1))*2-1,2)*.55);for(const[c,l]of[[INK,22],[BONE,11]]){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+28,y+d*.6,x-6,y+d);g.stroke()}}}
// long-snouted sea reptile skull facing right, origin at back of skull
function pskull(g,x,y,a,k,o={}){at(g,x,y,k,a,()=>{const op=(o.open||0)*26;P(g,BONE,()=>{g.moveTo(0,10);g.lineTo(150,20+op);g.lineTo(150,34+op);g.quadraticCurveTo(60,44+op,-6,34)},7);
 P(g,BONE,()=>{g.moveTo(-10,30);g.quadraticCurveTo(-24,-40,40,-44);g.quadraticCurveTo(110,-40,168,8);g.quadraticCurveTo(100,22,-10,30)},8);for(let i=0;i<6;i++){P(g,'#fff',()=>{g.moveTo(44+i*20,14+i*1.5);g.lineTo(52+i*20,30+i*1.5);g.lineTo(60+i*20,14+i*1.5)},4)}
 E(g,o.alive?'#fff':'#3a2a2a',40,-14,20,o.alive?22:17,6);if(o.alive){g.fillStyle=INK;g.beginPath();g.arc(40+(o.look||[0,0])[0]*8,-12+(o.look||[0,0])[1]*8,8,0,TAU);g.fill();if(o.brow!=null){g.strokeStyle=INK;g.lineWidth=9;g.beginPath();g.moveTo(18,-44-o.brow*6);g.lineTo(62,-40+o.brow*8);g.stroke()}}E(g,'#3a2a2a',142,-4,7,5,0)})}
// Elasmosaurus skeleton, body centre at origin, facing right. wrong=1: Cope's mount (head on the tail end)
function elasmo(g,x,y,k,t,o={}){at(g,x,y,k,0,()=>{const sw=S(t*1.6)*(o.sway??1);
 for(const[fx,fy,a]of[[-110,40,.5],[130,40,.4]]){at(g,fx,fy,1,a+sw*.12,()=>{P(g,BONE,()=>{g.moveTo(-14,0);g.quadraticCurveTo(40,120,20,230);g.quadraticCurveTo(-10,240,-24,220);g.quadraticCurveTo(-40,110,-14,0)},8);g.strokeStyle='rgba(60,40,20,.35)';g.lineWidth=5;for(let i=1;i<5;i++){g.beginPath();g.moveTo(-26+i*2,i*44);g.lineTo(26-i*4,i*44+6);g.stroke()}})}
 ribs(g,-150,160,-20,130,9);
 const tail=[[-170,-10],[-250,10],[-340,60]],nk=[[170,-30],[360,-60+sw*20],[400,-520+sw*30]];
 spine(g,[-170,-20],[0,-50],[170,-30],10,30,30);
 spine(g,tail[0],tail[1],tail[2],5,26,o.wrong?22:10);
 spine(g,nk[0],nk[1],nk[2],18,26,o.wrong?7:15);
 if(o.wrong){// skull on the tail; pointy tip up where the head belongs
  if(!o.nohead)pskull(g,-352,72,Math.PI+.5,1.1,{alive:o.alive,look:o.look,brow:o.brow,open:o.open});P(g,BONE,()=>{g.moveTo(nk[2][0]-9,nk[2][1]+6);g.lineTo(nk[2][0]+4+sw*6,nk[2][1]-50);g.lineTo(nk[2][0]+10,nk[2][1]+6)},5)}
 else pskull(g,nk[2][0]-6,nk[2][1]+4,-.55,1,{alive:o.alive,look:o.look,brow:o.brow,open:o.open});
 if(o.stand){for(const sx of[-60,80]){box(g,'#5a3a20',sx-10,40,20,o.stand,4,6)}box(g,'#6b4226',-200,40+o.stand,420,40,8,8)}})}
const wrongHead=(g,o)=>{if(o.tag){g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(60,96);g.lineTo(60,170);g.stroke();at(g,60,200,1,-.15,()=>{box(g,'#fff4de',-110,-30,220,60,8,6);text(g,'CAMARASAURUS',0,2,24,{c:INK,st:0,f:'PopS'})})}P(g,BONE,()=>{g.moveTo(-40,60);g.quadraticCurveTo(-60,-70,40,-90);g.quadraticCurveTo(150,-96,170,-20);g.quadraticCurveTo(180,60,150,96);g.lineTo(-10,96)},9);for(let i=0;i<6;i++)box(g,'#fff',30+i*22,70,14,26,3,4);E(g,'#3a2a2a',70,-20,26,26,7);E(g,'#3a2a2a',148,10,12,16,5);if(o.face){E(g,'#fff',70,-20,22,24,6);g.fillStyle=INK;g.beginPath();g.arc(74+(o.look||[0,0])[0]*8,-18,9,0,TAU);g.fill();g.strokeStyle=INK;g.lineWidth=10;g.beginPath();g.moveTo(44,-52-(o.brow||0)*8);g.lineTo(96,-50+(o.brow||0)*10);g.stroke()}};
// sauropod skeleton facing right, feet at origin. head: 'wrong' (boxy, huge) | 'right' (long, low) | 'none'
function sauro(g,x,y,k,t,o={}){at(g,x,y,k,0,()=>{const sw=S(t*1.2)*8;
 for(const[lx,q]of[[-190,1],[170,1],[-130,0],[230,0]]){const c=q?BONE:BONE2;g.lineCap='round';for(const[cc,l]of[[INK,58],[c,38]]){g.strokeStyle=cc;g.lineWidth=l;g.beginPath();g.moveTo(lx,-360);g.lineTo(lx+10,-180);g.lineTo(lx,-14);g.stroke()}E(g,c,lx+10,-180,26,22,7);box(g,c,lx-40,-26,80,26,10,7)}
 spine(g,[-260,-420],[-600,-400],[-860,-80],16,30,9);
 ribs(g,-230,230,-420,200,10);spine(g,[-260,-430],[0,-480],[260,-430],12,34,34);
 box(g,BONE2,-300,-470,140,90,40,8);
 const hx=560+sw,hy=-960;spine(g,[260,-440],[470,-500],[hx,hy],14,32,14);
 if(o.head=='wrong'&&!o.nohead)at(g,hx+10,hy-40,1.5,.05+S(t*2)*.03,()=>wrongHead(g,o));
 if(o.head=='right')at(g,hx,hy,1,.2,()=>{P(g,BONE,()=>{g.moveTo(-10,-30);g.quadraticCurveTo(40,-50,170,-10);g.quadraticCurveTo(190,10,170,24);g.lineTo(-10,26)},8);for(let i=0;i<5;i++)box(g,'#fff',110+i*12,18,8,16,2,3);E(g,'#3a2a2a',30,-10,16,14,5)});
 if(o.stand)box(g,'#6b4226',-330,0,620,40,8,9)})}
// ---------- props
const bag=(g,x,y,k,r=0)=>at(g,x,y,k,r,()=>{P(g,'#c9a55a',()=>{g.moveTo(-30,-64);g.quadraticCurveTo(-90,-40,-80,20);g.quadraticCurveTo(-70,64,0,64);g.quadraticCurveTo(70,64,80,20);g.quadraticCurveTo(90,-40,30,-64)},8);box(g,'#8a6a2a',-34,-74,68,18,8,6);text(g,'$',0,10,70,{c:'#5a3a14',st:0})});
const coin=(g,x,y,k,r)=>at(g,x,y,k,r,()=>{E(g,GOLD,0,0,22,22,6);E(g,'#ffd864',-4,-4,10,10,0)});
const journal=(g,x,y,k,r,c='#8c2f2a')=>at(g,x,y,k,r,()=>{box(g,c,-60,-80,120,160,6,8);box(g,'#f4e2b4',-44,-60,88,36,3,5);g.fillStyle=BONE2;g.fillRect(-36,-48,72,8);g.fillRect(-36,-36,50,6)});
const hammer=(g,x,y,k,r)=>at(g,x,y,k,r,()=>{box(g,'#8a5a34',-10,-10,20,200,6,7);box(g,'#6a7078',-60,-40,120,44,8,8)});
const pick=(g,x,y,k,r)=>at(g,x,y,k,r,()=>{box(g,'#8a5a34',-10,-10,20,240,6,7);P(g,'#6a7078',()=>{g.moveTo(-110,20);g.quadraticCurveTo(0,-50,110,20);g.quadraticCurveTo(0,-20,-110,20)},8)});
const tape=(g,x,y,k,r,len)=>at(g,x,y,k,r,()=>{box(g,'#f3d34a',0,-14,len,28,3,6);g.fillStyle=INK;for(let i=10;i<len;i+=20)g.fillRect(i,-14,3,i%100<20?16:9);E(g,'#c8303c',-10,0,38,38,8);E(g,'#7a1a24',-10,0,12,12,4)});
const cactus=(g,x,y,k,t,o={})=>at(g,x,y,k,o.r||0,()=>{const c='#5e9a44';box(g,c,-42,-360,84,360,42,10);box(g,c,-130,-250,50,130,25,9);box(g,c,-130,-150,100,46,23,9);box(g,c,80,-300,50,150,25,9);box(g,c,30,-190,100,46,23,9);g.strokeStyle='rgba(20,60,10,.4)';g.lineWidth=6;for(const q of[-16,16]){g.beginPath();g.moveTo(q,-330);g.lineTo(q,-10);g.stroke()}
 if(o.spy){const p=o.spy;for(const q of[-1,1]){E(g,'#fff',q*22,-250,19,22,6);g.fillStyle=INK;g.beginPath();g.arc(q*22+p*6,-248,8,0,TAU);g.fill()}g.strokeStyle=INK;g.lineWidth=9;g.beginPath();g.moveTo(-40,-286);g.lineTo(-6,-276);g.moveTo(40,-286);g.lineTo(6,-276);g.stroke();if(o.bino){box(g,'#2a2226',-50,-270,44,44,12,7);box(g,'#2a2226',6,-270,44,44,12,7)}}});
const card=(g,x,y,k,r,l1,l2,c='#fff4de')=>at(g,x,y,k,r,()=>{g.font='44px PopX';const wd=Math.max(440,g.measureText(l2||'').width+80,g.measureText(l1).width*.95+80);box(g,c,-wd/2,-70,wd,140,10,9);text(g,l1,0,l2?-22:0,l2?40:50,{c:INK,st:0,f:'PopS'});if(l2)text(g,l2,0,26,44,{c:'#7a1a24',st:0})});
// ---------- sets
function study(g,t){g.fillStyle=grad(g,-300,1250,'#1c3a33','#2c5546','#3d6a52');g.fillRect(-600,-600,2400,1900);g.strokeStyle='rgba(255,230,160,.06)';g.lineWidth=40;for(let x=-560;x<1700;x+=120){g.beginPath();g.moveTo(x,-600);g.lineTo(x,1250);g.stroke()}
 for(const x of[-180,900]){box(g,'#5a3620',x,160,360,1100,0,11);for(let r=0;r<5;r++){box(g,'#3e2414',x+20,200+r*200,320,180,0,7);for(let i=0;i<7;i++)box(g,['#8c2f2a','#d9a23a','#2f4f6f','#6d7d54','#5a4a6e'][(i+r)%5],x+30+i*44,228+r*200+(i%3)*8,38,150-(i%3)*8,3,6)}}
 for(const x of[330,750]){g.strokeStyle='#8a6a2a';g.lineWidth=10;g.beginPath();g.moveTo(x,300);g.lineTo(x,380);g.stroke();E(g,'#fff1b8',x,400,30,38,7);glow(g,x,400,220,'rgba(255,220,130,.55)',.9+.1*S(t*7+x))}
 P(g,'#6b3f24',()=>g.rect(-600,1250,2400,1200),11);g.strokeStyle='rgba(40,15,8,.45)';g.lineWidth=7;for(let i=-9;i<10;i++){g.beginPath();g.moveTo(540+i*110,1255);g.lineTo(540+i*300,2400);g.stroke()}}
function badlands(g,t,o={}){g.fillStyle=grad(g,-300,1150,o.a||'#e8643a',o.b||'#f6a04a',o.c||'#ffe0a0');g.fillRect(-600,-600,2400,1900);E(g,'#fff2c4',o.sx??780,o.sy??330,80,80,0);glow(g,o.sx??780,o.sy??330,380,'rgba(255,240,170,.6)');
 const mesa=(x,wd,h,c)=>{P(g,c,()=>{g.moveTo(x,1180);g.lineTo(x+40,1180-h);g.lineTo(x+wd-40,1180-h);g.lineTo(x+wd,1180)},10);g.strokeStyle='rgba(120,40,20,.35)';g.lineWidth=10;for(let i=1;i<4;i++){g.beginPath();g.moveTo(x+40-i*6,1180-h+i*h/4);g.lineTo(x+wd-40+i*6,1180-h+i*h/4);g.stroke()}};
 mesa(-300,520,380,'#c2603a');mesa(360,380,260,'#b5553a');mesa(780,560,430,'#c86a40');
 P(g,'#e3a35e',()=>g.rect(-600,1170,2400,1500),11);const r=rng(12);for(let i=0;i<26;i++){const z=r(),x=r()*1900-400,y=1210+z*z*700;E(g,'rgba(150,70,30,.35)',x,y,14+z*30,6+z*9,0)}}
function marl(g,t){g.fillStyle=grad(g,-300,1100,'#8fc3dd','#cfe6e6','#eef2d8');g.fillRect(-600,-600,2400,1900);K.clouds(g,t,4,80);
 P(g,'#6f8f45',()=>g.rect(-600,520,2400,120),10);for(let i=0;i<6;i++){const y=600+i*110;P(g,['#5c6b4a','#4e5c40','#667452','#5a6646','#4a5a3e','#58684a'][i],()=>g.rect(-600,y,2400,120),0)}g.strokeStyle='rgba(20,30,10,.3)';g.lineWidth=8;for(let i=1;i<7;i++){g.beginPath();g.moveTo(-600,600+i*110);g.lineTo(1800,600+i*110+S(i)*20);g.stroke()}
 const r=rng(3);for(let i=0;i<14;i++)E(g,'rgba(230,220,190,.35)',r()*1200-60,660+r()*600,20+r()*18,8+r()*6,0);P(g,'#7a6a4a',()=>g.rect(-600,1240,2400,1200),11)}
function hall(g,t){g.fillStyle=grad(g,-300,1250,'#c9b89a','#e6d8bc','#f2e6cc');g.fillRect(-600,-600,2400,1900);for(const x of[-140,540,1220]){P(g,'#d8c8a8',()=>{g.moveTo(x-200,1250);g.lineTo(x-200,300);g.arc(x,300,200,Math.PI,0);g.lineTo(x+200,1250)},11);P(g,'#aed8ee',()=>{g.moveTo(x-140,1000);g.lineTo(x-140,310);g.arc(x,310,140,Math.PI,0);g.lineTo(x+140,1000)},8)}
 for(const x of[200,880])T.column(g,x,120,1250,80,'#e8dcc0','#cbbd9c');T.floor(g,1250,'#e6d6b4','#b89a70')}
// ---------- misc
const sparks=(g,x,y,t,c='#ffe25a')=>{for(let i=0;i<8;i++){const a=i/8*TAU+t*2,r=90+20*S(t*9+i);at(g,x+Math.cos(a)*r,y+S(a)*r,.6+.3*Math.abs(S(t*6+i)),a,()=>P(g,c,()=>{g.moveTo(-6,0);g.lineTo(0,-24);g.lineTo(6,0);g.lineTo(0,24)},4))}};
const heart=(g,x,y,k)=>at(g,x,y,k,0,()=>P(g,'#e0314f',()=>{g.moveTo(0,30);g.bezierCurveTo(-70,-10,-40,-70,0,-34);g.bezierCurveTo(40,-70,70,-10,0,30)},7));
const arrowSign=(g,x,y,k,r,txt)=>at(g,x,y,k,r,()=>{box(g,'#7a4a2a',-8,0,16,160,4,6);P(g,'#f4e2b4',()=>{g.moveTo(-120,-50);g.lineTo(80,-50);g.lineTo(130,0);g.lineTo(80,50);g.lineTo(-120,50)},8);text(g,txt,-10,2,42,{c:INK,st:0})});
const ti=(id,word,n)=>w(id,word,n)-s(id);
const shots=[
// 1 hook: Cope unveils his mount
[0,(g,t)=>cam(g,560,990,lerp(1.18,1.26,prog(t,0,2.5)),0,()=>{study(g,t);elasmo(g,650,1000,.85,t,{wrong:1,stand:200});sparks(g,330,1060,t);char(g,270,1640,.82,{...COPE,smile:1,brow:.6,look:[.8,-.3],hl:[-120,-240],hr2:[190,-420],pointR:1,armsFront:1},t)},4*Math.exp(-t*4),t)],
[w('hook','head')-.08,(g,t)=>{cam(g,400,1010,lerp(1.5,1.65,prog(t,0,2)),0,()=>{study(g,t);elasmo(g,600,1000,.95,t,{wrong:1,stand:230,alive:1,look:[S(t*3)>0?-.8:.8,-.3],brow:1,open:.2+.2*Math.abs(S(t*5))});arrowSign(g,130,1180,.7,-.08,'HEAD')});}],
// 2 who: name cards
[s('who'),(g,t)=>{const b=ti('who','Othniel');if(t<b-.05)cam(g,540,845,1.04+.03*t,0,()=>{P(g,'#2c5546',()=>g.rect(-600,-600,2400,3000),0);rays(g,'#35634f',540,900,t);char(g,540,1760,1.6,{...COPE,smile:1,brow:.5,eye:.85,look:[.3,-.1],hl:[-150,-250],hr2:[120,-330],tilt:-.05,heldR:g=>{}},t)});
 else cam(g,540,845,1.04+.03*(t-b),0,()=>{P(g,'#263457',()=>g.rect(-600,-600,2400,3000),0);rays(g,'#2f3f6a',540,900,t);char(g,540,1760,1.6,{...MARSH,smile:1,brow:-.3,look:[-.3,-.1],hl:[-150,-230],hr2:[150,-230]},t)});
 poster(g,t<b-.05?'EDWARD COPE':'OTHNIEL MARSH',null,'',t<b-.05?prog(t,.1,.3):prog(t,b,b+.2),260,100)}],
// 3 names: friends, species named after each other
[s('names'),(g,t)=>cam(g,540,860,1.03+.03*t,0,()=>{study(g,t);const sh=S(t*14)*12;char(g,300,1480,1,{...COPE,smile:1,look:[.8,0],hl:[-110,-200],hr2:[(540-300)/1,-260+sh]},t);char(g,780,1480,1,{...MARSH,smile:1,look:[-.8,0],flip:1,hl:[-110,-200],hr2:[(780-540)/1,-260+sh]},t);
 const u1=back(prog(t,.3,.6)),u2=back(prog(t,.7,1));if(u1>0)card(g,340,560,u1*.85,-.06,'Mosasaurus','copeanus');if(u2>0)card(g,740,720,u2*.85,.06,'Ptyonius','marshii');for(let i=0;i<4;i++){const p=(t*.6+i*.25)%1;g.save();g.globalAlpha*=1-p;heart(g,500+S(i*3)*90,1100-p*300,.7+.3*p);g.restore()}})],
// 4 bribe: Marsh pays Cope's digger behind Cope's back, bones go over the fence to Marsh's cart
[s('bribe'),(g,t,D)=>{const a=ti('bribe','paid'),b=ti('bribe','bones');const BN=g=>{E(g,BONE,0,0,56,22,7);E(g,BONE,-56,-10,22,20,7);E(g,BONE,-56,10,22,20,7);E(g,BONE,56,-10,22,20,7);E(g,BONE,56,10,22,20,7)};cam(g,590,930,.9+.02*t,0,()=>{marl(g,t);
  at(g,250,620,.9,-.04,()=>{box(g,'#7a4a2a',-10,0,20,200,4,6);box(g,'#f4e2b4',-150,-70,300,110,8,8);text(g,"COPE'S PIT",0,-14,50,{c:INK,st:0})});
  char(g,170,1420,.95,{...COPE,flip:1,look:[-.9,-.3],smile:1,eye:.8,hl:[-110,-250],hr2:[120,-280],heldR:g=>journal(g,0,-20,.8,.2)},t);
  const giv=t>b-.1;char(g,540,1420,.95,{...DIG(0),look:[giv?.9:.6,0],brow:.6,smile:t>a?1:0,hl:[-120,-230],hr2:[giv?200:160,giv?-420:-300],heldR:!giv?BN:null},t);
  box(g,'#a8743a',700,1050,26,380,4,8);box(g,'#a8743a',700,1130,400,26,4,8);box(g,'#a8743a',700,1290,400,26,4,8);
  char(g,900,1440,.95,{...MARSH,flip:1,smile:1,brow:-.7,eye:.75,look:[-.9,0],hl:[-100,-230],hr2:[t<a+.4?-230:-120,t<a+.4?-300:-240]},t);
  const u=prog(t,a-.25,a+.15);if(t<a+.4)bag(g,lerp(820,650,ease(u)),1180,.8,S(t*10)*.1);else bag(g,560,1200+S(t*4)*4,.7,-.2);
  if(t>b-.1)for(let i=0;i<4;i++){const q=(t-b+.1-i*.25);if(q>0&&q<1)at(g,lerp(620,1010,q),1060-S(q*Math.PI)*330,.7,q*8,BN)}
  box(g,'#6b4226',920,1340,260,120,10,9);for(const x of[960,1120])E(g,'#3a2a20',x,1470,40,40,8);if(t>b)for(let i=0;i<Math.min(4,Math.floor((t-b)/.25));i++)at(g,980+i*50,1320-(i%2)*26,.55,i,BN)})}],
// 5 spot: experts flip the mount, Marsh delighted
[s('spot'),(g,t)=>{const m=ti('spot','Marsh');cam(g,540,870,t<m?1.08:1.16,0,()=>{study(g,t);elasmo(g,610,880,.85,t,{wrong:1,stand:270,sway:.3});for(let i=0;i<3;i++){const x=200+i*340;char(g,x,1580,.78,{...SCI(i),eye:1.3,brow:1,look:[i==2?-.7:.6,-.6],mouth:.3+.3*Math.abs(S(t*7+i)),hl:[-100,-200],hr2:[130,-420],heldR:g=>{box(g,'#8a5a34',-8,0,16,90,4,5);E(g,'#cfeefa',0,-40,44,44,8)}},t)}
  if(t>m){const u=back(prog(t,m,m+.3));char(g,880,1560+300*(1-u),.95,{...MARSH,flip:1,mouth:.6+.3*Math.abs(S(t*12)),eye:.2,brow:-.8,hl:[-160,-300],hr2:[170,-300],tilt:.08*S(t*14)},t)}})}],
// 6 gloat
[s('gloat')-.05,(g,t)=>cam(g,540,845,1.06+.05*t,0,()=>{P(g,'#b01f2c',()=>g.rect(-600,-600,2400,3000),0);rays(g,'#d9391f',540,900,t);char(g,540,1760,1.65,{...MARSH,mouth:.15+talk('gloat',t+s('gloat')-.05),eye:.6,brow:-.6,look:[.5,0],pointR:1,hr2:[200,-380+12*S(t*28)],hl:[-180,-180],armsFront:1,tilt:.06*S(t*16)},t);for(let i=0;i<2;i++){const p=(t*1.8+i*.5)%1;g.save();g.globalAlpha*=1-p;E(g,'#8fd3ff',540+(i?-1:1)*(150+p*140),870+p*200,14,20,5);g.restore()}},4,t)],
// 7 buy: Cope snatches every copy
[s('buy'),(g,t,D)=>cam(g,540,860,1.04,0,()=>{study(g,t);const x=lerp(950,-50,prog(t,0,D));for(let i=0;i<3;i++){const gx=230+i*310,got=x<gx;char(g,gx,1300,.66,{...SCI(i),eye:got?1.35:1,brow:got?1:0,look:[got?-.9:.2,-.2],mouth:got?.6:0,hl:[-100,-220],hr2:[got?170:110,got?-380:-220],heldR:got?null:g=>journal(g,0,0,.7,-.2)},t)}
 const n=[0,1,2].filter(i=>x<230+i*310).length;char(g,x,1700,1.1,{...COPE,flip:1,walk:20,lean:-.1,brow:1,eye:1.2,mouth:.4,sweat:1,look:[-.9,0],hl:[-130,-300],hr2:[-200,-330],armsFront:1,heldL:g=>{for(let i=0;i<n+2;i++)journal(g,S(i*2)*12,-40-i*70,1,S(i*3)*.15,['#8c2f2a','#2f4f6f','#6d7d54'][i%3])}},t);bag(g,x+170,1560,.8,S(t*12)*.2)})],
// 8 war
[s('war'),(g,t)=>{const a=ti('war','It');cam(g,540,845,1.03,0,()=>{for(const k of[0,1]){g.save();g.beginPath();g.moveTo(k?600:-600,-600);g.lineTo(k?1800:600,-600);g.lineTo(k?1800:480,2600);g.lineTo(k?480:-600,2600);g.clip();P(g,k?'#263457':'#35573f',()=>g.rect(-600,-600,2400,3200),0);rays(g,k?'#2f3f6a':'#3f6a4a',k?830:250,900,t,20);const u=out(prog(t,k*.12,k*.12+.3));char(g,(k?820:260)+(k?1:-1)*500*(1-u),1520,1.1,{...(k?MARSH:COPE),brow:-1,eye:1.1,look:[k?-.9:.9,0],mouth:t>a?.3:0,hl:[-120,-240],hr2:[150,-330],heldR:g=>(k?hammer:pick)(g,0,0,.9,-.5+S(t*8)*.1)},t);g.restore()}
  g.strokeStyle='#fff4de';g.lineWidth=20;g.beginPath();g.moveTo(600,-600);g.lineTo(480,2600);g.stroke();if(t>a)for(let i=0;i<3;i++){g.strokeStyle=['#ffe25a','#fff','#ffe25a'][i];g.lineWidth=14-i*4;g.beginPath();g.moveTo(560,500);g.lineTo(620,620);g.lineTo(520,700);g.lineTo(600,840);g.stroke()}},t>a?10*Math.exp(-(t-a)*5):0,t);poster(g,'WAR.',null,'',prog(t,a,a+.15),300,170)}],
// 9 west: crews, spy cactus, smashing
[s('west'),(g,t)=>{const sp=ti('west','spies'),sm=ti('west','smashed');cam(g,540,t<sm?1000:900,t<sm?1.15:1.22,0,()=>{badlands(g,t);
  if(t<sm){for(let i=0;i<3;i++)char(g,150+i*120,1330,.55,{...DIG(i),look:[.4,.3],hl:[-60,-230+80*Math.abs(S(t*8+i))],hr2:[100,-260+80*Math.abs(S(t*8+i))],heldR:g=>pick(g,0,0,.7,-.3)},t);for(let i=0;i<3;i++)char(g,690+i*120,1330,.55,{...DIG(i+1),flip:1,look:[-.4,.3],hl:[-60,-230+80*Math.abs(S(t*8+i+1))],hr2:[100,-260+80*Math.abs(S(t*8+i+1))],heldR:g=>pick(g,0,0,.7,-.3)},t);for(const[x,n,c,dr]of[[160,'COPE','#35573f',1],[920,'MARSH','#263457',-1]]){box(g,'#7a4a2a',x-8,640,16,420,4,6);P(g,c,()=>{g.moveTo(x+8*dr,650);g.quadraticCurveTo(x+115*dr,630+14*S(t*6+x),x+230*dr,660);g.lineTo(x+230*dr,800);g.quadraticCurveTo(x+115*dr,780+14*S(t*6+x),x+8*dr,800)},8);text(g,n,x+119*dr,726,44,{st:10})}at(g,540,1290,1,0,()=>{E(g,BONE,0,0,120,34,8);E(g,BONE,-120,-18,34,30,8);E(g,BONE,-120,18,34,30,8);E(g,BONE,120,-18,34,30,8);E(g,BONE,120,18,34,30,8)});
   const u=back(prog(t,sp,sp+.3));cactus(g,540,1250+1000*(1-u),.85,t,{spy:S(t*3)>0?1:-1,bino:1});}
  else{const q=t-sm;char(g,400,1360,1.1,{...DIG(2),brow:-1,mouth:.5,look:[.6,.5],hl:[-140,-300],hr2:[140,-380+200*Math.abs(S(q*9))],heldR:g=>hammer(g,0,0,1,-.6)},t);const h=q*9%Math.PI<.3;at(g,720,1300,1,0,()=>{for(let i=0;i<7;i++){const a=-Math.PI*(.1+.8*i/6),d=q>.15?Math.min(1,(q-.15)*2)*280:0;at(g,Math.cos(a)*d,S(a)*d*.6,1,i+q*4,()=>E(g,BONE,0,0,34-i*2,22,6))}});if(q<.3)puff(g,720,1300,q/.3,10,60,'#f0e0c0',3)}},t>sm?8*Math.exp(-(t-sm)*4):0,t)}],
// 10 broke: species parade, then empty pockets
[s('broke'),(g,t)=>{const b=ti('broke','both');if(t<b)cam(g,540,845,1.03,0,()=>{P(g,'#4a2f7c',()=>g.rect(-600,-600,2400,3000),0);rays(g,'#5b3d92',540,900,t);const n=Math.floor(clamp(t/(b-.2))*100);text(g,(n>=100?'100+':n)+'',540,560,220,{c:'#ffe25a',st:34});text(g,'NEW SPECIES',540,720,80,{st:22});for(let i=0;i<6;i++){const u=back(prog(t,i*.15,i*.15+.3));if(u>0)at(g,140+(i%3)*400,1120+(i>2?230:0),.34*u,0,()=>i%2?sauro(g,0,300,1,t+i,{head:'right'}):elasmo(g,0,0,.8,t+i,{}))}});
 else cam(g,540,845,1.08+.05*(t-b),0,()=>{P(g,'#3b3550',()=>g.rect(-600,-600,2400,3000),0);for(let k of[0,1]){const x=k?780:300;char(g,x,1600,1.05,{...(k?MARSH:COPE),flip:k,eye:.7,brow:1,look:[0,.7],tilt:.1*(k?-1:1),hl:[-150,-140],hr2:[150,-140],armsFront:1},t);}const p=(t-b)%1.4/1.4;at(g,540+S(t*6)*40,1200-p*500,1,S(t*20)*.3,()=>{E(g,'#c9c0a8',-20,0,26,16,5);E(g,'#c9c0a8',20,0,26,16,5);E(g,'#8d8d92',0,0,8,18,4)})});
 poster(g,t<b?'':'BROKE',null,'',prog(t,b,b+.15),330,140)}],
// 11 skull: left to science
[s('skull'),(g,t)=>{const k=ti('skull','brain');cam(g,540,t<k?880:820,t<k?1.04:1.2,0,()=>{hall(g,t);box(g,'#5a3620',330,1130,420,160,8,10);P(g,'rgba(200,235,250,.35)',()=>g.rect(350,760,380,380),9);P(g,'#8c2f2a',()=>g.ellipse(540,1110,150,34,0,0,TAU),8);at(g,540,1000,1,S(t*1.5)*.03,()=>T.head(g,{skull:1,look:[0,0]},t));glow(g,540,950,300,'rgba(255,240,190,.4)');card(g,540,1215,.8,0,"E. D. COPE'S SKULL",t>k?'BRAIN: BIGGER':'DONATED TO SCIENCE');if(t>k)sparks(g,540,980,t)})}],
// 12 dare: skeleton Cope with measuring tape
[s('dare')-.05,(g,t)=>cam(g,540,845,1.06+.04*t,0,()=>{P(g,'#2c5546',()=>g.rect(-600,-600,2400,3000),0);rays(g,'#35634f',540,900,t);char(g,500,1760,1.55,{...COPE,skull:1,hatFn:null,mouth:talk('dare',t+s('dare')-.05),look:[.6,0],hl:[-160,-250],hr2:[220,-300],armsFront:1,heldR:g=>tape(g,0,0,.9,-.2,260+60*S(t*4))},t)},2,t)],
// 13 pass: Marsh turns away, hat pulled down tight
[s('pass')-.05,(g,t)=>cam(g,540,845,1.08+.04*t,0,()=>{P(g,'#263457',()=>g.rect(-600,-600,2400,3000),0);rays(g,'#2f3f6a',540,900,t);char(g,560,1760,1.55,{...MARSH,hatFn:tophat(),mouth:talk('pass',t+s('pass')-.05),eye:.5,brow:-.8,look:[-.9,-.2],lean:-.06,tilt:-.12,hl:[-150,-140],hr2:[150,-140],armsFront:1},t);tape(g,lerp(-500,-120,out(prog(t,0,.4))),1250,1.5,0,220)})],
// 14 bronto: Marsh's Brontosaurus, wrong head
[s('bronto'),(g,t)=>{const h=ti('bronto','Wrong');cam(g,t<h?520:860,t<h?900:480,t<h?.8:1.4,0,()=>{hall(g,t);sauro(g,440,1330,.78,t,{head:'wrong',stand:1,tag:t>h,face:t>h,brow:1,look:[-.5,0]});card(g,330,1430,1,0,'BRONTOSAURUS','by O. C. MARSH');if(t>h){const u=back(prog(t,h+.1,h+.35));at(g,1040,300,u*.8,.08,()=>{P(g,'#fff',()=>g.ellipse(0,0,150,80,0,0,TAU),9);text(g,'?',0,4,110,{c:RED,st:0})})}});poster(g,'WRONG HEAD',null,'',prog(t,h,h+.15),250,120)}],
// 15 museum: kept until 1979
[s('museum'),(g,t,D)=>{const a=ti('museum','until');cam(g,540,860,1.04,0,()=>{hall(g,t);sauro(g,380,1330,.62,t,{head:t>D-.55?'right':'wrong',stand:1});const yr=t<a?1934:Math.round(lerp(1934,1979,prog(t,a,a+1)));at(g,870,340,1,0,()=>{box(g,'#fff4de',-130,-130,260,260,12,10);box(g,RED,-130,-130,260,70,12,10);text(g,String(yr),0,40,82,{c:INK,st:0})});char(g,800,1560,.8,{...DIG(1),hatFn:null,hair:'#c9c6cc',look:[-.6,-.6],brow:.5,hl:[-120,-300+40*S(t*8)],hr2:[120,-200]},t)})}],
// 16 end: both skeletons, heads swap
[s('end')-.05,(g,t)=>{const a=ti('end','Both');cam(g,540,860,1.02+.02*t,0,()=>{hall(g,t);const q=t-a;elasmo(g,400,960,.6,t,{wrong:1,stand:170,nohead:q>0});sauro(g,650,1300,.5,t,{head:'wrong',stand:1,nohead:q>0});
  const hx=[400-.6*352,650+.5*570];if(q>0)for(const[x0,y0,x1,kd,dl]of[[hx[0],1003,450,0,0],[hx[1],800,680,1,.1]]){const z=Math.max(0,q-dl),f=Math.min(1,z/.55),x=lerp(x0,x1,f),y=z<.55?y0+(1330-y0)*f*f-380*S(f*Math.PI):1330-Math.abs(S((z-.55)*9))*50*Math.exp(-(z-.55)*4);const r=kd?z*7*(1-f)+(f>=1?S(z*9)*.1:0):Math.PI+.5+z*8*(1-f);if(kd)at(g,x,y-60,.6,r,()=>wrongHead(g,{}));else pskull(g,x+60,y-20,r,.7,{})}
  for(const k of[0,1])char(g,k?950:130,1650,.7,{...(k?MARSH:COPE),flip:k,mouth:q>.3?.6:0,smile:q>0?0:1,eye:q>0?1.35:1,brow:q>0?1:.5,look:[k?-.7:.7,q>0?.4:-.3],hl:[-130,q>0?-420:-200],hr2:[130,q>0?-420:-200]},t)});poster(g,"IT'S A TIE",null,'',prog(t,.2,.4)*(t<a?1:0),260,120)}],
];
K.run(shots,{head:['THE BONE','WARS',118],until:'who',events:[[0,'choir'],[w('hook','head'),'pop'],[w('hook','tail'),'ding'],[s('who'),'whoosh'],[w('who','Othniel'),'whoosh'],[s('names')+.3,'pop'],[s('names')+.7,'pop'],[w('bribe','paid'),'tick',2],[w('bribe','bones')+.2,'whoosh',.6],[w('spot','Marsh'),'pop'],[s('buy'),'whoosh'],[w('war','It'),'boom'],[s('west'),'whoosh'],[w('west','spies')-.05,'pop'],[w('west','smashed')+.15,'slam',.6],[s('broke'),'riser',.5],[w('broke','both'),'down'],[s('skull'),'choir'],[w('skull','brain'),'ding'],[e('pass')+.05,'cricket'],[s('bronto'),'whoosh'],[w('bronto','Wrong')+.2,'boom'],[s('museum'),'creak',.5],[w('museum','until'),'rewind',.6],[s('end'),'whoosh'],[w('end','Both'),'pop']]});
