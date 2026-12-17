"""Render every line of episodes/<name>.json with Qwen3-TTS. Narrator = clone of our own designed voice; characters are designed per line."""
import sys,json,re,time,gc,subprocess,numpy as np,soundfile as sf,mlx.core as mx
from mlx_audio.tts.utils import load_model
ep=sys.argv[1];c=json.load(open(f'episodes/{ep}.json'));REF="In the year eight ninety seven, the pope put a dead man on trial. The defendant? A former pope, dead for about nine months. Then... it got worse."
plain=lambda t:re.sub(r"\{([^|]+)\|[^}]+\}",r"\1",t)
def run(m,id,text,tempo,**k):
    # best of 3 takes: discard runaway or clipped ones by words-per-second
    best=None
    for s in range(3):
        mx.random.seed(11+s);a=np.concatenate([np.array(r.audio) for r in m.generate(text=text,lang_code="english",**k)]).astype(np.float32)
        nz=np.where(np.abs(a)>.01)[0];a=a[max(0,nz[0]-500):nz[-1]+1500];d=len(a)/m.sample_rate;sc=abs(len(text)/d-15)
        if best is None or sc<best[0]: best=(sc,a,d)
    a=best[1]*(.1/np.sqrt((best[1]**2).mean()));sf.write('voice/_q.wav',a,m.sample_rate)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','voice/_q.wav','-af',f'atempo={tempo}','-ar','24000',f'voice/lines/{ep}_{id}.wav'],check=True);print(id,round(best[2]/tempo,2),flush=True)
L=c['lines'];cast=c.get('cast',{})
m=load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit")
for id,t,g,*o in L:
    if o: run(m,id,plain(t),cast[o[0]].get('tempo',1),instruct=cast[o[0]]['voice'])
del m;gc.collect();mx.clear_cache()
m=load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-Base-8bit")
for id,t,g,*o in L:
    if not o: run(m,id,plain(t),c.get('tempo',1.12),ref_audio='voice/cast/narrator.wav',ref_text=REF)
