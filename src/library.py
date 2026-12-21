"""Licensed music for photo episodes: tracks from the YouTube Audio Library ("attribution not required"), kept in a private repo
checked out at music/ (or $MUSIC_DIR), never in this public repo. library(n, cfg, cue, ep) -> stereo 48 kHz array, or None if no tracks.
cfg: "track" (part of a file name, optional; otherwise episodes rotate through the tracks), "break" [line, line] = the music goes
muffled and quieter between those two lines and opens back up on the second one."""
import os,glob,json,subprocess,numpy as np
from scipy.signal import butter,sosfilt
SR=48000
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x,axis=0)
def pick(cfg,ep):
    T=sorted(glob.glob(os.environ.get('MUSIC_DIR','music')+'/*.mp3'))
    if not T: return None
    if cfg.get('track'):
        m=[t for t in T if cfg['track'].lower() in os.path.basename(t).lower()]
        if m: return m[0]
    # rotate: this episode's place among the channel's photo episodes, in name order
    eps=sorted(os.path.basename(f)[:-5] for f in glob.glob('episodes/*.json') if not f.endswith('.meta.json') and json.load(open(f)).get('music',{}).get('style')=='library')
    return T[(eps.index(ep) if ep in eps else 0)%len(T)]
def library(n,cfg,cue,ep):
    f=pick(cfg,ep)
    if not f: return None
    print('music:',os.path.basename(f),flush=True)
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
    # start where the track is in full swing (skip intros), avoiding its own silent breaks where possible
    lo=lp(a.mean(1),150);e=np.array([np.sqrt((lo[i:i+SR]**2).mean()) for i in range(0,len(lo)-SR,SR)]);med=np.median(e);need=int(np.ceil(n/SR))
    best=None
    for s in range(0,max(1,len(e)-need)):
        w=e[s:s+need];sc=(w<.35*med).sum()*10+(e[s]<.7*med)*5+s*.01
        if best is None or sc<best[0]: best=(sc,s)
    s=best[1]*SR;seg=a[s:s+n]
    if len(seg)<n: seg=np.concatenate([seg,np.tile(a,(int(np.ceil(n/len(a)))+1,1))])[:n]
    seg=seg/(np.sqrt((seg**2).mean())+1e-9)*.2
    g=np.ones((n,1));fi=int(.25*SR);g[:fi,0]=np.linspace(0,1,fi)
    if cfg.get('break'):
        a0,a1=int(cue(cfg['break'][0])*SR),int(cue(cfg['break'][1])*SR)
        if 0<=a0<a1<=n:
            dark=lp(seg,500)*1.4;mix=np.zeros((n,1));r=int(.35*SR)
            mix[a0:a1,0]=1;mix[a0:a0+r,0]=np.linspace(0,1,min(r,a1-a0));sw=min(int(1.2*SR),a1-a0);mix[a1-sw:a1,0]=np.linspace(1,.3,sw)**2
            seg=seg*(1-mix)+dark*mix;g[a0:a1]*=.75
    return seg*g
