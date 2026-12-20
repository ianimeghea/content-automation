const{createCanvas,GlobalFonts}=require('@napi-rs/canvas');const fs=require('fs'),path=require('path'),{spawn}=require('child_process'),{once}=require('events');
const R=path.join(__dirname,'..');GlobalFonts.registerFromPath(R+'/fonts/Poppins-ExtraBold.ttf','PopX');GlobalFonts.registerFromPath(R+'/fonts/Poppins-SemiBold.ttf','PopS');
const W=1080,H=1920,FPS=60;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,prog=(t,a,b)=>clamp((t-a)/(b-a)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,3),back=t=>{t=clamp(t);return 1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2)};
// opacity envelope: fade in at a, out at b
const env=(t,a,b,f=.2)=>Math.min(prog(t,a,a+f),1-prog(t,b-f,b));
// Dubs (DUB=es): on-screen text is swapped through the dub's "ui" map, squeezed to the English width; DUB_DUMP=1 lists every string drawn.
let dubOff=0;const seen=new Set();
function dubText(map){const P=Object.getPrototypeOf(createCanvas(1,1).getContext('2d')),f=P.fillText,k=P.strokeText,m=P.measureText;
 const tr=(g,s)=>{if(dubOff||typeof s!=='string')return null;if(process.env.DUB_DUMP)seen.add(s);const t=map[s];if(t==null||t===s)return null;const wo=m.call(g,s).width,wn=m.call(g,t).width;return[t,wn>wo*1.15&&wn>0?wo*1.15/wn:1,wn]};
 const draw=o=>function(s,x,y,...a){const r=tr(this,s);if(!r)return o.call(this,s,x,y,...a);if(r[1]==1)return o.call(this,r[0],x,y,...a);this.save();this.translate(x,y);this.scale(r[1],r[1]);o.call(this,r[0],0,0,...a);this.restore()};
 P.fillText=draw(f);P.strokeText=draw(k);P.measureText=function(s){const r=tr(this,s);if(!r)return m.call(this,s);const o=m.call(this,r[0]);return new Proxy(o,{get:(T,q)=>q==='width'?r[2]*r[1]:Reflect.get(T,q)})}}
function load(name,base=name){const d=JSON.parse(fs.readFileSync(`${R}/voice/${name}.json`));
 if(name!=base||process.env.DUB_DUMP)dubText(name!=base?JSON.parse(fs.readFileSync(`${R}/episodes/${name}.json`)).ui||{}:{});const ch=[];let c=null;
 for(const w of d.words){const n=c?c.words.map(x=>x.w).join(' ').length+w.w.length:0;if(!c||c.line!=w.line||c.words.length>=3||n>16||/[.?!]$/.test(c.words.at(-1).w)){c={line:w.line,words:[],a:w.t};ch.push(c)}c.words.push(w)}
 ch.forEach((c,i)=>{const e=d.cues[c.line][1]+.25,n=ch[i+1];c.b=n?Math.min(n.a,n.line==c.line?n.a:e):e});
 d.chunks=ch;d.s=id=>d.cues[id][0];d.e=id=>d.cues[id][1];
 d.word=(line,txt,n=0)=>{const m=d.words.filter(w=>w.line==line&&w.w.toLowerCase().startsWith(txt.toLowerCase()));if(!m[n])throw Error('no word '+line+' '+txt);return m[n].t};
 if(name!=base){const e=load(base),ew=e.word;d.word=(line,txt,n=0)=>{const[a,b]=e.cues[line],[c,f]=d.cues[line];return c+(ew(line,txt,n)-a)/(b-a)*(f-c)}}
 return d}
function text(g,s,x,y,size,o={}){g.save();g.globalAlpha*=o.a??1;g.font=`${size}px ${o.f||'PopX'}`;g.textAlign=o.al||'center';g.textBaseline='middle';g.lineJoin='round';if(o.sc!=null){g.translate(x,y);g.scale(o.sc,o.sc);x=y=0}
 if(o.st!==0){g.strokeStyle=o.sk||'rgba(4,6,16,.92)';g.lineWidth=o.st??size*.2;g.strokeText(s,x,y)}g.fillStyle=o.c||'#fff';g.fillText(s,x,y);g.restore()}
