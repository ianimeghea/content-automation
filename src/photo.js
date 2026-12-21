// Photo-story renderer (Bet It All): real photos with a red duotone, slow push-ins, beat pulses and big keyword titles.
// node src/photo.js <ep>   (STILLS=1,2.5 node src/photo.js <ep> writes out/<ep>_sheet.png)
// Shots come from episodes/<ep>.json "shots"; photos from img/<ep>/ (src/photos.py).
const L=require('./lib'),{createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas'),fs=require('fs'),path=require('path');
const{W,H,clamp,lerp,prog,out,back}=L,R=path.join(__dirname,'..');GlobalFonts.registerFromPath(R+'/fonts/BebasNeue-Regular.ttf','Bebas');
const ep=process.argv[2],E=JSON.parse(fs.readFileSync(`${R}/episodes/${ep}.json`)),d=L.load(ep);
const cred=fs.existsSync(`${R}/img/${ep}/credits.json`)?JSON.parse(fs.readFileSync(`${R}/img/${ep}/credits.json`)):[];
const M=E.music||{},BPM=M.bpm||124,BEAT=60/BPM;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
// duotone ramp: shadows -> tint -> highlights
const ramp=(()=>{const[a,b,c]=[E.dark||'#0d0002',E.tint||'#c4121f',E.light||'#ffe3dc'].map(hex),o=[];for(let i=0;i<256;i++){let x=i/255;x=x*x*(3-2*x);const p=x<.55?x/.55:(x-.55)/.45,u=x<.55?a:b,v=x<.55?b:c;o.push([0,1,2].map(k=>Math.round(lerp(u[k],v[k],p))))}return o})();
async function grade(file){const im=await loadImage(file),cv=createCanvas(im.width,im.height),g=cv.getContext('2d');g.drawImage(im,0,0);const D=g.getImageData(0,0,im.width,im.height),p=D.data;
 // auto-levels on luminance, then map through the ramp
 const hist=new Uint32Array(256);for(let i=0;i<p.length;i+=4)hist[Math.round(.299*p[i]+.587*p[i+1]+.114*p[i+2])]++;let lo=0,hi=255,s=0,n=p.length/4;while(s<n*.01)s+=hist[lo++];s=0;while(s<n*.01)s+=hist[hi--];
 for(let i=0;i<p.length;i+=4){const y=.299*p[i]+.587*p[i+1]+.114*p[i+2],q=ramp[Math.round(clamp((y-lo)/Math.max(1,hi-lo))*255)];p[i]=q[0];p[i+1]=q[1];p[i+2]=q[2]}g.putImageData(D,0,0);return cv}
// timing: each shot starts at its line (or a word in it) and runs until the next one
const shots=E.shots.map((s,n)=>({...s,n,t:n==0?0:s.w?d.word(s.at,s.w):d.s(s.at)-.05}));shots.forEach((s,i)=>s.end=i+1<shots.length?shots[i+1].t:d.dur);
// a shot with no photo of its own ("same": true) keeps the previous picture
shots.forEach((s,i)=>{if(!fs.existsSync(`${R}/img/${ep}/${s.n}.jpg`))s.src=i?shots[i-1].src:null;else s.src=s.n});
const vig=(()=>{const c=createCanvas(W,H),g=c.getContext('2d'),r=g.createRadialGradient(540,860,320,540,960,1250);r.addColorStop(0,'rgba(0,0,0,0)');r.addColorStop(1,'rgba(0,0,0,.78)');g.fillStyle=r;g.fillRect(0,0,W,H);
 const l=g.createLinearGradient(0,1000,0,H);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(1,'rgba(0,0,0,.65)');g.fillStyle=l;g.fillRect(0,0,W,H);return c})();
const grain=[0,1,2,3].map(k=>{const c=createCanvas(540,960),g=c.getContext('2d'),D=g.createImageData(540,960);for(let i=0;i<D.data.length;i+=4){const v=Math.random()*255;D.data[i]=D.data[i+1]=D.data[i+2]=v;D.data[i+3]=22}g.putImageData(D,0,0);return c});
const beat=t=>{const b=t/BEAT;return Math.exp(-(b-Math.floor(b))*BEAT/.11)};// 1 on each kick, decaying
const brk=M.break?[d.s(M.break[0]),d.s(M.break[1])]:null,drums=t=>!brk||t<brk[0]-.1||t>=brk[1];
function fit(g,s,size,max){g.font=`${size}px Bebas`;const w=g.measureText(s).width;return w>max?size*max/w:size}
function title(g,s,lt,len){const y=1235,o=out(prog(lt,0,.16)),a=Math.min(1,lt/.06)*(1-prog(lt,len-.08,len));if(a<=0)return;g.save();g.globalAlpha=a;
 if(s.kick){g.font='46px PopS';g.textAlign='center';g.fillStyle='#fff';g.letterSpacing='6px';g.fillText(s.kick.toUpperCase(),540,y-175);g.letterSpacing='0px'}
 let txt=s.big||'';if(s.count){const m=txt.match(/[\d.,]+/);if(m){const v=parseFloat(m[0].replace(/,/g,'')),k=out(prog(lt,0,.7)),c=v*k;txt=txt.replace(m[0],(Number.isInteger(v)?Math.round(c):c.toFixed(1)).toLocaleString('en-US'))}}
 if(txt){const z=fit(g,s.big,250,960),sc=lerp(1.22,1,o)*(1+.025*beat(d0+lt)*(drums(d0+lt)?1:0));g.translate(540,y);g.scale(sc,sc);g.font=`${z}px Bebas`;g.textAlign='center';g.textBaseline='middle';
  g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=40;g.fillStyle='#fff';g.fillText(txt,0,0);g.shadowBlur=0;g.setTransform(1,0,0,1,0,0)}
 if(s.sub){g.font='40px PopS';g.textAlign='center';g.globalAlpha=a*clamp((lt-.12)/.2);g.fillStyle='rgba(255,255,255,.92)';g.fillText(s.sub,540,y+150)}g.restore()}
let d0=0;const P={};
(async()=>{for(const s of shots)if(s.src!=null&&!P[s.src])P[s.src]=await grade(`${R}/img/${ep}/${s.src}.jpg`);
 const draw=(g,t,f)=>{const i=shots.findLastIndex(s=>t>=s.t),s=shots[Math.max(0,i)],lt=t-s.t,len=s.end-s.t;d0=s.t;g.fillStyle='#0d0002';g.fillRect(0,0,W,H);
  const im=P[s.src];if(im){const c=cred.find(c=>c.n==s.src),fc=s.focus||(c&&c.face?[c.face[0],c.face[1]+.04]:[.5,.42]);
   // cover the frame; faces sit in the upper half, clear of the title
   const k=s.same?1.06:lerp(1.0,1.10,prog(lt,0,Math.max(len,2.5)))*(s.n%2?1:1)+(1-out(prog(lt,0,.25)))*.08,base=Math.max(W/im.width,H/im.height)*1.06*k*(1+.012*beat(t)*(drums(t)?1:0));
   const dw=im.width*base,dh=im.height*base,drift=(s.n%3-1)*28*prog(lt,0,len);let x=540-fc[0]*dw+drift,y=720-fc[1]*dh;x=clamp(x,W-dw,0);y=clamp(y,H-dh,0);
   if(s.fit=='contain'){// whole object visible: blurred cover behind, full picture in the upper part
    g.save();g.filter='blur(30px) brightness(.55)';g.drawImage(im,x,y,dw,dh);g.restore();const c2=Math.min(1000/im.width,1000/im.height)*k*(1+.012*beat(t)*(drums(t)?1:0)),w2=im.width*c2,h2=im.height*c2;g.drawImage(im,540-w2/2,640-h2/2,w2,h2)}
   else g.drawImage(im,x,y,dw,dh)}
  g.drawImage(vig,0,0);g.drawImage(grain[f%4],0,0,W,H);
  // flash on cuts
  const fl=1-prog(lt,0,.09);if(fl>0&&i>0){g.fillStyle=`rgba(255,235,230,${.55*fl})`;g.fillRect(0,0,W,H)}
  title(g,s,s.same?lt+.3:lt,len);
  // credits for the photo on screen, small
  const c=cred.find(c=>c.n==s.src);if(c){g.font='22px PopS';g.textAlign='right';g.fillStyle='rgba(255,255,255,.45)';g.fillText(`Photo: ${c.author.replace(/^Photo:\s*/i,'').slice(0,48)} · ${c.license}`,1040,1880)}};
 const ev=[];shots.forEach((s,i)=>{if(i&&!s.same)ev.push({t:s.t-.18,k:'whoosh',v:.35});if(s.hit)ev.push({t:s.t,k:'boom',v:.5})});
 if(brk)ev.push({t:brk[1]-1.2,k:'riser',v:.7});
 await L.render(ep,d,draw,ev)})();
