// 28.11.2026 – K2: build statičkog sajta (simulacije.svetprogramiranja.com)
// Pokreće postojeću Express aplikaciju (app.js) lokalno, otvara svaku putanju iz scripts/routes.json
// i čuva HTML u dist/<putanja>/index.html. Zatim kopira statičke fajlove (public/ i ono što strane koriste
// iz node_modules/ i korena projekta). Strane pravi isti kod kao na starom sajtu, pa je sadržaj 1:1.
//
// Jedina izmena HTML-a u ovom koraku: relativne adrese u atributima src/href (npr. "../css/main.css")
// pretvaraju se u apsolutne ("/css/main.css") prema adresi strane na starom sajtu. Tako strana radi
// isto bez obzira da li hosting služi /kosi_hitac ili /kosi_hitac/ (sa kosom crtom).
//
// 28.11.2026 – K4: dopune za novu adresu su u scripts/seo.js (canonical, hreflang, link za jezik, sitemap, robots, 404).
//
// Pokretanje: npm run build      (opcija: node scripts/build.js --lang=sr  – samo srpske strane)
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const seo = require('./seo');   // 28.11.2026 – K4

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PORT = 5600 + Math.floor(Math.random() * 300);
const BASE = `http://127.0.0.1:${PORT}`;
const onlyLang = (process.argv.find(a => a.startsWith('--lang=')) || '').split('=')[1];
const ROOT_FILES = ['ads.txt', 'favicon.ico', 'googleb4db2bf0a91cda26.html'];   // stari server ih služi iz korena projekta

const routes = JSON.parse(fs.readFileSync(path.join(__dirname, 'routes.json'), 'utf8'))
  .filter(r => !onlyLang || r.lang === onlyLang);

function startServer() {
  return new Promise((resolve, reject) => {
    const srv = spawn(process.execPath, ['app.js'], { cwd: ROOT, env: { ...process.env, PORT: String(PORT) }, stdio: ['ignore', 'pipe', 'pipe'] });
    let log = '';
    const onData = d => { log += d; if (log.includes(`Listening on ${PORT}`)) resolve(srv); };
    srv.stdout.on('data', onData); srv.stderr.on('data', d => { log += d; });
    srv.on('exit', code => reject(new Error('server je stao (' + code + '):\n' + log.slice(-2000))));
    setTimeout(() => reject(new Error('server se nije pokrenuo za 30 s:\n' + log.slice(-2000))), 30000);
  });
}

