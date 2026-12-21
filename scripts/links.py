"""Audit external URLs with unauthenticated HEAD and bounded GET requests. Run at repository root."""
import argparse
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from functools import lru_cache
import ipaddress
import json
from pathlib import Path
import re
import socket
import subprocess
from time import monotonic
from urllib.parse import urlsplit, urldefrag

from bs4 import BeautifulSoup


def publication_links(value):
    if isinstance(value, dict):
        for v in value.values():
            yield from publication_links(v)
    elif isinstance(value, list):
        for v in value:
            yield from publication_links(v)
    elif isinstance(value, str) and value.startswith(('https://', 'http://')):
        yield value


def collect():
    pages = sorted([*Path('docs').glob('*.html'), *Path('docs/archive').glob('*/*.html')])
    sources = defaultdict(set)
    for path in pages:
        doc = BeautifulSoup(path.read_text(), 'html.parser')
        for tag in doc.select('[href],[src]'):
            url = (tag.get('href') or tag.get('src') or '').strip()
            if url.startswith('//'):
                url = 'https:' + url
            if url.lower().startswith(('https://', 'http://')):
                sources[urldefrag(url).url].add(str(path))
    for bibliography in (Path('content/overviews.json'), Path('content/publications.json')):
        if bibliography.exists():
            for link in publication_links(json.loads(bibliography.read_text())):
                sources[urldefrag(link).url].add(str(bibliography))
    return pages, sources


@lru_cache(maxsize=1024)
def address(host):
    # Reject nonpublic destinations before any HTTP request, including redirects.
    if not re.fullmatch(r'[a-z0-9._-]+', host) or '.' not in host or host.endswith(
            ('.local', '.internal', '.localhost', '.home', '.lan')):
        return 'blocked'
    try:
        records = socket.getaddrinfo(host, None, type=socket.SOCK_STREAM)
    except socket.gaierror:
        return 'dns'
    ips = [ipaddress.ip_address(record[4][0]) for record in records]
    if not ips or any(not ip.is_global or ip.is_multicast or ip.is_reserved for ip in ips):
        return 'blocked'
    ip = min(ips, key=lambda a: a.version)
    return str(ip) if ip.version == 4 else f'[{ip}]'


def head(url, fallback=False):
    stop = monotonic() + 10
    seen = set()
    for _ in range(9):
        if url in seen:
            return 'redirect-loop', None
        seen.add(url)
        try:
            u = urlsplit(url)
            port = u.port or (443 if u.scheme == 'https' else 80)
            host = u.hostname
        except ValueError:
            return 'malformed', None
        if (u.scheme not in ('http', 'https') or not host or u.username is not None
                or port not in (80, 443, 8080) or u.port == 0 or '\\' in url
                or re.search(r'[\x00-\x20\x7f]', url)):
            return 'blocked', None
        ip = address(host)
        if ip in ('dns', 'blocked'):
            return ip, None
        remaining = stop - monotonic()
        if remaining <= 0:
            return 'timeout', None
        # Pin the validated address. curl never follows a redirect itself or uses
        # local config, cookies or HTTP proxies. No response body is requested.
        try:
            result = subprocess.run([
                'curl', '--disable', '--silent', *(['--range','0-0','--max-filesize','4096','--http1.1'] if fallback else ['--head']), '--globoff',
                '--noproxy', '*', '--proto', '=https,http', '--output', '/dev/null',
                '--resolve', f'{host}:{port}:{ip}', '--connect-timeout', '3',
                '--max-time', str(min(remaining, 6)), '--write-out',
                '%{http_code} %{redirect_url}', '--', url
            ], capture_output=True, timeout=remaining + 1)
        except subprocess.TimeoutExpired:
            return 'timeout', None
        if result.returncode and not (fallback and result.returncode == 63):
            return {6:'dns', 7:'connection', 28:'timeout', 35:'tls', 60:'tls'}.get(
                result.returncode, 'curl-' + str(result.returncode)), None
        code, _, target = result.stdout.decode(errors='replace').partition(' ')
        status = int(code)
        if 300 <= status < 400 and target:
            url = urldefrag(target).url
            continue
        if 200 <= status < 300:
            return ('redirected' if len(seen) > 1 else 'direct'), status
        if status in (404, 410):
            return 'not-found', status
        if status in (401, 403, 405, 429, 451, 501):
            return 'restricted-or-unsupported', status
        return 'http-error', status
    return 'redirect-limit', None


