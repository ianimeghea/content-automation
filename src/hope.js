const L=require('./lib'),T=require('./toon'),K=require('./kit')('hope'),R=require('./rr')(K);const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,cam,char,grad,glow,puff,rng}=T,{s,e,w,talk}=K;
const GR='#2e9e4f',GRL='#5fd17a';
const both=(...f)=>(g,t)=>f.forEach(h=>h&&h(g,t));
// ---------- cast
const specs=g=>{g.strokeStyle=INK;g.lineWidth=7;for(const k of[-1,1]){g.beginPath();g.arc(k*38,-16,34,0,TAU);g.stroke()}g.beginPath();g.moveTo(-6,-20);g.quadraticCurveTo(0,-28,6,-20);g.stroke();g.fillStyle='rgba(220,240,255,.18)';for(const k of[-1,1]){g.beginPath();g.arc(k*38,-16,30,0,TAU);g.fill()}};
const stache=c=>g=>K.stache(g,c);
const ZAM={robe:'#2b2b38',trim:'#c9a24a',sleeve:'#33334a',skin:'#f2c4a0',hat:'tonsure',hair2:'#6a4a32',beard:'#6a4a32',seed:5,hatFn:both(stache('#5a3a26'),specs),vest:g=>{P(g,'#fff',()=>{g.moveTo(-40,-340);g.lineTo(0,-250);g.lineTo(40,-340)},6);P(g,'#1b1014',()=>{g.moveTo(-16,-318);g.lineTo(16,-318);g.lineTo(0,-296)},4)}};
const tophat=(c='#1f1a24')=>g=>{box(g,c,-70,-250,140,150,10,8);box(g,c,-112,-112,224,26,12,8);box(g,'#8a1c2c',-70,-140,140,24,0,6)};
const DEL=(i,o={})=>({robe:['#2f3a5a','#3a2f4a','#4a3a2a','#2a4a4a','#4a2a34'][i%5],trim:'#e8e0d0',sleeve:['#2f3a5a','#3a2f4a','#4a3a2a','#2a4a4a','#4a2a34'][i%5],skin:['#f2b98b','#d99a6c','#b97a52','#f6c79c','#8d5a3a'][i%5],hair:['#2a1a12','#1a1014','#6b4a34','#8d8d92','#1a1014'][i%5],seed:i*5+1,vest:g=>P(g,'#fff',()=>{g.moveTo(-36,-340);g.lineTo(0,-260);g.lineTo(36,-340)},6),...o});
const FR={...DEL(0),robe:'#24305a',sleeve:'#24305a',skin:'#f0c0a0',hair:'#d8d8dc',seed:13,hatFn:both(stache('#e8e8ec'),tophat())};
const KID=(i,o={})=>({robe:['#c23a32','#2f6fb8','#e0a030','#6a3a8a','#2e9e4f'][i%5],trim:'#fff',sleeve:['#c23a32','#2f6fb8','#e0a030','#6a3a8a','#2e9e4f'][i%5],skin:['#f6c79c','#d99a6c','#f2b98b','#8d5a3a','#e8a87c'][i%5],hair:['#2a1a12','#1a1014','#c8642a','#1a1014','#e0b04a'][i%5],seed:i*3+2,smile:1,...o});
const cowboy=g=>{P(g,'#a8743a',()=>{g.moveTo(-150,-80);g.quadraticCurveTo(0,-40,150,-80);g.quadraticCurveTo(160,-110,120,-100);g.quadraticCurveTo(0,-80,-120,-100);g.quadraticCurveTo(-160,-110,-150,-80)},8);P(g,'#a8743a',()=>{g.moveTo(-80,-90);g.quadraticCurveTo(-90,-200,-30,-190);g.quadraticCurveTo(0,-170,30,-190);g.quadraticCurveTo(90,-200,80,-90)},8)};
const capk=g=>{P(g,'#1f2a4a',()=>{g.moveTo(-100,-60);g.quadraticCurveTo(-100,-150,0,-150);g.quadraticCurveTo(100,-150,100,-60)},8);P(g,'#1f2a4a',()=>g.roundRect(-110,-70,220,26,10),7);E(g,'#f3b92e',0,-118,14,12,4)};
const TEACH={robe:'#7a5a6a',trim:'#e8d8c0',sleeve:'#7a5a6a',skin:'#f2c4a0',hair:'#8a6a4a',seed:8,hatFn:specs,vest:g=>{P(g,'#e8d0a0',()=>g.roundRect(-60,-330,120,200,10),6)}};
const GRAN={robe:'#8a4a6a',trim:'#f3d0e0',sleeve:'#8a4a6a',skin:'#f2c4a0',hair:'#e8e8ee',seed:4,hatFn:both(specs,g=>E(g,'#e8e8ee',0,-120,56,40,7))};
// ---------- props
function star(g,x,y,r,c=GR,lw=0,rot=0){P(g,c,()=>{for(let i=0;i<10;i++){const a=-Math.PI/2+rot+i*Math.PI/5,q=i%2?r*.42:r;g.lineTo(x+Math.cos(a)*q,y+S(a)*q)}},lw)}
// green-star flag on a pole: origin at pole base
function flag(g,x,y,k,t,h=420){at(g,x,y,k,0,()=>{g.strokeStyle=INK;g.lineWidth=18;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(0,-h);g.stroke();g.strokeStyle='#c9a24a';g.lineWidth=8;g.stroke();
 const wv=(xx,yy)=>[xx,yy+S(xx*.03-t*5)*10*(xx/200)];P(g,GR,()=>{for(let i=0;i<=10;i++){const[a,b]=wv(i*22,-h);g.lineTo(a,b)}for(let i=10;i>=0;i--){const[a,b]=wv(i*22,-h+140);g.lineTo(a,b)}},8);
 const[cx,cy]=wv(0,-h);box(g,'#fff',cx+4,cy+4,64,64,0,0);star(g,cx+36,cy+36,26,GR)})}