// relativna adresa → apsolutna, prema adresi strane (bez promene apsolutnih, spoljašnjih, #, mailto:, javascript:, data:)
// 28.11.2026 (K3) – osnova je <base href> strane (šablon head.ejs ima <base href="/">), a ne adresa strane.
// Delovi strana bez <head> (contents_*, *_intro_*, simulacija_*) ubacuju se preko fetch u stranu sa <base href="/">, pa i za njih važi "/".
function absolutize(html, pagePath) {
  const b = html.match(/<base\s[^>]*href\s*=\s*["']([^"']*)["']/i);
  const base = new URL(b ? b[1] : '/', new URL(pagePath, 'http://x'));
  return html.replace(/(<[a-zA-Z][^>]*?\s(?:src|href)\s*=\s*)(["'])([^"']*)\2/g, (m, pre, q, url) => {
    if (!url || /^(?:[a-z][a-z0-9+.-]*:|\/\/|\/|#|<%|\{)/i.test(url)) return m;
    const u = new URL(url, base);
    return pre + q + u.pathname + u.search + u.hash + q;
  });
}

function outFile(p) {
  const clean = p.replace(/\/+$/, '');
  return clean === '' ? path.join(DIST, 'index.html') : path.join(DIST, ...clean.split('/').filter(Boolean), 'index.html');
}

function localRefs(html) {
  const refs = new Set();
  for (const m of html.matchAll(/\s(?:src|href)\s*=\s*["'](\/[^"'#?]*)/g)) {
    if (!m[1].startsWith('//') && /\.[a-z0-9]{2,5}$/i.test(m[1])) refs.add(decodeURI(m[1]));
  }
  return refs;
}

(async () => {
  console.log(`build: ${routes.length} putanja${onlyLang ? ' (' + onlyLang + ')' : ''}, port ${PORT}`);
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });
  fs.cpSync(path.join(ROOT, 'public'), DIST, { recursive: true });
  for (const f of ROOT_FILES) if (fs.existsSync(path.join(ROOT, f))) fs.copyFileSync(path.join(ROOT, f), path.join(DIST, f));

  // 28.11.2026 – i18n u app.js (syncFiles) prepisuje locales/*.json dok server radi; posle build-a vraćamo originale
  const LOC = path.join(ROOT, 'locales');
  const locBackup = Object.fromEntries(fs.readdirSync(LOC).map(f => [f, fs.readFileSync(path.join(LOC, f))]));
  const restoreLocales = () => { for (const [f, b] of Object.entries(locBackup)) fs.writeFileSync(path.join(LOC, f), b); };
  const seoIdx = seo.makeIndex(JSON.parse(fs.readFileSync(path.join(__dirname, 'routes.json'), 'utf8')));
  const srv = await startServer();
  const report = { ok: [], greske: [], dodatiFajlovi: [], nedostaju: [] };
  const refs = new Set();
  try {
    for (const r of routes) {
      const res = await fetch(BASE + encodeURI(r.path), { redirect: 'manual' });
      if (res.status !== 200) { report.greske.push(`${res.status} ${r.path}`); continue; }
      let html = absolutize(await res.text(), r.path);
      // 28.11.2026 – stari server šalje "charset=utf-8" u HTTP zaglavlju; statički hosting to ne mora da radi,
      // a <meta charset> je u šablonu tek posle <title> (kasnije od 1024. bajta). Zato se dodaje odmah posle <head>.
      if (!/<meta[^>]*charset/i.test(html.slice(0, 1024))) {
        html = html.replace(/<head(\s[^>]*)?>/i, m => m + '\n<meta charset="utf-8">');
      }
      html = seo.process(html, r, seoIdx);   // 28.11.2026 – K4: canonical, hreflang, jezik, nova adresa, forma
      const f = outFile(r.path);
      fs.mkdirSync(path.dirname(f), { recursive: true });
      fs.writeFileSync(f, html);
      localRefs(html).forEach(x => refs.add(x));
      report.ok.push(r.path);
    }
  } finally { srv.kill(); await new Promise(r => setTimeout(r, 500)); restoreLocales(); }

  // fajlovi koje strane koriste, a nisu u public/: stari server ih je služio iz node_modules/ i korena projekta
  for (const ref of [...refs].sort()) {
    const target = path.join(DIST, ref);
    if (fs.existsSync(target)) continue;
    const from = [path.join(ROOT, 'node_modules', ref), path.join(ROOT, ref)].find(x => fs.existsSync(x) && fs.statSync(x).isFile());
    if (from && !/\.(js|json)$/i.test(ref) || from && from.includes('node_modules')) {
      fs.mkdirSync(path.dirname(target), { recursive: true }); fs.copyFileSync(from, target);
      report.dodatiFajlovi.push(ref + '  ←  ' + path.relative(ROOT, from));
    } else report.nedostaju.push(ref);
  }
  // 28.11.2026 – K4: sitemap.xml, robots.txt, 404.html (zamenjuju stare iz public/)
  if (!onlyLang) {
    fs.writeFileSync(path.join(DIST, 'sitemap.xml'), seo.sitemap(routes, seoIdx));
    fs.writeFileSync(path.join(DIST, 'robots.txt'), seo.robots());
    fs.writeFileSync(path.join(DIST, '404.html'), seo.page404());
  }
  fs.writeFileSync(path.join(ROOT, 'build-izvestaj.json'), JSON.stringify(report, null, 1));
  console.log(`strana: ${report.ok.length}, greške: ${report.greske.length}, dodati fajlovi: ${report.dodatiFajlovi.length}, nedostaju: ${report.nedostaju.length}`);
  if (report.greske.length) console.log('greške:\n  ' + report.greske.join('\n  '));
  if (report.nedostaju.length) console.log('nedostaju:\n  ' + report.nedostaju.join('\n  '));
  process.exit(report.greske.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
