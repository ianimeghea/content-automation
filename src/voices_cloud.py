"""Cloud voices: clones our own designed voices (voice/cast) with Qwen3-TTS 0.6B on CPU. python src/voices_cloud.py <ep> -> voice/lines/<ep>_<id>.wav"""
import sys,json,re,time,subprocess,os,numpy as np,soundfile as sf,torch
from qwen_tts import Qwen3TTSModel
ep=sys.argv[1];c=json.load(open(f'episodes/{ep}.json'));LANG={'es':'Spanish'}.get(c.get('lang'),'English');CD='voice/cast/'+(c['lang']+'/' if c.get('lang') else '')
CAST=json.load(open(CD+'cast.json'));cast=c.get('cast',{})
CH=json.load(open('channels.json'))[c.get('channel','hgw')];NAR=CH['narrator']
CAST.setdefault('narrator',dict(text="In the year eight ninety seven, the pope put a dead man on trial. The defendant? A former pope, dead for about nine months. Then... it got worse."))
plain=lambda t:re.sub(r"\{([^|]+)\|[^}]+\}",r"\1",t);os.makedirs('voice/lines',exist_ok=True)
m=Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-0.6B-Base',device_map='cpu',dtype=torch.float32);P={}
def prompt(k):
    if k not in CAST: sys.exit(f'unknown voice "{k}". Use one of: '+', '.join(CAST))
    if k not in P: P[k]=m.create_voice_clone_prompt(ref_audio=f'{CD}{k}.wav',ref_text=CAST[k]['text'])
    return P[k]
for id,t,g,*o in c['lines']:
    who=cast[o[0]]['ref'] if o else NAR;tempo=cast[o[0]].get('tempo',1.05) if o else c.get('tempo',CH.get('tempo',1.14));x=plain(t);best=None;p=prompt(who)
    for s in range(3):
        torch.manual_seed(11+s);t0=time.time();w,sr=m.generate_voice_clone(text=x,language=LANG,voice_clone_prompt=p,max_new_tokens=int(40+len(x)*1.6));a=np.asarray(w[0],np.float32);nz=np.where(np.abs(a)>.01)[0]
        if not len(nz): continue
        a=a[max(0,nz[0]-500):nz[-1]+1500];d=len(a)/sr;r=len(x)/d;sc=abs(r-15);print(id,who,'take',s,round(d,2),'s in',round(time.time()-t0),'s',flush=True)
        if best is None or sc<best[0]: best=(sc,a,sr)
        if 9.5<=r<=20: break
    _,a,sr=best;sf.write('voice/_q.wav',a*(.1/np.sqrt((a**2).mean())),sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','voice/_q.wav','-af',f'atempo={tempo}','-ar','24000',f'voice/lines/{ep}_{id}.wav'],check=True)
