"""Prints the next free posting slot (13:00 or 19:00 Amsterdam) in UTC, at least 45 minutes from now. Reads published/ and publish/."""
import json,glob,datetime as dt
from zoneinfo import ZoneInfo
Z=ZoneInfo('Europe/Amsterdam');U=dt.timezone.utc;now=dt.datetime.now(U);busy=[]
for f in glob.glob('published/*.json')+glob.glob('publish/*.json'):
    a=json.load(open(f)).get('publish_at')
    if a: busy.append(dt.datetime.fromisoformat(a.replace('Z','+00:00')))
for k in range(20):
    d=(now.astimezone(Z)+dt.timedelta(days=k//2)).date();s=dt.datetime(d.year,d.month,d.day,[13,19][k%2],tzinfo=Z).astimezone(U)
    if s>now+dt.timedelta(minutes=45) and all(abs((s-b).total_seconds())>3*3600 for b in busy): print(s.strftime('%Y-%m-%dT%H:%M:%SZ'));break