function book(g,x,y,k,r,c,l1,l2,tc='#fff'){at(g,x,y,k,r,()=>{box(g,'#f4efe2',-118,-152,240,304,10,8);box(g,c,-130,-160,240,304,10,9);box(g,'rgba(0,0,0,.18)',-130,-160,26,304,0,0);if(l1)text(g,l1,4,-60,l1.length>7?36:46,{c:tc,st:8,sk:INK});if(l2)text(g,l2,4,-10,30,{c:tc,st:6,sk:INK})})}
function board(g,x,y,wd,h,lines,c='#2f4a3a'){box(g,'#8a5a32',x-wd/2-20,y-h/2-20,wd+40,h+40,10,9);box(g,c,x-wd/2,y-h/2,wd,h,4,0);lines.forEach(([s,z,cl],i)=>text(g,s,x,y-h/2+60+i*z*1.2,z,{c:cl||'#f4efe2',st:0,f:'PopS'}))}
function desk(g,x,y,k=1,c='#a8743a'){at(g,x,y,k,0,()=>{box(g,c,-150,-150,300,34,8,8);for(const q of[-1,1])box(g,'#6a4a2a',q*120-10,-120,20,120,4,6)})}
function room(g,t,o={}){const alt=o.alt;g.fillStyle=alt?grad(g,-300,1200,'#2a1050','#6a3a9a'):grad(g,-300,1200,o.w0||'#e9c99a',o.w1||'#c9935a');g.fillRect(-700,-700,2500,2000);
 if(o.panel!==0){g.fillStyle=alt?'rgba(255,255,255,.06)':'rgba(120,60,20,.12)';for(let i=-2;i<8;i++)g.fillRect(i*200,880,180,250)}
 if(alt){glow(g,540,600,700,'rgba(92,225,230,.2)');T.dust(g,t,25,'#c8f4ff',.4)}T.floor(g,o.fy||1180,alt?'#5a3a7a':(o.f0||'#b98454'),alt?'#45285f':(o.f1||'#9a6a40'))}
function win(g,x,y,wd,h,alt,t){box(g,alt?'#3a1a6a':'#9fd4ef',x,y,wd,h,6,9);if(alt){T.stars(g,t,6,0);g.fillStyle='rgba(255,180,120,.5)';g.fillRect(x+6,y+h*.6,wd-12,h*.4-6)}g.strokeStyle=INK;g.lineWidth=9;g.beginPath();g.moveTo(x+wd/2,y);g.lineTo(x+wd/2,y+h);g.moveTo(x,y+h/2);g.lineTo(x+wd,y+h/2);g.stroke()}
function lamp(g,x,y,t){glow(g,x,y-120,340,'rgba(255,200,110,.6)');box(g,'#c9a24a',x-50,y-20,100,20,6,7);box(g,'#c9a24a',x-8,y-110,16,90,4,6);P(g,'#2e9e4f',()=>{g.moveTo(x-80,y-100);g.lineTo(x-50,y-170);g.lineTo(x+50,y-170);g.lineTo(x+80,y-100)},8)}
function eyechart(g,x,y,k){at(g,x,y,k,0,()=>{box(g,'#fbf6ea',-130,-200,260,400,6,8);const rows=[['E',90],['S P',58],['E R A',42],['N T O',34]];let yy=-130;for(const[s,z]of rows){text(g,s,0,yy,z,{c:INK,st:0});yy+=z+26}})}
function stamp(g,x,y,p,s,c,r=-.12,z=120){if(p<=0)return;const k=lerp(2.2,1,out(clamp(p*1.4)));g.save();g.globalAlpha*=clamp(p*3);at(g,x,y,k,r,()=>{g.strokeStyle=c;g.lineWidth=16;g.beginPath();g.roundRect(-s.length*z*.36-40,-z*.75,s.length*z*.72+80,z*1.5,24);g.stroke();text(g,s,0,6,z,{c,st:0})});g.restore()}
function bubble(g,x,y,wd,h,p,draw,tail=-1){const b=back(p);if(p<=0)return;at(g,x,y,b,0,()=>{P(g,'#fff',()=>{const tx=tail*wd*.22;g.moveTo(tx-30,h/2-8);g.lineTo(tx+tail*30,h/2+70);g.lineTo(tx+30,h/2-8)},9);box(g,'#fff',-wd/2,-h/2,wd,h,40,9);g.fillStyle='#fff';g.fillRect(tail*wd*.22-28,h/2-18,56,22);draw(g)})}
function globe(g,x,y,r,t,alt){at(g,x,y,1,0,()=>{E(g,alt?'#3a6ad0':'#4aa3c9',0,0,r,r,10);T.shade(g,()=>g.ellipse(0,0,r,r,0,0,TAU),()=>{const off=(t*60)%(r*4);for(let k=-1;k<2;k++){const ox=k*r*2-off+r;g.fillStyle=alt?'#5fd17a':'#6aa84f';for(const[a,b,c,d]of[[-.5,-.3,.32,.28],[-.2,.35,.2,.3],[.45,-.25,.38,.22],[.6,.3,.16,.18],[.9,.5,.2,.12]]){g.beginPath();g.ellipse(ox+a*r,b*r,c*r,d*r,.3,0,TAU);g.fill()}}g.fillStyle='rgba(20,0,40,.22)';g.beginPath();g.ellipse(r*.5,r*.2,r*.7,r*1.2,0,0,TAU);g.fill()});E(g,null,0,0,r,r,10);g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.ellipse(-r*.4,-r*.45,r*.18,r*.3,-.6,0,TAU);g.fill()})}
function school(g,x,y,k,c='#c25a3a'){at(g,x,y,k,0,()=>{box(g,c,-60,-90,120,90,4,6);P(g,'#7a3a2a',()=>{g.moveTo(-75,-88);g.lineTo(0,-140);g.lineTo(75,-88)},6);box(g,'#fff1c0',-16,-46,32,46,3,5);g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(0,-140);g.lineTo(0,-200);g.stroke();box(g,GR,0,-200,44,28,0,4);box(g,'#fff',2,-198,14,14,0,0)})}
function cat(g,x,y,k,t,o={}){at(g,x,y,k,0,()=>{const tw=S(t*3)*.3;g.strokeStyle=INK;g.lineWidth=30;g.lineCap='round';g.beginPath();g.moveTo(70,-30);g.quadraticCurveTo(150,-60+tw*40,130,-150);g.stroke();g.strokeStyle='#e08a3a';g.lineWidth=16;g.stroke();
 P(g,'#e08a3a',()=>g.ellipse(0,-70,95,80,0,0,TAU),8);for(const q of[-1,1])E(g,'#f0a85a',q*40,-6,26,16,6);
 at(g,0,-185,1,S(t*1.3)*.05,()=>{for(const q of[-1,1])P(g,'#e08a3a',()=>{g.moveTo(q*30,-50);g.lineTo(q*62,-112);g.lineTo(q*76,-30)},7);P(g,'#e08a3a',()=>g.ellipse(0,0,82,70,0,0,TAU),8);g.fillStyle='#b8622a';for(const q of[-20,0,20])g.fillRect(q-4,-66,8,22);
  const bl=((t*.4)%1)<.05?.1:1;for(const q of[-1,1]){E(g,'#cfe86a',q*30,-6,16,18*bl,5);g.fillStyle=INK;g.fillRect(q*30-3,-6-14*bl,6,28*bl)}P(g,'#f07a8a',()=>{g.moveTo(-10,18);g.lineTo(10,18);g.lineTo(0,28)},4);g.strokeStyle=INK;g.lineWidth=4;for(const q of[-1,1])for(const d of[-6,6]){g.beginPath();g.moveTo(q*30,26+d*.4);g.lineTo(q*90,22+d);g.stroke()}
  if(o.specs){g.strokeStyle=INK;g.lineWidth=6;for(const q of[-1,1]){g.beginPath();g.arc(q*30,-6,24,0,TAU);g.stroke()}g.beginPath();g.moveTo(-6,-8);g.lineTo(6,-8);g.stroke()}})})}
