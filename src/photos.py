"""Fetches the real photos for a photo episode from Wikimedia Commons: python src/photos.py <ep>
Each shot in episodes/<ep>.json has "img": "File:Name.jpg" (exact Commons file) or "q": "search words".
Only freely licensed files are accepted (public domain, CC0, CC BY, CC BY-SA). Writes img/<ep>/<n>.jpg
(max 1600 px), a face-based focus point and img/<ep>/credits.json, which publish.py adds to the description."""
import sys,json,os,re,io,html,time,urllib.request,urllib.parse,urllib.error
from PIL import Image,ImageOps
ep=sys.argv[1];E=json.load(open(f'episodes/{ep}.json'));D=f'img/{ep}';os.makedirs(D,exist_ok=True)
UA={'User-Agent':'content-automation-bot/1.0 (open-source Shorts renderer)'}
OK=re.compile(r'^(public domain|pd\b|pd-|cc0|cc[ -]by(-sa)?[ -]?\d|cc[ -]by(-sa)?$|no restrictions)',re.I)
def api(**p):
    p.update(format='json',formatversion=2);u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p)
    for k in range(8):
        time.sleep(1)
        try: r=json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60))
        except urllib.error.HTTPError as e:
            if e.code not in(429,503): raise
            r={'error':{'info':f'HTTP {e.code}'}}
        if 'error' not in r: return r
        print('commons busy, retrying',flush=True);time.sleep(6*(k+1))
    sys.exit('Commons API error: '+r['error'].get('info',''))
def info(titles):
    r=api(action='query',titles='|'.join(titles),prop='imageinfo',iiprop='url|size|extmetadata|mime',iiurlwidth=1600)
    return {p['title']:p['imageinfo'][0] for p in r['query'].get('pages',[]) if p.get('imageinfo')}
plain=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',s or ''))).strip()
def usable(t,i):
    m=i.get('extmetadata',{});lic=plain(m.get('LicenseShortName',{}).get('value'))
    if i.get('mime') not in('image/jpeg','image/png','image/webp','image/tiff'): return 'not a photo'
    if not OK.match(lic): return f'license "{lic}" not allowed'
    if min(i['width'],i['height'])<600: return 'too small'
def face(im):
    try:
        import cv2,numpy as np
        g=cv2.cvtColor(np.array(im.convert('RGB')),cv2.COLOR_RGB2GRAY);c=cv2.CascadeClassifier(cv2.data.haarcascades+'haarcascade_frontalface_default.xml')
        f=c.detectMultiScale(g,1.1,6,minSize=(max(40,g.shape[1]//25),)*2)
        if len(f): x,y,w,h=max(f,key=lambda r:r[2]*r[3]);return [round(float((x+w/2)/g.shape[1]),3),round(float((y+h/2)/g.shape[0]),3),round(float(h/g.shape[0]),3)]
    except ImportError: pass
credits=[];bad=[];C=f'{D}/credits.json'
old={c['n']:c for c in json.load(open(C))} if os.path.exists(C) else {}
for n,s in enumerate(E['shots']):
    f=f'{D}/{n}.jpg';o=old.get(n)
    if o and os.path.exists(f) and o.get('src')==(s.get('img') or s.get('q')): credits.append(o);continue
    if os.path.exists(f): os.remove(f)
    if s.get('img'): cands=[s['img'] if s['img'].startswith('File:') else 'File:'+s['img']]
    elif s.get('q'): cands=[p['title'] for p in api(action='query',list='search',srnamespace=6,srlimit=12,srsearch=s['q']+' filetype:bitmap')['query']['search']]
    else: continue
    I=info(cands) if cands else {};pick=None;why=[]
    for t in cands:
        i=I.get(t) or I.get(t.replace('_',' '))
        if not i: why.append(f'{t}: not found');continue
        w=usable(t,i)
        if w: why.append(f'{t}: {w}');continue
        pick=(t,i);break
    if not pick: bad.append(f'shot {n} ({s.get("img") or s.get("q")}): '+'; '.join(why[:3]));continue
    t,i=pick;m=i['extmetadata']
    if not os.path.exists(f):
        b=urllib.request.urlopen(urllib.request.Request(i.get('thumburl') or i['url'],headers=UA),timeout=120).read()
        im=ImageOps.exif_transpose(Image.open(io.BytesIO(b)))
        if im.mode in('RGBA','LA','P'): im=im.convert('RGBA');w=Image.new('RGB',im.size,'white');w.paste(im,mask=im.split()[3]);im=w
        im=im.convert('RGB');im.thumbnail((1600,1600));im.save(f,quality=86)
    meta=dict(n=n,src=s.get('img') or s.get('q'),file=t,page=i['descriptionurl'],author=re.sub(r'^(File:[^:]+:\s*)?(Photo:\s*)?','',plain(m.get('Artist',{}).get('value')))[:120] or 'unknown',license=plain(m.get('LicenseShortName',{}).get('value')),face=face(Image.open(f)))
    credits.append(meta);print(n,t,'|',meta['license'],'|',meta['author'],'| face',meta['face'],flush=True)
    json.dump(credits,open(C,'w'),ensure_ascii=False,indent=1)
json.dump(credits,open(C,'w'),ensure_ascii=False,indent=1)
if bad: sys.exit('NO USABLE PHOTO for:\n'+'\n'.join(bad))
