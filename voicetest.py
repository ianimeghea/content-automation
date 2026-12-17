from kokoro_onnx import Kokoro; import soundfile as sf
k=Kokoro("voice/kokoro.onnx","voice/voices.bin")
for v in ["am_michael","am_fenrir","am_puck","af_heart"]:
    a,s=k.create("This bet makes money on average. So why did almost everyone go broke?",voice=v,speed=1.12); sf.write(f"voice/t_{v}.wav",a,s); print(v,len(a)/s)
