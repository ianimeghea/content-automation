"""HGW Uploader. Usage:
  yt.py login                      sign in once (prints the Google URL to open)
  yt.py whoami                     show the connected channel
  yt.py upload video.mp4 meta.json [--publish-at 2026-12-20T17:00:00Z | --public]   default: private
  yt.py stats                      statistics of the channel's own videos
Channel: set CH=hgw (default) or CH=rr. Each channel has its own login file and may only touch itself (channels.json).
"""
import sys,json,os
from google.oauth2.credentials import Credentials
from google.auth.transport.requests import Request
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SEC=ROOT+'/secrets/client_secret.json'
ALL=json.load(open(ROOT+'/channels.json'));CH=os.environ.get('CH','hgw');C=ALL[CH]
TOK=ROOT+'/secrets/'+C['token'];CHANNEL=C['id']  # the only channel this login may touch
OTHER={c['id'] for k,c in ALL.items() if k!=CH and c['id']}
SCOPES=['https://www.googleapis.com/auth/youtube.upload','https://www.googleapis.com/auth/youtube.readonly']
def save(c):
    fd=os.open(TOK,os.O_WRONLY|os.O_CREAT|os.O_TRUNC,0o600)
    with os.fdopen(fd,'w') as f: f.write(c.to_json())
def check(y):
    it=y.channels().list(part='snippet,statistics',mine=True).execute().get('items',[])
    ok=it and (it[0]['id']==CHANNEL if CHANNEL else it[0]['snippet']['title']==C['name'] and it[0]['id'] not in OTHER and it[0]['snippet'].get('customUrl','').lower()!='@iani185')
    if not ok: sys.exit('REFUSED: signed in to "%s", not %s'%(it[0]['snippet']['title'] if it else 'no channel',C['name']))
    return it[0]
def client():
    if not os.path.exists(TOK): sys.exit('Not signed in. Run: yt.py login')
    c=Credentials.from_authorized_user_file(TOK,SCOPES)
    if not c.valid: c.refresh(Request());save(c)
    y=build('youtube','v3',credentials=c,cache_discovery=False);return y,check(y)
def login():
    c=InstalledAppFlow.from_client_secrets_file(SEC,SCOPES).run_local_server(port=8765,open_browser=False,authorization_prompt_message='OPEN: {url}',success_message='HGW Uploader is connected to '+C['name']+'. You can close this tab.',prompt='consent select_account',access_type='offline')
    ch=check(build('youtube','v3',credentials=c,cache_discovery=False));save(c);print('CONNECTED:',ch['snippet']['title'],ch['id'])
def upload(path,meta,at=None,public=False):
    y,_=client();m=json.load(open(meta))
    st={'privacyStatus':'public' if public and not at else 'private','selfDeclaredMadeForKids':False}
    if at: st['publishAt']=at
    sn={'title':m['title'],'description':m['description'],'tags':m.get('tags',[]),'categoryId':m.get('category','27')}
    if m.get('defaultLanguage'): sn['defaultLanguage']=sn['defaultAudioLanguage']=m['defaultLanguage']
    r=y.videos().insert(part='snippet,status',body={'snippet':sn,'status':st},media_body=MediaFileUpload(path,chunksize=8<<20,resumable=True))
    x=None
    while x is None:
        p,x=r.next_chunk()
        if p: print(int(p.progress()*100),'%',flush=True)
    print('UPLOADED https://youtube.com/shorts/'+x['id'],x['status'])
    return x['id'],x['status']
def stats():
    y,ch=client();print(ch['snippet']['title'],ch['statistics']);up=y.channels().list(part='contentDetails',id=ch['id']).execute()['items'][0]['contentDetails']['relatedPlaylists']['uploads']
    try: ids=[i['contentDetails']['videoId'] for i in y.playlistItems().list(part='contentDetails',playlistId=up,maxResults=50).execute()['items']]
    except Exception: ids=[]
    for v in (y.videos().list(part='snippet,statistics,status',id=','.join(ids)).execute()['items'] if ids else []): print(v['id'],v['status']['privacyStatus'],v['statistics'].get('viewCount'),v['statistics'].get('likeCount'),v['snippet']['title'])
if __name__=='__main__':
    a=sys.argv[1:] or ['help']
    if a[0]=='login': login()
    elif a[0]=='whoami': print(client()[1]['snippet']['title'],'connected')
    elif a[0]=='stats': stats()
    elif a[0]=='upload': upload(a[1],a[2],a[a.index('--publish-at')+1] if '--publish-at' in a else None,'--public' in a)
    else: print(__doc__)