function cup(g,x,y,k,t,n=0){at(g,x,y,k,0,()=>{P(g,'#fff',()=>{g.moveTo(-50,-90);g.lineTo(50,-90);g.lineTo(40,0);g.lineTo(-40,0)},7);g.strokeStyle=INK;g.lineWidth=16;g.beginPath();g.arc(56,-50,22,-1.4,1.4);g.stroke();g.strokeStyle='#fff';g.lineWidth=6;g.stroke();E(g,'#6a3a1a',0,-90,48,10,5);box(g,GR,-20,-60,40,26,4,0);
 for(let i=0;i<3;i++){const a=(t*.8+i/3+n*.2)%1;g.strokeStyle=`rgba(255,255,255,${.7*(1-a)})`;g.lineWidth=7;g.beginPath();g.moveTo(-20+i*20,-110-a*60);g.quadraticCurveTo(-30+i*20+S(t*4+i)*12,-140-a*60,-20+i*20,-170-a*60);g.stroke()}})}
function crt(g,x,y,k,draw){at(g,x,y,k,0,()=>{box(g,'#d8d0bc',-300,-260,600,480,30,10);box(g,'#1a2a3a',-250,-215,500,370,18,8);g.save();g.beginPath();g.roundRect(-250,-215,500,370,18);g.clip();draw(g);g.fillStyle='rgba(255,255,255,.04)';for(let i=-215;i<155;i+=8)g.fillRect(-250,i,500,3);g.restore();box(g,'#c8c0aa',-120,220,240,40,8,8);box(g,'#bdb59e',-200,260,400,40,10,8);E(g,'#5fd17a',220,190,10,10,4)})}
const yarn=(c='#e04a6a')=>g=>{E(g,c,0,0,48,44,7);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=5;for(const a of[-.6,0,.6]){g.beginPath();g.ellipse(0,0,40,20,a,0,TAU);g.stroke()}};
const note=(g,x,y)=>{E(g,'#f3d27a',x,y,22,16,6,-.4);g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(x+18,y-4);g.lineTo(x+18,y-80);g.lineTo(x+48,y-60);g.stroke();g.strokeStyle='#f3d27a';g.lineWidth=5;g.stroke()};
const check=(g,x,y)=>{g.strokeStyle=GRL;g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(x-12,y);g.lineTo(x-3,y+10);g.lineTo(x+14,y-12);g.stroke()};
// ---------- backgrounds
function warsaw(g,t){g.fillStyle=grad(g,-300,1200,'#1d2246','#3a3a6a','#7a5a6a');g.fillRect(-700,-700,2500,2000);T.stars(g,t,30,400);E(g,'#fff6d8',860,300,60,60,0);glow(g,860,300,260,'rgba(255,240,200,.4)')}
function hall(g,t,alt){g.fillStyle=alt?grad(g,-300,1200,'#2a0f5c','#8d3fd1'):grad(g,-300,1200,'#efe2c8','#d4b98e');g.fillRect(-700,-700,2500,2000);
 for(let i=0;i<4;i++)T.column(g,60+i*320,200,1120,70,alt?'#9a7ac8':'#e8dcc0',alt?'#7a5aa8':'#cdbb98');
 box(g,alt?'#4a2a7a':'#7a1f2a',180,400,720,110,14,9);text(g,'LEAGUE OF NATIONS',540,457,52,{c:'#f3d27a',st:10,sk:INK});
 if(alt)glow(g,540,500,600,'rgba(92,225,230,.25)');T.floor(g,1180,alt?'#5a3a7a':'#a8835a',alt?'#45285f':'#8d6a44')}
