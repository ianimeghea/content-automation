"""Picks the best candidate per narrator from voice/cast/_cand/: the cloned test line must be understood
(Whisper word accuracy) and among those the most expressive (pitch spread) wins. Installs it in voice/cast/."""
import json,re,difflib,shutil,numpy as np,soundfile as sf
from faster_whisper import WhisperModel
C='voice/cast/_cand/';S=json.load(open(C+'spec.json'));T=S.pop('_test');w=WhisperModel('base.en',compute_type='int8')
n=lambda s:[re.sub(r'\W','',x.lower()) for x in s.split()]
def f0(a,sr):
    p=[];fr=int(.04*sr)
    for i in range(0,len(a)-fr,fr//2):
        x=a[i:i+fr];x=x-x.mean()
        if np.sqrt((x**2).mean())<.02:continue
        c=np.correlate(x,x,'full')[fr-1:];lo,hi=int(sr/400),int(sr/70);j=lo+np.argmax(c[lo:hi])
        if c[j]>.5*c[0]:p.append(12*np.log2(sr/j))
    return np.std(p) if len(p)>10 else 0
cast=json.load(open('voice/cast/cast.json'))
for k,s in S.items():
    r=[]
    for i in range(4):
        h=' '.join(x.text for x in w.transcribe(f'{C}{k}_{i}_test.wav')[0]);acc=difflib.SequenceMatcher(None,n(T),n(h)).ratio()
        a,sr=sf.read(f'{C}{k}_{i}.wav');r.append((acc>=.9,f0(a,sr),acc,i))
        print(k,i,round(acc,2),round(r[-1][1],2))
    b=max(r);print('pick',k,b[3]);shutil.copy(f'{C}{k}_{b[3]}.wav',f'voice/cast/{k}.wav');cast[k]=s
json.dump(cast,open('voice/cast/cast.json','w'),ensure_ascii=False,indent=1)
