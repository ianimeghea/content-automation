import sys,os,json,subprocess,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
SR=48000;rs=np.random.RandomState(3)
def filt(x,f,k):return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def T(d):return np.arange(int(d*SR))/SR
def sfx(k):
    if k=='tick':t=T(.04);return .16*np.sin(2*np.pi*1900*t)*np.exp(-t*140)
    if k in('up','down'):
        t=T(.32);o=np.zeros_like(t)
        for i,f in enumerate([523,659,784] if k=='up' else [392,330,262]):
            s=int(i*.055*SR);u=t[:len(t)-s];o[s:]+=np.sin(2*np.pi*f*u)*np.exp(-u*15)
        return .22*o
    if k=='ding':t=T(1.1);return .22*sum(np.sin(2*np.pi*f*t)*np.exp(-t*d) for f,d in[(1047,4),(1568,5),(2093,8)])
    if k=='boom':t=T(.9);return .75*np.sin(2*np.pi*(42*t+9*(1-np.exp(-t*14))))*np.exp(-t*5)+.12*filt(rs.randn(len(t)),1500,'low')*np.exp(-t*18)
    if k=='whoosh':t=T(.5);return .35*filt(rs.randn(len(t)),[500,4000],'band')*np.sin(np.pi*t/.5)**2
    if k=='gavel':
        t=T(.35);x=np.sin(2*np.pi*190*t)*np.exp(-t*28)+.5*filt(rs.randn(len(t)),2500,'low')*np.exp(-t*60);return .8*x
    if k=='snip':t=T(.12);return .5*filt(rs.randn(len(t)),[3000,9000],'band')*(np.exp(-t*70)+np.exp(-np.abs(t-.06)*120))
    if k=='splash':t=T(1.1);return .7*filt(rs.randn(len(t)),[300,3500],'band')*np.exp(-t*4.5)*np.minimum(1,t/.02)
    if k=='rumble':t=T(2.6);return 1.5*filt(rs.randn(len(t)),110,'low')*np.sin(np.pi*t/2.6)+.25*filt(rs.randn(len(t)),[200,900],'band')*(rs.rand(len(t))>.4)*np.sin(np.pi*t/2.6)
    if k=='slam':t=T(.8);return .7*sum(np.sin(2*np.pi*f*t)*np.exp(-t*q) for f,q in[(95,9),(411,12),(733,15)])+.4*filt(rs.randn(len(t)),1800,'low')*np.exp(-t*25)
    if k=='creak':t=T(.9);return .16*np.sign(np.sin(2*np.pi*(55*t+20*t*t)))*np.sin(2*np.pi*620*t)*np.sin(np.pi*t/.9)
    if k=='pop':t=T(.14);return .4*np.sin(2*np.pi*(300*t+2200*t*t))*np.exp(-t*22)
    if k=='cricket':t=T(.8);return .07*np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t)>0)*((t%.4)<.22)
    if k=='choir':t=T(2);return .07*sum(np.sin(2*np.pi*f*t+.4*np.sin(2*np.pi*5*t)) for f in(392,494,587,784))*np.sin(np.pi*t/2)
    if k=='riser':t=T(1.2);return .3*filt(rs.randn(len(t)),[900,7000],'band')*(t/1.2)**3+.08*np.sin(2*np.pi*(200*t+250*t*t))*(t/1.2)**2
    if k=='rewind':t=T(1.5);return .13*np.sin(2*np.pi*(300*t+420*t*t))*np.sin(np.pi*t/1.5)+.2*filt(rs.randn(len(t)),[800,5000],'band')*np.sin(np.pi*t/1.5)*(.6+.4*np.sin(2*np.pi*16*t))
    if k=='dice':
        o=np.zeros(int(.9*SR))
        for i,q in enumerate([0,.09,.2,.27,.4,.5,.58,.7]):
            u=T(.06);j=int(q*SR);o[j:j+len(u)]+=(.5-.04*i)*filt(rs.randn(len(u)),[1500,6000],'band')*np.exp(-u*90)+.2*np.sin(2*np.pi*(900+80*i)*u)*np.exp(-u*60)
        return o
