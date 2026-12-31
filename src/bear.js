const salute=[150,-545];
const L=require('./lib'),T=require('./toon');const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,cam,arm,char,grad,glow,puff,rng}=T;
const FUR='#7b4a2b',FUR2='#5e3620',BELLY='#b98552',MUZ='#e0b07a',KH='#8f8452',KH2='#6c6338',BR='#c8a64a';
// ---- props
const cap=(c=KH,band=KH2)=>g=>{P(g,c,()=>{g.moveTo(-96,-70);g.quadraticCurveTo(-100,-150,-20,-152);g.quadraticCurveTo(90,-160,100,-74)},9);P(g,band,()=>g.roundRect(-104,-92,208,34,14),8);P(g,'#3a3020',()=>{g.moveTo(-78,-66);g.quadraticCurveTo(0,-30,78,-66);g.quadraticCurveTo(0,-50,-78,-66)},7);E(g,'#e8e0c8',0,-112,13,15,5)};
const beret=(c='#5d5a3a')=>g=>{P(g,c,()=>{g.moveTo(-100,-60);g.quadraticCurveTo(-130,-150,-10,-160);g.quadraticCurveTo(110,-160,104,-62);g.quadraticCurveTo(0,-84,-100,-60)},9);E(g,BR,-40,-100,12,14,5)};
const peak=g=>{P(g,'#c9b98a',()=>{g.moveTo(-96,-74);g.quadraticCurveTo(-110,-170,0,-174);g.quadraticCurveTo(110,-170,96,-74)},9);P(g,'#b0242e',()=>g.roundRect(-100,-104,200,30,6),7);P(g,'#2a2420',()=>{g.moveTo(-96,-76);g.quadraticCurveTo(0,-40,110,-66);g.lineTo(96,-82);g.quadraticCurveTo(0,-62,-96,-76)},7);E(g,'#f3c63a',0,-118,14,14,5)};
const helmet=g=>{P(g,'#6b6a40',()=>{g.moveTo(-150,-58);g.quadraticCurveTo(-100,-70,-86,-110);g.quadraticCurveTo(-60,-190,0,-190);g.quadraticCurveTo(60,-190,86,-110);g.quadraticCurveTo(100,-70,150,-58);g.quadraticCurveTo(0,-40,-150,-58)},10)};
const stache=(g,c)=>{for(const k of[-1,1])P(g,c,()=>{g.moveTo(0,40);g.quadraticCurveTo(k*40,26,k*78,54);g.quadraticCurveTo(k*40,72,0,56)},6)};
// ---- the bear: feet centre at origin, ~600 tall at k=1. o: look,brow,mouth,eye,hl,hr (hand targets),cap,helmet,coat,stripes,cub,flip,walk,held
function bear(g,x,y,k,t,o={}){const seed=o.seed||0,wk=o.walk?Math.abs(S(t*o.walk))*14:0,br=S(t*2.2+seed)*.012,cub=o.cub,hs=(cub?1.45:1)*(o.hs||1);
 g.save();g.translate(x,y);g.scale((o.flip?-1:1)*k,k);if(!o.noShadow){g.fillStyle='rgba(10,4,20,.3)';g.beginPath();g.ellipse(0,4,190,30,0,0,TAU);g.fill()}
 g.translate(0,-wk);g.rotate((o.lean||0)+(o.walk?S(t*o.walk)*.04:0));g.scale(1-br,1+br);const bh=cub?.62:1;
 // legs
 for(const q of[-1,1]){const lift=o.walk?Math.max(0,S(t*o.walk+(q>0?Math.PI:0)))*26:0;P(g,FUR2,()=>g.ellipse(q*72,-58*bh-lift,62,74*bh,0,0,TAU),10);P(g,'#3a2418',()=>g.ellipse(q*78,-12-lift,58,22,0,0,TAU),8)}
 // body
 const bd=()=>{g.moveTo(-120,-60*bh);g.quadraticCurveTo(-190,-210*bh,-130,-330*bh);g.quadraticCurveTo(-60,-400*bh,0,-400*bh);g.quadraticCurveTo(60,-400*bh,130,-330*bh);g.quadraticCurveTo(190,-210*bh,120,-60*bh);g.quadraticCurveTo(0,-20,-120,-60*bh)};
 P(g,FUR,bd,11);T.shade(g,bd,()=>{g.fillStyle=BELLY;g.beginPath();g.ellipse(0,-170*bh,92,130*bh,0,0,TAU);g.fill();g.fillStyle='rgba(40,10,0,.22)';g.beginPath();g.ellipse(150,-200*bh,70,240,0,0,TAU);g.fill();if(o.coat){g.fillStyle=KH;g.fillRect(-220,-430,440,330*bh+90);g.fillStyle=KH2;g.fillRect(-220,-130*bh,440,30);g.fillStyle='rgba(30,20,0,.25)';g.fillRect(70,-430,200,600);g.fillStyle=BR;for(let i=0;i<3;i++){g.beginPath();g.arc(0,-330*bh+i*80*bh,10,0,TAU);g.fill()}g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(0,-400*bh);g.lineTo(0,-110*bh);g.stroke()}});
 if(o.badge)at(g,-80,-300*bh,.55,0,()=>badge(g,t,0));
 const sy=-320*bh,hl=o.hl||[-170,-170*bh],hr=o.hr||[170,-170*bh],sc=o.coat?KH:FUR,cf=o.coat?KH2:FUR2;
 const armL=()=>arm(g,-110,sy,hl[0],hl[1],sc,'#4a2a18',{w:70,cuff:cf,held:o.heldL}),armR=()=>arm(g,110,sy,hr[0],hr[1],sc,'#4a2a18',{w:70,cuff:cf,held:o.heldR});
 const hd=()=>at(g,o.hdx||0,(cub?-330:-470)+(o.hdy||0),hs,(o.tilt||0)+S(t*1.6+seed)*.025,()=>bhead(g,t,o));
 if(o.armsBack){armL();armR();hd()}else{hd();armL();armR()}
 if(o.stripes)for(const q of[-1,1]){const p=q<0?hl:hr,sx=(q<0?-110:110)*.5+p[0]*.5,yy=sy*.5+p[1]*.5;at(g,sx,yy-10,1,0,()=>{for(let i=0;i<2;i++){g.strokeStyle=INK;g.lineWidth=22;g.beginPath();g.moveTo(-30,i*26-6);g.lineTo(0,i*26-26);g.lineTo(30,i*26-6);g.stroke();g.strokeStyle='#f3d35a';g.lineWidth=11;g.stroke()}})}
 g.restore()}
