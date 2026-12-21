"""Repair legacy Drupal list markup and constrain wide display equations after import."""
from pathlib import Path
from bs4 import BeautifulSoup
import json

for path in Path('content/records').glob('*/*.json'):
    data=json.loads(path.read_text())
    body=BeautifulSoup(data['html'],'html.parser')
    changed=False
    for cell in body.select('ul > td, ol > td'):
        cell.unwrap()
        changed=True
    for group in body.select('ul,ol'):
        for child in list(group.children):
            if child.name!='li' and str(child).strip():
                child.wrap(body.new_tag('li'))
                changed=True
    for item in body.select('li'):
        if item.parent.name not in ('ul','ol'):
            prev=item.find_previous_sibling()
            if prev and prev.name=='ul' and not str(item.previous_sibling).strip():
                prev.append(item.extract())
            else:
                item.wrap(body.new_tag('ul'))
            changed=True
    for math in body.select('math[display=block]'):
        if 'formula' not in math.parent.get('class',[]):
            math.wrap(body.new_tag('span',attrs={'class':'formula','tabindex':'0'}))
            changed=True
    for math in body.select('math[display=inline]'):
        if len(math.get_text(strip=True))>24 and 'formula-inline' not in math.parent.get('class',[]):
            math.wrap(body.new_tag('span',attrs={'class':'formula-inline','tabindex':'0'}))
            print(path,math.get_text()[:50])
            changed=True
    if changed:
        data['html']=str(body)
        path.write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')
