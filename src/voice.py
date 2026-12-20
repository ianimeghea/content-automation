import json,re,difflib,sys,numpy as np,soundfile as sf
from faster_whisper import WhisperModel
import os
S=json.load(open('src/scripts.json'))
for n in sys.argv[1:]:
    if os.path.exists(f'episodes/{n}.json'): S[n]=json.load(open(f'episodes/{n}.json'))
k=None;WM={}
def W(lang):
    if lang not in WM: WM[lang]=WhisperModel('base.en' if lang=='en' else 'small',compute_type='int8')
    return WM[lang]
norm=lambda w:re.sub(r"[\W_]","",w.lower())
for name in (sys.argv[1:] or S):
    c=S[name];lang=c.get('lang','en');t=0.12;buf=[np.zeros(int(.12*24000),np.float32)];cues={};words=[]
    spk={}
    for id,text,gap,*o in c['lines']:
        vo=o[0] if o else c.get('voice','narrator');spk[id]=vo
        toks=[]
        for m in re.finditer(r"\{([^|]+)\|([^}]+)\}([.,?!]*)|(\S+)",text):
            toks.append((m[1].split(),m[2]+m[3]) if m[1] else ([m[4]],m[4]))
        plain=re.sub(r"\{([^|]+)\|[^}]+\}",r"\1",text)
        q=f'voice/lines/{name}_{id}.wav'
        if os.path.exists(q): a,sr=sf.read(q)
        else:
            if k is None:
                from kokoro_onnx import Kokoro
                k=Kokoro("voice/kokoro.onnx","voice/voices.bin")
            a,sr=k.create(plain,voice=vo,speed=o[1] if len(o)>1 else c['speed'],lang='en-gb' if vo[0]=='b' else 'en-us')
        nz=np.where(np.abs(a)>.01)[0];a=a[max(0,nz[0]-400):nz[-1]+1200].astype(np.float32);d=len(a)/sr
        sf.write('voice/_s.wav',a,sr)
        ws=[w for s in W(lang).transcribe('voice/_s.wav',word_timestamps=True,language=lang)[0] for w in s.words]
        print(name,id,round(t,2),round(d,2),'|',''.join(w.word for w in ws))
        spoken=[norm(x) for tk in toks for x in tk[0]];heard=[norm(w.word) for w in ws]
        L=[len(x)+1.5 for x in spoken];cum=np.concatenate([[0],np.cumsum(L)])/sum(L)
        ax=[0.];ay=[0.]
        for b in difflib.SequenceMatcher(None,spoken,heard,autojunk=False).get_matching_blocks():
            for j in range(b.size):
                x=cum[b.a+j];y=ws[b.b+j].start
                if x>ax[-1] and y>ay[-1]: ax.append(x);ay.append(y)
        if d>ay[-1]: ax.append(1.);ay.append(d)
        i=0
        for sp,disp in toks:
            words.append(dict(w=disp,t=round(t+float(np.interp(cum[i],ax,ay)),3),line=id));i+=len(sp)
        cues[id]=[round(t,3),round(t+d,3)]
        g=np.zeros(int(gap*sr),np.float32);buf+=[a,g];t+=d+len(g)/sr
    full=np.concatenate(buf);sf.write(f'voice/{name}.wav',full,24000)
    amp=[round(float(np.sqrt(np.mean(full[i:i+800]**2))),4) for i in range(0,len(full)-400,400)]
    json.dump(dict(dur=round(t,3),cues=cues,words=words,amp=amp,spk=spk,main=c.get('voice','narrator'),music=c.get('music')),open(f'voice/{name}.json','w'))
    print('==',name,round(t,2))
