"""Local (Mac) voices for any episode: clones its narrator/cast with Qwen3-TTS 1.7B Base on MLX. python src/voice_local.py <ep>, then python src/voice.py <ep>"""
import sys,json,re,subprocess,numpy as np,soundfile as sf,mlx.core as mx,os
from mlx_audio.tts.utils import load_model
ep=sys.argv[1];c=json.load(open(f'episodes/{ep}.json'));lg=c.get('lang');CD='voice/cast/'+(lg+'/' if lg else '');CAST=json.load(open(CD+'cast.json'));cast=c.get('cast',{})
CH={} if lg else json.load(open('channels.json'))[c.get('channel','hgw')];NAR=CH.get('narrator','narrator')
plain=lambda t:re.sub(r"\{([^|]+)\|[^}]+\}",r"\1",t);os.makedirs('voice/lines',exist_ok=True)
m=load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-Base-8bit")
for id,t,g,*o in c['lines']:
    who=cast[o[0]]['ref'] if o else NAR;tempo=cast[o[0]].get('tempo',1.05) if o else c.get('tempo',CH.get('tempo',1.1));x=plain(t);best=None
    for s in range(3):
        mx.random.seed(11+s);a=np.concatenate([np.array(r.audio) for r in m.generate(text=x,lang_code={'es':'spanish'}.get(lg,'english'),ref_audio=CD+who+'.wav',ref_text=CAST[who]['text'])]).astype(np.float32)
        nz=np.where(np.abs(a)>.01)[0];a=a[max(0,nz[0]-500):nz[-1]+1500];d=len(a)/m.sample_rate;r=len(x)/d;sc=abs(r-15)
        if best is None or sc<best[0]: best=(sc,a)
        if 9.5<=r<=20: break
    a=best[1];sf.write('voice/_q.wav',a*(.1/np.sqrt((a**2).mean())),m.sample_rate)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','voice/_q.wav','-af',f'atempo={tempo}','-ar','24000',f'voice/lines/{ep}_{id}.wav'],check=True);print(id,who,round(len(a)/m.sample_rate/tempo,2),flush=True)
