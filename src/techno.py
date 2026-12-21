"""Original melodic techno / house, synthesized from scratch (no samples): techno(n_samples, cfg, cue) -> stereo float array at 48 kHz.
cfg (episode "music"): bpm, seed, key (MIDI root, minor), break [line_from, line_to] = drums drop out between two lines and slam back in."""
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000
def lp(x,f,o=2):return sosfilt(butter(o,min(f,SR/2-100),'low',fs=SR,output='sos'),x)
def hp(x,f,o=2):return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
hz=lambda m:440*2**((m-69)/12)
def saw(f,n,ph=0):t=np.arange(n)/SR;return 2*((f*t+ph)%1)-1
def techno(n,cfg,cue=lambda k:0):
    r=np.random.RandomState(cfg.get('seed',1));bpm=cfg.get('bpm',124);b=60/bpm;s16=b/4;key=cfg.get('key',45)
    L=n+SR*4;out=np.zeros((L,2));side=np.ones(L)
    def put(x,at,pan=0.,g=1.):
        i=int(at*SR)
        if i>=L or i<0:return
        e=min(len(x),L-i);out[i:i+e,0]+=g*x[:e]*np.sqrt(.5-pan/2)*1.41;out[i:i+e,1]+=g*x[:e]*np.sqrt(.5+pan/2)*1.41
    brk=None
    if cfg.get('break'):brk=(cue(cfg['break'][0]),cue(cfg['break'][1]))
    dr=lambda t:brk is None or t<brk[0]-.05 or t>=brk[1]-.02
    # progression (minor): i - VI - III - VII  or  i - iv - VI - v
    prog=[[0,8,3,10],[0,5,8,7],[0,10,8,7]][r.randint(3)];bars=int(n/SR/(4*b))+2
    def chord(root):q=key+root;return [q,q+(3 if root in(0,5,7) else 4),q+7]
    # --- drums
    t=np.arange(int(.42*SR))/SR;kick=np.sin(2*np.pi*(46*t+(160-46)/28*(1-np.exp(-t*28))))*np.exp(-t*7.5);kick=np.tanh(2.2*kick)*.95;kick[:200]+=np.linspace(.4,0,200)*r.randn(200)
    def noise(d):return r.randn(int(d*SR))
    hatc=lambda:hp(noise(.045),8000)*np.exp(-np.arange(int(.045*SR))/SR*90)
    hato=hp(noise(.2),7000)*np.exp(-np.arange(int(.2*SR))/SR*22)
    cl=np.zeros(int(.3*SR))
    for k,dt in enumerate([0,.011,.022]):x=bp(noise(.3),900,5000)*np.exp(-np.arange(int(.3*SR))/SR*(55 if k<2 else 16));j=int(dt*SR);cl[j:]+=x[:len(cl)-j]
    sk=np.ones(int(b*SR));tt=np.arange(len(sk))/SR;sk=1-.75*np.exp(-tt/.09)  # sidechain shape per beat
    for B in range(bars):
        t0=B*4*b
        for q in range(4):
            tb=t0+q*b
            if not dr(tb):continue
            put(kick,tb,0,.75);i=int(tb*SR);e=min(len(sk),L-i)
            if e>0:side[i:i+e]=np.minimum(side[i:i+e],sk[:e])
            put(hato,tb+b/2,.15,.16)
            if q%2:put(cl,tb,-.05,.33)
            for h in range(4):
                if h!=2:put(hatc(),tb+h*s16,-.25,.05+.03*(h==1))
        # --- fills: open hat roll into each 4th bar
        if B%4==3 and dr(t0+3*b):
            for h in range(4):put(cl,t0+3*b+h*s16,.1,.08+.04*h)
    # --- rolling bass (off-beat 16ths), filtered saw
    bass=np.zeros(L)
    for B in range(bars):
        root=key-24+prog[(B//2)%4]
        for q in range(16):
            if q%4==0:continue
            tb=B*4*b+q*s16;d=int(s16*SR*.9);i=int(tb*SR)
            if i+d>=L:continue
            x=saw(hz(root+(12 if q in(7,15) and r.rand()<.4 else 0)),d);env=np.exp(-np.arange(d)/SR*14);bass[i:i+d]+=lp(x,240+900*env.mean(),2)*env*.5
    bass=lp(bass,700,4)
    # --- pad (detuned saws, slow filter), arp pluck with delay
    pad=np.zeros((L,2));arp=np.zeros(L)
    pat=[0,2,1,2,0,2,1,2,0,2,1,2,1,2,0,2] if r.rand()<.5 else [0,1,2,1,2,1,0,2,0,1,2,1,2,0,1,2]
    for B in range(bars):
        c=chord(prog[(B//2)%4]);i=int(B*4*b*SR);d=int(4*b*SR);d2=min(d,L-i)
        if d2<=0:break
        for k,m in enumerate(c):
            for ch,det in((0,-.08),(1,.09)):pad[i:i+d2,ch]+=saw(hz(m+det),d2,r.rand())[:d2]*.085
        for q in range(16):
            m=c[pat[q]]+12+(12 if q in(6,14) else 0);dd=int(.32*SR);j=i+int(q*s16*SR)
            if j+dd>=L:continue
            u=np.arange(dd)/SR;x=(saw(hz(m),dd)+.5*np.sin(2*np.pi*hz(m)*2*u))*np.exp(-u*10);arp[j:j+dd]+=lp(x,2000+1600*np.sin(B*.7)**2,2)*.3
    pad=np.stack([lp(pad[:,0],1300),lp(pad[:,1],1300)],1)
    dl=int(b*.75*SR);arpL=arp.copy();arpR=arp.copy();arpR[dl:]+=.45*arp[:-dl];arpL[2*dl:]+=.3*arp[:-2*dl]
    # --- reverb on pad and arp
    ir=r.randn(int(2.2*SR))*np.exp(-np.arange(int(2.2*SR))/SR*2.6);ir=lp(hp(ir,300),6000)*.012
    wet=np.stack([fftconvolve(arpL+pad[:,0],ir)[:L],fftconvolve(arpR+pad[:,1],ir[::-1].copy())[:L]],1)
    mus=np.stack([arpL,arpR],1)+pad+wet+bass[:,None]*.9
    # break: no drums, bass out, filter closes, then everything returns on the drop
    if brk:
        a,z=int(brk[0]*SR),int(brk[1]*SR)
        if 0<=a<z<=L:
            seg=mus[a:z].copy();bass_seg=bass[a:z,None]*.9;seg-=bass_seg
            g=np.linspace(0,1,z-a)[:,None]**2;dark=np.stack([lp(seg[:,0],600),lp(seg[:,1],600)],1);open_=np.stack([lp(seg[:,0],4000),lp(seg[:,1],4000)],1)
            mus[a:z]=(dark*(1-g)+open_*g)*1.25
    out+=mus*side[:,None]
    out=np.tanh(out*1.1)*.9
    return out[:n]
