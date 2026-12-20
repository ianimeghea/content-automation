"""Designs the Spanish cast for the dub channel (run on the Mac): original voices described in words, neutral Latin American Spanish.
Writes voice/cast/es/<k>.wav and voice/cast/es/cast.json (ref texts)."""
import json,re,numpy as np,soundfile as sf,mlx.core as mx
from mlx_audio.tts.utils import load_model
C=json.load(open('voice/cast/cast.json'))
ES="Speaks Spanish with a neutral Latin American accent, natural native Spanish speaker."
NAR="A charismatic man in his forties with a warm, rich, deep voice, native Latin American Spanish speaker. Dry wit and deadpan comic timing, like a storyteller who cannot believe how absurd this true story is. Lively, confident, quick pace, very natural and human, clear studio recording."
T={"narrator":"En el año ochocientos noventa y siete, el papa llevó a juicio a un hombre muerto. ¿El acusado? Un antiguo papa, muerto desde hacía nueve meses. Y luego... todo empeoró.",
"rage":"¡Cómo se atreven! ¡En mi propia casa! ¡Fuera de aquí, todos, antes de que los eche yo mismo!",
"nervous":"Eh... bueno, verá... ya estaba así cuando llegué. ¿Sí? Se lo juro.",
"smug":"Tranquilos, todos. Lo tengo todo pensado. En serio, ¿qué podría salir mal?",
"pompous":"¡Esto es un ultraje! ¿Tiene usted idea de quién soy yo? Jamás me habían insultado así.",
"gruff":"Un momento. ¿Se supone que tiene que hacer ese ruido? No creo que deba hacer eso.",
"officer":"Nada de qué preocuparse, muchachos. Terminamos antes de la merienda. Sigan.",
"politician":"Mmm... no sé, no sé... ¡Un momento! ¡Pero si es una idea brillante! ¡Aprobado!",
"doctor":"¡Señores, lo he descubierto! ¡La cura para todo! ¡Y es absolutamente ridícula!",
"deadpan":"Ah. Qué sorpresa. Otra vez lo mismo. Fascinante.",
"queen":"¿Y esto es lo mejor que pueden ofrecerme? Qué decepción tan predecible.",
"lady":"¿En serio? ¿Soy la única persona con cerebro en este palacio?",
"granny":"¡Je, je, je! ¡Ay, qué desastre tan maravilloso! ¡Otra vez, otra vez!",
"eager":"¡Majestad, mire, mire! ¡Lo hice yo solito! ¿Verdad que es precioso?",
"panic":"¡Ay no, ay no, ay no! ¡Corran! ¡Que alguien haga algo, por favor!"}
def desc(k):
    if k=='narrator': return NAR
    d=re.sub(r",?\s*(light |warm |elegant |posh )?(British|French|American) accent","",C[k]['voice']).replace("posh British voice","posh voice").replace("American ","")
    return d.rstrip('.')+'. '+ES
m=load_model("mlx-community/Qwen3-TTS-12Hz-1.7B-VoiceDesign-8bit");out={}
for k,t in T.items():
    best=None
    for s in range(3):
        mx.random.seed(70+s);a=np.concatenate([np.array(r.audio) for r in m.generate(text=t,lang_code="spanish",instruct=desc(k))]).astype(np.float32);nz=np.where(np.abs(a)>.01)[0];a=a[max(0,nz[0]-1200):nz[-1]+3000]
        d=len(a)/m.sample_rate;r=len(t)/d;sc=abs(r-15)
        if best is None or sc<best[0]: best=(sc,a,d)
    sf.write(f'voice/cast/es/{k}.wav',best[1]*(.1/np.sqrt((best[1]**2).mean())),m.sample_rate);out[k]=dict(voice=desc(k),text=t);print(k,round(best[2],1),flush=True)
json.dump(out,open('voice/cast/es/cast.json','w'),ensure_ascii=False,indent=1)
