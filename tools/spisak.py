# 28.11.2026 – K1: iz scripts/routes_provera.json pravi scripts/routes.json (putanje za build) i docs/spisak_putanja.md
# Pravilo: u build ulaze sve putanje sa statusom 200, osim /:id varijanti koje je dodala samo provera (3, 4, 5 …) –
# zadržavaju se /:id strane koje su u sitemap-u ili slugMap-u (npr. /kosi_hitac/1, /kosi_hitac/2).
import json, re, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
r = json.load(open(os.path.join(ROOT, 'scripts/routes_provera.json'), encoding='utf-8'))
app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
sm = app[app.find('const slugMap'):app.find('const slugMapInverse')]
pairs = {a: b for a, b in re.findall(r"'(/[^']*)'\s*:\s*'(/[^']*)'", sm) if ':id' not in a}
inv = {b: a for a, b in pairs.items()}
REAL = {'routes', 'slugMap', 'sitemap', 'svetprogramiranja', 'link <a>', 'preusmeravanje'}
def keep(p, v):
    if v['status'] != 200 or ':' in p: return False   # 28.11.2026 – '/:id' doslovno (greška u sitemap-u) ne ulazi
    # 28.11.2026 (K9) – u build ulaze SVE /:id varijante koje stari sajt služi (status 200), da posle preusmeravanja
    # nijedna stara adresa ne vodi na 404; canonical im pokazuje na glavnu stranu, a u sitemap ne ulaze.
    if re.search(r'/\d+$', p): return True
    return bool(REAL & set(v['izvori']))
pages = {p: v for p, v in sorted(r.items()) if keep(p, v)}
out = []
for p, v in pages.items():
    lang = 'en' if p == '/en' or p.startswith('/en/') else 'sr'
    pair = pairs.get(p) if lang == 'sr' else inv.get(p)
    if p == '/en': pair = '/'
    out.append({'path': p, 'lang': lang, 'pair': pair if pair in pages else None, 'title': v['title']})
json.dump(out, open(os.path.join(ROOT, 'scripts/routes.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

bad = {p: v for p, v in sorted(r.items()) if v['status'] not in (200, 301)}
real_bad = {p: v for p, v in bad.items() if {'sitemap', 'slugMap', 'svetprogramiranja', 'routes'} & set(v['izvori'])}
redir = {p: v for p, v in sorted(r.items()) if v['status'] == 301}
L = ['# Spisak putanja starog sajta (kosi-hitac.onrender.com)', '',
     'Napravljeno 28.11.2026 skriptama `tools/putanje.py` (obilazak sajta) i `tools/spisak.py`. Podaci: `scripts/routes_provera.json` (sve proverene adrese) i `scripts/routes.json` (putanje za build).', '',
     f'- Proverenih adresa: **{len(r)}** (iz `routes/index.js`, `slugMap`, `sitemap.xml`, linkova sa svetprogramiranja.com i linkova na samim stranama).',
     f'- **Strana za statički sajt: {len(out)}** (SR: {sum(1 for o in out if o["lang"]=="sr")}, EN: {sum(1 for o in out if o["lang"]=="en")}).',
     f'- Preusmeravanja 301: {len(redir)} (vidi `docs/preusmeravanja.md`).',
     f'- Adrese koje i sada ne rade, a imaju izvor u kodu/sitemap-u/svetprogramiranja: {len(real_bad)} (tabela na kraju).', '',
     '## Strane (status 200)', '', '| Putanja | Jezik | Par (SR↔EN) | Naslov |', '|---|---|---|---|']
for o in out: L.append(f"| `{o['path']}` | {o['lang']} | {('`'+o['pair']+'`') if o['pair'] else '—'} | {o['title'].replace('|','/')} |")
L += ['', '## Adrese koje i sada ne rade (404/500)', '', '| Adresa | Status | Odakle |', '|---|---|---|']
for p, v in real_bad.items(): L.append(f"| `{p}` | {v['status']} | {', '.join(v['izvori'])} |")
L += ['', '### Pogrešni linkovi za promenu jezika i hreflang',
      f'Još {len(bad) - len(real_bad)} adresa sa statusom 404 nastaje jer stari sajt pravi par jezika prostim dodavanjem ili brisanjem `/en` (npr. sa `/en/free_fall` vodi na `/free_fall`, sa `/kosi_hitac/3` na `/en/kosi_hitac/3`). To su `<link rel="alternate" hreflang>` i link za promenu jezika u meniju. Ispravlja se u K4 pomoću tabele parova (`slugMap`). Spisak: `scripts/routes_provera.json`, status 404.']
open(os.path.join(ROOT, 'docs/spisak_putanja.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print(len(out), 'strana;', len(real_bad), 'stvarno neispravnih;', len(bad) - len(real_bad), 'hreflang/jezik 404')
nopair = [o['path'] for o in out if not o['pair']]
print('bez para:', nopair)
