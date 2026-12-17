"""python src/publish.py <ep>: uploads out/episode-<ep>.mp4 once. publish/<ep>.json may hold {"publish_at": "2026-12-20T12:00:00Z"}; a missing or past time means public now."""
import sys,json,os,datetime as dt
sys.path.insert(0,os.path.dirname(__file__));import yt
ep=sys.argv[1];done=f'published/{ep}.json'
if os.path.exists(done): sys.exit(print(ep,'already published') or 0)
at=json.load(open(f'publish/{ep}.json')).get('publish_at');now=dt.datetime.now(dt.timezone.utc)
if at:
    w=dt.datetime.fromisoformat(at.replace('Z','+00:00'))
    if w<now+dt.timedelta(minutes=10): at=None
    elif w>now+dt.timedelta(days=3): sys.exit('publish_at is more than 3 days away')
title=json.load(open(f'episodes/{ep}.meta.json'))['title']
y,_=yt.client();up=y.channels().list(part='contentDetails',id=yt.CHANNEL).execute()['items'][0]['contentDetails']['relatedPlaylists']['uploads']
if title in [i['snippet']['title'] for i in y.playlistItems().list(part='snippet',playlistId=up,maxResults=50).execute().get('items',[])]: sys.exit('A video with this title is already on the channel')
vid,st=yt.upload(f'out/episode-{ep}.mp4',f'episodes/{ep}.meta.json',at,public=not at)
os.makedirs('published',exist_ok=True);json.dump(dict(id=vid,title=title,publish_at=at or now.strftime('%Y-%m-%dT%H:%M:%SZ')),open(done,'w'),ensure_ascii=False,indent=1)
