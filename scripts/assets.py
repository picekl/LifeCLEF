"""Mirror public ImageCLEF attachments referenced by cached LifeCLEF pages."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit
import json
import re
import subprocess
import sys
from bs4 import BeautifulSoup

files = Path("docs/archive/files")
files.mkdir(exist_ok=True, parents=True)
def attachment(link):
    url = urlsplit(link.strip())
    if url.netloc not in ('', 'www.imageclef.org', 'imageclef.org') or 'system/files/' not in url.path:
        return None
    name = unquote(url.path.split('system/files/')[-1]).strip().strip('"')
    if '/' in name or name in ('', '.', '..'):
        return None
    return 'https://www.imageclef.org/system/files/' + quote(name, safe='()_-.')
def fetch(url):
    name = unquote(url.split('/')[-1])
    safe = re.sub('[^A-Za-z0-9._-]+', '-', name)
    dest = files / (sha256(url.encode()).hexdigest()[:10] + '-' + safe)
    if name == 'GUARDEN.LOGO_.png':
        dest = dest.with_suffix('.webp')
    if not dest.exists():
        r = subprocess.run(['curl','-fsS','--max-time','35','--max-filesize','45000000','--retry','1',url],capture_output=True)
        data = r.stdout
        valid = {'.webp':b'RIFF','.png':b'\x89PNG','.jpg':b'\xff\xd8','.jpeg':b'\xff\xd8','.gif':b'GIF','.pdf':b'%PDF', '.zip':b'PK', '.xls':b'\xd0\xcf'}
        if r.returncode or not data or data.lstrip().startswith(b'<') and dest.suffix.lower()!='.txt' or not data.startswith(valid.get(dest.suffix.lower(),b'')) or b'<html' in data[:512].lower():
            print('External',url,r.returncode,len(data),flush=True)
            return url,None
        dest.write_bytes(data)
    return url,dest.name
if __name__ == '__main__':
    urls=set()
    for path in Path(sys.argv[1]).glob('*.html'):
        body=BeautifulSoup(path.read_text(),'html.parser').select_one('.node .content')
        for tag in body.select('img[src],a[href]'):
            url=attachment(tag.get('src',tag.get('href')))
            if url: urls.add(url)
    with ThreadPoolExecutor(4) as pool:
        result=dict(pool.map(fetch,sorted(urls)))
    # FishCLEF 2015 lists this figure with a different server filename in its upload table.
    base = 'https://www.imageclef.org/system/files/'
    if not result.get(base+'occurences.png'):
        result[base+'occurences.png'] = result[base+'occurences_0.png']
    Path('content/attachments.json').write_text(json.dumps(result,indent=2)+'\n')
    hashes = {name:sha256((files / name).read_bytes()).hexdigest() for name in sorted(set(result.values())) if name}
    Path('content/file-hashes.json').write_text(json.dumps(hashes,indent=2)+'\n')
    print(len(result),'attachments, missing',list(result.values()).count(None))
