"""Designs the History Rerolled narrator (run on the Mac): an original voice described in words."""
import json,numpy as np,soundfile as sf,mlx.core as mx
from mlx_audio.tts.utils import load_model
V="A charismatic young American woman telling a wild story to friends, fast and playful, bright and expressive, dramatic pauses, slightly mischievous, clear diction."
T="What if history went the other way? One tiny choice, one lucky break. So let's reroll it, and watch everything change."
m=load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit")
for s in range(4):
    mx.random.seed(40+s);a=np.concatenate([np.array(r.audio) for r in m.generate(text=T,lang_code="english",instruct=V)]).astype(np.float32);nz=np.where(np.abs(a)>.01)[0];a=a[max(0,nz[0]-1200):nz[-1]+3000]
    sf.write(f'voice/cast/_rr{s}.wav',a*(.1/np.sqrt((a**2).mean())),m.sample_rate);print(s,round(len(a)/m.sample_rate,2),round(len(T)/(len(a)/m.sample_rate),1),flush=True)