function table(g,y,names,alt){box(g,alt?'#3a2050':'#5a3a22',-100,y,1280,40,6,9);box(g,alt?'#4a2a6a':'#6a4a2a',-100,y+40,1280,180,0,9);names.forEach(([n,x])=>{box(g,'#f4efe2',x-90,y-50,180,50,6,6);text(g,n,x,y-24,30,{c:INK,st:0})})}
function altSky(g,t){g.fillStyle=grad(g,-300,1150,'#2a0f5c','#8d3fd1','#ffb36b');g.fillRect(-700,-700,2500,2000);T.stars(g,t,40,500);E(g,'#ffe0a8',840,330,80,80,0);glow(g,840,330,420,'rgba(255,170,120,.55)')}
// ---------- shots
const shots=[
// hook: a world of schools flying the green star
[0,(g,lt,du,t)=>{cam(g,540,845,1.08-.06*prog(lt,0,du),0,()=>{g.fillStyle=grad(g,-300,1300,'#5fb7e8','#bfe6f2','#fff1c9');g.fillRect(-700,-700,2500,2000);K.rays(g,'rgba(255,255,255,.18)',540,860,t,24);globe(g,540,960,300,t);
 const r=rng(3);for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.42,p=back(prog(lt,.05+i*.14,.35+i*.14));if(p>0)at(g,540+Math.cos(a)*300,960+S(a)*300,p,a+Math.PI/2,()=>school(g,0,0,1,['#c25a3a','#3a6ab0','#d8a040','#6a3a8a'][i%4]))}
 char(g,860,1420,.7,KID(1,{look:[-.6,-.3],eye:1.2,hl:[-130,-250],hr2:[120,-300],armsFront:1,heldR:g=>book(g,0,-30,.45,-.2,GR,'LIBRO')}),t)});
}],
[w('hook','made'),(g,lt,du,t)=>{cam(g,540,930,1.2,0,()=>{room(g,t);board(g,540,730,720,300,[['Saluton!',96,'#fff'],['= Hello!',62,'#f3d27a']]);for(let i=0;i<3;i++){desk(g,200+i*340,1340,.95);char(g,200+i*340,1300,.74,KID(i+2,{look:[0,-.6],eye:1.1,smile:i==1?0:1,mouth:i==1?.0:Math.abs(S(t*5+i))*.5,hl:[-120,-300],hr2:[120,i==1?-120:-300],armsFront:1,heldL:i==1?g=>book(g,0,-20,.4,Math.PI,GR,'LIBRO'):null}),t)}});const p=prog(t,w('hook','language')-.1,w('hook','language')+.25);stamp(g,540,1210,p,'ALMOST','#d8304c',-.1,110)}],
// 1887 Warsaw: the eye doctor at night
[s('doctor'),(g,lt,du,t)=>{cam(g,540,845,1.02+.04*prog(lt,0,du),0,()=>{room(g,t,{w0:'#7a5a6a',w1:'#4a3a4a',f0:'#6a4a32',f1:'#5a3a26'});win(g,90,420,260,320,0,t);g.save();g.beginPath();g.rect(96,426,248,308);g.clip();warsaw(g,t);g.restore();g.strokeStyle=INK;g.lineWidth=9;g.beginPath();g.moveTo(220,420);g.lineTo(220,740);g.moveTo(90,580);g.lineTo(350,580);g.stroke();
 eyechart(g,840,600,1);box(g,'#5a3a22',140,1080,800,40,6,9);box(g,'#4a2a18',180,1120,60,200,4,7);box(g,'#4a2a18',840,1120,60,200,4,7);lamp(g,820,1080,t);
 for(let i=0;i<5;i++)box(g,'#f4efe2',300+i*14-((i*37)%20),1052-i*14,180,16,2,4);
 char(g,520,1260,.95,{...ZAM,look:[.3,.4],eye:.9,smile:.5,hl:[-120,-180],hr2:[100,-190],armsFront:1,heldR:g=>{g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(0,0);g.lineTo(30,-70);g.stroke()}},t)});
 R.year(g,'1887',prog(lt,0,.3),false)}],
[w('doctor','Ludwik'),(g,lt,du,t)=>cam(g,540,900,1.3,0,()=>{room(g,t,{w0:'#7a5a6a',w1:'#4a3a4a',f0:'#6a4a32',f1:'#5a3a26'});eyechart(g,860,620,.9);lamp(g,250,1120,t);
 char(g,520,1420,1.05,{...ZAM,look:[-.2,-.1],eye:1,smile:1,hl:[-150,-250],hr2:[230,-500],armsFront:1,heldR:g=>book(g,30,-60,.7,.08,GR,'LINGVO','INTERNACIA')},t);
 at(g,540,470,back(prog(lt,.1,.4)),-.03,()=>{box(g,'#f4efe2',-300,-60,600,120,14,8);text(g,'LUDWIK ZAMENHOF',0,4,50,{c:INK,st:0})})})],
