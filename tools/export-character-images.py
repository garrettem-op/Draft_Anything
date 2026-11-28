import csv, hashlib, html, io, json, pathlib, re, threading, time, unicodedata, zipfile
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib.parse import quote, urlparse
import requests
from PIL import Image
from bs4 import BeautifulSoup

ROOT=pathlib.Path('character-export')
ROOT.mkdir(exist_ok=True)
roster=json.loads(pathlib.Path('supabase/functions/character-knowledge/roster.json').read_text())
def slug(s):
    s=''.join(c for c in unicodedata.normalize('NFD',s.lower()) if not '\u0300'<=c<='\u036f')
    return re.sub(r'[^a-z0-9]+','-',s).strip('-') or 'x'
def norm(s): return slug(s).replace('-','')
movie={}
for line in pathlib.Path('data/pools-action-movies.js').read_text().replace(r'\n','\n').splitlines():
    a=line.strip().lstrip('"').split('|')
    if len(a)>=4: movie[a[0]]=a[3].split('"')[0]
hosts={'mcu':['marvelcinematicuniverse.fandom.com'],'dc':['dc.fandom.com'],'toons':['looneytunes.fandom.com','disney.fandom.com','cartoonnetwork.fandom.com','nickelodeon.fandom.com'],'muppets':['muppet.fandom.com'],'starwars':['starwars.fandom.com'],'lotr':['lotr.fandom.com','tolkiengateway.net'],'harrypotter':['harrypotter.fandom.com'],'games':['www.mariowiki.com','zelda.fandom.com','sonic.fandom.com','streetfighter.fandom.com','finalfantasy.fandom.com','overwatch.fandom.com','ssbwiki.com'],'actionmovies':['hero.fandom.com','villains.fandom.com']}
contexts={'nba':'basketball','mcu':'Marvel Cinematic Universe','dc':'DC Comics','toons':'cartoon character','muppets':'Muppets','games':'video game character','starwars':'Star Wars','lotr':'Tolkien Middle-earth','harrypotter':'Harry Potter'}
aliases={'Gollum (Sméagol)':'Gollum','Lord Voldemort':'Voldemort','The Flash (Barry Allen)':'Barry Allen','The Flash (Wally West)':'Wally West','Green Lantern (Hal Jordan)':'Hal Jordan','Green Lantern (John Stewart)':'John Stewart','White Witch (Jadis)':'White Witch','The Bride (Beatrix Kiddo)':'Beatrix Kiddo','Smart Hulk':'Hulk','Morty':'Morty Smith'}
local=threading.local()
def session():
    if not hasattr(local,'s'):
        local.s=requests.Session()
        local.s.headers['User-Agent']='DraftAnythingPortraitExport/1.0 (https://github.com/garrettem-op/Draft_Anything; research image retrieval)'
    return local.s
def get(url,**kw):
    for n in range(2):
        try:
            r=session().get(url,timeout=(5,12),**kw)
            if r.status_code==429:
                time.sleep(min(6,int(r.headers.get('Retry-After','2')))); continue
            r.raise_for_status()
            return r
        except (requests.RequestException,ValueError):
            if n: return None
    return None
def image_bytes(url):
    if not url or not url.startswith('https://'): return None
    r=get(url)
    if r is None or len(r.content)>20_000_000:return None
    try:
        im=Image.open(io.BytesIO(r.content)); im.load()
        if min(im.size)<100:return None
        im.thumbnail((600,600),Image.Resampling.LANCZOS)
        b=io.BytesIO(); im.convert('RGBA').save(b,'PNG',optimize=True)
        return b.getvalue()
    except Exception: return None
def infobox(url,expected):
    r=get(url)
    if r is None:return None
    soup=BeautifulSoup(r.text,'html.parser')
    heading=soup.select_one('h1')
    if not heading:return None
    title=heading.get_text(' ',strip=True)
    if norm(expected) not in norm(title) and norm(title) not in norm(expected):return None
    for el in soup.select('aside.portable-infobox figure img, aside.portable-infobox img.pi-image-thumbnail, table.infobox img, .infobox-image img'):
        src=el.get('data-src') or el.get('src')
        if src and src.startswith('//'):src='https:'+src
        if src and src.startswith('/'):src='https://'+urlparse(r.url).netloc+src
        if src and not re.search(r'logo|icon|placeholder|blank|question.mark',src,re.I):
            data=image_bytes(src)
            if data:return data,src,r.url,title
    return None