def audit(url):
    state, status = head(url)
    method='HEAD'
    if state not in ('direct','redirected','dns','tls','blocked','malformed'):
        method='GET'
        state,status=head(url,True)
    return dict(url=url, state=state, status=status,method=method,
                checked=datetime.now(timezone.utc).isoformat(timespec='seconds'))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--reuse', action='store_true', help='Only request new URLs')
    args = parser.parse_args()
    pages, sources = collect()
    review = Path('review')
    review.mkdir(exist_ok=True)
    file = review/'links.json'
    cached = {}
    if args.reuse and file.exists():
        cached = {r['url']: r for r in json.loads(file.read_text())['links'] if r['state'] in ('direct','redirected') or 'method' in r}
    pending = sorted(set(sources) - set(cached))
    print(len(pages), 'pages,', len(sources), 'unique URLs,', len(pending), 'requests', flush=True)
    with ThreadPoolExecutor(max_workers=8) as pool:
        futures = [pool.submit(audit, url) for url in pending]
        for i, done in enumerate(as_completed(futures), 1):
            row = done.result()
            cached[row['url']] = row
            if i % 100 == 0:
                print(i, 'checks complete', flush=True)
    links = [dict(cached[url], sources=sorted(sources[url])) for url in sorted(sources)]
    counts = Counter(r['state'] for r in links)
    print(dict(counts))
    file.write_text(json.dumps(dict(pages=len(pages), total=len(links), counts=counts, links=links),
                               indent=2, ensure_ascii=False)+'\n')
    included = sorted({src for row in links for src in row['sources'] if src.startswith('content/')})
    report = [
        '# External link review', '',
        f'Checked {len(links)} distinct HTTP and HTTPS destinations across {len(pages)} generated pages'
        + (' and ' + ' and '.join(f'`{src}`' for src in included) if included else '') + '.',
        'The [full report](links.json) records the source files, UTC check time, outcome and final HTTP status for each URL.', '',
        '| Outcome | URLs |', '| --- | ---: |',
        *[f'| {key} | {value} |' for key, value in sorted(counts.items())], '',
        '## How to interpret these checks', '',
        'The checker sends HEAD requests to public addresses and retries unsuccessful responses with a size-limited range request where possible, following up to eight redirects. It skips fragments and never downloads datasets. A 2xx response confirms that a server responded. It cannot confirm that a resource is still correct, available without login or licensed for reuse.', '',
        'Review 404 and 410 responses first. Some servers reject HEAD requests, require authentication or block automated traffic. DNS, TLS and connection failures may be temporary. Preserve original citations while investigating replacements.', '',
        'Run `python3 scripts/links.py` from the repository root for a fresh check, or add `--reuse` to check only new URLs. Requires Beautiful Soup and curl.', '',
    ]
    failures = [r for r in links if r['state'] not in ('direct', 'redirected')]
    if failures:
        report += ['## Destinations to review', '', '| Outcome | Destination | Sources |','| --- | --- | ---: |']
        for row in sorted(failures, key=lambda r: (r['state']!='not-found', r['state'], r['url'])):
            url = row['url'].replace('|','%7C').replace('~','%7E').replace(chr(96),'%60')
            report.append(f"| {row['state']} {row['status'] or ''} | `{url}` | {len(row['sources'])} |")
    (review/'links.md').write_text('\n'.join(report)+'\n')


if __name__ == '__main__':
    main()
