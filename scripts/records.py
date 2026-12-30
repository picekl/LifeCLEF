"""Rebuild cleaned source records with python3 scripts/records.py CACHE_DIR."""
from pathlib import Path
from urllib.parse import urljoin, urlsplit, parse_qsl, urlencode, urlunsplit
import sys
from html import unescape
from latex2mathml.converter import convert
import re
import json
from bs4 import BeautifulSoup, Comment
from assets import attachment

root = Path(sys.argv[1])
inventory = json.loads(Path('content/archive.json').read_text())
assets = json.loads(Path('content/attachments.json').read_text())
site = 'https://www.imageclef.org/'
aliases = {}
pages = {}
def add(file, source, year, slug, name):
    doc = BeautifulSoup((root / (file+'.html')).read_text(), 'html.parser')
    key = f'{year}/{slug}'
    for url in [source] + [e['href'] for e in doc.select('link[rel=canonical],link[rel=shortlink]')]:
        aliases[urlsplit(url).path.lower()] = key
    pages[key] = (doc, source, name)

for edition in inventory:
    if edition.get('lab') == 'ImageCLEF':
        continue  # Imported separately by plant_results.py
    y = edition['year']
    add(str(y), edition['url'], y, 'index', 'LifeCLEF')
    for i, t in enumerate(edition['tasks']):
        slug = t['name'].split()[0].lower().rstrip('+')
        add(f'check-{y}-{i}',t['url'],y,slug,t['name'])
    if y in (2021,2022,2023):
        for kind, file in [('main',f'BirdCLEF{y}'+('MainTask' if y<2023 else '')),('stereo',f'BirdCocktailParty{y}')]:
            add(file,site+file,y,'birdclef-'+kind,'BirdCLEF · '+kind.title()+' task')

def destination(raw,source):
    raw = raw.strip()
    if raw == 'http://land': return 'https://land.copernicus.eu/pan-european/corine-land-cover/clc-2012'
    if raw in ('','blank') or raw.startswith('#'): return ''
    if raw.startswith('www.'): raw='https://'+raw
    url = urlsplit(urljoin(source,raw))
    if url.scheme not in ('http','https','ftp','mailto') or url.password: return ''
    if url.hostname and ('zoom.us' in url.hostname or url.hostname=='meet.google.com'): return ''
    query = [(a,b) for a,b in parse_qsl(url.query,keep_blank_values=True) if a.lower() not in ('token','pwd','cftoken','cfid')]
    if url.hostname in ('imageclef.org','www.imageclef.org'):
        target = aliases.get(url.path.lower().replace('202č','2024'))
        if source.endswith('LifeCLEF2022') and target=='2021/snakeclef': target='2022/snakeclef'
        if target: return '../'+target+'.html'
        file = assets.get(attachment(raw))
        if file: return '../files/'+file
    return urlunsplit(url._replace(query=urlencode(query)))

allowed = set('p br a ul ol li b strong em i strike h2 h3 h4 h5 h1 table thead th tr td tbody code figure figcaption img'.split())
def clean(key, doc, source, name):
    body = doc.select_one('.field-name-body .field-item')
    before = len(body.get_text(strip=True))
    for el in body.select('script,style,meta,title'): el.decompose()
    for c in body.find_all(string=lambda v:isinstance(v,Comment)): c.extract()
    for el in body.find_all(True):
        if el.name not in allowed:
            el.unwrap()
            continue
        attrs = el.attrs
        el.attrs = {}
        if el.name == 'a':
            href = destination(attrs.get('href',''),source)
            if key=='2017/seaclef' and el.get_text(strip=True)=='2016' and href=='../2015/fishclef.html':
                href='../2016/seaclef.html'
            if not href:
                if 'zoom.' in attrs.get('href',''): el.string='Past meeting'
                el.unwrap()
            else:
                el['href']=href
                if not el.text.strip() and not el.img: el.string='Source link'
        if el.name=='img':
            src=destination(attrs.get('src',''),source)
            alt=attrs.get('alt','').strip()
            if src.startswith('../files/'):
                el.attrs={'src':src,'alt':alt,'loading':'lazy'}
            elif el.find_parent('a') or not src:
                el.replace_with(alt or 'Image')
            else:
                el.name='a'
                el.attrs={'href':src}
                el.string=alt or 'External image'
        if el.name in ('td','th'):
            for a in ('colspan','rowspan'):
                if attrs.get(a,'').isdigit():el[a]=attrs[a]
    toc=[]
    for h in body.select('h1,h2,h3,h4,h5'):
        title=' '.join(h.stripped_strings)
        if not title: continue
        h.name='h3' if h.name in ('h1','h2','h3') else 'h4'
        h['id']='section-'+str(len(toc)+1)
        toc.append([h['id'],title])
    for table in body.select('table'):
        table.wrap(doc.new_tag('div',attrs={'class':'scroll-table','tabindex':'0'}))
    uploads=[{'label':a.get_text(strip=True),'href':destination(a['href'],source)} for a in doc.select('.field-name-upload a[href]')]
    html=body.decode_contents().strip()
    if key=='2023/snakeclef':
        html=html.replace(r'\(L)',r'\(L\)')
    for opener,closer,display in [(r'\[', r'\]', 'block'), (r'\(',r'\)','inline')]:
        def render(match):
            formula=unescape(match[1].replace('<br/>',' ')).strip()
            return convert(formula.replace(r'\hfill',''), display=display)
        html=re.sub(re.escape(opener)+'(.*?)'+re.escape(closer),render,html,flags=re.S)
    out={'source':source,'name':name,'sections':toc,'uploads':uploads,'html':html}
    if len(body.get_text(strip=True)) < before*.98: print('Check text',key,before,len(body.get_text(strip=True)))
    return out

for key, data in pages.items():
    record=clean(key,*data)
    path=Path('content/records',key+'.json')
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(json.dumps(record,ensure_ascii=False,indent=2)+'\n')
print(len(pages),'records')
