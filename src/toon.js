// Reusable cartoon toolkit: characters, props, sets, camera, finishing.
const L=require('./lib'),{createCanvas,W,H,clamp,lerp,prog,ease,out,back}=L;const{rng}=require('./sims');
const INK='#1b1014',TAU=Math.PI*2,S=Math.sin;
function P(g,f,fn,lw=10,close=true){g.beginPath();fn(g);if(close)g.closePath();if(f){g.fillStyle=f;g.fill()}if(lw){g.strokeStyle=INK;g.lineWidth=lw;g.lineJoin=g.lineCap='round';g.stroke()}}
const E=(g,f,x,y,a,b,lw=8,r=0)=>P(g,f,()=>g.ellipse(x,y,a,b,r,0,TAU),lw);
const box=(g,f,x,y,w,h,r=0,lw=8)=>P(g,f,()=>g.roundRect(x,y,w,h,r),lw);
function shade(g,fn,draw){g.save();g.beginPath();fn(g);g.closePath();g.clip();draw(g);g.restore()}
function at(g,x,y,s,r,fn,sy){g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(s,sy??s);fn(g);g.restore()}
function cam(g,x,y,z,r,fn,shake=0,t=0){g.save();g.translate(W/2,H*.44);g.rotate((r||0)+shake*.0012*S(t*61));g.scale(z,z);g.translate(-x+shake*S(t*73),-y+shake*S(t*89+1));fn(g);g.restore()}
// arm with elbow: shoulder -> hand
function arm(g,sx,sy,hx,hy,col,skin,o={}){const dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy)||1,b=Math.max(0,150-d*.45)*(o.bend??1)*(sx<0?-1:1),mx=(sx+hx)/2+b*Math.abs(dy)/d+(sx<0?-12:12),my=(sy+hy)/2+30;
 const tx=hx-mx,ty=hy-my,q=Math.hypot(tx,ty)||1,ex=hx-tx/q*26,ey=hy-ty/q*26,a=Math.atan2(ty,tx),w=o.w||62;
 g.lineCap='round';for(const[c,k]of[[INK,w],[col,w-19]]){g.strokeStyle=c;g.lineWidth=k;g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(mx,my,ex,ey);g.stroke()}
 if(o.held)at(g,hx,hy,1,0,o.held);
 at(g,hx,hy,1,a,()=>{if(o.bone){for(const k of(o.fingers??[-1,0,1]))P(g,skin,()=>g.roundRect(8,k*13-6,34,12,6),6);E(g,skin,0,0,20,22,7)}else{if(o.point)P(g,skin,()=>g.roundRect(6,-10,50,20,10),7);E(g,skin,0,0,27,25,8);if(!o.point){g.beginPath();g.arc(8,-2,11,-.6,1.2);g.strokeStyle=INK;g.lineWidth=5;g.stroke()}}});
 P(g,o.cuff||'#f3cf62',()=>{const c=Math.cos(a),s=S(a),x=ex-c*8,y=ey-s*8,n=w*.42;g.moveTo(x-s*n-c*9,y+c*n-s*9);g.lineTo(x+s*n-c*9,y-c*n-s*9);g.lineTo(x+s*n+c*9,y-c*n+s*9);g.lineTo(x-s*n+c*9,y+c*n+s*9)},7)}
