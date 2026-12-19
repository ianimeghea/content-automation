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
vid,st=yt.upload(f'out/episode-{ep}.mp4',f'episodes/{ep}.meta.json',at)
os.makedirs('published',exist_ok=True);json.dump(dict(id=vid,title=title,channel=os.environ['CH'],publish_at=at),open(done,'w'),ensure_ascii=False,indent=1)
