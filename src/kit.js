// Shared helpers for episodes: timing, title cards, recurring props and extras.
const L=require('./lib'),T=require('./toon');const{clamp,prog,back,text}=L,{INK,TAU,S,P,E,box,at,rng}=T;
module.exports=name=>{const base=name;if(process.env.DUB)name+='_'+process.env.DUB;const d=L.load(name,base),amp=t=>{const i=Math.floor(t*60);return clamp(((d.amp[i]||0)+(d.amp[i+2]||0))*4.2)};
const K={d,s:d.s,e:d.e,w:d.word,talk:(id,t)=>t>d.s(id)&&t<d.e(id)?amp(t):0,
poster(g,l1,l2,c,p,y=250,z=104){if(p>0)at(g,540,y,back(p),-.025,()=>{text(g,l1,0,0,z,{st:28});if(l2)text(g,l2,0,z+2,z,{c,st:28})})},
rays(g,c,x,y,t,n=28){g.fillStyle=c;for(let i=0;i<n;i+=2){const a=i/n*TAU+t*.25,b=(i+1)/n*TAU+t*.25;g.beginPath();g.moveTo(x,y);g.lineTo(x+2200*Math.cos(a),y+2200*S(a));g.lineTo(x+2200*Math.cos(b),y+2200*S(b));g.fill()}},
stars(g,x,y,r,t,n=7){for(let i=0;i<n;i++){const q=Math.abs(S(t*3+i*1.3)),A=i/n*TAU+.3;at(g,x+Math.cos(A)*r,y+S(A)*r,q*.9,0,()=>P(g,'#fff3a0',()=>{for(let j=0;j<8;j++){const z=j/8*TAU,R=j%2?9:30;g.lineTo(Math.cos(z)*R,S(z)*R)}},5))}},
cap:(c,f)=>g=>{P(g,c,()=>{g.moveTo(-92,-58);g.quadraticCurveTo(-90,-158,10,-150);g.quadraticCurveTo(104,-140,92,-58)},9);P(g,f,()=>g.roundRect(-108,-88,216,44,22),8)},
stache(g,c){for(const k of[-1,1])P(g,c,()=>{g.moveTo(0,38);g.quadraticCurveTo(k*34,28,k*70,52);g.quadraticCurveTo(k*38,70,0,54)},6)},
clouds(g,t,n=5,y=200){for(let i=0;i<n;i++){const x=((i*370+t*16)%1900)-400;for(const q of[0,1,2])E(g,'rgba(255,255,255,.9)',x+q*72,y+(i%3)*110-(q==1?32:0),74,50,0)}},
run(shots,{head,until,events}){shots.sort((a,b)=>a[0]-b[0]);const ev=events.map(([t,k,v=1])=>({t:Math.max(0,t),k,v}));
 L.render(name,d,(g,t)=>{T.play(g,shots,t);const a=d.s(until);if(t<a-.02){g.save();g.globalAlpha=1-prog(t,a-.2,a-.02);K.poster(g,head[0],head[1],head[3]||'#FFD93D',1,215,head[2]);g.restore()}L.captions(g,d,t,1500)},ev)}};
const CS=['#7a4b7e','#5b6b9a','#8b5a3c','#6d7d54','#93506a','#4f7f8c','#a8662f'],SK=['#f2b98b','#d99a6c','#f6c79c'],HD=['#4a3020','#8d8d92','#a35c26'],FC=['#7b2f3f','#2f4f6f','#5a4a2a'];
K.guest=i=>({robe:CS[i%7],trim:'#d8b66a',skin:SK[i%3],seed:i*3,beard:i%2?HD[(i>>1)%3]:null,...(i%4==0?{hat:'tonsure',hair2:HD[i%3]}:i%4==2?{hat:'hood',hoodc:CS[(i+3)%7]}:{hair:HD[(i>>1)%3],hatFn:K.cap(FC[i%3],'#e2cfa6')})});
return K};
