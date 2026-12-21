"""Generate a traceable replacement map and review table from the four audits."""
import json
from pathlib import Path
from collections import Counter

def read(name):
    return json.loads(Path('review',name+'.json').read_text())

base={r['url']:r for r in read('baseline')['links'] if r['state'] not in ('direct','redirected')}
rows=[r for name in ('broken','network','restricted','http') for r in read(name)]
assert len(rows)==len(base)==144 and {r['url'] for r in rows}==set(base)
fixes={r['url']:r['replacement'] for r in rows if r['replacement'] and r['replacement']!=r['url']}
assert not set(fixes).intersection(fixes.values())
Path('content/link-repairs.json').write_text(json.dumps(fixes,indent=2,sort_keys=True,ensure_ascii=False)+'\n')
broken=sum(base[u]['state']=='not-found' for u in fixes)
lines=['# Historical link decisions','',f'Changed {broken} of the 17 missing destinations and {len(fixes)-broken} of the 127 inconclusive destinations. The other {len(rows)-len(fixes)} retain their original URLs. A retained link may be valid even when an automated check failed.','',
'See [initial checks](baseline.json) for page locations and [post-change checks](links.md) for updated responses. The generator updates href attributes without modifying the original archive records.','']
for group in ('not-found','dns','tls','timeout','redirect-loop','restricted-or-unsupported','http-error'):
    subset=[r for r in rows if base[r['url']]['state']==group]
    lines += [f'## {group} ({len(subset)})','','| Original | Destination | Evidence |','| --- | --- | --- |']
    for r in subset:
        url=r['url']
        change='[Replacement]('+fixes[url]+')' if url in fixes else 'Retained'
        reason=r['reason'].replace('|','&#124;').replace('\n',' ')
        lines.append(f'| `{url}` | {change} | {reason} |')
    lines.append('')
Path('review/decisions.md').write_text('\n'.join(lines))
print(lines[2])