// pen name
[s('hope'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{g.fillStyle=grad(g,-300,1300,'#ffdca0','#f3a86a');g.fillRect(-700,-700,2500,2000);K.rays(g,'rgba(255,255,255,.22)',540,820,t,20);
 const p=back(prog(lt,0,.4));at(g,540,820,p*1.7,-.04+.02*S(t*2),()=>{box(g,'#f4efe2',-150,-200,300,400,10,8);box(g,GR,-160,-210,300,400,10,9);star(g,-10,-110,56,'#fff',6);text(g,'D-RO',-10,10,52,{c:'#fff',st:8,sk:INK});text(g,'ESPERANTO',-10,66,40,{c:'#fff',st:8,sk:INK})});
 const q=prog(t,w('hope','means')-.2,w('hope','means')+.2);if(q>0)at(g,540,1220,back(q),.03,()=>{box(g,'#fff',-330,-70,660,140,30,9);text(g,'= ONE WHO HOPES',0,4,58,{c:GR,st:0})});
 const z=prog(t,w('hope','hopes')-.1,w('hope','hopes')+.4);if(z>0)K.stars(g,540,820,380,t,8);char(g,880,1440,.62,{...ZAM,smile:1,eye:1.1,look:[-.6,-.4],hl:[-120,-200],hr2:[150+S(t*9)*30,-470],armsFront:1},t)})}],
// sixteen rules vs a tower of exceptions
[s('rules'),(g,lt,du,t)=>cam(g,540,845,1,0,()=>{room(g,t,{w0:'#bfe0c8',w1:'#8ab89a',f0:'#a8835a',f1:'#8d6a44'});
 const tip=ease(prog(t,w('rules','anyone')-.2,w('rules','anyone')+.6));at(g,720,1180,1,tip*.22,()=>{const C=['#8a1c2c','#2f3a5a','#6a4a2a','#3a5a3a','#5a2a5a','#8a5a2a'];for(let i=0;i<11;i++){const ww=230-((i*29)%40);box(g,C[i%6],-ww/2+((i*13)%20)-10,-(i+1)*62,ww,58,6,7);g.fillStyle='#f3d27a';g.fillRect(-ww/2+((i*13)%20)+8,-(i+1)*62+22,ww-36,6)}
  at(g,0,-760,1,0,()=>{box(g,'#fff',-150,-50,300,90,12,8);text(g,'ENGLISH',0,-22,36,{c:INK,st:0});text(g,'EXCEPTIONS',0,16,30,{c:'#8a1c2c',st:0})})});
 at(g,280,860,1+.04*S(t*4),-.06,()=>{box(g,'#fffdf2',-140,-180,280,360,8,9);text(g,'16',0,-80,120,{c:GR,st:12,sk:INK});text(g,'RULES',0,30,54,{c:INK,st:0});text(g,'THE END.',0,120,36,{c:'#8a6a4a',st:0})});
 char(g,280,1440,.6,KID(4,{look:[.5,-.8],eye:1.1,hl:[-120,-280],hr2:[150,-430],pointR:1}),t)})],
// League of Nations
[s('league'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{hall(g,t);const N=[['JAPAN',110],['INDIA',330],['PERSIA',550],['POLAND',770],['ROMANIA',990]];
 for(let i=0;i<5;i++)char(g,N[i][1],1170,.62,DEL(i+1,{look:[0,-.3],eye:1,smile:.4,hl:[-110,-200],hr2:[110,-200],armsFront:1}),t);table(g,1150,N);
 const p=prog(t,w('league','proposed')-.1,w('league','proposed')+.3);if(p>0)at(g,540,720,back(p),.03,()=>{box(g,'#fff',-300,-110,600,220,20,9);star(g,-210,0,50,GR,6);text(g,'ESPERANTO',40,-36,56,{c:GR,st:0});text(g,'IN SCHOOLS?',40,36,56,{c:INK,st:0})})});
 R.year(g,'1921',prog(lt,0,.3),false)}],
[w('league','schools'),(g,lt,du,t)=>cam(g,540,860,1.18,0,()=>{hall(g,t);globe(g,560,880,200,t);for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.5,p=back(prog(lt,.1+i*.12,.35+i*.12));if(p>0)at(g,560+Math.cos(a)*200,880+S(a)*200,p,a+Math.PI/2,()=>school(g,0,0,.8,['#c25a3a','#3a6ab0','#d8a040'][i%3]))}
 char(g,250,1340,.75,DEL(2,{look:[.7,-.4],eye:1.1,smile:1,hl:[-120,-220],hr2:[160,-430],pointR:1}),t)})],
// most liked it; France said non
[s('non'),(g,lt,du,t)=>{const fr=w('non','France');cam(g,540,845,1,0,()=>{hall(g,t);const N=[['JAPAN',110],['INDIA',330],['PERSIA',550],['POLAND',770]];
 for(let i=0;i<4;i++){const up=out(prog(lt,.1+i*.08,.4+i*.08));char(g,N[i][1],1170,.62,DEL(i+1,{look:[0,-.3],eye:1,smile:1,hl:[-110,-200],hr2:[110+20*up,lerp(-200,-520,up)],armsFront:1,heldR:up>.5?g=>{box(g,GR,-40,-110,80,80,10,6);text(g,'JES',0,-70,28,{c:'#fff',st:0})}:null}),t)}
 const f=prog(t,fr-.3,fr+.1);char(g,lerp(1300,990,out(f)),1170,.66,{...FR,look:[-.7,-.2],brow:-1,eye:1,mouth:0,hl:[-130,-200],hr2:[120,-200],armsFront:1},t);table(g,1150,[...N,['FRANCE',990]]);
 const st=prog(t,w('non','non')-.08,w('non','non')+.25);stamp(g,560,640,st,'NON','#d8304c',-.12,170)},18*Math.max(0,1-prog(t,w('non','non'),w('non','non')+.4))*(t>w('non','non')?1:0),t)}],
