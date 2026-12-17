import time,torch,sys,subprocess,soundfile as sf
from qwen_tts import Qwen3TTSModel
print(subprocess.run("lscpu | grep -E 'Model name|amx|avx512_bf16' | cut -c1-90; free -g | head -2",shell=True,capture_output=True,text=True).stdout)
REF="In the year eight ninety seven, the pope put a dead man on trial. The defendant? A former pope, dead for about nine months. Then... it got worse."
for size in ['0.6B','1.7B']:
    t=time.time();m=Qwen3TTSModel.from_pretrained(f'Qwen/Qwen3-TTS-12Hz-{size}-Base',device_map='cpu',dtype=torch.float32);print(size,'load',round(time.time()-t),flush=True)
    p=m.create_voice_clone_prompt(ref_audio='voice/cast/narrator.wav',ref_text=REF)
    for i,x in enumerate(["And the two men who started it?","The floor was old. The beams were rotten."]):
        torch.manual_seed(11);t=time.time();w,sr=m.generate_voice_clone(text=x,language='English',voice_clone_prompt=p,max_new_tokens=160);sf.write(f'vt_{size}_{i}.wav',w[0],sr);print(size,round(len(w[0])/sr,2),'s audio in',round(time.time()-t,1),flush=True)
    del m
