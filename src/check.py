"""Gate before publishing: python src/check.py <ep>. Fails if the finished video is broken, badly mixed or its words can't be understood."""
import sys,json,re,subprocess,difflib
from faster_whisper import WhisperModel
ep=sys.argv[1];f=f'out/episode-{ep}.mp4';bad=[]
sh=lambda *a:subprocess.run(a,capture_output=True,text=True)
st=json.loads(sh('ffprobe','-v','error','-show_streams','-of','json',f).stdout)['streams'];v=[s for s in st if s['codec_type']=='video'][0];a=[s for s in st if s['codec_type']=='audio'][0]
want=json.load(open(f'voice/{ep}.json'))['dur'];dv=float(v['duration']);da=float(a['duration'])
if (v['width'],v['height'])!=(1080,1920): bad.append('size')
if not 28<=dv<=75: bad.append(f'length {dv}')
if abs(dv-want)>.5 or abs(da-dv)>.3: bad.append(f'audio/video length {dv} {da} {want}')
e=sh('ffmpeg','-hide_banner','-i',f,'-af','ebur128=peak=true','-f','null','-').stderr;I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',e)[-1]);P=float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS',e)[-1])
if not -15.5<=I<=-12.5 or P>-.5: bad.append(f'loudness {I} peak {P}')
b=sh('ffmpeg','-hide_banner','-i',f,'-vf','blackdetect=d=0.4:pix_th=0.06','-an','-f','null','-').stderr
if 'black_start' in b: bad.append('black frames')
n=lambda t:re.findall(r"[^\W\d_]+",t.lower().replace("'",''))
E=json.load(open(f'episodes/{ep}.json'));lang=E.get('lang','en')
script=n(' '.join(re.sub(r"\{([^|]+)\|[^}]+\}",'',l[1]) for l in E['lines']))
heard=n(' '.join(s.text for s in WhisperModel('base.en' if lang=='en' else 'small',compute_type='int8').transcribe(f,language=lang)[0]))
hit=sum(m.size for m in difflib.SequenceMatcher(None,script,heard,autojunk=False).get_matching_blocks())/len(script)
print(f'{ep}: {dv:.1f}s, {I} LUFS, peak {P}, words understood {hit:.0%}')
if hit<.85: bad.append('words hard to understand. Heard: '+' '.join(heard))
if bad: sys.exit('CHECK FAILED: '+'; '.join(bad))
print('CHECK PASSED')