[s('why'),(g,lt,du,t)=>cam(g,540,880,1.15,0,()=>{hall(g,t);
 const bk=lerp(60,240,ease(prog(lt,.2,du*.55))),sh=out(prog(lt,du*.6,du*.6+.35));at(g,bk-sh*260,820+S(t*4)*14,1,.1,()=>book(g,0,0,.9,0,GR,'ESPERANTO'));
 char(g,600,1420,1.05,{...FR,look:[-.8,0],brow:-1,eye:1.2,mouth:0,sweat:1,hl:[lerp(-150,-260,sh),lerp(-220,-330,sh)],hr2:[200,-230],armsFront:1,heldR:g=>book(g,40,-60,.95,.12,'#24305a','FRANÇAIS','diplomatie','#f3d27a')},t);
 at(g,820,640,back(prog(lt,.0,.3)),.04,()=>{box(g,'#fff',-170,-40,340,80,40,7);text(g,'REPORTEDLY',0,3,40,{c:'#8a6a4a',st:0})})})],
[s('reroll'),(g,lt)=>R.reroll(g,lt)],
// alt: France shrugs, the plan passes
[s('passes'),(g,lt,du,t)=>{cam(g,540,860,1.1,0,()=>{hall(g,t,1);const sh=out(prog(t,w('passes','shrugs')-.2,w('passes','shrugs')+.2));
 char(g,540,1380,1,{...FR,look:[0,.1],brow:.6,eye:.6,smile:.6,tilt:.1*sh,hl:[lerp(-130,-260,sh),lerp(-200,-380,sh)],hr2:[lerp(130,260,sh),lerp(-200,-380,sh)],armsFront:1},t);
 for(const q of[-1,1])at(g,540+q*300,700,sh,0,()=>text(g,'?',0,0,90,{c:'#fff',st:12}));
 const p=prog(t,w('passes','passes')-.08,w('passes','passes')+.3);stamp(g,540,610,p,'PASSED',GRL,-.1,120);if(p>0)K.stars(g,540,610,300,t,7)});R.glitch(g,lt,1);R.chip(g,t)}],
// alt 1930: Tokyo and Texas
[s('kids'),(g,lt,du,t)=>{cam(g,540,845,1,0,()=>{altSky(g,t);P(g,'#4a2a6a',()=>g.rect(-700,1180,2500,900),9);g.fillStyle=INK;g.fillRect(535,380,10,1000);
 for(const[x,lab,hat,i]of[[270,'TOKYO',capk,1],[810,'TEXAS',cowboy,2]]){box(g,'#f4efe2',x-140,440,280,80,12,7);text(g,lab,x,482,48,{c:INK,st:0});const hp=Math.abs(S(t*4+i))*14;
  char(g,x,1340,.9,KID(i,{hatFn:hat,look:[x<540?.4:-.4,-.2],mouth:Math.abs(S(t*6+i))*.6,eye:1.1,hl:[-140,-240],hr2:[150,-300-hp],armsFront:1,heldR:g=>book(g,0,-10,.5,.1,GR,'LIBRO')}),t);
  bubble(g,x,640,250,120,prog(lt,.4+i*.25,.7+i*.25),g=>text(g,'Saluton!',0,0,44,{c:GR,st:0}),x<540?1:-1)}});R.year(g,'1930',prog(lt,0,.3));R.glitch(g,lt,2);R.chip(g,t)}],
// alt: same coffee order everywhere
[s('coffee'),(g,lt,du,t)=>{cam(g,540,960,1.3,0,()=>{room(g,t,{alt:1,panel:0});box(g,'#2a1a2a',220,450,640,170,16,9);text(g,'MENUO',540,495,36,{c:'#f3d27a',st:0});text(g,'KAFO ....... 1',540,565,46,{c:'#fff',st:0,f:'PopS'});
 box(g,'#7a4a2a',-100,1130,1280,50,6,9);box(g,'#5a3a22',-100,1180,1280,300,0,9);
 const H=[cowboy,capk,g=>{P(g,'#c23a32',()=>{g.moveTo(-90,-80);g.quadraticCurveTo(0,-170,90,-80)},7);E(g,'#c23a32',0,-170,16,16,5)}];
 for(let i=0;i<3;i++){const x=250+i*290;char(g,x,1160,.66,DEL(i+1,{hatFn:H[i],look:[0,-.2],eye:1,mouth:Math.abs(S(t*7+i*2))*.5,hl:[-120,-200],hr2:[120,-200],armsFront:1}),t);const cp=prog(lt,.8+i*.3,1.1+i*.3);if(cp>0)cup(g,x+(i==2?-80:80),1130,.7*back(cp),t,i)}
 const q=prog(t,w('coffee','Unu')-.2,w('coffee','Unu')+.1);bubble(g,540,680,640,130,q,g=>text(g,'Unu kafon, mi petas!',0,0,52,{c:GR,st:0}),0)});R.glitch(g,lt,3);R.chip(g,t)}],
