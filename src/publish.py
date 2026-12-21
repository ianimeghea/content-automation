"""python src/publish.py <ep>: uploads out/episode-<ep>.mp4 once, to the channel named in episodes/<ep>.json ("channel", default hgw).
publish/<ep>.json may hold {"publish_at": "<UTC>"}; if that time has passed, the channel's next free slot is used instead."""
import sys,json,os,datetime as dt
ep=sys.argv[1];done=f'published/{ep}.json'
if os.path.exists(done): sys.exit(print(ep,'already published') or 0)
os.environ['CH']=json.load(open(f'episodes/{ep}.json')).get('channel','hgw')
sys.path.insert(0,os.path.dirname(__file__));import yt,slot
at=json.load(open(f'publish/{ep}.json')).get('publish_at');now=dt.datetime.now(dt.timezone.utc)
if not at or dt.datetime.fromisoformat(at.replace('Z','+00:00'))<now+dt.timedelta(minutes=10): at=slot.next_slot(os.environ['CH'],skip=ep)
if dt.datetime.fromisoformat(at.replace('Z','+00:00'))>now+dt.timedelta(days=21): sys.exit('publish_at is more than 3 weeks away')
title=json.load(open(f'episodes/{ep}.meta.json'))['title']
y,ch=yt.client();up=y.channels().list(part='contentDetails',id=ch['id']).execute()['items'][0]['contentDetails']['relatedPlaylists']['uploads']
try: old=[i['snippet']['title'] for i in y.playlistItems().list(part='snippet',playlistId=up,maxResults=50).execute().get('items',[])]
except Exception: old=[]
if title in old: sys.exit('A video with this title is already on the channel')
meta=f'episodes/{ep}.meta.json';cf=f'img/{ep}/credits.json'
if os.path.exists(cf):  # photo episodes: credit every photo, as their licenses require
    m=json.load(open(meta));seen=set();L=[]
    for c in json.load(open(cf)):
        if c['file'] in seen: continue
        seen.add(c['file']);L.append(f"{c['file'][5:]} by {c['author']}, {c['license']}, via Wikimedia Commons: {c['page']}")
    m['description']=(m['description'].rstrip()+'\n\nPhotos (colour-graded and cropped):\n'+'\n'.join(L))[:4900];meta=f'out/{ep}.meta.json';json.dump(m,open(meta,'w'),ensure_ascii=False)
vid,st=yt.upload(f'out/episode-{ep}.mp4',meta,at)
os.makedirs('published',exist_ok=True);json.dump(dict(id=vid,title=title,channel=os.environ['CH'],publish_at=at),open(done,'w'),ensure_ascii=False,indent=1)
