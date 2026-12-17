cd ~/shorts-lab/out
for f in [123]-*.mp4; do (echo "$f $(du -h $f|cut -f1)"; ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,nb_read_packets,duration -of csv=p=0 $f; ffmpeg -hide_banner -i $f -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):|rror") > $f.txt 2>&1 & done
ffmpeg -y -loglevel error -ss 10.9 -i 2-*.mp4 -vf "fps=1/1.6,scale=300:-1,tile=8x1" -frames:v 1 c2.png &
ffmpeg -y -loglevel error -ss 34.5 -i 1-*.mp4 -vf "fps=1,scale=300:-1,tile=7x1" -frames:v 1 c1.png &
ffmpeg -y -loglevel error -i 3-*.mp4 -vf "fps=1/5,scale=300:-1,tile=8x1" -frames:v 1 c3.png & wait
cat *.txt; rm *.txt; cd ..
.venv/bin/python - 2>/dev/null <<'P'
from faster_whisper import WhisperModel
import glob
m=WhisperModel('base.en',compute_type='int8')
for f in sorted(glob.glob('out/[123]-*.mp4')): print(f,' '.join(s.text for s in m.transcribe(f)[0]))
P