// alt: pop culture
[s('pop'),(g,lt,du,t)=>{const ph=t<w('pop','movies')?0:t<w('pop','comics')?1:t<w('pop','All')?2:3;cam(g,540,845,1,0,()=>{altSky(g,t);P(g,'#3a1a5a',()=>g.rect(-700,1180,2500,900),9);
 if(ph==0||ph==3){K.rays(g,'rgba(255,220,120,.2)',540,700,t*2,20);box(g,'#2a1a3a',140,1060,800,120,10,9);char(g,540,1080,.95,{robe:'#e0408a',trim:'#f3d27a',sleeve:'#e0408a',skin:'#d99a6c',hair:'#1a1014',seed:3,smile:1,mouth:Math.abs(S(t*8))*.7,eye:.7,look:[0,-.2],hl:[-230,-430+S(t*6)*30],hr2:[60,-250],armsFront:1,heldR:g=>{box(g,'#333',-8,-70,16,70,4,5);E(g,'#999',0,-80,20,24,5)}},t);
  for(let i=0;i<3;i++){const a=(t*.7+i/3)%1;g.globalAlpha=1-a;note(g,300+i*240,800-a*300);g.globalAlpha=1}}
 if(ph==1||ph==2){box(g,'#5a1a2a',160,380,760,760,10,9);for(let i=0;i<14;i++)E(g,S(t*8+i)>0?'#ffe06a':'#a8763a',190+i*54,410,12,12,4);box(g,'#f4efe2',230,450,620,200,10,8);text(g,'NUN: AMO',540,510,64,{c:'#8a1c2c',st:0});text(g,'EN PARIZO',540,590,64,{c:'#8a1c2c',st:0});
  box(g,'#2a1a2a',260,700,560,420,6,8);char(g,440,1100,.5,{robe:'#2f6fb8',skin:'#f2c4a0',hair:'#2a1a12',seed:2,smile:1,eye:.4,look:[.8,0],hl:[-90,-200],hr2:[150,-290]},t);char(g,640,1100,.5,{robe:'#e0408a',skin:'#d99a6c',hair:'#6a3a1a',seed:7,smile:1,eye:.4,look:[-.8,0],hl:[-150,-290],hr2:[90,-200]},t);E(g,'#ff6a8a',540,820,16+S(t*6)*4,14,4);for(let i=0;i<5;i++){const x=230+i*150,b=Math.abs(S(t*3+i))*6;E(g,'#1a0f2a',x,1150-b,56,62,0);P(g,'#1a0f2a',()=>g.ellipse(x,1240,90,70,0,0,TAU),0)}}
 if(ph==2){at(g,720,960,.62*back(prog(t,w('pop','comics')-.05,w('pop','comics')+.25)),.08,()=>{box(g,'#ffe06a',-290,-400,580,800,10,10);box(g,'#d8304c',-290,-400,580,150,10,10);text(g,'KAPITANO',0,-350,64,{c:'#fff',st:10,sk:INK});text(g,'ESPERO',0,-280,64,{c:'#fff',st:10,sk:INK});
  char(g,0,330,.85,{robe:GR,trim:'#fff',sleeve:GR,skin:'#f2c4a0',hair:'#1a1014',seed:1,smile:1,eye:1,look:[0,-.3],hl:[-250,-480],hr2:[220,-200],back:g=>P(g,'#d8304c',()=>{g.moveTo(-90,-330);g.quadraticCurveTo(-260,-120,-220,0);g.lineTo(220,0);g.quadraticCurveTo(260,-120,90,-330)},8),vest:g=>star(g,0,-200,60,'#fff',6)},t);
  bubble(g,170,-120,220,100,1,g=>text(g,'BAM!',0,0,48,{c:'#d8304c',st:0}),-1)})}});
 if(ph==3)at(g,540,520,back(prog(t,w('pop','All')-.05,w('pop','All')+.25)),-.04,()=>{box(g,GR,-300,-70,600,140,24,9);star(g,-230,0,40,'#fff',5);text(g,'ESPERANTO',30,4,64,{c:'#fff',st:10,sk:INK})});R.glitch(g,lt,4);R.chip(g,t)}],
// alt: English is a quaint hobby
[s('english'),(g,lt,du,t)=>{cam(g,540,1000,1.35,0,()=>{room(g,t,{alt:1});box(g,'#f4efe2',190,600,700,160,14,9);text(g,'HOBBY CLUB · THURSDAYS',540,645,36,{c:INK,st:0});text(g,'KNITTING · BIRDWATCHING · ENGLISH',540,712,28,{c:'#8a1c2c',st:0,f:'PopS'});
 box(g,'#6a3a5a',260,960,560,300,60,10);char(g,540,1300,.9,{...GRAN,sit:1,look:[.2,.4],eye:.7,smile:1,hl:[-70,-170+S(t*9)*8],hr2:[70,-170-S(t*9)*8],armsFront:1,heldL:g=>{g.strokeStyle='#c9a24a';g.lineWidth=8;g.beginPath();g.moveTo(0,0);g.lineTo(60,-80);g.stroke()},heldR:g=>{g.strokeStyle='#c9a24a';g.lineWidth=8;g.beginPath();g.moveTo(0,0);g.lineTo(-60,-80);g.stroke();box(g,'#e04a6a',-70,-30,80,70,10,6)}},t);
 at(g,240,1290,1,0,yarn());book(g,830,1250,.55,.2,'#24305a','ENGLISH','for fun');
 const p=prog(t,w('english','knitting')-.2,w('english','knitting')+.2);if(p>0)at(g,800,900,back(p),.05,()=>{box(g,'#fff',-120,-50,240,100,40,7);text(g,'quaint!',0,3,46,{c:'#e04a6a',st:0})})});R.glitch(g,lt,5);R.chip(g,t)}],
