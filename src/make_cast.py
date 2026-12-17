"""Designs the reusable character voices in voice/cast (run on the Mac). Original voices, described in words, not copies of real people."""
import json,gc,re,numpy as np,soundfile as sf,mlx.core as mx,os
from mlx_audio.tts.utils import load_model
C=dict(
rage=("A furious, booming, theatrical middle-aged man with a deep voice, shouting in rage in outrage, unhinged.","How dare you! In my own house! Get out, all of you, before I throw you out myself!"),
nervous=("A terrified, nervous young man with a higher shaky voice, stammering and hesitating, clearly making it up on the spot, awkward comic timing.","Um... well, you see... it was, uh, like that when I got here? I swear."),
smug=("A cheerful, overconfident young man, posh British accent, smug and breezy, naive optimism, comedic timing.","Relax, everyone. I've thought of everything. Honestly, what could possibly go wrong?"),
pompous=("A pompous old man with a gravelly posh British voice, offended and petty, theatrical.","This is an outrage! Do you have any idea who I am? I have never been so insulted."),
gruff=("A gruff middle-aged man, quiet and worried, hesitant, slowly realising something is wrong, comic timing.","Hang on. Is it supposed to be making that noise? I don't think it's supposed to do that."),
officer=("A supremely confident old-fashioned army officer, clipped, smug and relaxed, middle-aged man, British accent.","Nothing to worry about, men. We'll be finished by teatime. Carry on."),
politician=("A pompous middle-aged politician, sceptical and slow at first, then suddenly delighted and enthusiastic, comic timing.","Absolutely not. Out of the question. Wait, how much money? Wonderful! Let's do it!"),
doctor=("A wildly overconfident eccentric old doctor announcing a ridiculous idea with total triumph and joy.","Yes! I have it! The perfect cure! It has never worked before, but I feel good about this one!"),
deadpan=("A bored, deadpan young man, flat and dry, unimpressed, British accent, comic timing.","Right. So we're all just going to die, then. Lovely. Great plan."),
queen=("A haughty, imperious middle-aged woman, elegant British accent, icy and sarcastic, powerful.","You may leave now. No, not through the door. Through the window, if you would."),
lady=("A quick-witted, exasperated young woman, warm British accent, fed up with the fools around her, comic timing.","I told you. I told all of you. Did anyone listen to me? No. And now it's on fire."),
granny=("A tiny, cackling, mischievous old woman, creaky voice, delighted by chaos.","Oh, I wouldn't drink that if I were you, dear. Well. Too late now, isn't it?"),
eager=("An eager, proud, people-pleasing courtier, excited to show off, light French accent, middle-aged man.","Your Majesty! Come, come and see! I made it myself! Is it not magnificent?"),
panic=("A high-strung man in total panic, shouting in terror, undignified and comic.","Run! Run! It's right behind me! Why is nobody helping me?!"),
)
m=load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit")
for k,(v,t) in C.items():
    best=None
    for s in range(2):
        mx.random.seed(21+s);a=np.concatenate([np.array(r.audio) for r in m.generate(text=t,lang_code="english",instruct=v)]).astype(np.float32);nz=np.where(np.abs(a)>.01)[0];a=a[max(0,nz[0]-1200):nz[-1]+3000];sc=abs(len(t)/(len(a)/m.sample_rate)-14)
        if best is None or sc<best[0]: best=(sc,a)
    sf.write(f'voice/cast/{k}.wav',best[1]*(.1/np.sqrt((best[1]**2).mean())),m.sample_rate);print(k,round(len(best[1])/m.sample_rate,1),flush=True)
json.dump({k:dict(voice=v,text=t) for k,(v,t) in C.items()},open('voice/cast/cast.json','w'),indent=1)
