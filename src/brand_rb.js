// Bet It All: avatar (800x800) and banner (2560x1440), red duotone style with a poker chip mark.
const{createCanvas,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),path=require('path');
GlobalFonts.registerFromPath(path.join(__dirname,'../fonts/BebasNeue-Regular.ttf'),'Bebas');GlobalFonts.registerFromPath(path.join(__dirname,'../fonts/Poppins-SemiBold.ttf'),'PopS');
function bg(g,W,H,x,y){const r=g.createRadialGradient(x,y,20,x,y,Math.hypot(W,H)*.55);r.addColorStop(0,'#c4121f');r.addColorStop(.55,'#5a0309');r.addColorStop(1,'#0d0002');g.fillStyle=r;g.fillRect(0,0,W,H);
 const D=g.getImageData(0,0,W,H);for(let i=0;i<D.data.length;i+=4){const n=(Math.random()-.5)*18;D.data[i]+=n;D.data[i+1]+=n;D.data[i+2]+=n}g.putImageData(D,0,0)}
function chip(g,x,y,r){g.save();g.translate(x,y);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=r*.25;g.fillStyle='#fff';g.beginPath();g.arc(0,0,r,0,7);g.fill();g.shadowBlur=0;
 g.fillStyle='#c4121f';for(let i=0;i<8;i++){const a=i/8*Math.PI*2;g.beginPath();g.arc(0,0,r,a-.17,a+.17);g.arc(0,0,r*.74,a+.17,a-.17,true);g.fill()}
 g.strokeStyle='#c4121f';g.lineWidth=r*.04;g.beginPath();g.arc(0,0,r*.66,0,7);g.stroke();g.fillStyle='#0d0002';g.font=`${r*.62}px Bebas`;g.textAlign='center';g.textBaseline='middle';g.fillText('ALL',0,-r*.12);g.font=`${r*.42}px Bebas`;g.fillText('IN',0,r*.32);g.restore()}
let c=createCanvas(800,800),g=c.getContext('2d');bg(g,800,800,400,400);chip(g,400,400,290);fs.writeFileSync('brand/rb_avatar.png',c.toBuffer('image/png'));
c=createCanvas(2560,1440);g=c.getContext('2d');bg(g,2560,1440,1280,720);chip(g,800,720,190);
g.fillStyle='#fff';g.font='230px Bebas';g.textAlign='left';g.textBaseline='middle';g.fillText('BET IT ALL',1030,690);g.font='44px PopS';g.fillStyle='rgba(255,255,255,.88)';g.fillText('True stories of money, tech and big bets.',1036,830);
fs.writeFileSync('brand/rb_banner.png',c.toBuffer('image/png'));
