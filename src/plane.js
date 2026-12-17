const L=require('./lib'),{board,ROWS}=require('./sims');const{text,rr,prog,lerp,env,out,back,clamp}=L;
const d=L.load('plane'),B=['back','random','steffen'].map(m=>board(m,7,true));
const mean=m=>{let s=0;for(let i=1;i<=500;i++)s+=board(m,i).T;return s/500},M=['back','random','steffen'].map(mean);console.log('means',M,'random saves',1-M[1]/M[0],'trick x',M[0]/M[2],'shown',B.map(b=>b.T));
const CX=[205,520,835],NAME=['BACK FIRST','RANDOM','THE TRICK'],COL=['#FF4D6A','#FFD34A','#3DF29B'],Y0=520,P=27;
const aT=[[0,0],[d.s('done')+.2,B[2].T],[d.s('random')+.1,B[1].T],[d.s('end')+.4,B[0].T],[999,B[0].T]];
const tick=t=>{for(let i=1;i<aT.length;i++)if(t<=aT[i][0])return lerp(aT[i-1][1],aT[i][1],prog(t,aT[i-1][0],aT[i][0]));return B[0].T};
const hue=r=>`hsl(${lerp(195,345,r/(ROWS-1))},90%,62%)`,sx=(cx,c)=>cx+(c<3?-29-(2-c)*30:29+(c-3)*30),ry=x=>Y0+x*P;
function plane(g,k,T,t){const b=B[k],cx=CX[k],hl=k==0?env(t,d.s('jam'),d.e('jam')):k==2?env(t,d.s('done'),d.e('trick')):k==1?env(t,d.s('random'),d.e('random')):0;
 g.save();rr(g,cx-122,Y0-34,244,ROWS*P+52,60,'#1c2450',hl>.1?COL[k]:'#46538f',lerp(4,9,hl));g.fillStyle='#0d1230';g.fillRect(cx-13,Y0-34,26,ROWS*P+40);
 for(let r=0;r<ROWS;r++)for(let c=0;c<6;c++)rr(g,sx(cx,c)-12,ry(r)-11,24,22,6,'#2d3870');
 const i=Math.min(b.log.length-1,Math.floor(T)),j=Math.min(b.log.length-1,i+1),f=T-i;let n=0;
 b.q.forEach((p,q)=>{const[x,s]=b.log[i][q],[x2]=b.log[j][q];if(s==2||T>=b.T){n++;const pop=T>=b.T?1:clamp((T-p.done)/8);const z=lerp(1.5,1,pop);rr(g,sx(cx,p.c)-12*z,ry(p.row)-11*z,24*z,22*z,6,hue(p.row));return}
  const xx=lerp(x,x2,f);if(xx<-5.2)return;const y=ry(xx)-(xx<0?10:0);g.globalAlpha=clamp((xx+5.2)*1.5);g.fillStyle=hue(p.row);g.beginPath();g.arc(cx,y,11.5,0,7);g.fill();if(s==1){g.strokeStyle='#fff';g.lineWidth=4;g.stroke();rr(g,cx+(p.c<3?-32:14),y-9,18,18,4,'#fff')}g.globalAlpha=1});
 const pc=Math.floor(n/180*100);g.restore();
 const nt=[['go','left'],['go','middle'],['go','right']].map(a=>d.word(...a))[k],pp=1+.16*env(t,nt,nt+.9,.15);
 text(g,NAME[k],cx,ry(ROWS)+36,42,{c:COL[k],sc:pp,st:10});
 const fin=T>=b.T;if(!fin)text(g,pc+'%',cx,ry(ROWS)-ROWS*P/2,74,{a:.95,st:16});else text(g,'DONE',cx,ry(ROWS)-ROWS*P/2,88,{c:'#3DF29B',st:18})}
function draw(g,t){L.bg(g,'#1a2352');const T=tick(t);for(let k=0;k<3;k++)plane(g,k,T,t);
 L.title(g,[['THE “LOGICAL” WAY','#fff',76],['TO BOARD IS SLOW','#FF4D6A',80]],t,-1,d.s('jam'),190);
 const ws=env(t,d.s('trick'),d.e('trick')+.1);if(ws>0){text(g,'WINDOW SEATS FIRST',540,190,72,{a:ws,c:'#3DF29B'});text(g,'every other row',540,280,60,{a:ws})}
 const jm=env(t,d.s('jam')+.05,d.e('jam')+.1);if(jm>0)text(g,'INSTANT TRAFFIC JAM',540,235,74,{a:jm,c:'#FF4D6A'});
 const rd=env(t,d.s('random'),d.e('random')+.1);if(rd>0)text(g,'CHAOS WINS',540,235,96,{a:rd,c:'#FFD34A'});
 const s=env(t,d.s('stats')-.05,d.s('end')+.1,.25);if(s>0){g.save();g.globalAlpha=s;rr(g,70,480,920,760,44,'rgba(8,11,30,.95)','#5f6fb8',4);text(g,'AVERAGE BOARDING TIME',530,555,54,{st:0});text(g,'500 simulated flights each',530,618,36,{f:'PopS',st:0,c:'#aab4e0'});
  const st=[d.s('stats')+.3,d.word('stats','random'),d.word('stats','the')];for(let k=0;k<3;k++){const y=690+k*175,p=out(prog(t,st[k],st[k]+.7)),v=M[k]/M[0];text(g,NAME[k],115,y,44,{al:'left',st:0,c:COL[k]});rr(g,115,y+34,Math.max(20,640*v*p),76,18,COL[k]);if(p>.3)text(g,k?Math.round(v*100)+'%':'100%',115+640*v*p+22,y+74,58,{al:'left',st:0,a:prog(p,.3,.8)})}g.restore()}
 const e=env(t,d.s('end')+.2,d.dur+1);if(e>0)text(g,'SO WHY DON’T AIRLINES?',540,235,70,{a:e,c:'#FFD34A'});
 L.captions(g,d,t,1480)}
const ev=[{t:0,k:'whoosh'},{t:d.word('go','left'),k:'up'},{t:d.word('go','middle'),k:'up'},{t:d.word('go','right'),k:'up'},{t:d.s('jam'),k:'boom'},{t:aT[1][0],k:'ding'},{t:aT[2][0],k:'ding'},{t:aT[3][0],k:'down'},{t:d.s('stats'),k:'whoosh'},{t:d.word('stats','random'),k:'up'},{t:d.word('stats','the'),k:'up'}];
let lt=-1;for(let t=.2;t<d.s('stats');t+=1/60){const a=tick(t),b=tick(t-1/60);if(t-lt>.07&&B.some(x=>x.q.some(p=>p.done>b&&p.done<=a))){ev.push({t,k:'tick'});lt=t}}
L.render('plane',d,draw,ev);
