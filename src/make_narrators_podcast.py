"""Designs podcast-style narrators for Bet It All and History Rerolled (run on the Mac), 4 takes each,
clones a test line from each take, and writes the candidates to voice/cast/_cand/. Pick with src/pick_narrator.py."""
import os,json,numpy as np,soundfile as sf,mlx.core as mx
from mlx_audio.tts.utils import load_model
V={'narrator_rb':("A relaxed, friendly American man in his early thirties hosting a popular storytelling podcast. Warm, natural mid-range voice, conversational and genuinely curious, like telling a friend a crazy true story over coffee. Easy rhythm, varied intonation, little smiles in the voice, not announcer-like, not deep, not raspy. Clear, close studio microphone.",
  "So here's a story that sounds made up. In nineteen eighty-five, he got fired from his own company. Twelve years later, that company was dying, and guess who they called."),
 'narrator_rr':("A warm, friendly American woman in her late twenties hosting a popular history podcast. Natural, conversational and playful, like chatting with a friend about a wild what-if. Relaxed rhythm, varied intonation, little laughs in the voice, not announcer-like. Clear, close studio microphone.",
  "Okay, so imagine this. One tiny choice goes the other way, one lucky break never happens. Let's reroll history and see what changes.")}
TEST="And that is how a company worth almost nothing became one of the biggest names on the planet, all because of one phone call."
os.makedirs('voice/cast/_cand',exist_ok=True)
d=load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit")
for k,(v,t) in V.items():
    for s in range(4):
        mx.random.seed(300+s);a=np.concatenate([np.array(r.audio) for r in d.generate(text=t,lang_code="english",instruct=v)]).astype(np.float32);nz=np.where(np.abs(a)>.01)[0];a=a[max(0,nz[0]-1200):nz[-1]+3000]
        sf.write(f'voice/cast/_cand/{k}_{s}.wav',a*(.1/np.sqrt((a**2).mean())),d.sample_rate);print(k,s,flush=True)
del d;b=load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-Base-8bit")
for k,(v,t) in V.items():
    for s in range(4):
        mx.random.seed(11);a=np.concatenate([np.array(r.audio) for r in b.generate(text=TEST,lang_code='english',ref_audio=f'voice/cast/_cand/{k}_{s}.wav',ref_text=t)]).astype(np.float32)
        sf.write(f'voice/cast/_cand/{k}_{s}_test.wav',a,b.sample_rate)
json.dump({k:dict(voice=v,text=t) for k,(v,t) in V.items()}|{'_test':TEST},open('voice/cast/_cand/spec.json','w'),indent=1)
