const{createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),L=require('./lib');
const INK='#1b1014';
function king(g,x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.lineJoin=g.lineCap='round';g.strokeStyle=INK;g.lineWidth=14;
 const P=(f,fn)=>{g.beginPath();fn();g.closePath();g.fillStyle=f;g.fill();g.stroke()};
 P('#7b1e3a',()=>{g.moveTo(-250,400);g.quadraticCurveTo(-230,210,-90,190);g.lineTo(90,190);g.quadraticCurveTo(230,210,250,400)});
 P('#fff4de',()=>{g.moveTo(-190,245);g.quadraticCurveTo(0,150,190,245);g.quadraticCurveTo(170,320,0,330);g.quadraticCurveTo(-170,320,-190,245)});
 g.fillStyle=INK;for(const[a,b]of[[-120,262],[-60,290],[70,292],[128,258]]){g.beginPath();g.ellipse(a,b,8,15,.2,0,7);g.fill()}
 P('#f2b98b',()=>{g.ellipse(0,20,165,185,0,0,7)});
 P('#b5482a',()=>{g.moveTo(-164,30);g.quadraticCurveTo(-175,250,0,275);g.quadraticCurveTo(175,250,164,30);g.quadraticCurveTo(120,110,60,92);g.quadraticCurveTo(0,72,-60,92);g.quadraticCurveTo(-120,110,-164,30)});
 P('#4a0f1c',()=>{g.ellipse(0,158,44,36,0,0,7)});
 for(const k of[-1,1]){P('#fff',()=>{g.ellipse(k*66,-12,50,56,0,0,7)});g.fillStyle=INK;g.beginPath();g.arc(k*66+12,-4,14,0,7);g.fill();g.beginPath();g.moveTo(k*112,-98);g.lineTo(k*34,-84-18);g.stroke()}
 P('#e79c6c',()=>{g.ellipse(0,52,24,30,0,0,7)});
 P('#8fd3ff',()=>{g.moveTo(140,-120);g.quadraticCurveTo(185,-55,148,-42);g.quadraticCurveTo(108,-50,140,-120)});
 g.save();g.translate(-18,-150);g.rotate(-.2);
 for(const[fx,h]of[[-95,120],[0,165],[95,125]]){P('#ff6a2b',()=>{g.moveTo(fx-48,-80);g.quadraticCurveTo(fx-62,-80-h*.6,fx+6,-85-h);g.quadraticCurveTo(fx+4,-80-h*.6,fx+34,-80-h*.65);g.quadraticCurveTo(fx+62,-100,fx+44,-80)});g.fillStyle='#ffd34a';g.beginPath();g.ellipse(fx,-95,20,38,0,0,7);g.fill()}
 P('#ffc52e',()=>{g.moveTo(-150,20);g.lineTo(-165,-110);g.lineTo(-80,-45);g.lineTo(0,-135);g.lineTo(80,-45);g.lineTo(165,-110);g.lineTo(150,20);g.quadraticCurveTo(0,55,-150,20)});
 for(const[a,c]of[[-85,'#e0314f'],[0,'#37b3e6'],[85,'#e0314f']]){g.lineWidth=9;P(c,()=>{g.ellipse(a,-6+(a?-4:6),17,17,0,0,7)})}g.restore();g.restore()}
function back(g,W,H,x,y,n){const q=g.createRadialGradient(x,y,30,x,y,Math.hypot(W,H)*.6);q.addColorStop(0,'#ffb52e');q.addColorStop(1,'#d9391f');g.fillStyle=q;g.fillRect(0,0,W,H);g.fillStyle='rgba(120,16,20,.22)';for(let i=0;i<n;i+=2){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,R=W+H;g.beginPath();g.moveTo(x,y);g.lineTo(x+R*Math.cos(a),y+R*Math.sin(a));g.lineTo(x+R*Math.cos(b),y+R*Math.sin(b));g.fill()}}
let c=createCanvas(800,800),g=c.getContext('2d');back(g,800,800,400,420,28);king(g,405,455,.98);fs.writeFileSync('brand/avatar.png',c.toBuffer('image/png'));
c=createCanvas(2560,1440);g=c.getContext('2d');back(g,2560,1440,850,720,40);king(g,735,745,.5);
L.text(g,'HISTORY',930,650,150,{al:'left',st:30,sk:INK});L.text(g,'GOT WORSE',930,788,150,{al:'left',c:'#FFD93D',st:30,sk:INK});L.text(g,'True stories. Terrible decisions.',936,890,46,{al:'left',st:14,sk:INK});
fs.writeFileSync('brand/banner.png',c.toBuffer('image/png'));
const p=createCanvas(1500,620),q=p.getContext('2d');q.drawImage(c,0,0,1100,619);fs.readFileSync;const{loadImage}=require('@napi-rs/canvas');loadImage('brand/avatar.png').then(i=>{q.drawImage(i,1110,0,380,380);q.drawImage(i,1110,400,98,98);fs.writeFileSync('/private/tmp/claude-501/s/440662384996/scratchpad/brand.png',p.toBuffer('image/png'))});