// alt: the English teacher and the cat
[s('cat'),(g,lt,du,t)=>{cam(g,540,870,1.08,0,()=>{room(g,t,{alt:1});board(g,540,560,780,300,[['ENGLISH 101',70,'#f3d27a'],['The cat sat',60],['on the mat.',60]]);
 desk(g,800,1330,.95);box(g,'#c23a32',690,1070,220,40,10,6);cat(g,800,1095,.85,t,{specs:t>w('cat','cat')-.3});
 char(g,300,1380,1,{...TEACH,mouth:talk('cat',t),eye:.45,brow:.3,look:[.6,0],hl:[-140,-190],hr2:[170,-360],pointR:t>w('cat','student')-.2},t)});R.glitch(g,lt,6);R.chip(g,t)}],
// alt: the internet arrives
[s('web'),(g,lt,du,t)=>{cam(g,540,860,1.02,0,()=>{room(g,t,{alt:1,panel:0});box(g,'#5a3a22',-100,1150,1280,40,6,9);
 const n=Math.floor(prog(t,s('web')+.4,e('web')-.3)*4.99);crt(g,540,850,1.15,g=>{g.fillStyle='#0f1f2a';g.fillRect(-250,-215,500,370);text(g,'KOMENTOJ',0,-180,30,{c:GRL,st:0});
  const C=[['Vi eraras!','#ff8a8a'],['Ne, VI eraras!','#8adfff'],['Fonto?','#ffe06a'],['Lernu gramatikon!','#ff8a8a'],['Mia gramatiko','#8adfff']];for(let i=0;i<n;i++){const y=-120+i*62;box(g,'#1f3344',-230,y-24,460,50,8,0);E(g,C[i][1],-205,y,14,14,0);text(g,C[i][0],-180,y,30,{c:'#fff',st:0,al:'left',f:'PopS'});check(g,215,y)}});
 const p=prog(t,w('web','perfect')-.2,w('web','perfect')+.2);stamp(g,800,470,p,'100%',GRL,.1,70);if(p>0)text(g,'GRAMMAR',800,560,40,{c:'#fff',st:10})});R.year(g,'1995',prog(lt,0,.3));R.glitch(g,lt,7);R.chip(g,t)}],
// our timeline: still waiting, hopefully
[s('end'),(g,lt,du,t)=>{cam(g,520,990,1.28-.08*prog(lt,0,du),0,()=>{g.fillStyle=grad(g,-300,1250,'#9fd4ef','#e9dfcf');g.fillRect(-700,-700,2500,2000);K.clouds(g,t,4,300);P(g,'#b8b0a0',()=>g.rect(-700,1160,2500,900),9);
 at(g,800,1160,1,0,()=>{box(g,'#4a4a52',-10,-520,20,520,4,7);box(g,'#3a6ab0',-140,-620,280,120,12,8);text(g,'BIG BREAK',0,-578,44,{c:'#fff',st:0});text(g,'next: ???',0,-528,30,{c:'#f3d27a',st:0,f:'PopS'})});
 box(g,'#6a4a2a',160,1040,560,30,6,8);for(const q of[200,660])box(g,'#4a3a2a',q,1070,24,100,4,6);
 const fx=w('end','Hopefully');char(g,470,1240,.95,{robe:'#3a5a3a',trim:'#fff',sleeve:'#3a5a3a',skin:'#f2c4a0',hair:'#8a6a4a',seed:6,sit:1,eye:t>fx-.1?1.2:.8,smile:1,look:[.6,-.3],vest:g=>star(g,-60,-250,26,GRL,5),hl:t>fx-.2?[-160,lerp(-200,-330,out(prog(t,fx-.2,fx+.2)))]:[-150,-200],hr2:[120,-200],armsFront:1,heldL:g=>{g.strokeStyle=INK;g.lineWidth=10;g.beginPath();g.moveTo(0,0);g.lineTo(0,-260);g.stroke();box(g,'#fff',-120,-400,240,140,10,7);text(g,'SALUTON?',0,-330,42,{c:GR,st:0})}},t);
 if(t>fx-.2)K.stars(g,420,560,200,t,6);flag(g,190,1160,.6,t,380)});R.chip(g,t,false)}],
];
K.run(shots,{head:['ONE LANGUAGE','FOR EVERYONE?',100,R.CY],until:'doctor',events:[[0,'whoosh',.5],[w('hook','made')-.15,'slam',.4],[s('doctor')-.1,'whoosh',.5],[w('doctor','Ludwik')-.05,'pop',.4],[s('hope'),'whoosh',.4],[w('hope','means')-.2,'ding',.5],[s('rules'),'whoosh',.4],[w('rules','anyone')+.3,'slam',.35],[s('league')-.1,'whoosh',.5],[w('league','proposed')-.1,'pop',.4],[w('league','schools'),'whoosh',.4],[s('non'),'pop',.3],[w('non','non')-.05,'gavel',.6],[s('why'),'whoosh',.4],[s('reroll')-1.1,'riser',.6],[s('reroll'),'dice',1],[s('reroll')+.95,'boom',.5],[s('passes'),'whoosh',.5],[w('passes','passes')-.05,'gavel',.5],[s('kids'),'whoosh',.5],[s('coffee'),'whoosh',.4],[w('coffee','Unu')-.25,'pop',.4],[s('pop'),'whoosh',.4],[w('pop','movies')-.05,'pop',.3],[w('pop','comics')-.05,'pop',.3],[s('english'),'whoosh',.4],[s('cat'),'whoosh',.3],[w('cat','cat')+.2,'ding',.35],[s('web'),'whoosh',.4],[w('web','perfect')-.2,'ding',.5],[s('end'),'whoosh',.5],[e('end')-.2,'ding',.4]]});
