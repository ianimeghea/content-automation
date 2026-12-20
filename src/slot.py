"""python3 src/slot.py [hgw|rr]: prints the channel's next free posting slot in UTC (hours in channels.json: numbers in the channel's tz, or [hour, tz]), at least 45 minutes from now."""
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
    C=json.load(open(R+'/channels.json'))[ch];hours=C['hours'];now=dt.datetime.now(U);b=busy(ch,skip)+list(extra);gap=min(3,24/len(hours)/2)
    # an hour is a number (in the channel's tz) or [hour, "Area/City"]
    hz=[(h,ZoneInfo(C.get('tz','Europe/Amsterdam'))) if isinstance(h,int) else (h[0],ZoneInfo(h[1])) for h in hours]
    c=sorted(dt.datetime.combine((now+dt.timedelta(days=k)).astimezone(z).date(),dt.time(h),tzinfo=z).astimezone(U) for k in range(-1,31) for h,z in hz)
    for s in c:
        if s>now+dt.timedelta(minutes=45) and all(abs((s-x).total_seconds())>gap*3600 for x in b): return s.strftime('%Y-%m-%dT%H:%M:%SZ')
if __name__=='__main__': print(next_slot(sys.argv[1] if len(sys.argv)>1 else 'hgw'))