def music(n,bpm,chords,drums,drop):
    out=np.zeros((n+SR*3,2));b=60/bpm;m=lambda x:440*2**((x-69)/12)
    def add(x,at,pan=0):
        i=int(at*SR)
        if i<n:
            e=min(len(x),len(out)-i);out[i:i+e,0]+=x[:e]*(1-pan)*.7;out[i:i+e,1]+=x[:e]*(1+pan)*.7
    bars=int(n/SR/(4*b))+1
    for B in range(bars):
        c=chords[B%len(chords)];t0=B*4*b;full=t0+.01>=drop
        t=T(4*b+.4);e=np.minimum(1,t/.4)*np.minimum(1,(t[-1]-t)/.4)
        for j,x in enumerate(c):
            for dt in(-.12,.12):add(.05*e*(np.sin(2*np.pi*m(x+dt)*t)+.35*np.sin(4*np.pi*m(x+dt)*t)),t0,dt*4)
        for q in range(8):
            u=T(.45);f=m(c[[0,1,2,1,0,2,1,2][q]]+12);add((.10 if full else .05)*(np.sin(2*np.pi*f*u)+.3*np.sin(4*np.pi*f*u))*np.exp(-u*9)*np.minimum(1,u/.004),t0+q*b/2,.45*(-1)**q)
            u=T(b/2);add((.2 if full else .1)*np.sin(2*np.pi*m(c[0]-24)*u)*np.exp(-u*3)*np.minimum(1,u/.01),t0+q*b/2)
        if drums and full:
            for q in range(4):
                u=T(.25);add(.42*np.sin(2*np.pi*(48*u+5*(1-np.exp(-u*35))))*np.exp(-u*13),t0+q*b)
                u=T(.05);add(.07*filt(rs.randn(len(u)),7000,'high')*np.exp(-u*80),t0+(q+.5)*b,.2)
                if q%2:u=T(.16);add(.11*filt(rs.randn(len(u)),[900,6000],'band')*np.exp(-u*25),t0+q*b)
    return out[:n]
name=sys.argv[1];d=json.load(open(f'voice/{name}.json'));ev=json.load(open(f'voice/{name}.ev.json'));n=int(np.ceil(d['dur']*60)/60*SR)
v,_=sf.read(f'voice/{name}.wav');v=resample_poly(v,2,1);v=filt(v,80,'high');v=np.pad(v,(0,max(0,n-len(v))))[:n];v*=.8/np.abs(v).max()
C=lambda k:d['cues'].get(k,[0])[0]
M=d.get('music')
if M and M.get('style') in('techno','library'): cfg=None
elif M: cfg=(M['bpm'],M['chords'],M['drums'],M['drop'])
else: cfg=dict(coin=(112,[[57,60,64],[53,57,60],[48,55,64],[55,59,62]],1,C('start')),pend=(84,[[50,57,65],[46,53,62],[53,57,60],[48,55,64]],1,C('there')-.5),plane=(120,[[52,55,59],[48,55,64],[55,59,62],[50,57,66]],1,0))[name]
if M and M.get('style')=='library':
    from library import library
    mu=library(n,M,C,name)
    if mu is None:
        from techno import techno
        mu=techno(n,M,C)
    envl=filt(np.abs(v),4,'low');mu*=(1-.45*np.clip(envl/.10,0,1))[:,None]*M.get('level',.5)
elif M and M.get('style')=='techno':
    from techno import techno
    mu=techno(n,M,C);envl=filt(np.abs(v),4,'low');mu*=(1-.45*np.clip(envl/.10,0,1))[:,None]*M.get('level',.5)
else:
    mu=music(n,*cfg);envl=filt(np.abs(v),4,'low');mu*=(1-.6*np.clip(envl/.10,0,1))[:,None]*.62
if os.environ.get('NOMUSIC'): mu=mu*0  # TikTok cut: voice and effects only, the song is added in TikTok
fx=np.zeros(n)
for e in ev:
    i=max(0,int(e['t']*SR));x=e.get('v',1)*sfx(e['k'])[:max(0,n-i)];fx[i:i+len(x)]+=x
mix=v[:,None]+mu+.6*fx[:,None];f=int(.15*SR);mix[-f:]*=np.linspace(1,0,f)[:,None];mix=np.tanh(mix*.9)
sf.write(f'out/{name}.wav',mix,SR)
out={'coin':'1-coin-flip-trap','pend':'2-thousand-pendulums','plane':'3-plane-boarding'}.get(name,'episode-'+name)
if os.environ.get('NOMUSIC'): out='tiktok-'+name
import re
F='loudnorm=I=-14:TP=-1.5:LRA=9'
r=subprocess.run(['ffmpeg','-hide_banner','-i',f'out/{name}.wav','-af',F+':print_format=json','-f','null','-'],capture_output=True,text=True).stderr
j=json.loads(r[r.rindex('{'):r.rindex('}')+1])
F+=f":measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=192000,alimiter=limit=0.82:level=false:attack=2:release=60,aresample=48000"
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'out/{name}_v.mp4','-i',f'out/{name}.wav','-af',F,*(['-c:v','libx264','-preset','medium','-crf','23','-pix_fmt','yuv420p'] if os.environ.get('NOMUSIC') else ['-c:v','copy']),'-c:a','aac','-b:a','256k','-ar','48000','-movflags','+faststart',f'out/{out}.mp4'],check=True)
