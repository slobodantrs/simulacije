# 28.11.2026 – K1: spisak svih putanja starog sajta (kosi-hitac.onrender.com)
# Izvori: routes/index.js, slugMap iz app.js, public/sitemap.xml, linkovi sa svetprogramiranja.com i linkovi pronađeni obilaskom sajta.
# Za svaku putanju: HTTP status, krajnja adresa posle preusmeravanja, <title>, <html lang>.
# Izlaz: scripts/routes.json (za build) i docs/spisak_putanja.md (za ljude).
# 28.11.2026 – dopuna: razlikuje <a> linkove od <link rel=alternate/canonical> i beleži ko linkuje (do 5 strana)
# Pokretanje: python -I tools/putanje.py   (iz korena projekta)
import re, json, os, sys, time, glob, urllib.request, urllib.error, urllib.parse, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = 'https://kosi-hitac.onrender.com'
SP = 'C:/websites/svetprogramiranja/src/content/'
rd = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()

src = {}                       # putanja -> skup izvora
def add(p, s):
    p = urllib.parse.unquote(p.split('#')[0]).rstrip() or '/'
    if not p.startswith('/'): return
    if p != '/' and p.endswith('/') and p != '/en/': p = p.rstrip('/')
    src.setdefault(p, set()).add(s)

routes_js = re.sub(r'/\*.*?\*/', '', rd('routes/index.js'), flags=re.S)
for m in re.finditer(r"^\s*router\.get\(\s*'([^']+)'", routes_js, re.M):
    r = m.group(1)
    if r in ('/robots.txt', '/sitemap.xml', '/test'): continue
    if not r.startswith('/'): add('/' + r, 'routes(bez /)'); continue
    if ':id' in r:
        base = re.sub(r'/:id\??$', '', r)
        for i in (1, 2, 3, 4, 5): add(f'{base}/{i}', 'routes/:id')
    else: add(r, 'routes')
app = rd('app.js')
sm = app[app.find('const slugMap'):app.find('const slugMapInverse')]
for a, b in re.findall(r"'(/[^']*)'\s*:\s*'(/[^']*)'", sm):
    for p in (a, b):
        if ':id' not in p: add(p, 'slugMap')
for a in re.findall(r"app\.get\('(/[^']+)'", app):
    if ':id' not in a: add(a, 'staro (301)')
for loc in re.findall(r'<loc>https?://[^/<]+(/[^<]*)</loc>', rd('public/sitemap.xml')): add(loc, 'sitemap')
for f in glob.glob(SP + '*.html'):
    for p in re.findall(r'kosi-hitac\.(?:onrender|herokuapp)\.com(/[^"\'\s<>)]*)', open(f, encoding='utf-8').read()): add(p, 'svetprogramiranja')

class NoRedir(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k): return None
opener = urllib.request.build_opener(NoRedir)
def get(p):
    req = urllib.request.Request(BASE + urllib.parse.quote(p, safe='/?=&:'), headers={'User-Agent': 'simulacije-migration-check'})
    try:
        r = opener.open(req, timeout=60); return r.status, None, r.read().decode('utf-8', 'replace')
    except urllib.error.HTTPError as e:
        return e.code, e.headers.get('Location'), ''
    except Exception as e:
        return 0, str(e), ''

res = {}; todo = sorted(src); ref = {}
while todo:
    p = todo.pop(0)
    if p in res: continue
    st, loc, body = get(p); time.sleep(0.2)
    title = html.unescape(re.sub(r'\s+', ' ', (re.search(r'<title[^>]*>(.*?)</title>', body, re.S | re.I) or [None, ''])[1]).strip())
    lang = (re.search(r'<html[^>]*\blang="([^"]*)"', body, re.I) or [None, ''])[1]
    res[p] = {'status': st, 'location': loc, 'title': title, 'lang': lang, 'izvori': sorted(src[p])}
    if st in (301, 302, 307, 308) and loc:
        lp = urllib.parse.urlparse(loc)
        if lp.netloc in ('', 'kosi-hitac.onrender.com'): add(lp.path, 'preusmeravanje'); todo.append(lp.path)
    if st == 200:
        for tag, h in re.findall(r'<(a|link)\s[^>]*?href="([^"]+)"', body, re.I):
            u = urllib.parse.urlparse(urllib.parse.urljoin(BASE + p, h))
            if u.netloc != 'kosi-hitac.onrender.com': continue
            path = u.path
            if re.search(r'\.[a-z0-9]{2,5}$', path, re.I) and not path.endswith('.html'): continue
            add(path, 'link <a>' if tag.lower() == 'a' else 'link <link> (hreflang/canonical)')
            ref.setdefault(urllib.parse.unquote(path).rstrip('/') or '/', set()).add(p)
            q = urllib.parse.unquote(path.split('#')[0]).rstrip() or '/'
            if q != '/' and q.endswith('/') and q != '/en/': q = q.rstrip('/')
            if q not in res and q not in todo: todo.append(q)
    print(st, p, title[:60], flush=True)

for p in res: res[p]['izvori'] = sorted(src.get(p, [])); res[p]['linkuju'] = sorted(ref.get(p, []))[:5]
os.makedirs(os.path.join(ROOT, 'scripts'), exist_ok=True)
json.dump(res, open(os.path.join(ROOT, 'scripts/routes_provera.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ukupno', len(res))
