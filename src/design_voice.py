import sys,time,numpy as np,soundfile as sf
from mlx_audio.tts.utils import load_model
m=load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit")
T="In the year eight ninety seven, the pope put a dead man on trial. The defendant? A former pope, dead for about nine months. Then... it got worse."
V={"narrator_dry":"A charismatic British man in his forties with a warm, rich, deep voice. Dry wit and deadpan comic timing, like a storyteller who cannot believe how absurd this true story is. Lively, confident, quick pace, very natural and human, clear studio recording.",
"narrator_dark":"An American man in his thirties with a deep, gravelly, cinematic voice. Suspenseful true-crime storyteller, intimate and gripping, with sly amusement underneath. Energetic quick pace, natural and human, clear studio recording.",
"narrator_fun":"A young energetic American man with a bright, expressive voice, like a popular YouTube storyteller sharing unbelievable gossip with a friend. Big dynamic intonation, playful, fast, natural and human, clear studio recording."}
for n,i in V.items():
    t=time.time();a=np.concatenate([np.array(r.audio) for r in m.generate(text=T,instruct=i,lang_code="english")]);sf.write(f"voice/design_{n}.wav",a,m.sample_rate);print(n,round(len(a)/m.sample_rate,1),'s audio in',round(time.time()-t,1),flush=True)
