"""Designs the Bet It All narrator (run on the Mac): an original voice described in words."""
import numpy as np,soundfile as sf,mlx.core as mx
from mlx_audio.tts.utils import load_model
V="A confident American man in his thirties with a deep, smooth, slightly raspy voice. Gripping documentary storyteller narrating a true business story, intense and punchy, building tension, fast pace, short dramatic pauses, very natural and human, clear studio recording."
T="In nineteen eighty-five, he was fired from his own company. Twelve years later, that company was dying. And they needed him back."
m=load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit")
for s in range(4):
    mx.random.seed(70+s);a=np.concatenate([np.array(r.audio) for r in m.generate(text=T,lang_code="english",instruct=V)]).astype(np.float32);nz=np.where(np.abs(a)>.01)[0];a=a[max(0,nz[0]-1200):nz[-1]+3000]
    sf.write(f'voice/cast/_rb{s}.wav',a*(.1/np.sqrt((a**2).mean())),m.sample_rate);print(s,round(len(a)/m.sample_rate,2),round(len(T)/(len(a)/m.sample_rate),1),flush=True)
