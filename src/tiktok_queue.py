"""Adds a photo episode to the TikTok queue (tiktok/queue.json), shown at hgw-uploader.netlify.app/queue/,
where the owner schedules posts by hand. python src/tiktok_queue.py <ep> [post_at UTC ISO]
An entry already queued keeps its post time (the owner may have scheduled it); publishing only adds the YouTube id.
Prints the release assets of entries older than 30 days, which the workflow deletes."""
import sys,json,os,re,datetime as dt
ep=sys.argv[1];Q='tiktok/queue.json';os.makedirs('tiktok',exist_ok=True)
q=json.load(open(Q)) if os.path.exists(Q) else []
meta=json.load(open(f'episodes/{ep}.meta.json'));P=f'published/{ep}.json';pub=json.load(open(P)) if os.path.exists(P) else {}
old_e=next((e for e in q if e['id']==ep),None)
tags=[t for t in re.findall(r'#\w+',meta['description']) if t.lower()!='#shorts']
cap=f"{meta['title']}\n\n"+' '.join(tags+['#fyp'])+f"\n\nNarration: AI voice. Photos: Wikimedia Commons, credits at hgw-uploader.netlify.app/credits/#{ep}"
at=(old_e or {}).get('post_at') or (sys.argv[2] if len(sys.argv)>2 else pub.get('publish_at'))
q=[e for e in q if e['id']!=ep]+[dict(id=ep,title=meta['title'],caption=cap,post_at=at,youtube=pub.get('id') or (old_e or {}).get('youtube',''),file=f'https://github.com/ianimeghea/content-automation/releases/download/tiktok/tiktok-{ep}.mp4',added=(old_e or {}).get('added') or dt.date.today().isoformat())]
cut=(dt.date.today()-dt.timedelta(days=30)).isoformat();old=[e for e in q if e['added']<cut];q=[e for e in q if e['added']>=cut]
json.dump(sorted(q,key=lambda e:e['post_at']),open(Q,'w'),ensure_ascii=False,indent=1)
for e in old: print(f'tiktok-{e["id"]}.mp4')