function rr(g,x,y,w,h,r,fill,stroke,lw=3){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}}
function captions(g,d,t,y=1450){dubOff++;try{cap(g,d,t,y)}finally{dubOff--}}
function cap(g,d,t,y){const c=d.chunks.find(c=>t>=c.a&&t<c.b);if(!c)return;let size=90;g.font=size+'px PopX';let ws=c.words.map(w=>g.measureText(w.w).width),sp=24,tot=ws.reduce((a,b)=>a+b)+sp*(ws.length-1);const k=Math.min(1,880/tot)*lerp(.86,1,back(prog(t,c.a,c.a+.13)));
 g.save();g.translate(540,y);g.scale(k,k);let x=-tot/2;const ai=c.words.findLastIndex(w=>t>=w.t-.02);c.words.forEach((w,i)=>{text(g,w.w,x,0,size,{al:'left',c:i==ai?(d.main&&d.spk[c.line]!=d.main?'#7CF2C4':(d.hl||'#FFD93D')):'#fff',st:20});x+=ws[i]+sp});g.restore()}
function title(g,lines,t,a,b,y=210){const e=env(t,a,b,.18);if(e<=0)return;lines.forEach((l,i)=>text(g,l[0],540,y+i*96,l[2]||84,{c:l[1]||'#fff',a:e}))}
let bgc;function bg(g,c1='#141a3a',c2='#05060f'){if(!bgc){bgc=createCanvas(W,H);const q=bgc.getContext('2d'),r=q.createRadialGradient(540,820,50,540,900,1250);r.addColorStop(0,c1);r.addColorStop(1,c2);q.fillStyle=r;q.fillRect(0,0,W,H)}g.drawImage(bgc,0,0)}
async function render(name,d,draw,events){fs.writeFileSync(`${R}/voice/${name}.ev.json`,JSON.stringify(events));const cv=createCanvas(W,H),g=cv.getContext('2d'),N=Math.ceil(d.dur*FPS);
 if(process.env.DUB_DUMP){for(let f=0;f<N;f++){g.globalAlpha=1;g.globalCompositeOperation='source-over';draw(g,f/FPS,f)}const o=[...seen].filter(x=>/[A-Za-z]/.test(x));fs.writeFileSync(`${R}/out/${name}.strings.json`,JSON.stringify(o,null,1));console.log(o.length,'strings -> out/'+name+'.strings.json');return}
 const stills=process.env.STILLS&&process.env.STILLS.split(',').map(Number);
 if(stills){const s=.34,sh=createCanvas(Math.ceil(W*s)*stills.length,H*s),q=sh.getContext('2d');let k=0;for(let f=0;f<N&&k<stills.length;f++){const want=f>=Math.round(stills[k]*FPS);if(want||draw.stateful){g.globalAlpha=1;g.globalCompositeOperation='source-over';draw(g,f/FPS,f)}if(want){q.drawImage(cv,k*Math.ceil(W*s),0,W*s,H*s);k++}}fs.writeFileSync(`${R}/out/${name}_sheet.png`,sh.toBuffer('image/png'));return}
 const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',FPS,'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',...(process.platform=='darwin'?['-c:v','h264_videotoolbox','-b:v','16M']:['-c:v','libx264','-preset','veryfast','-crf','16']),'-profile:v','high','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',`${R}/out/${name}_v.mp4`],{stdio:['pipe','inherit','inherit']});
 for(let f=0;f<N;f++){g.globalAlpha=1;g.globalCompositeOperation='source-over';draw(g,f/FPS,f);if(!ff.stdin.write(Buffer.from(cv.data())))await once(ff.stdin,'drain')}ff.stdin.end();const[c]=await once(ff,'close');if(c)throw Error('ffmpeg '+c);console.log(name,'done',N)}
module.exports={W,H,FPS,createCanvas,clamp,lerp,prog,ease,out,back,env,load,text,rr,captions,title,bg,render};
