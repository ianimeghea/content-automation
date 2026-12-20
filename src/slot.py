"""python3 src/slot.py [hgw|rr]: prints the channel's next free posting slot in UTC (its hours in channels.json, in the channel's tz, default Europe/Amsterdam), at least 45 minutes from now."""
import json,glob,os,sys,datetime as dt
from zoneinfo import ZoneInfo
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));Z=ZoneInfo('Europe/Amsterdam');U=dt.timezone.utc
def chan(ep):
    f=f'{R}/episodes/{ep}.json'
    return json.load(open(f)).get('channel','hgw') if os.path.exists(f) else 'hgw'
def busy(ch,skip=None):
    b=[]
    for f in glob.glob(R+'/published/*.json')+glob.glob(R+'/publish/*.json'):
        ep=os.path.basename(f)[:-5]
        if ep==skip or chan(ep)!=ch or (f.startswith(R+'/publish/') and os.path.exists(f'{R}/published/{ep}.json')): continue
        a=json.load(open(f)).get('publish_at')
        if a: b.append(dt.datetime.fromisoformat(a.replace('Z','+00:00')))
    return b
def next_slot(ch,skip=None,extra=()):
    C=json.load(open(R+'/channels.json'))[ch];hours=C['hours'];Z=ZoneInfo(C.get('tz','Europe/Amsterdam'));now=dt.datetime.now(U);b=busy(ch,skip)+list(extra);gap=min(3,24/len(hours)/2)
    for k in range(60):
        d=(now.astimezone(Z)+dt.timedelta(days=k//len(hours))).date();s=dt.datetime(d.year,d.month,d.day,hours[k%len(hours)],tzinfo=Z).astimezone(U)
        if s>now+dt.timedelta(minutes=45) and all(abs((s-x).total_seconds())>gap*3600 for x in b): return s.strftime('%Y-%m-%dT%H:%M:%SZ')
if __name__=='__main__': print(next_slot(sys.argv[1] if len(sys.argv)>1 else 'hgw'))
