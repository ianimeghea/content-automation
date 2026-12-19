// History Rerolled avatar and banner -> brand/rr_avatar.png, brand/rr_banner.png
const{createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),L=require('./lib'),T=require('./toon');const{text}=L,{INK,TAU,S,P,at,glow}=T;
const CY='#5CE1E6',GOLD='#FFD93D';
function d20(g,x,y,s,r){at(g,x,y,s,r,()=>{const hx=[...Array(6)].map((_,i)=>[Math.cos(i/6*TAU-Math.PI/2)*150,S(i/6*TAU-Math.PI/2)*150]),tr=[[0,-88],[84,56],[-84,56]];
 P(g,'#7b2ff7',()=>hx.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b)),12);P(g,'#a46bff',()=>tr.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b)),10);g.strokeStyle=INK;g.lineWidth=8;
 for(const[h,k]of[[0,0],[1,0],[1,1],[2,1],[3,1],[3,2],[4,2],[5,2],[5,0]]){g.beginPath();g.moveTo(...hx[h]);g.lineTo(...tr[k]);g.stroke()}text(g,'?',0,18,84,{c:GOLD,st:14,sk:INK})})}
function bg(g,W,H,x,y){const q=g.createRadialGradient(x,y,40,x,y,Math.hypot(W,H)*.6);q.addColorStop(0,'#8d3fd1');q.addColorStop(1,'#12062e');g.fillStyle=q;g.fillRect(0,0,W,H);g.fillStyle='rgba(92,225,230,.12)';for(let i=0;i<40;i+=2){const a=i/40*TAU,b=(i+1)/40*TAU,R=W+H;g.beginPath();g.moveTo(x,y);g.lineTo(x+R*Math.cos(a),y+R*S(a));g.lineTo(x+R*Math.cos(b),y+R*S(b));g.fill()}}
function branch(g,x0,xs,y,len,k){g.lineCap='round';for(const[c,w]of[[INK,30*k],['#f2e3c6',16*k]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y);g.lineTo(xs,y);g.stroke()}g.strokeStyle='rgba(220,220,230,.5)';g.lineWidth=14*k;g.setLineDash([8*k,26*k]);g.beginPath();g.moveTo(xs,y);g.lineTo(xs+len,y);g.stroke();g.setLineDash([]);
 for(const[c,w]of[[INK,30*k],[CY,16*k]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(xs,y);g.bezierCurveTo(xs+len*.3,y,xs+len*.3,y-len*.6,xs+len,y-len*.7);g.stroke()}}
let c=createCanvas(800,800),g=c.getContext('2d');bg(g,800,800,400,400);glow(g,400,380,330,'rgba(160,110,255,.8)');d20(g,400,390,1.85,-.12);fs.writeFileSync('brand/rr_avatar.png',c.toBuffer('image/png'));
c=createCanvas(2560,1440);g=c.getContext('2d');bg(g,2560,1440,820,720);branch(g,300,700,960,520,1);glow(g,820,690,300,'rgba(160,110,255,.8)');d20(g,820,690,1.25,-.12);
text(g,'HISTORY',1100,640,150,{al:'left',st:30,sk:INK});text(g,'REROLLED',1100,780,150,{al:'left',c:CY,st:30,sk:INK});text(g,'What if history went the other way?',1106,885,46,{al:'left',st:14,sk:INK});fs.writeFileSync('brand/rr_banner.png',c.toBuffer('image/png'));
