# 28.11.2026 – K3: poređenje strana iz dist/ sa starim sajtom (ili, kasnije, sa novom adresom – K6/K8)
# Za svaku putanju iz scripts/routes.json poredi: <title>, vidljivi tekst (bez skripti i stilova) i skup adresa
# fajlova koje strana učitava (src/href, preračunato prema <base href> ili adresi strane).
# Pokretanje: python -I tools/poredi.py [--novo=dist | --novo=https://simulacije.onrender.com] [--staro=https://kosi-hitac.onrender.com]
# Izlaz: docs/poredjenje.md
import json, os, re, sys, html, time, difflib, urllib.request, urllib.parse
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
arg = lambda k, d: next((a.split('=', 1)[1] for a in sys.argv if a.startswith(f'--{k}=')), d)
STARO = arg('staro', 'https://kosi-hitac.onrender.com').rstrip('/')
NOVO = arg('novo', 'dist').rstrip('/')
routes = json.load(open(os.path.join(ROOT, 'scripts/routes.json'), encoding='utf-8'))

def fetch(u):
    req = urllib.request.Request(urllib.parse.quote(u, safe=':/?=&%'), headers={'User-Agent': 'simulacije-migration-check'})
    with urllib.request.urlopen(req, timeout=60) as r: return r.status, r.read().decode('utf-8', 'replace')
def novo(p):
    if NOVO.startswith('http'): return fetch(NOVO + p)
    f = os.path.join(ROOT, NOVO, *[x for x in p.split('/') if x], 'index.html')
    return (200, open(f, encoding='utf-8').read()) if os.path.exists(f) else (404, '')
def title(h): return html.unescape(re.sub(r'\s+', ' ', (re.search(r'<title[^>]*>(.*?)</title>', h, re.S | re.I) or [0, ''])[1])).strip()
def text(h):
    h = re.sub(r'<(script|style)\b.*?</\1>|<!--.*?-->', ' ', h, flags=re.S | re.I)
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h))).strip()
def refs(h, p):
    b = re.search(r'<base\s[^>]*href\s*=\s*["\']([^"\']*)', h, re.I)
    base = urllib.parse.urljoin('http://x' + p, b.group(1) if b else '/')
    out = set()
    for u in re.findall(r'\s(?:src|href)\s*=\s*["\']([^"\']+)', h):
        if re.match(r'^(?:[a-z][a-z0-9+.-]*:|//|#|<%|\{)', u, re.I): continue
        out.add(urllib.parse.unquote(urllib.parse.urljoin(base, u).replace('http://x', '')))
    return out

rows, n_ok = [], 0
for r in routes:
    p = r['path']
    try: so, ho = fetch(STARO + p)
    except Exception as e: so, ho = str(e)[:40], ''
    sn, hn = novo(p); time.sleep(0.15)
    d = []
    if so != 200 or sn != 200: d.append(f'status staro {so}, novo {sn}')
    if title(ho) != title(hn): d.append(f'naslov: „{title(ho)}“ → „{title(hn)}“')
    to, tn = text(ho), text(hn)
    if to != tn:
        sm = difflib.SequenceMatcher(None, to, tn, autojunk=False)
        ex = [f'„{to[a1:a2][:60]}“ → „{tn[b1:b2][:60]}“' for op, a1, a2, b1, b2 in sm.get_opcodes() if op != 'equal'][:3]
        d.append(f'tekst {sm.ratio():.3f}: ' + '; '.join(ex))
    ro, rn = refs(ho, p), refs(hn, p)
    if ro != rn: d.append(f'fajlovi: samo staro {sorted(ro - rn)[:4]}, samo novo {sorted(rn - ro)[:4]}')
    if d: rows.append((p, d))
    else: n_ok += 1
    print('OK ' if not d else 'RAZ', p, flush=True)

L = [f'# Poređenje strana: {NOVO} ↔ {STARO}', '', f'Napravljeno {time.strftime("%d.%m.%Y %H:%M")} skriptom `tools/poredi.py`.', '',
     f'- Strana: {len(routes)}; **iste: {n_ok}**; sa razlikom: {len(rows)}.',
     '- Poredi se `<title>`, vidljivi tekst (bez `<script>`, `<style>` i komentara) i skup fajlova koje strana učitava (adrese preračunate prema `<base href>`).', '']
if rows:
    L += ['| Putanja | Razlike |', '|---|---|']
    L += [f'| `{p}` | ' + '<br>'.join(x.replace('|', '/') for x in d) + ' |' for p, d in rows]
open(os.path.join(ROOT, 'docs/poredjenje.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print('iste', n_ok, 'razlika', len(rows))
