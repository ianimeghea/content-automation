// History Rerolled look: the reroll transition, timeline labels, glitch cuts. require('./rr')(K) after kit.
const L=require('./lib'),T=require('./toon');const{clamp,lerp,prog,ease,out,back,text}=L,{INK,TAU,S,P,E,box,at,glow,rng}=T;
const CY='#5CE1E6',PU='#7b2ff7',GOLD='#FFD93D';
module.exports=K=>{K.d.hl=CY;
const R={CY,PU,GOLD,
// twenty-sided die, centre origin, ~300 across
d20(g,x,y,s,r,n=20,c=PU){at(g,x,y,s,r,()=>{const hx=[...Array(6)].map((_,i)=>[Math.cos(i/6*TAU-Math.PI/2)*150,S(i/6*TAU-Math.PI/2)*150]),tr=[[0,-88],[84,56],[-84,56]];
 P(g,c,()=>hx.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b)),12);P(g,'#a46bff',()=>tr.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b)),10);
 g.strokeStyle=INK;g.lineWidth=8;for(const[h,k]of[[0,0],[1,0],[1,1],[2,1],[3,1],[3,2],[4,2],[5,2],[5,0]]){g.beginPath();g.moveTo(...hx[h]);g.lineTo(...tr[k]);g.stroke()}
 text(g,String(n),0,16,n>9?64:76,{c:GOLD,st:14,sk:INK})})},
// timeline that splits: the old branch goes grey, the new one glows. p = 0..1
branch(g,y,p,a=1){g.save();g.globalAlpha*=a;g.lineCap='round';const x0=-40,xs=540;g.strokeStyle=INK;g.lineWidth=30;g.beginPath();g.moveTo(x0,y);g.lineTo(lerp(x0,xs,clamp(p*2)),y);g.stroke();g.strokeStyle='#f2e3c6';g.lineWidth=16;g.stroke();
 if(p>.5){const q=out(clamp(p*2-1));g.strokeStyle='rgba(200,200,210,.55)';g.lineWidth=14;g.setLineDash([8,26]);g.beginPath();g.moveTo(xs,y);g.lineTo(xs+600*q,y);g.stroke();g.setLineDash([]);
  for(const[c,w]of[[INK,30],[CY,16]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(xs,y);g.bezierCurveTo(xs+160,y,xs+180*q,y-300*q,xs+600*q,y-420*q);g.stroke()}glow(g,xs+600*q,y-420*q,160,'rgba(92,225,230,.8)')}
 E(g,GOLD,xs,y,26,26,9);g.restore()},
// full reroll shot for ~1.4 s: [s('reroll'),R.reroll]
reroll(g,lt){const W=1080;g.fillStyle=T.grad(g,-200,1900,'#12062e','#3a1272','#12062e');g.fillRect(0,0,W,1920);K.rays(g,'rgba(123,47,247,.28)',540,760,lt*2,24);
 R.branch(g,1240,prog(lt,.05,1.1));const f=prog(lt,0,.7),y=lt<.7?lerp(-260,760,f*f):760-Math.abs(S((lt-.7)*9))*90*Math.exp(-(lt-.7)*5),r=(1-out(prog(lt,0,1.05)))*14;
 const n=lt<1?1+Math.floor((S(lt*37)*.5+.5)*19):20;glow(g,540,y,330,'rgba(160,110,255,.7)');R.d20(g,540,y,1.25,r,n);
 if(lt>.95){const p=prog(lt,.95,1.2);at(g,540,330,back(p),-.04,()=>text(g,'REROLL',0,0,150,{c:CY,st:30}));const fl=1-prog(lt,.95,1.15);if(fl>0){g.fillStyle=`rgba(220,250,255,${.7*fl})`;g.fillRect(0,0,W,1920)}}},
// labels so viewers always know which timeline they are in
chip(g,t,alt=true){const c=alt?CY:'#e9c48f',s=alt?'ALT TIMELINE':'OUR TIMELINE';at(g,820,118,1+.03*S(t*5),0,()=>{box(g,'rgba(10,6,24,.82)',-210,-40,420,80,40,0);g.strokeStyle=c;g.lineWidth=6;g.beginPath();g.roundRect(-210,-40,420,80,40);g.stroke();if(alt)R.d20(g,-160,0,.17,t*.6,20);else E(g,c,-160,0,16,16,0);text(g,s,22,2,40,{c,st:0})})},
year(g,s,p,alt=true){if(p<=0)return;at(g,230,300,back(p),-.05,()=>{box(g,alt?PU:'#8a5a2b',-190,-62,380,124,26,9);text(g,s,0,4,70,{c:'#fff',st:14,sk:INK})})},
// colour-split flicker at the start of alt-timeline shots
glitch(g,lt,seed=1){const a=1-prog(lt,0,.18);if(a<=0)return;const r=rng(seed+Math.floor(lt*40));for(let i=0;i<6;i++){g.fillStyle=[`rgba(92,225,230,${.35*a})`,`rgba(255,60,160,${.3*a})`][i%2];g.fillRect(0,r()*1920,1080,10+r()*60)}}};
return R};
