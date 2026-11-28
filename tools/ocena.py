# 28.11.2026 – metrike za ocenu strana (SEO i sadržaj) iz dist/ – strane iz sitemap.xml
# Pokretanje: python -I tools/ocena.py  → scripts/ocena_metrike.json
import re, os, json, html, collections
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'dist')
sm = open(os.path.join(D, 'sitemap.xml'), encoding='utf-8').read()
paths = re.findall(r'<loc>https://simulacije\.svetprogramiranja\.com([^<]*)</loc>', sm)
routes = {r['path']: r for r in json.load(open(os.path.join(ROOT, 'scripts/routes.json'), encoding='utf-8'))}
def page(p):
    f = os.path.join(D, *[x for x in p.split('/') if x], 'index.html')
    return open(f, encoding='utf-8').read()
def strip(h):
    h = re.sub(r'<(script|style|template|noscript)\b.*?</\1>|<!--.*?-->', ' ', h, flags=re.S | re.I)
    h = re.sub(r'<nav\b.*?</nav>|<footer\b.*?</footer>', ' ', h, flags=re.S | re.I)
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', h))).strip()
SR = re.compile(r'\b(je|su|i|u|na|se|da|za|od|kao|koji|koja|koje|što|pomoću|kretanje|brzina|telo|tela)\b', re.I)
out = {}; descs = collections.Counter(); titles = collections.Counter()
for p in paths:
    h = page(p)
    body = h[h.lower().find('<body'):]
    t = html.unescape((re.search(r'<title[^>]*>(.*?)</title>', h, re.S | re.I) or [0, ''])[1]).strip()
    d = html.unescape((re.search(r'<meta name="description" content="([^"]*)"', h) or [0, ''])[1]).strip()
    h1 = [re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', x))).strip() for x in re.findall(r'<h1\b[^>]*>(.*?)</h1>', re.sub(r'<template\b.*?</template>', '', body, flags=re.S), re.S | re.I)]
    hs = len(re.findall(r'<h[23]\b', re.sub(r'<template\b.*?</template>', '', body, flags=re.S), re.I))
    txt = strip(body)
    words = len(re.findall(r'\w+', txt))
    imgs = re.findall(r'<img\b[^>]*>', re.sub(r'<template\b.*?</template>|<nav\b.*?</nav>|<footer\b.*?</footer>', '', body, flags=re.S))
    noalt = sum(1 for i in imgs if not re.search(r'\balt="[^"]+"', i))
    lang = routes.get(p, {}).get('lang') or ('en' if p.startswith('/en') else 'sr')
    srhits = len(SR.findall(txt)) if lang == 'en' else 0
    out[p] = dict(lang=lang, title=t, tlen=len(t), desc=d, dlen=len(d), h1=h1, h23=hs, words=words, imgs=len(imgs), noalt=noalt,
                  video=len(re.findall(r'youtube\.com/embed|<video', body)), code=len(re.findall(r'<pre\b|class="moj_kod"', body)),
                  ejs=bool(re.search(r'contents_', body)), p5=bool(re.search(r'p5\.min\.js|p5js', body)),
                  pair=routes.get(p, {}).get('pair'), sr_words_on_en=srhits, sample=txt[:600])
    descs[d] += 1; titles[t] += 1
for p, v in out.items():
    v['desc_dup'] = descs[v['desc']]; v['title_dup'] = titles[v['title']]
json.dump(out, open(os.path.join(ROOT, 'scripts/ocena_metrike.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for p, v in out.items():
    print(f"{p:42} {v['lang']} T{v['tlen']:3} D{v['dlen']:3}x{v['desc_dup']} h1:{len(v['h1'])} h2/3:{v['h23']:3} w:{v['words']:5} img:{v['imgs']}/{v['noalt']} vid:{v['video']} code:{v['code']} srEN:{v['sr_words_on_en']}")
