"""Linux/CPU version of qwen_lines.py (same Qwen3-TTS models through PyTorch). Writes voice/lines/<ep>_<id>.wav."""
import sys,json,re,gc,time,subprocess,os,numpy as np,soundfile as sf,torch
from qwen_tts import Qwen3TTSModel
ep=sys.argv[1];c=json.load(open(f'episodes/{ep}.json'));only=sys.argv[2].split(',') if len(sys.argv)>2 else None
REF="In the year eight ninety seven, the pope put a dead man on trial. The defendant? A former pope, dead for about nine months. Then... it got worse."
plain=lambda t:re.sub(r"\{([^|]+)\|[^}]+\}",r"\1",t);os.makedirs('voice/lines',exist_ok=True)
def run(gen,id,text,tempo):
    best=None
    for s in range(3):
        torch.manual_seed(11+s);t0=time.time();w,sr=gen(text);a=np.asarray(w[0],np.float32)
        nz=np.where(np.abs(a)>.01)[0]
        if not len(nz): continue
        a=a[max(0,nz[0]-500):nz[-1]+1500];d=len(a)/sr;r=len(text)/d;sc=abs(r-15);print(id,'take',s,round(d,2),'s audio in',round(time.time()-t0,1),'s',flush=True)
        if best is None or sc<best[0]: best=(sc,a,sr)
        if 10<=r<=19: break   # natural speaking rate: no need for another take
    _,a,sr=best;a=a*(.1/np.sqrt((a**2).mean()));sf.write('voice/_q.wav',a,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','voice/_q.wav','-af',f'atempo={tempo}','-ar','24000',f'voice/lines/{ep}_{id}.wav'],check=True)
L=[l for l in c['lines'] if not only or l[0] in only];cast=c.get('cast',{});load=lambda n:Qwen3TTSModel.from_pretrained(n,device_map='cpu',dtype=torch.bfloat16)
ch=[l for l in L if len(l)>3];na=[l for l in L if len(l)<=3]
if ch:
    m=load('Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign')
    for id,t,g,who,*_ in ch: run(lambda x:m.generate_voice_design(text=x,language='English',instruct=cast[who]['voice']),id,plain(t),cast[who].get('tempo',1))
    del m;gc.collect()
if na:
    m=load('Qwen/Qwen3-TTS-12Hz-1.7B-Base')
    p=m.create_voice_clone_prompt(ref_audio='voice/cast/narrator.wav',ref_text=REF)
    for id,t,g in na: run(lambda x:m.generate_voice_clone(text=x,language='English',voice_clone_prompt=p),id,plain(t),c.get('tempo',1.12))