function bhead(g,t,o){const lk=o.look||[0,0],m=clamp(o.mouth||0),bl=((t*.29+(o.seed||0)*.41)%1)<.035?.08:1,op=(o.eye??1)*bl;
 for(const q of[-1,1]){E(g,FUR,q*92,-92,44,42,10);E(g,'#d89a8a',q*92,-90,22,20,0)}
 const f=()=>g.ellipse(0,0,128,116,0,0,TAU);P(g,FUR,f,11);T.shade(g,f,()=>{g.fillStyle='rgba(40,10,0,.2)';g.beginPath();g.ellipse(120,20,70,150,0,0,TAU);g.fill()});
 // muzzle
 const mz=()=>g.ellipse(lk[0]*10,46,74,54,0,0,TAU);P(g,MUZ,mz,9);
 if(m>.06){const h=8+m*34;const q=()=>g.ellipse(lk[0]*10,78,30,h,0,0,TAU);P(g,'#4a0f1c',q,7);T.shade(g,q,()=>{g.fillStyle='#e2566a';g.beginPath();g.ellipse(lk[0]*10,78+h*.75,24,h*.6,0,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(-26+lk[0]*10,78-h,52,h*.32)})}
 else{const s=o.smile??.6;g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(-26+lk[0]*10,70-s*4);g.quadraticCurveTo(lk[0]*10,74+s*16,26+lk[0]*10,70-s*4);g.stroke();g.beginPath();g.moveTo(lk[0]*10,40);g.lineTo(lk[0]*10,66);g.stroke()}
 P(g,'#1d1210',()=>g.ellipse(lk[0]*12,30,26,18,0,0,TAU),6);E(g,'rgba(255,255,255,.5)',lk[0]*12-8,25,7,4,0);
 for(const q of[-1,1]){const ex=q*48+lk[0]*8;if(op<.15){g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(ex-20,-22);g.quadraticCurveTo(ex,-12,ex+20,-22);g.stroke()}else{E(g,'#fff',ex,-24,24,28*Math.min(op,1.4),7);g.fillStyle=INK;g.beginPath();g.arc(ex+lk[0]*10,-22+lk[1]*12,o.pupil||11,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(ex+lk[0]*10+3,-26+lk[1]*12,3.5,0,TAU);g.fill()}
  const bw=o.brow||0;g.strokeStyle=INK;g.lineCap='round';g.lineWidth=12;g.beginPath();g.moveTo(ex+q*24,-62+bw*12);g.lineTo(ex-q*18,-62-(bw<0?bw*20:bw*12));g.stroke()}
 if(o.beer)bottle(g,150,-80,1,-2.39,'PIWO','#8a5a2a');
 if(o.cig){at(g,40+lk[0]*10,74,1,-.15,()=>{box(g,'#f4f0e6',0,-7,64,14,3,5);box(g,'#d98a3a',0,-7,18,14,2,0)})}
 if(o.cap)at(g,0,-36,1.05,-.06,()=>cap()(g));if(o.helmet)at(g,0,-30,1.05,0,helmet)}
// unit badge: bear carrying a shell, in a circle
function badge(g,t,spin){P(g,'#f2e6c4',()=>g.arc(0,0,150,0,TAU),12);g.strokeStyle='#b0242e';g.lineWidth=16;g.beginPath();g.arc(0,0,124,0,TAU);g.stroke();
 at(g,-6,100,.3,0,()=>bear(g,0,0,1,t,{noShadow:1,look:[.5,0],hl:[-60,-230],hr:[130,-330],smile:.8}));at(g,6,20,1,-.7,()=>{box(g,'#c8a64a',-48,-17,96,34,6,6);P(g,'#c8a64a',()=>{g.moveTo(48,-17);g.quadraticCurveTo(88,0,48,17)},6)})}
// soldiers
const SK=['#f2b98b','#d99a6c','#f6c79c','#e8a878'],HR=['#4a3020','#a35c26','#7a5a3a','#2a2020'];
const SOL=i=>({robe:KH,trim:KH2,sleeve:KH,skin:SK[i%4],hair:HR[i%4],seed:i*3+1,hatFn:g=>{if(i%3==1)stache(g,HR[i%4]);(i%2?beret():cap())(g)}});
const BRIT={robe:'#a89a62',trim:'#5a4a2a',sleeve:'#a89a62',skin:'#f6c4a0',nose:'#e88a7a',hair:'#c9c6bc',seed:6,hatFn:g=>{stache(g,'#e8e2d6');peak(g)},vest:g=>{g.strokeStyle='#5a3a1a';g.lineWidth=14;g.beginPath();g.moveTo(-80,-330);g.lineTo(70,-80);g.stroke();box(g,'#5a3a1a',-150,-90,300,30,6,6)}};

const K=require('./kit')('bear'),{s,e,w,talk,poster,rays}=K;
// ---- sets
function sky(g,a,b,c){g.fillStyle=grad(g,-400,1200,a,b,c);g.fillRect(-800,-800,2700,2800)}
function desert(g,t,o={}){sky(g,'#e8783a','#f6b25a','#ffe2a0');E(g,'#fff1c0',o.sx??800,o.sy??420,90,90,0);glow(g,o.sx??800,o.sy??420,420,'rgba(255,230,150,.6)');
 for(const[c,y0,h,sd]of[['#b0604a',1000,260,1],['#94503e',1060,180,2]]){const r=rng(sd);P(g,c,()=>{g.moveTo(-800,1200);for(let x=-800;x<=1900;x+=150)g.lineTo(x,y0-r()*h);g.lineTo(1900,1200)},9)}
 P(g,'#e0a860',()=>g.rect(-800,1100,2700,1400),11);const r=rng(9);for(let i=0;i<26;i++){const x=r()*1900-400,y=1150+r()*700;E(g,'rgba(150,90,40,.3)',x,y,20+r()*40,6+r()*8,0)}}
function camp(g,t){desert(g,t,{sx:300,sy:500});for(const[x,y,k]of[[160,1110,.9],[880,1090,1.1]])at(g,x,y,k,0,()=>{P(g,'#8f8452',()=>{g.moveTo(-230,0);g.lineTo(0,-260);g.lineTo(230,0)},11);P(g,'#4a3f22',()=>{g.moveTo(-50,0);g.lineTo(0,-200);g.lineTo(50,0)},8);g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(0,-260);g.lineTo(0,-310);g.stroke();P(g,'#e8e8e8',()=>g.rect(0,-310,60,20),5);P(g,'#d0243a',()=>g.rect(0,-290,60,20),5)})}
function sea(g,t,y,c='#2f78b0'){for(let k=0;k<3;k++)P(g,['#3f8cc4','#2f78b0','#22629a'][k],()=>{g.moveTo(-800,2600);g.lineTo(-800,y+k*90);for(let x=-800;x<=1900;x+=60)g.lineTo(x,y+k*90+S(x*.012+t*(1.6-k*.4)+k)*12);g.lineTo(1900,2600)},k?8:9)}
function ship(g,x,y,k,t){at(g,x,y+S(t*1.3)*5,k,S(t*1.1)*.006,()=>{P(g,'#8a9098',()=>{g.moveTo(-900,-300);g.lineTo(900,-300);g.lineTo(820,60);g.lineTo(-820,60)},12);g.fillStyle='#b0242e';g.fillRect(-830,10,1650,40);for(let i=0;i<14;i++)E(g,'#e8f4ff',-760+i*110,-200,18,18,6);
 box(g,'#d8d4c8',-420,-560,700,260,8,11);for(let i=0;i<7;i++)box(g,'#8fd0ee',-380+i*92,-500,56,60,6,6);P(g,'#c9b06a',()=>g.rect(-110,-860,180,300),11);g.fillStyle=INK;g.fillRect(-110,-860,180,50);
 for(let i=0;i<4;i++){const p=(t*.35+i*.25)%1;g.save();g.globalAlpha*=1-p;E(g,'#cfd3d8',-20+p*140,-900-p*360,50+p*70,40+p*50,7);g.restore()}
 text(g,'BATORY',300,-240,70,{c:'#fff',st:12})})}
function port(g,t){sky(g,'#4fa0d8','#a8d8ee','#fff0c8');K.clouds(g,t,4,120);sea(g,t,1040);ship(g,640,1000,.8,t);P(g,'#9a7a56',()=>g.rect(-800,1120,2700,1300),11);g.strokeStyle='rgba(60,40,20,.35)';g.lineWidth=6;for(let x=-800;x<1900;x+=120){g.beginPath();g.moveTo(x,1120);g.lineTo(x+(x-540)*.8,2300);g.stroke()}}
function deck(g,t){sky(g,'#3f8fd0','#9fd4ee','#e8f6ff');K.clouds(g,t*3,5,140);sea(g,t,900);box(g,'#c0c4c8',-800,960,2700,40,0,9);for(let x=-760;x<1900;x+=120){g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(x,960);g.lineTo(x,1100);g.stroke()}box(g,'#d8d4c8',-800,1020,2700,24,0,8);P(g,'#b88a5a',()=>g.rect(-800,1100,2700,1300),11);g.strokeStyle='rgba(70,40,20,.35)';g.lineWidth=6;for(let y=1150;y<2000;y+=70){g.beginPath();g.moveTo(-800,y);g.lineTo(1900,y);g.stroke()}}
function hills(g,t,o={}){sky(g,'#6a6f78','#a8a08a','#e0b884');const r=rng(4);for(let i=0;i<5;i++){const p=(t*.25+i*.2)%1,x=r()*1200-60;g.save();g.globalAlpha*=.7*(1-p);E(g,'#8a8478',x,860-p*300,60+p*120,40+p*80,0);g.restore()}
 P(g,'#6f7a4e',()=>{g.moveTo(-800,1200);g.lineTo(-800,900);g.quadraticCurveTo(300,420,540,470);g.quadraticCurveTo(800,430,1900,950);g.lineTo(1900,1200)},11);
 at(g,560,470,1,0,()=>{box(g,'#d6ccb4',-190,-110,380,110,0,9);for(let i=0;i<6;i++){g.fillStyle='#3a3028';g.fillRect(-160+i*60,-80,26,40)}P(g,'#d6ccb4',()=>{g.moveTo(-60,-110);g.lineTo(-40,-180);g.lineTo(10,-150);g.lineTo(40,-200);g.lineTo(70,-110)},8)});
 for(let i=0;i<3;i++){const p=(t*.9+i*.37)%1,x=[200,780,420][i],y=[700,640,760][i];if(p<.35){const q=p/.35;glow(g,x,y,200,'rgba(255,170,60,.9)',1-q);puff(g,x,y,q,8,40,'#5a5048',i+2)}}
 P(g,'#7f8a54',()=>{g.moveTo(-800,2600);g.lineTo(-800,1130);g.quadraticCurveTo(540,1040,1900,1130);g.lineTo(1900,2600)},11);const q=rng(2);for(let i=0;i<20;i++)E(g,'rgba(60,50,30,.35)',q()*1900-400,1200+q()*700,30+q()*40,8+q()*8,0)}
function edin(g,t){sky(g,'#7a8696','#aab4bc','#d8dcd8');for(let i=0;i<4;i++){const x=((i*400+t*20)%1900)-400;for(const q of[0,1,2])E(g,'#c4c8cc',x+q*80,180+(i%2)*90-(q==1?30:0),90,56,0)}
 P(g,'#5e6a5a',()=>{g.moveTo(-800,1000);g.lineTo(-100,1000);g.quadraticCurveTo(80,620,320,600);g.lineTo(700,600);g.quadraticCurveTo(900,640,1100,1000);g.lineTo(1900,1000);g.lineTo(1900,1200);g.lineTo(-800,1200)},11);
 at(g,500,600,1,0,()=>{g.fillStyle='#4a4e58';g.strokeStyle=INK;g.lineWidth=8;for(const[x,w,h]of[[-180,140,190],[-40,240,140],[200,110,230],[-260,80,120]]){g.beginPath();g.rect(x,-h,w,h);g.fill();g.stroke();for(let i=0;i<w/30-1;i++){g.fillRect(x+i*30,-h-20,18,20);g.strokeRect(x+i*30,-h-20,18,20)}}g.fillStyle='#f0d27a';for(const[x,y]of[[-150,-120],[20,-90],[230,-160]])g.fillRect(x,y,14,22)});
 P(g,'#7a8a5a',()=>g.rect(-800,1150,2700,1300),11);box(g,'#a09a8a',-800,1150,2700,60,0,9);for(let x=-780;x<1900;x+=90){g.fillStyle='rgba(60,60,50,.3)';g.fillRect(x,1158,60,44)}}
const bars=(g,t,y0=300,y1=2000)=>{for(let x=-20;x<1200;x+=135){box(g,'#3a3f48',x-12,y0,24,y1-y0,6,7)}box(g,'#3a3f48',-100,y0+40,1300,26,6,8);box(g,'#3a3f48',-100,1250,1300,26,6,8)};
const crate=(g,x,y,k=1,r=0)=>at(g,x,y,k,r,()=>{box(g,'#8a6a3a',-70,-60,140,60,4,8);g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(-70,-30);g.lineTo(70,-30);g.stroke();g.fillStyle='#f3d35a';g.fillRect(-30,-50,60,10);g.fillStyle='#2a2020';g.font='26px PopX';g.textAlign='center';g.fillText('AMMO',0,-6)});
const bottle=(g,x,y,k,r,lab,c='#5a8a3a')=>at(g,x,y,k,r,()=>{P(g,c,()=>{g.moveTo(-26,0);g.lineTo(-26,-110);g.quadraticCurveTo(-26,-140,-10,-150);g.lineTo(-10,-190);g.lineTo(10,-190);g.lineTo(10,-150);g.quadraticCurveTo(26,-140,26,-110);g.lineTo(26,0);g.closePath()},7);box(g,'#f4ecd0',-26,-90,52,50,2,5);if(lab)text(g,lab,0,-65,lab.length>4?15:20,{c:'#b0242e',st:0})});
const cigs=(g,t,a,n=6)=>{for(let i=0;i<n;i++){const p=((t-a)*.9+i/n)%1;if(t<a)continue;const x=lerp(80+i%3*60,560,p),y=1150-S(p*Math.PI)*420+p*120;at(g,x,y,1,p*9+i,()=>{box(g,'#f4f0e6',-28,-6,56,12,3,4);g.fillStyle='#d98a3a';g.fillRect(-28,-6,14,12)})}};
const sign=(g,x,y,k,l1,l2,c='#f4ecd0')=>at(g,x,y,k,S(Date.now()*0)*0,()=>{box(g,'#6a4a2a',-14,0,28,320,4,8);box(g,c,-230,-150,460,180,10,10);text(g,l1,0,-95,58,{c:'#b0242e',st:0});if(l2)text(g,l2,0,-30,46,{c:INK,st:0})});
const bulb=(g,x,y,u,t)=>{if(u<=0)return;glow(g,x,y,260*u,'rgba(255,240,140,.8)');at(g,x,y,u,S(t*6)*.08,()=>{P(g,'#ffe46a',()=>g.arc(0,0,70,0,TAU),9);box(g,'#9a9aa2',-34,56,68,46,8,7);g.strokeStyle='#d99a1a';g.lineWidth=7;g.beginPath();g.moveTo(-20,40);g.lineTo(-10,0);g.lineTo(10,20);g.lineTo(20,-10);g.stroke()})};
const dust=(g,x,y,t,r=200)=>{for(let i=0;i<14;i++){const a=i/14*TAU+t*2,R=r*(.7+.3*S(t*9+i));E(g,'#e8c890',x+Math.cos(a)*R,y+S(a)*R*.6,70+20*S(t*7+i),60,8)}P(g,'#e8c890',()=>g.ellipse(x,y,r,r*.62,0,0,TAU),0)};
const boy={robe:'#e8dcc0',trim:'#a8562c',sleeve:'#e8dcc0',skin:'#c98a5a',hair:'#2a1c14',seed:11,hatFn:g=>P(g,'#f0ece0',()=>{g.moveTo(-100,-60);g.quadraticCurveTo(0,-170,100,-60);g.quadraticCurveTo(0,-90,-100,-60)},8)};
const OLD=i=>({...SOL(i),hair:'#d8d4cc',skin:SK[i%4],seed:i*5+2,hatFn:g=>{stache(g,'#e8e4dc');beret('#5a3a6a')(g)},robe:['#5a5a64','#6a5040','#4a5a6a'][i%3],sleeve:['#5a5a64','#6a5040','#4a5a6a'][i%3],trim:'#3a3a3a'});
const shell=(g,x,y,k,r)=>at(g,x,y,k,r,()=>{box(g,'#c8a64a',-48,-17,96,34,6,6);P(g,'#c8a64a',()=>{g.moveTo(48,-17);g.quadraticCurveTo(88,0,48,17)},6)});
// ---- shots
const shots=[
// hook a: the enlisted bear on parade
[0,(g,t)=>{cam(g,540,860,1.04+.03*t,0,()=>{sky(g,'#d0243a','#e8485a','#f4f0e8');rays(g,'rgba(255,255,255,.22)',540,900,t);P(g,'#f4f0e8',()=>g.rect(-800,-800,2700,1000),0);P(g,'#d0243a',()=>g.rect(-800,200,2700,320),0);P(g,'#9a8a62',()=>g.rect(-800,1250,2700,1200),11);
 for(const[x,i]of[[130,0],[950,1]])char(g,x,1500,.95,{...SOL(i),look:[i?-.5:.5,0],brow:.5,eye:1.3,mouth:.25,hl:[-110,-160],hr2:i?[-60,-560]:[150,-560],armsFront:1,flip:i},t);
 const u=back(prog(t,.15,.45));bear(g,540,1480,1.25,t,{coat:1,cap:1,look:[0,0],brow:-.3,smile:1,hl:[-170,-200],hr:[lerp(170,salute[0],u),lerp(-200,salute[1],u)],seed:1})})}],
// hook b: rank stamp
[w('hook','Rank')-.05,(g,t)=>{const a=w('hook','private')-w('hook','Rank')+.05,u=prog(t,a,a+.12);cam(g,540,820,1.32+.04*t,0,()=>{sky(g,'#5a6a3a','#7a8a4a','#a8b060');rays(g,'rgba(255,240,170,.18)',540,800,t);bear(g,540,1420,1.25,t,{coat:1,cap:1,look:[.1,-.1],brow:-.5,smile:1,eye:.8,hl:[-170,-200],hr:salute})},u>0?10*Math.exp(-(t-a)*6):0,t);
 if(u>0)at(g,540,1260,lerp(2.4,1,out(u)),-.12,()=>{g.strokeStyle='#b0242e';g.lineWidth=16;g.strokeRect(-300,-80,600,160);text(g,'PRIVATE',0,6,118,{c:'#b0242e',st:0})})}],
// cub: bought in Iran
[s('cub'),(g,t)=>{const a=w('cub','bought')-s('cub'),b=w('cub','orphaned')-s('cub'),u=back(prog(t,b-.1,b+.25));cam(g,540,860,1.03+.025*t,0,()=>{desert(g,t);
 char(g,250,1450,.95,{...SOL(2),look:[.6,.2],brow:t>b?.9:-.2,eye:t>b?1.3:1,mouth:t>b?.5:.1,hl:[-110,-200],hr2:[150+lerp(0,60,prog(t,a,a+.4)),-260],armsFront:1,heldR:g=>{for(let i=0;i<3;i++)E(g,'#e0c050',20+i*10,-10-i*12,24,10,5)}},t);
 char(g,830,1450,.95,{...boy,flip:1,look:[-.5,.2],smile:.6,hl:[-90,-180],hr2:[200,-250],armsFront:1},t);
 at(g,640,1280,1,0,()=>{if(u<=0)for(const q of[-1,1])E(g,FUR,q*40,-50-Math.abs(S(t*5))*14,22,22,7);if(u>0)bear(g,0,-40,.6*u,t,{cub:1,look:[-.6,-.2],eye:1.2,smile:.9,noShadow:1,hl:[-110,-80],hr:[110,-80]});P(g,'#c8a870',()=>{g.moveTo(-120,-60);g.quadraticCurveTo(-140,120,0,130);g.quadraticCurveTo(140,120,120,-60);g.quadraticCurveTo(0,-30,-120,-60)},9);g.strokeStyle='#8a6a3a';g.lineWidth=7;g.beginPath();g.moveTo(-100,-30);g.quadraticCurveTo(0,0,100,-30);g.stroke()})});
 poster(g,'IRAN, 1942',null,'',prog(t,.05,.25),250,100)}],
// name: Wojtek, fed from a bottle
[s('name'),(g,t)=>{const a=w('name','Wojtek')-s('name'),u=back(prog(t,a-.05,a+.25));cam(g,540,880,1.12+.03*t,0,()=>{camp(g,t);g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(410,560);g.lineTo(490,470);g.lineTo(670,470);g.lineTo(750,560);g.stroke();box(g,'#9a7a4a',330,560,500,150,8,10);if(u>0)at(g,580,635,u,-.03,()=>text(g,'WOJTEK',0,0,96,{c:'#f4ecd0',st:16}));
 char(g,300,1560,1.1,{...SOL(0),look:[.5,.2],smile:1,eye:.8,brow:-.4,hl:[90,-260],hr2:[150,-450],armsFront:1,heldR:g=>{bottle(g,-30,0,1.05,1.12,'VODKA','#7aa8c8');at(g,-30,0,1.05,1.12,()=>{P(g,'#f8f6f0',()=>g.rect(-22,-90,44,85),0);text(g,'MILK',0,-50,22,{c:'#2f78b0',st:0})})}},t);
 at(g,700,1270,1,0,()=>{bear(g,60,0,.75,t,{cub:1,look:[-.6,.1],eye:.5,smile:1,hl:[-200,-260],hr:[-150,-240],noShadow:1})})})}],
// grew a: beer
[s('grew'),(g,t)=>{const tip=.6+.5*S(t*3);cam(g,540,860,1.06+.03*t,0,()=>{camp(g,t);for(const[x,i,f]of[[150,1,0],[930,3,1]])char(g,x,1500,.9,{...SOL(i),flip:f,look:[f?-.6:.6,-.1],brow:.6,eye:1.3,mouth:.35,hl:[-110,-200],hr2:[120,-420],armsFront:1,heldR:g=>bottle(g,0,30,.7,0,'PIWO','#8a5a2a')},t);
 bear(g,540,1460,1.15,t,{look:[.2,-.6],eye:.4,smile:1,hl:[-170,-220],mouth:.35,beer:1,hr:[150,-550]})});
 poster(g,'BEER?',null,'',prog(t,.2,.4)*(t<w('grew','wrestled')-s('grew')?1:0),260,120)}],
// grew b: wrestling cloud
[w('grew','wrestled')-.05,(g,t)=>cam(g,540,860,1.08,0,()=>{camp(g,t);dust(g,540,1060,t,330);for(let i=0;i<5;i++){const a=i/5*TAU+t*4;at(g,540+Math.cos(a)*300,1060+S(a)*200,1.2,a,()=>{for(const[c,l]of[[INK,64],[i%2?FUR:KH,46]]){g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(90,0);g.stroke()}E(g,i%2?'#4a2a18':SK[i%4],100,0,28,26,8)})}
 at(g,400+S(t*13)*40,960,1.25,0,()=>T.head(g,{...SOL(1),mouth:.8,eye:1.4,brow:1,look:[.4,-.4]},t));at(g,690+S(t*11)*40,930,1.3,0,()=>bhead(g,t,{look:[-.3,0],brow:-.6,smile:1}));K.stars(g,540,1060,420,t,8)},8,t)],
// wins: sergeant pinned
[s('wins'),(g,t)=>{const m=talk('wins',t+s('wins'));cam(g,540,900,1.1+.03*t,0,()=>{camp(g,t);for(const[x,i]of[[120,2],[960,0]])char(g,x,1440,.8,{...SOL(i),flip:x>500,walk:t>.6?9:0,look:[x>500?-.5:.5,0],brow:1,eye:1.4,mouth:.4,lean:x>500?.1:-.1,hl:[-180,-420],hr2:[180,-420],armsFront:1},t);
 bear(g,640,1480,1.15,t,{look:[-.5,.2],brow:-.7,smile:1,eye:.85,hl:[-260,-300],hr:[170,-420+20*S(t*5)],armsBack:1});
 at(g,390,1250,1.2,-.35,()=>T.head(g,{...SOL(3),mouth:m*1.1+.1,brow:1,eye:1.45,sweat:1,look:[-.5,-.4]},t));
 for(const k of[0,1])at(g,250+k*70,1470+20*S(t*14+k*2),1,0,()=>{P(g,KH2,()=>g.roundRect(-30,-90,60,100,20),8);P(g,'#3a2a1a',()=>g.ellipse(0,10,40,20,0,0,TAU),7)});
 at(g,760,560,1,-.04,()=>{box(g,'#2a2a2a',-240,-110,480,220,14,10);text(g,'BEAR',-110,-60,44,{c:'#f3d35a',st:0});text(g,'TROOPS',110,-60,44,{c:'#f3d35a',st:0});text(g,String(36+Math.floor(prog(t,.8,1.2)*1)),-110,30,90,{c:'#fff',st:0});text(g,'0',110,30,90,{c:'#fff',st:0})})},m>.3?3:0,t)}],
// sail a: port
[s('sail'),(g,t)=>{const b=w('sail','British')-s('sail'),u=back(prog(t,b-.05,b+.25));cam(g,540,860,1.02+.03*t,0,()=>{port(g,t);const gp=Math.min(t,b)/b;bear(g,lerp(-20,200,gp),1440,.9,t,{walk:t<b?8:0,look:t<b?[.6,0]:[.7,-.6],smile:t<b?1:0,brow:t<b?0:1,eye:t<b?1:1.3,sweat:t>b,hl:[-170,-170],hr:[170,-400],heldR:g=>P(g,'#6a6a3a',()=>g.ellipse(0,-30,60,80,0,0,TAU),8)});
 for(let i=2;i>=0;i--){const x=lerp(120,330,gp)+i*140;char(g,x,1470+(i%2)*30,.78,{...SOL(i),walk:t<b?9:0,look:[.6,0],hl:[-110,-170],hr2:[150,-170],armsFront:1,heldR:g=>P(g,'#6a6a3a',()=>g.ellipse(10,40,55,75,0,0,TAU),8)},t)}
 if(u>0)at(g,800,1000,1.02*u,.04,()=>{box(g,'#6a4a2a',-14,0,28,400,4,8);box(g,'#f4ecd0',-210,-330,420,340,10,10);text(g,'NO ANIMALS',0,-280,52,{c:'#b0242e',st:0});
  const ic=[g=>{E(g,'#c8a070',0,0,34,26,6);E(g,'#c8a070',28,-20,20,18,6)},g=>{E(g,'#888',0,0,30,26,6);P(g,'#888',()=>{g.moveTo(10,-20);g.lineTo(20,-44);g.lineTo(28,-20)},5)},g=>{E(g,'#3aa858',0,0,22,30,6);P(g,'#f3c63a',()=>{g.moveTo(14,-16);g.lineTo(34,-10);g.lineTo(14,-4)},5)},g=>bhead(g,t,{look:[0,0],eye:1.3,mouth:.3})];
  ic.forEach((f,i)=>{const x=-105+(i%2)*210,y=-190+(i>>1)*120;at(g,x,y,i==3?.38:1,0,f);g.strokeStyle='#b0242e';g.lineWidth=10;g.beginPath();g.arc(x,y,48,0,TAU);g.moveTo(x-34,y-34);g.lineTo(x+34,y+34);g.stroke()})})})}],
// rules: british officer, badly hidden bear
[s('rules'),(g,t)=>{const m=talk('rules',t+s('rules'));cam(g,540,880,1.08+.03*t,0,()=>{port(g,t);P(g,'#8a7a5a',()=>{g.moveTo(560,1200);g.lineTo(1300,700);g.lineTo(1300,760);g.lineTo(620,1240)},9);
 bear(g,260,1480,1.05,t,{look:[.8,.2],eye:1.2,brow:.6,smile:0,hl:[-170,-200],hr:[170,-200],hdx:30*S(t*1.5)});char(g,250,1560,.85,{...SOL(1),look:[.7,0],smile:1,eye:.8,brow:.7,sweat:1,hl:[-130,-200],hr2:[130,-200]},t);
 char(g,780,1500,1.12,{...BRIT,flip:1,look:[-.3,0],brow:-.8,eye:.75,mouth:m,hl:[-160,-560],hr2:[110,-260],armsFront:1,heldR:g=>{box(g,'#7a5a3a',-60,-90,120,160,6,8);box(g,'#f4ecd0',-48,-74,96,128,2,0)}},t)})}],
// enlist: idea
[s('enlist'),(g,t)=>{const u=back(prog(t,.1,.4));cam(g,540,880,1.08+.03*t,0,()=>{camp(g,t);for(let i=0;i<4;i++){const x=180+i*240;if(i==2)continue;char(g,x,1500,.92,{...SOL(i),look:[x<540?.6:-.6,-.3],smile:1,brow:-.6,eye:.75,lean:x<540?.12:-.12,hl:[-140,-300],hr2:[140,-300],armsFront:1},t)}
 bear(g,660,1520,.95,t,{look:[-.6,-.8],eye:1.25,smile:0,hl:[-150,-200],hr:[160,-200]});bulb(g,540,640,1.5*u,t)})}],
// paper: rank, number, paybook
[s('paper'),(g,t)=>{const A=w('paper','rank')-s('paper'),B=w('paper','serial')-s('paper'),C=w('paper','paybook')-s('paper');cam(g,540,860,1.12+.02*t,0,()=>{sky(g,'#3a5a7a','#5a7a9a','#8aa0b0');rays(g,'rgba(255,255,255,.12)',540,800,t);
 const cu=prog(t,0,A+.3);bear(g,540,1520,1.2,t,{coat:cu>=1,look:[0,-.1],brow:-.2,smile:1,eye:1,hl:[-170,-210],hr:[170,-210]});if(cu<1)at(g,540,lerp(300,920,cu*cu),1.26,0,()=>cap()(g));else at(g,540,1520-470*1.2-36*1.2,1.26,-.06,()=>cap()(g));
 const card=(tt,x,y,r,f)=>{const v=back(prog(t,tt-.05,tt+.2));if(v>0)at(g,x,y,v,r,f)};
 card(B,215,1080,-.12,()=>{at(g,0,0,1.3,0,()=>{box(g,'#c8c8d0',-120,-60,240,120,30,9);E(g,'#8a8a92',-90,0,10,10,4);text(g,'WOJTEK',10,-20,34,{c:INK,st:0});text(g,'No. ###',10,24,34,{c:'#5a5a6a',st:0})})});
 card(C,865,1060,.12,()=>{g.scale(1.15,1.15);box(g,'#8a3a2a',-120,-150,240,300,10,10);box(g,'#f4ecd0',-90,-120,180,140,4,6);text(g,'PAYBOOK',0,-90,30,{c:INK,st:0});E(g,'#2a1810',0,-30,22,18,0);for(const k of[-1,0,1])E(g,'#2a1810',k*24,-62,9,10,0);text(g,'PVT.',0,70,42,{c:'#f4ecd0',st:0})})})}],
// board: walks onto the ship
[s('board'),(g,t)=>{const p=prog(t,.2,3.2);cam(g,540,880,1.04+.03*t,0,()=>{port(g,t);P(g,'#8a7a5a',()=>{g.moveTo(450,1440);g.lineTo(1300,830);g.lineTo(1300,890);g.lineTo(470,1490)},9);
 char(g,250,1500,1.05,{...BRIT,look:[.5,-.2],brow:1,eye:1.4,mouth:.35,sweat:1,hl:[-130,-200],hr2:[150,-560],armsFront:1,heldL:g=>{box(g,'#7a5a3a',-60,-90,120,160,6,8)}},t);
 bear(g,lerp(560,860,p),lerp(1360,1145,p),.9-.12*p,t,{coat:1,cap:1,walk:7,look:[-.6,0],smile:1,eye:.85,brow:-.3,hl:[-170,-200],hr:salute})});
 poster(g,'NOT A PET.',null,'',prog(t,.05,.2),250,110)}],
// cassino: crates
[s('cassino'),(g,t)=>{const c=w('cassino','carried')-s('cassino');cam(g,540,860,1.04+.03*t,0,()=>{hills(g,t);
 const x=lerp(170,560,prog(t,0,3.2));bear(g,x,1480,1.05,t,{helmet:1,coat:1,walk:6,look:[.5,-.2],smile:1,brow:-.6,hl:[-150,-700],hr:[150,-700],armsBack:1});for(let i=0;i<3;i++)crate(g,x,1480-760-i*62+S(t*6+i)*4,1.1,S(t*6)*.04);
 char(g,x+330,1480,.85,{...SOL(1),flip:1,walk:4,look:[-.6,.1],brow:1,eye:1.3,sweat:1,mouth:.45,lean:-.1,hl:[-120,-190],hr2:[120,-190],armsFront:1},t);crate(g,x+330,1480-150,1.25,S(t*4)*.1)});
 poster(g,'MONTE CASSINO, 1944',null,'',prog(t,.05,.25),230,76)}],
// badge
[s('badge'),(g,t)=>{const u=back(prog(t,0,.35)),c=w('badge','carrying')-s('badge');if(t<c)cam(g,540,860,1.04+.02*t,0,()=>{sky(g,'#2a3a5a','#3a5a7a','#5a7a9a');rays(g,'rgba(255,230,150,.2)',540,860,t);at(g,540,880,1.9*u,(1-u)*3+S(t*2)*.05,()=>badge(g,t,0));K.stars(g,540,880,380,t,9)});
 else cam(g,540,880,1.05+.03*(t-c),0,()=>{camp(g,t);at(g,520,1330,1,0,()=>{box(g,'#5c7a4a',-500,-420,760,330,12,12);P(g,'#6d8c57',()=>{g.moveTo(260,-90);g.lineTo(260,-470);g.lineTo(420,-470);g.lineTo(480,-300);g.lineTo(620,-280);g.lineTo(630,-90)},12);for(const q of[-330,430]){E(g,'#2a2226',q,-70,90,90,12);E(g,'#b9b3a8',q,-70,40,40,9)}at(g,-120,-255,.8,0,()=>badge(g,t,0))});bear(g,880,1480,.95,t,{coat:1,cap:1,look:[-.8,-.1],brow:-.7,smile:1,eye:.8,hl:[-330,-300],hr:[170,-200],lean:-.05})})}],
// promotion
[s('promo'),(g,t)=>{const a=w('promo','corporal')-s('promo'),st=t>a;cam(g,540,860,st?1.24:1.06,0,()=>{sky(g,'#5a6a3a','#7a8a4a','#a8b060');rays(g,'rgba(255,240,170,.2)',540,800,t);
 char(g,170,1520,.95,{...SOL(0),look:[.7,-.3],smile:1,brow:-.5,hl:[-120,-200],hr2:[180,-360],armsFront:1,heldR:g=>{for(let i=0;i<2;i++){g.strokeStyle='#f3d35a';g.lineWidth=12;g.beginPath();g.moveTo(-20,i*20-10);g.lineTo(0,i*20-28);g.lineTo(20,i*20-10);g.stroke()}}},t);
 bear(g,600,1500,1.15,t,{coat:1,cap:1,stripes:st,look:[-.2,-.1],brow:st?-.8:0,smile:1,eye:st?.7:1,hl:[-170,-230],hr:[170,-230],sq:0});
 if(st){for(let i=0;i<30;i++){const r=rng(i+7),q=t-a-r()*.3;if(q>0)at(g,r()*1080,-50+q*700+r()*300,1,q*6+i,()=>box(g,['#ffd93d','#e0314f','#fff','#7cf2c4'][i%4],-12,-7,24,14,2,0))}}},st?10*Math.exp(-(t-a)*6):0,t);
 poster(g,'CORPORAL',null,'',prog(t,a,a+.15),250,120)}],
// zoo
[s('zoo'),(g,t)=>{cam(g,540,880,1.03+.03*t,0,()=>{edin(g,t);sign(g,250,1150,1,'EDINBURGH','ZOO');bear(g,700,1480,1,t,{look:[-.4,0],eye:.6,smile:1,brow:-.3,hl:[-160,-140],hr:[160,-560]});
 for(let i=0;i<14;i++){const r=rng(i+40),y=((r()*1600+t*1200)%1700)-100;g.strokeStyle='rgba(220,230,240,.6)';g.lineWidth=4;g.beginPath();g.moveTo(r()*1080,y);g.lineTo(r()*1080-14,y+50);g.stroke()}});poster(g,'1947',null,'',prog(t,.1,.3),250,110)}],
// visit: cigarettes
[s('visit'),(g,t)=>{const a=w('visit','threw')-s('visit'),b=w('visit','ate')-s('visit');if(t<b-.05)cam(g,540,880,1.04+.03*t,0,()=>{edin(g,t);bear(g,720,1300,.8,t,{look:[-.7,-.2],eye:1.2,mouth:t>a?.4:0,smile:1,hl:[-170,-400],hr:[170,-170]});bars(g,t,700,1500);
  for(let i=0;i<3;i++)char(g,120+i*200,1620,.95,{...OLD(i),look:[.6,-.2],smile:1,eye:1,brow:.3,hl:[-120,-200],hr2:[140,t>a?-520+40*S(t*8+i):-300],armsFront:1},t);cigs(g,t,a,7)});
 else cam(g,540,820,1.35+.03*t,0,()=>{edin(g,t);bear(g,540,1520,1.2,t,{look:[0,-.1],eye:.3,smile:1,mouth:Math.abs(S(t*9))*.4,cig:1,brow:.3,hl:[-170,-200],hr:[170,-200]})});if(t>=b-.05)poster(g,'YUM.',null,'',prog(t-b+.05,.15,.3),250,130)}],
// end: lineup on deck
[s('end'),(g,t)=>{const h=w('end','very')-s('end'),z=t>h;cam(g,540,z?900:880,z?1.5+.03*(t-h):1.03+.02*t,0,()=>{deck(g,t);
 for(const i of[0,4,1,3,2]){const x=110+i*215;if(i==2)bear(g,x,1460,1,t,{coat:1,cap:1,look:z?[.3,-.1]:[0,0],brow:z?-.7:-.3,smile:1,eye:z?.7:1,hl:[-170,-200],hr:salute,seed:4});else char(g,x,1460,.92,{...SOL(i),look:[0,0],brow:-.2,hl:[-110,-160],hr2:[60,-560],armsFront:1},t)}
 const gp=prog(t,.3,h);const gx=lerp(-150,540,out(gp)),gy=z?1460-575+S(t*20)*2:lerp(400,820,gp);at(g,gx,gy,1,0,()=>{P(g,'#f4f4f4',()=>g.ellipse(0,0,46,30,0,0,TAU),7);E(g,'#f4f4f4',34,-26,22,20,7);P(g,'#f3a83a',()=>{g.moveTo(52,-28);g.lineTo(80,-22);g.lineTo(52,-18)},5);g.fillStyle=INK;g.beginPath();g.arc(40,-30,4,0,TAU);g.fill();if(!z){const f=S(t*18)*30;for(const q of[-1,1])P(g,'#d8d8d8',()=>{g.moveTo(-10,-6);g.lineTo(-30,-50-f*q*.3);g.lineTo(20,-8)},6)}});});
 poster(g,'NO PETS',null,'',prog(t,.4,.55)*(z?0:1),250,120);if(z)poster(g,'JUST ONE PRIVATE',null,'',prog(t,h+.5,h+.65),250,90)}],
];
K.run(shots,{head:['THE SOLDIER','BEAR',118],until:'cub',events:[[0,'boom',.6],[.15,'slam',.4],[w('hook','private'),'slam',.8],[s('cub'),'whoosh'],[w('cub','cub')-.05,'pop'],[s('name'),'whoosh'],[w('name','Wojtek'),'ding',.6],[s('grew'),'whoosh'],[w('grew','wrestled'),'rumble',.6],[s('wins'),'pop',.5],[s('sail'),'whoosh'],[w('sail','British'),'slam',.5],[s('rules'),'whoosh',.6],[s('enlist')+.1,'ding',.8],[w('paper','rank')-.05,'pop'],[w('paper','serial')-.05,'pop'],[w('paper','paybook')-.05,'pop'],[s('board'),'up',.6],[s('cassino'),'boom',.5],[s('cassino')+1.2,'boom',.35],[s('badge'),'whoosh'],[s('badge')+.45,'ding',.7],[w('promo','corporal'),'up'],[s('zoo'),'down',.6],[w('visit','threw'),'whoosh',.5],[w('visit','ate'),'pop'],[s('end'),'whoosh'],[w('end','very'),'gavel',.6]]});
