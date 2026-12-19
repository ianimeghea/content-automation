"""Lists episodes waiting in publish/ that this run can handle: 'render' (needs rendering and checking) and 'upload' (its channel is connected).
An episode whose channel has no login yet is checked once, then held in held/ until the login exists."""
import json,glob,os,sys
tok={k:bool(os.environ.get(c['secret'])) for k,c in json.load(open('channels.json')).items()}
out=[]
for f in sorted(glob.glob('publish/*.json')):
    e=os.path.basename(f)[:-5]
    if os.path.exists(f'published/{e}.json'): continue
    ch=json.load(open(f'episodes/{e}.json')).get('channel','hgw')
    if tok[ch] or not os.path.exists(f'held/{e}'): out.append(e)
print(' '.join(e for e in out if sys.argv[1]=='render' or tok[json.load(open(f'episodes/{e}.json')).get('channel','hgw')]))