def wikipedia(name,context,pool):
    endpoint='https://en.wikipedia.org/w/api.php'
    query=name+' '+context
    if pool=='nba': query=name+' basketball'
    r=get(endpoint,params={'action':'query','generator':'search','gsrsearch':query,'gsrlimit':5,'prop':'pageimages|description','piprop':'thumbnail|name','pithumbsize':600,'pilicense':'any','format':'json','formatversion':2})
    if r is None:return None
    try: pages=r.json().get('query',{}).get('pages',[])
    except ValueError:return None
    for p in sorted(pages,key=lambda p:p.get('index',999)):
        title=p.get('title',''); desc=p.get('description','')
        # Exclude list/film/franchise images and unrelated exact-name pages.
        if re.match(r'^(List of|Characters of|Category:)',title,re.I):continue
        base=re.sub(r'\s*\([^)]*\)$','',title)
        if norm(base)!=norm(re.sub(r'\s*\([^)]*\)$','',name)) and norm(title)!=norm(name):continue
        if pool!='nba' and re.search(r'actor|actress|historical|politician|film directed|video game released|television series|disambiguation',desc,re.I):continue
        if pool=='nba' and 'basketball' not in desc.lower():continue
        if pool=='actionmovies' and not re.search(r'fictional|character',desc,re.I):continue
        if pool=='mcu' and not re.search(r'fictional|character|marvel',desc,re.I):continue
        if pool=='lotr' and not re.search(r'fictional|character|middle.earth|tolkien',desc,re.I):continue
        url=p.get('thumbnail',{}).get('source')
        data=image_bytes(url)
        if data:return data,url,'https://en.wikipedia.org/wiki/'+quote(title.replace(' ','_')),title
    return None
try:
    from nba_api.stats.static import players
    nba_ids={norm(p['full_name']):p['id'] for p in players.get_players()}
except Exception:nba_ids={}
def process(task):
    pool,name,index=task
    cid=pool+':'+slug(name); filename=cid+'.png'
    row={'character_id':cid,'display_name':name,'talent_pool':pool,'filename':'','source_url':'','source_page':'','source_title':'','status':'missing','rights':'not cleared for redistribution or commercial use','sha256':''}
    result=None; status='candidate_needs_visual_review'
    if pool=='pokemon':
        src=f'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{index+1}.png'
        data=image_bytes(src)
        if data:result=(data,src,'https://github.com/PokeAPI/sprites',name);status='indexed_official_artwork'
    elif pool=='nba' and norm(name) in nba_ids:
        src=f'https://cdn.nba.com/headshots/nba/latest/1040x760/{nba_ids[norm(name)]}.png'
        data=image_bytes(src)
        if data:result=(data,src,'https://www.nba.com/players',name);status='nba_player_id_match'
    target=aliases.get(name,name)
    if not result and pool not in ('nba','pokemon'):
        for host in hosts.get(pool,[]):
            url='https://'+host+('/wiki/' if host!='ssbwiki.com' else '/')+quote(target.replace(' ','_'))
            result=infobox(url,target)
            if result:break
    if not result:
        result=wikipedia(target,movie.get(name,'film character') if pool=='actionmovies' else contexts.get(pool,'Pokémon'),pool)
    if result:
        data,src,page,title=result
        (ROOT/filename).write_bytes(data)
        row.update(filename=filename,source_url=src,source_page=page,source_title=title,status=status,sha256=hashlib.sha256(data).hexdigest())
    return row
tasks=[(p,n,i) for p,ns in roster.items() for i,n in enumerate(ns)]
assert len({p+':'+slug(n) for p,n,i in tasks})==len(tasks),'Duplicate IDs'
rows=[]
with ThreadPoolExecutor(max_workers=12) as ex:
    futures={ex.submit(process,t):t for t in tasks}
    for k,f in enumerate(as_completed(futures),1):
        try: rows.append(f.result())
        except Exception as e:
            p,n,_=futures[f];rows.append(dict(character_id=p+':'+slug(n),display_name=n,talent_pool=p,filename='',status='error',source_url='',source_page='',source_title='',rights='',sha256=''))
        if k%50==0:print(f'Processed {k}/{len(tasks)}',flush=True)
rows.sort(key=lambda r:r['character_id'])
for r in rows:
    if r['filename']:
        assert (ROOT/r['filename']).is_file()
from collections import Counter
counts=Counter(r['sha256'] for r in rows if r['sha256'])
for r in rows:
    if r['sha256'] and counts[r['sha256']]>1:r['status']+='; duplicate_image_review'
(ROOT/'manifest.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2))
with (ROOT/'manifest.csv').open('w',newline='',encoding='utf-8-sig') as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
missing=[r for r in rows if not r['filename']]
(ROOT/'missing.json').write_text(json.dumps(missing,ensure_ascii=False,indent=2))
summary={'roster_entries':len(rows),'downloaded':len(rows)-len(missing),'missing':len(missing),'by_pool':{p:{'total':len(ns),'downloaded':sum(r['talent_pool']==p and bool(r['filename']) for r in rows)} for p,ns in roster.items()},'warning':'Automated candidate portraits require visual/continuity review; no rights clearance implied. Exact IDs contain colons and are not Windows-safe.'}
(ROOT/'summary.json').write_text(json.dumps(summary,indent=2))
print(json.dumps(summary,indent=2),flush=True)
