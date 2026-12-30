"""Extract ImageCLEF score tables from cached 2011.html through 2013.html."""
import json
import sys
from pathlib import Path
from html import escape
from bs4 import BeautifulSoup

cache = Path(sys.argv[1])
backgrounds = ['Scans', 'Scan-like photos', 'Natural photos', 'Mean']
tables = {
    2011: [('Results by image type', ['Run', *backgrounds], 21)],
    2012: [('Results by image type', ['Run', 'Retrieval', 'Method', *backgrounds], 30)],
    2013: [
        ('Results on plain backgrounds', ['Run', 'Retrieval', 'Method', 'Score'], 33),
        ('Results on natural backgrounds', ['Run', 'Retrieval', 'Method', 'Score'], 33),
        ('Results by plant part', ['Run', 'Entire', 'Flower', 'Fruit', 'Leaf', 'Stem', 'Overall'], 33)
    ]
}
for year, groups in tables.items():
    source = json.loads(Path(f'content/history/{year}.json').read_text())['source']
    doc = BeautifulSoup((cache / f'{year}.html').read_text(), 'html.parser')
    # The 2013 page nests later result tables in earlier ones. Read leaf rows once.
    rows = []
    for row in doc.select('.field-name-body table')[1].select('tr'):
        if row.find('table'):
            continue
        cells = [c.get_text(' ', strip=True) for c in row.find_all(['td','th'], recursive=False)]
        if len(cells) < 2 or cells[0] in ('Run','Run name'):
            continue
        if year > 2011:
            del cells[1]  # server filename
        rows.append(cells)
    sections = []
    parts = []
    for i, (title, headers, count) in enumerate(groups, 1):
        key = f'section-{i}'
        sections.append([key, title])
        parts.append(f'<h3 id="{key}">{title}</h3><div class="scroll-table" tabindex="0"><table><thead><tr>')
        parts.extend(f'<th scope="col">{h}</th>' for h in headers)
        parts.append('</tr></thead><tbody>')
        for _ in range(count):
            cells = rows.pop(0)
            assert len(cells) == len(headers), cells
            parts.append('<tr>' + ''.join('<td>'+escape(c.replace(',', '.') if c.startswith('0,') else c)+'</td>' for c in cells) + '</tr>')
        parts.append('</tbody></table></div>')
    assert not rows, rows
    record = dict(source=source, name='ImageCLEF Plant Identification', sections=sections, uploads=[], html=''.join(parts))
    path = Path(f'content/records/{year}/plantclef.json')
    path.parent.mkdir(exist_ok=True)
    path.write_text(json.dumps(record, ensure_ascii=False, indent=2)+'\n')