function mitre(g,c='#fffaf0',b='#f3b92e'){P(g,c,()=>{g.moveTo(-82,10);g.quadraticCurveTo(-104,-80,0,-182);g.quadraticCurveTo(104,-80,82,10);g.quadraticCurveTo(0,34,-82,10)});shade(g,()=>{g.moveTo(-82,10);g.quadraticCurveTo(-104,-80,0,-182);g.quadraticCurveTo(104,-80,82,10)},()=>{g.fillStyle='rgba(90,40,60,.16)';g.fillRect(28,-200,90,230)});P(g,b,()=>g.roundRect(-11,-150,22,150,4),6);P(g,b,()=>{g.moveTo(-85,-22);g.quadraticCurveTo(0,4,85,-22);g.lineTo(84,14);g.quadraticCurveTo(0,38,-84,14)},7);E(g,'#d8304c',0,-64,11,13,5)}
function head(g,o,t){const sk=o.skin||'#f2b98b',seed=o.seed||0,lk=o.look||[0,0],m=clamp(o.mouth||0);
 if(o.skull){// cartoon skeleton
  const jaw=m*26+(o.jaw||0);P(g,'#d9cfae',()=>{g.moveTo(-50,48);g.lineTo(50,48);g.lineTo(42,96+jaw);g.quadraticCurveTo(0,116+jaw,-42,96+jaw)},8);
  if(jaw>3){g.fillStyle='#2a1218';g.fillRect(-38,56,76,jaw+4)}
  const sh=()=>{g.moveTo(-62,62);g.quadraticCurveTo(-112,30,-104,-30);g.quadraticCurveTo(-96,-112,0,-114);g.quadraticCurveTo(96,-112,104,-30);g.quadraticCurveTo(112,30,62,62)};P(g,'#f0e8cb',sh);shade(g,sh,()=>{g.fillStyle='rgba(96,110,60,.25)';g.beginPath();g.ellipse(96,0,60,140,0,0,TAU);g.fill()});
  for(const y of[0,1]){for(let i=-3;i<=3;i++)P(g,y?'#e8dfbe':'#fffbe8',()=>g.roundRect(i*13-6,y?62+jaw:48,12,16,3),4)}
  for(const k of[-1,1]){E(g,'#23131c',k*44,-16,31,34,8);const b=o.blink??1;if(o.eyes!==0){g.fillStyle=o.glow||'#fff';g.beginPath();g.ellipse(k*44+lk[0]*12,-14+lk[1]*12,8,8*b,0,0,TAU);g.fill()}}
  P(g,'#23131c',()=>{g.moveTo(0,14);g.lineTo(-12,36);g.lineTo(12,36)},4);g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(52,-104);g.lineTo(40,-84);g.lineTo(54,-70);g.lineTo(44,-54);g.stroke()
 }else{
  for(const k of[-1,1])E(g,sk,k*94,8,17,24,8);
  if(o.hair)P(g,o.hair,()=>{g.ellipse(0,-12,104,100,0,0,TAU)});
  const f=()=>g.ellipse(0,0,94,106,0,0,TAU);P(g,sk,f);shade(g,f,()=>{g.fillStyle='rgba(120,30,50,.17)';g.beginPath();g.ellipse(104,20,62,130,0,0,TAU);g.fill();g.fillStyle='rgba(255,90,70,.22)';for(const k of[-1,1]){g.beginPath();g.ellipse(k*58,32,20,13,0,0,TAU);g.fill()}});
  if(o.beard)P(g,o.beard,()=>{g.moveTo(-94,8);g.quadraticCurveTo(-100,130,0,150);g.quadraticCurveTo(100,130,94,8);g.quadraticCurveTo(66,52,34,42);g.quadraticCurveTo(0,30,-34,42);g.quadraticCurveTo(-66,52,-94,8)},9);
  const bl=((t*.31+seed*.37)%1)<.035?.08:1,op=(o.eye??1)*bl;
  for(const k of[-1,1]){const ex=k*38;if(op<.15){g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(ex-24,-14);g.quadraticCurveTo(ex,-4,ex+24,-14);g.stroke()}else{E(g,'#fff',ex,-16,29,33*Math.min(op,1.35),8);g.fillStyle=INK;g.beginPath();g.arc(ex+lk[0]*13,-15+lk[1]*15,o.pupil||10,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(ex+lk[0]*13+3,-19+lk[1]*15,3,0,TAU);g.fill()}
}
  E(g,o.nose||'#e39a6b',lk[0]*6,20,15,19,7);
  if(m>.06){const w=20+14*(1-m)+(o.brow<0?12:0),h=6+m*30;const q=()=>g.ellipse(0,66,w,h,0,0,TAU);P(g,'#4a0f1c',q,8);shade(g,q,()=>{g.fillStyle='#e2566a';g.beginPath();g.ellipse(0,66+h*.8,w*.8,h*.6,0,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(-w,66-h-2,w*2,h*.36)})}
  else{const s=o.smile||0;g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(-24,64-s*6);g.quadraticCurveTo(0,64+s*20,24,64-s*6);g.stroke()}
  if(o.sweat){for(let i=0;i<2;i++){const p=(t*1.1+i*.5)%1;g.save();g.globalAlpha*=1-p;at(g,(i?-1:1)*(96+p*20),-70+p*90,.8,0,()=>P(g,'#8fd3ff',()=>{g.moveTo(0,-26);g.quadraticCurveTo(22,8,0,14);g.quadraticCurveTo(-22,8,0,-26)},6));g.restore()}}
 }
 if(o.hat=='mitre')at(g,o.hx||0,(o.hy??-82),1.05,o.hr||0,()=>mitre(g,o.hatc,o.hatb));
 if(o.hat=='hood')P(g,o.hoodc||'#6b4a34',()=>{g.moveTo(-104,50);g.quadraticCurveTo(-136,-130,0,-136);g.quadraticCurveTo(136,-130,104,50);g.quadraticCurveTo(96,-62,0,-68);g.quadraticCurveTo(-96,-62,-104,50)});
 if(o.hatFn)o.hatFn(g,t);
 if(!o.skull)for(const k of[-1,1]){const ex=k*38,bw=o.brow||0;g.strokeStyle=INK;g.lineCap='round';g.lineWidth=14;g.beginPath();g.moveTo(ex+k*28,-58+bw*14);g.lineTo(ex-k*22,-58-(bw<0?bw*24:bw*14));g.stroke()}
 if(o.hat=='tonsure')P(g,o.hair2||'#6b4a34',()=>{g.moveTo(-96,-4);g.quadraticCurveTo(-108,-72,-54,-88);g.quadraticCurveTo(0,-62,54,-88);g.quadraticCurveTo(108,-72,96,-4);g.quadraticCurveTo(82,-52,50,-60);g.quadraticCurveTo(0,-40,-50,-60);g.quadraticCurveTo(-82,-52,-96,-4)},8);
 if(o.halo)at(g,0,-150+S(t*3)*6-(o.hat?110:0),1,0,()=>{g.strokeStyle='rgba(255,225,90,.35)';g.lineWidth=34;g.beginPath();g.ellipse(0,0,86,22,0,0,TAU);g.stroke();g.strokeStyle='#ffe25a';g.lineWidth=12;g.beginPath();g.ellipse(0,0,86,22,0,0,TAU);g.stroke()})}
// full character, origin at feet centre, ~560 tall
function char(g,x,y,s,o,t){const seed=o.seed||0,br=S(t*2.4+seed)*.008,walk=o.walk?Math.abs(S(t*o.walk))*16:0,talk=(o.mouth||0)*7;
 g.save();g.translate(x,y);g.scale((o.flip?-1:1)*s,s);if(!o.noShadow){g.fillStyle='rgba(10,4,20,.32)';g.beginPath();g.ellipse(0,4,185,30,0,0,TAU);g.fill()}
 g.translate(0,-walk);g.rotate((o.lean||0)+(o.walk?S(t*o.walk)*.035:0));g.scale(1-br+(o.sq||0),1+br-(o.sq||0));const R=o.robe||'#a3273f',T=o.trim||'#f3b92e',hgt=o.sit?.82:1;
 if(o.back)o.back(g);
 g.save();g.scale(1,hgt);const f=()=>{g.moveTo(-84,-335);g.quadraticCurveTo(-138,-170,-158,-6);g.quadraticCurveTo(0,20,158,-6);g.quadraticCurveTo(138,-170,84,-335);g.quadraticCurveTo(0,-368,-84,-335)};
 if(!o.bare){P(g,R,f);shade(g,f,()=>{g.fillStyle=T;g.fillRect(-200,-46,400,26);g.fillStyle='rgba(20,0,40,.2)';g.beginPath();g.moveTo(40,-380);g.quadraticCurveTo(60,-150,44,40);g.lineTo(220,40);g.lineTo(220,-380);g.fill();g.strokeStyle='rgba(20,0,30,.28)';g.lineWidth=6;for(const k of[-70,74]){g.beginPath();g.moveTo(k*.5,-190);g.quadraticCurveTo(k*.9,-100,k,-50);g.stroke()}});P(g,R,()=>{},0);
  if(o.pall){P(g,'#fffaf0',()=>{g.moveTo(-20,-250);g.lineTo(20,-250);g.lineTo(24,-70);g.lineTo(-24,-70)},7);P(g,'#fffaf0',()=>{g.moveTo(-84,-332);g.quadraticCurveTo(0,-200,84,-332);g.lineTo(58,-346);g.quadraticCurveTo(0,-262,-58,-346)},7);g.fillStyle='#c22a44';for(const yy of[-205,-120]){g.fillRect(-4,yy-14,8,30);g.fillRect(-13,yy-5,26,8)}}}
 else{// rib cage
  g.strokeStyle=INK;g.lineWidth=30;g.beginPath();g.moveTo(0,-340);g.lineTo(0,-150);g.stroke();g.strokeStyle='#f0e8cb';g.lineWidth=16;g.stroke();for(let i=0;i<4;i++){const yy=-318+i*38,w=74-i*7;for(const[c,l]of[[INK,26],['#f0e8cb',12]]){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(-w,yy+14);g.quadraticCurveTo(0,yy-18,w,yy+14);g.stroke()}}P(g,'#f0e8cb',()=>g.roundRect(-56,-162,112,44,20));for(const k of[-1,1])for(const[c,l]of[[INK,32],['#f0e8cb',16]]){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(k*34,-128);g.lineTo(k*44,-6);g.lineTo(k*66,-6);g.stroke()}}
 if(o.vest&&!o.bare)o.vest(g);
 g.restore();const sy=-300*hgt,hs=o.skull?'#f0e8cb':(o.skin||'#f2b98b'),sc=o.bare?'#f0e8cb':(o.sleeve||R),w=o.bare?32:62,cf=o.bare?'#f0e8cb':T;
 const hl=o.hl||[-118,-130*hgt],hr=o.hr2||[118,-130*hgt];
 const hd=()=>at(g,(o.hdx||0),-425*hgt-(hgt<1?22:0)-talk+(o.hdy||0),o.hs||1.08,(o.tilt||0)+S(t*1.7+seed)*.02,()=>head(g,o,t));
 if(!o.armsFront){arm(g,-84,sy,hl[0],hl[1],sc,hs,{w,bone:o.skull,cuff:cf,held:o.heldL,point:o.pointL});arm(g,84,sy,hr[0],hr[1],sc,hs,{w,bone:o.skull,cuff:cf,held:o.heldR,point:o.pointR,fingers:o.fingers});hd()}
 else{hd();arm(g,-84,sy,hl[0],hl[1],sc,hs,{w,bone:o.skull,cuff:cf,held:o.heldL,point:o.pointL});arm(g,84,sy,hr[0],hr[1],sc,hs,{w,bone:o.skull,cuff:cf,held:o.heldR,point:o.pointR,fingers:o.fingers})}
 g.restore()}
const grad=(g,y0,y1,...c)=>{const q=g.createLinearGradient(0,y0,0,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q};
function glow(g,x,y,r,c,a=1){g.save();g.globalCompositeOperation='screen';g.globalAlpha*=a;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
function flame(g,x,y,s,t,k=0){glow(g,x,y-30*s,230*s,'rgba(255,150,40,.55)',.8+.2*S(t*13+k));at(g,x,y,s,S(t*9+k)*.1,()=>{const h=70+12*S(t*17+k*3);P(g,'#ff7a2b',()=>{g.moveTo(-22,0);g.quadraticCurveTo(-34,-h*.5,4+6*S(t*11+k),-h);g.quadraticCurveTo(36,-h*.45,22,0);g.quadraticCurveTo(0,14,-22,0)},7);g.fillStyle='#ffe06a';g.beginPath();g.ellipse(0,-12,11,20,0,0,TAU);g.fill()})}
function candle(g,x,y,s,t,k){at(g,x,y,s,0,()=>{P(g,'#c98a1c',()=>{g.moveTo(-60,0);g.lineTo(60,0);g.lineTo(14,-34);g.lineTo(14,-330);g.lineTo(-14,-330);g.lineTo(-14,-34)});P(g,'#e8ac35',()=>g.roundRect(-44,-352,88,24,10));P(g,'#fff4d8',()=>g.roundRect(-18,-440,36,90,6))});flame(g,x,y-440*s,s*.8,t,k)}
function column(g,x,y0,y1,w,c='#b78a63',d='#8d6448'){P(g,c,()=>g.rect(x-w/2,y0,w,y1-y0));g.fillStyle=d;g.fillRect(x+w*.12,y0+4,w*.38-4,y1-y0-8);g.strokeStyle='rgba(30,10,20,.3)';g.lineWidth=5;for(const k of[-.22,0,.22]){g.beginPath();g.moveTo(x+k*w,y0+30);g.lineTo(x+k*w,y1-20);g.stroke()}for(const[y,h]of[[y0-10,46],[y1-40,46]])box(g,c,x-w*.68,y,w*1.36,h,8)}
function basilica(g,t,o={}){g.fillStyle=grad(g,-200,1250,o.c0||'#3a1c3f',o.c1||'#7c3a48',o.c2||'#b8683f');g.fillRect(-400,-300,1880,1560);
 for(let i=-1;i<4;i++){const x=110+i*286;P(g,'#4c2440',()=>{g.moveTo(x-95,1180);g.lineTo(x-95,520);g.arc(x,520,95,Math.PI,0);g.lineTo(x+95,1180)},9);P(g,'#ffcf6b',()=>{g.moveTo(x-42,820);g.lineTo(x-42,560);g.arc(x,560,42,Math.PI,0);g.lineTo(x+42,820)},9);g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(x,518);g.lineTo(x,820);g.moveTo(x-42,680);g.lineTo(x+42,680);g.stroke()}
 g.save();g.globalCompositeOperation='screen';for(let i=-1;i<4;i++){const x=110+i*286;const q=g.createLinearGradient(x,560,x-260,1400);q.addColorStop(0,`rgba(255,200,110,${.3+.05*S(t+i)})`);q.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=q;g.beginPath();g.moveTo(x-42,540);g.lineTo(x+42,540);g.lineTo(x-120,1500);g.lineTo(x-420,1500);g.fill()}g.restore();
 for(let i=-1;i<5;i++)column(g,-33+i*286,170,1190,72);
 P(g,'#9d1f3a',()=>{g.moveTo(-400,-300);g.lineTo(1480,-300);g.lineTo(1480,150);for(let i=0;i<8;i++){const x=1480-i*235;g.quadraticCurveTo(x-117,330+S(t*1.3+i)*7,x-235,150)}g.lineTo(-400,150)});g.strokeStyle='#f3b92e';g.lineWidth=10;g.beginPath();for(let i=0;i<8;i++){const x=1480-i*235;g.moveTo(x,134);g.quadraticCurveTo(x-117,312+S(t*1.3+i)*7,x-235,134)}g.stroke();
 floor(g,1190,o.f0||'#d9a066',o.f1||'#a8633f')}
function floor(g,y,a,b){g.fillStyle=a;g.fillRect(-500,y,2100,1100);g.save();g.beginPath();g.rect(-500,y,2100,1100);g.clip();g.fillStyle=b;const rows=[0,40,95,170,275,420,640,1000];for(let r=0;r<7;r++)for(let c=-9;c<9;c++)if((r+c)%2==0){const p=(v,k)=>540+k*(150+v*.62);g.beginPath();g.moveTo(p(rows[r],c),y+rows[r]);g.lineTo(p(rows[r],c+1),y+rows[r]);g.lineTo(p(rows[r+1],c+1),y+rows[r+1]);g.lineTo(p(rows[r+1],c),y+rows[r+1]);g.fill()}g.restore();g.strokeStyle=INK;g.lineWidth=9;g.beginPath();g.moveTo(-500,y);g.lineTo(1600,y);g.stroke()}
function throne(g,x,y,s){at(g,x,y,s,0,()=>{P(g,'#f3b92e',()=>{g.moveTo(-190,0);g.lineTo(-190,-560);g.quadraticCurveTo(-150,-690,0,-740);g.quadraticCurveTo(150,-690,190,-560);g.lineTo(190,0)},12);P(g,'#8f1832',()=>{g.moveTo(-150,-20);g.lineTo(-150,-540);g.quadraticCurveTo(-120,-640,0,-680);g.quadraticCurveTo(120,-640,150,-540);g.lineTo(150,-20)},9);g.fillStyle='rgba(243,185,46,.35)';for(let r=0;r<6;r++)for(let c=-1;c<2;c++){g.beginPath();g.arc(c*90+(r%2?45:0),-590+r*92,8,0,TAU);g.fill()}E(g,'#f3b92e',0,-752,34,34,10);E(g,'#d8304c',0,-752,14,14,6)})}
const throneArms=(g,x,y,s)=>at(g,x,y,s,0,()=>{for(const k of[-1,1]){box(g,'#f3b92e',k*190-34,-215,68,215,10,11);E(g,'#ffd864',k*190,-222,44,30,10)}});
function stars(g,t,n=70,ymax=900){const r=rng(11);for(let i=0;i<n;i++){const x=r()*1500-200,y=r()*ymax-200,z=r()*3+1.5;g.fillStyle=`rgba(255,245,210,${.4+.5*Math.abs(S(t*1.4+i))})`;g.beginPath();g.arc(x,y,z,0,TAU);g.fill()}}
function dust(g,t,n,c,a=.5,seed=1){const r=rng(seed);for(let i=0;i<n;i++){const sp=20+r()*50,x=(r()*1300+S(t*.6+i)*40)-100,y=1700-((r()*1800+t*sp)%1800);g.fillStyle=c;g.globalAlpha=a*(.3+.7*r());g.beginPath();g.arc(x,y,2+r()*4,0,TAU);g.fill()}g.globalAlpha=1}
function puff(g,x,y,p,n=9,size=70,c='#e9d3b4',seed=3){if(p<=0||p>=1)return;const r=rng(seed);for(let i=0;i<n;i++){const a=r()*TAU,d=out(p)*(120+r()*170),z=size*(.5+r()*.7)*(1-p);E(g,c,x+Math.cos(a)*d,y+S(a)*d*.55-p*50,z,z,z>14?6:0)}}
let fin;function finish(g,warm=.1){if(!fin){const mk=()=>createCanvas(W,H);const v=mk(),q=v.getContext('2d'),r=q.createRadialGradient(540,860,520,540,900,1220);r.addColorStop(0,'rgba(12,4,24,0)');r.addColorStop(1,'rgba(12,4,24,.72)');q.fillStyle=r;q.fillRect(0,0,W,H);const b=q.createLinearGradient(0,1330,0,1920);b.addColorStop(0,'rgba(12,4,24,0)');b.addColorStop(1,'rgba(12,4,24,.6)');q.fillStyle=b;q.fillRect(0,1330,W,590);
  const n=mk(),e=n.getContext('2d'),im=e.createImageData(W,H),R=rng(8);for(let i=0;i<im.data.length;i+=4){const k=R()*255;im.data[i]=im.data[i+1]=im.data[i+2]=k;im.data[i+3]=13}e.putImageData(im,0,0);fin=[n,v]}g.drawImage(fin[0],0,0);g.drawImage(fin[1],0,0)}
// shots: [startTime, fn(g, localTime, duration, t)]
function play(g,shots,t){let i=0;while(i<shots.length-1&&t>=shots[i+1][0])i++;const a=shots[i][0],b=shots[i+1]?.[0]??1e9;g.fillStyle='#120818';g.fillRect(0,0,W,H);shots[i][1](g,t-a,Math.min(b,a+60)-a,t);finish(g);const f=1-prog(t,a,a+.1);if(i&&f>0){g.fillStyle=`rgba(255,240,210,${.35*f})`;g.fillRect(0,0,W,H)}}
module.exports={INK,TAU,S,P,E,box,shade,at,cam,arm,mitre,head,char,grad,glow,flame,candle,column,basilica,floor,throne,throneArms,stars,dust,puff,finish,play,rng};
