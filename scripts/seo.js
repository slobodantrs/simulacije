// 28.11.2026 – K4: tehničke dopune za statički sajt na simulacije.svetprogramiranja.com
// Menja samo ono što zavisi od adrese sajta i od servera; tekst, slike i simulacije ostaju 1:1.
//   1. canonical  → https://simulacije.svetprogramiranja.com/<putanja>
//   2. hreflang   → stari šablon pravi par prostim dodavanjem/brisanjem "/en" (npr. /en/free_fall → /free_fall, 404);
//                   sada se par uzima iz scripts/routes.json (slugMap starog sajta)
//   3. link za promenu jezika (div.language-switcher) → isti par; ako para nema, početna strana drugog jezika
//   4. apsolutne adrese starog sajta (kosi-hitac.onrender.com, kosi-hitac.herokuapp.com) → nova adresa
//   5. kontakt forma: ruta POST /send-contact ne postoji ni na starom sajtu → forma otvara e-poštu (mailto)
'use strict';
const SITE = 'https://simulacije.svetprogramiranja.com';
const CONTACT = 'kontakt@svetprogramiranja.com';

const norm = p => (p === '/en' ? '/en/' : p);
// 28.11.2026 – Q1: naslovi i opisi strana (scripts/meta.json)
const META = (() => { const m = require('./meta.json'); delete m._napomena; return m; })();

function makeIndex(routes) {
  const byPath = new Map(routes.map(r => [norm(r.path), r]));
  // 28.11.2026 – samostalna strana = ima <head> (popunjava se u process); delovi strana koje simulacija učitava preko fetch nemaju <head>.
  // Naslov nije dobar kriterijum: 6 pravih strana nema <title> (vidi docs/za_kasnije.md).
  const full = new Set();
  return { byPath, full, isPage: r => full.has(norm(r.path)) };
}

function process(html, r, idx) {
  const self = norm(r.path);
  const hasHead = /<head[\s>]/i.test(html);

  if (hasHead) {
    idx.full.add(self);
    // 28.11.2026 – Q5: <html> bez lang atributa (strane simulacija SR/EN) – dodaje se jezik strane (pretraga, čitači ekrana, poruke kviza)
    html = html.replace(/<html\b(?![^>]*\blang=)([^>]*)>/i, (m, a) => '<html lang="' + r.lang + '"' + a + '>');
    // 28.11.2026 – Q1: naslov i opis iz scripts/meta.json (samo za strane koje su tamo navedene)
    const mt = META[self];
    if (mt) {
      const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      if (/<title[^>]*>[\s\S]*?<\/title>/i.test(html)) html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, '<title>' + esc(mt.t) + '</title>');
      else html = html.replace(/<head(\s[^>]*)?>/i, m => m + '\n<title>' + esc(mt.t) + '</title>');
      if (/<meta\s+name=["']description["'][^>]*>/i.test(html)) html = html.replace(/<meta\s+name=["']description["'][^>]*>/i, '<meta name="description" content="' + esc(mt.d) + '" />');
      else html = html.replace(/<\/title>/i, m => m + '\n<meta name="description" content="' + esc(mt.d) + '" />');
    }
    // postojeći canonical iz šablona: zadržava se njegova putanja ako je to strana istog jezika (npr. /kosi_hitac/1 → /kosi_hitac)
    const old = (html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']https?:\/\/[^/"']+([^"']*)["']/i) || [])[1];
    let canon = self;
    if (old) {
      const c = norm(decodeURI(old.replace(/\/+$/, '') || '/'));
      const t = idx.byPath.get(c);
      if (t && t.lang === r.lang) canon = c;
    }
    html = html.replace(/[ \t]*<link\b[^>]*rel=["']canonical["'][^>]*>(\s*<\/link>)?[ \t]*\r?\n?/gi, '');
    html = html.replace(/[ \t]*<link\b(?=[^>]*hreflang)[^>]*>(\s*<\/link>)?[ \t]*\r?\n?/gi, '');
    const tags = [`<link rel="canonical" href="${SITE}${encodeURI(canon)}">`];
    const pair = canon === self && r.pair ? norm(r.pair) : null;
    if (pair) {
      const sr = r.lang === 'sr' ? self : pair, en = r.lang === 'en' ? self : pair;
      tags.push(`<link rel="alternate" hreflang="sr" href="${SITE}${encodeURI(sr)}">`,
                `<link rel="alternate" hreflang="en" href="${SITE}${encodeURI(en)}">`,
                `<link rel="alternate" hreflang="x-default" href="${SITE}${encodeURI(sr)}">`);
    }
    html = html.replace(/<meta charset="utf-8">|<head(\s[^>]*)?>/i, m => m + '\n<!-- 28.11.2026 – canonical i hreflang za simulacije.svetprogramiranja.com (scripts/seo.js) -->\n' + tags.join('\n'));
  }

  // link za promenu jezika
  const other = r.pair ? norm(r.pair) : (r.lang === 'sr' ? '/en/' : '/');
  html = html.replace(/(<div class="language-switcher">[\s\S]*?<a href=")([^"]*)(")/i, (m, a, h, b) => a + other + b);

  // stara adresa → nova
  html = html.replace(/https?:\/\/kosi-hitac\.(?:onrender|herokuapp)\.com/gi, SITE);

  // kontakt forma
  html = html.replace(/<form action="\/send-contact" method="post"/gi,
    `<form action="mailto:${CONTACT}" method="post" enctype="text/plain"`);

  // 28.11.2026 – Q3: JSON-LD (LearningResource / WebSite + BreadcrumbList) i vidljiva putanja (breadcrumb) ispod menija
  if (hasHead && META[self]) html = structured(html, self, r.lang);
  // 28.11.2026 – Q6: prethodna/sledeća simulacija, „napravi sam“ i plan časa za nastavnike (scripts/nastavnici.json)
  if (hasHead) html = lessonBlock(html, self, r.lang);
  return html;
}

// 28.11.2026 – Q6
const NAST = require('./nastavnici.json');
function lessonBlock(html, self, lang) {
  const en = lang === 'en';
  const order = NAST.redosled;
  const i = order.findIndex(o => o[lang] === self);
  if (i < 0) return html;
  const srKey = order[i].sr;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const name = o => o[en ? 'enIme' : 'srIme'];
  const prev = order[i - 1], next = order[i + 1];
  const nav = '<nav class="sp-simnav" aria-label="' + (en ? 'Simulations' : 'Simulacije') + '">' +
    (prev ? '<a class="sp-simnav-prev" href="' + prev[lang] + '"><small>' + (en ? '← Previous simulation' : '← Prethodna simulacija') + '</small>' + esc(name(prev)) + '</a>' : '<span></span>') +
    (next ? '<a class="sp-simnav-next" href="' + next[lang] + '"><small>' + (en ? 'Next simulation →' : 'Sledeća simulacija →') + '</small>' + esc(name(next)) + '</a>' : '<span></span>') + '</nav>';
  const mk = NAST.napraviSam[srKey] && NAST.napraviSam[srKey][lang];
  const make = mk ? '<p class="sp-make">🛠 ' + (en ? 'Build this kind of simulation yourself: ' : 'Napravi ovakvu simulaciju sam: ') +
    '<a href="' + mk[1] + '">' + esc(mk[0]) + '</a></p>' : '';
  // 01.12.2026 – Prioritet 5 (P5.2): link na lekciju serije „Programiraj simulaciju“ (nastavnici.json, ključ „lekcije“)
  const lk = NAST.lekcije && NAST.lekcije[srKey] && NAST.lekcije[srKey][lang];
  const lesson = lk ? '<p class="sp-make">💻 ' + (en ? 'Program it yourself in p5.js: ' : 'Programiraj je sam u p5.js: ') +
    '<a href="' + lk[1] + '">' + esc(lk[0]) + '</a></p>' : '';
  const t = NAST.nastavnici[srKey] && NAST.nastavnici[srKey][lang];
  let teach = '';
  if (t) {
    const L = en ? { sum: 'For teachers – lesson plan', grade: 'Level', goals: 'Lesson goals', flow: 'Suggested lesson flow (45 min)',
      steps: ['Introduction (10 min): a question from everyday life, then the theory and formulas on this page.', 'Work with the simulation (15 min): the activity below, in pairs.', 'Tasks (10 min): the tasks on this page; students check their answers in the simulation.', 'Check your knowledge (5 min): the quiz at the end of the introduction.', 'Discussion (5 min): the questions below.'],
      act: 'Activity with the simulation', q: 'Discussion questions', print: 'Print the lesson plan' }
      : { sum: 'Za nastavnike – plan časa', grade: 'Razred', goals: 'Ciljevi časa', flow: 'Predlog toka časa (45 min)',
      steps: ['Uvod (10 min): pitanje iz svakodnevnog života, zatim teorija i formule sa ove strane.', 'Rad sa simulacijom (15 min): aktivnost ispod, u parovima.', 'Zadaci (10 min): zadaci sa ove strane; učenici rešenja proveravaju u simulaciji.', 'Proveri znanje (5 min): kviz na kraju uvoda.', 'Diskusija (5 min): pitanja ispod.'],
      act: 'Aktivnost sa simulacijom', q: 'Pitanja za diskusiju', print: 'Štampaj plan časa' };
    teach = '<details class="sp-teacher"><summary>👩‍🏫 ' + L.sum + '</summary><div class="sp-teacher-body">' +
      '<p class="sp-teacher-title"><strong>' + esc(name(order[i])) + '</strong> – ' + L.sum.toLowerCase() + '</p>' +
      '<p><strong>' + L.grade + ':</strong> ' + esc(t.razred) + '</p>' +
      '<h3>' + L.goals + '</h3><ul>' + t.ciljevi.map(c => '<li>' + esc(c) + '</li>').join('') + '</ul>' +
      '<h3>' + L.flow + '</h3><ol>' + L.steps.map(s => '<li>' + esc(s) + '</li>').join('') + '</ol>' +
      '<h3>' + L.act + '</h3><p>' + esc(t.aktivnost) + '</p>' +
      '<h3>' + L.q + '</h3><ul>' + t.pitanja.map(c => '<li>' + esc(c) + '</li>').join('') + '</ul>' +
      '<button type="button" class="sp-print">🖨 ' + L.print + '</button></div></details>';
  }
  const block = '\n<!-- 28.11.2026 – Q6: navigacija između simulacija i plan časa (scripts/seo.js, scripts/nastavnici.json) -->\n<section class="sp-lesson">' + nav + make + lesson + teach + '</section>\n';
  // ispred prvog <footer> (omotač footera strane), a ako ga nema – ispred .sp-footer
  const m = html.search(/<footer(\s[^>]*)?>/i);
  return m < 0 ? html : html.slice(0, m) + block + html.slice(m);
}

// 28.11.2026 – Q3: grupe strana za putanju (breadcrumb) i vrstu sadržaja
const GROUPS = [
  { test: p => /^\/(en\/)?(kosi_hitac|slobodan_pad|vertikalan_hitac|kruzno_kretanje|rotacija_diska|ravno_kretanje|masa_i_opruga|matematicko_klatno|simple_pendulum|kretanje_i_grafici|motion_graphs|njutnovi_zakoni_i_trenje|newtons_laws_and_friction|zakon_odrzanja_energije|conservation_of_energy|impuls_i_sudari|momentum_and_collisions|talasi_i_zvuk|waves_and_sound|geometrijska_optika|geometrical_optics|elektricna_kola|electric_circuits|keplerovi_zakoni|keplers_laws|hitac_sa_otporom_vazduha|projectile_with_air_resistance|projectile_motion|free_fall|vertical_throw|circular_motion|disk_rotation|rigid_body_motion|mass_and_spring)$/.test(p),
    sr: ['Simulacije', '/#simulacije'], en: ['Simulations', '/en/#simulacije'], type: ['Interaktivna simulacija', 'Interactive simulation'] },
  { test: p => /^\/(animacija_kruznog_kretanja|klizanje_tela_niz_strmu_ravan|sunce_zemlja_mesec_animacija|upotreba_p5js\/vektori_animacija|en\/circular-motion|en\/inclined-plane-slide|en\/sun_earth_moon_animation|en\/usage_p5js\/vector_animation)$/.test(p),
    sr: ['p5.js', '/p5js'], en: ['p5.js', '/en/p5js'], type: ['Animacija sa kodom', 'Animation with code'] },
  { test: p => /^\/(o_ejsu_primer(_napredno(_2)?)?|en\/ejs-example(-advanced(-2)?)?)$/.test(p),
    sr: ['EJS', '/o_ejsu'], en: ['EJS', '/en/about-ejs'], type: ['Uputstvo', 'Tutorial'] },
  { test: p => /^\/(osp\/|en\/osp\/)/.test(p),
    sr: ['OSP', '/uvod_u_osp'], en: ['OSP', '/en/osp_introduction'], type: ['Uputstvo', 'Tutorial'] },
  // 01.12.2026 – Prioritet 5 (P5.1): lekcije serije „Programiraj simulaciju“
  { test: p => /^\/(programiraj_simulaciju\/|en\/program_a_simulation\/)/.test(p),
    sr: ['Programiraj simulaciju', '/programiraj_simulaciju'], en: ['Program a simulation', '/en/program_a_simulation'], type: ['Uputstvo', 'Tutorial'] },
];
const INFO = /^\/(en\/)?(o-nama|about-us|kontakt|contact|politika_privatnosti|privacy)$/;
function structured(html, self, lang) {
  const en = lang === 'en';
  const home = en ? '/en/' : '/';
  const homeName = en ? 'Physics simulations' : 'Simulacije iz fizike';
  const t = META[self].t, name = t.split(' – ')[0];
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const crumbs = [[homeName, home]];
  if (self !== home) {
    const g = GROUPS.find(x => x.test(self));
    if (g) crumbs.push(en ? g.en : g.sr);
    crumbs.push([name, self]);
  }
  const ld = [];
  if (self === home) {
    ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: homeName, url: SITE + home, inLanguage: lang,
      description: META[self].d, publisher: { '@type': 'Organization', name: 'Svet programiranja', url: 'https://svetprogramiranja.com' } });
    // 12.12.2026 – česta pitanja sa naslovne (views/partials/home_hero.ejs, <details class="sp-faq-item">) → FAQPage, isti tekst kao na strani
    const txt = s => s.replace(/<[^>]+>/g, '').replace(/&#39;|&#039;/g, "'").replace(/&#34;|&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
    const faq = [...html.matchAll(/<details class="sp-faq-item"><summary>([\s\S]*?)<\/summary><div class="sp-faq-odg">([\s\S]*?)<\/div><\/details>/g)]
      .map(m => ({ '@type': 'Question', name: txt(m[1]), acceptedAnswer: { '@type': 'Answer', text: txt(m[2]) } }));
    if (faq.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: lang, mainEntity: faq });
  } else {
    const g = GROUPS.find(x => x.test(self));
    if (!INFO.test(self)) ld.push({ '@context': 'https://schema.org', '@type': 'LearningResource', name: t, description: META[self].d,
      url: SITE + self, inLanguage: lang, isAccessibleForFree: true,
      learningResourceType: g ? g.type[en ? 1 : 0] : (en ? 'Tutorial' : 'Uputstvo'),
      educationalLevel: en ? 'Primary and secondary school' : 'Osnovna i srednja škola',
      about: { '@type': 'Thing', name: en ? 'Physics' : 'Fizika' },
      publisher: { '@type': 'Organization', name: 'Svet programiranja', url: 'https://svetprogramiranja.com' } });
    ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: SITE + c[1] })) });
  }
  const tag = ld.map(o => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>').join('\n');
  html = html.replace(/<\/head>/i, '<!-- 28.11.2026 – Q3: strukturirani podaci (scripts/seo.js) -->\n' + tag + '\n</head>');
  if (self !== home) {
    const bc = '<nav class="sp-breadcrumb" aria-label="' + (en ? 'Breadcrumb' : 'Putanja') + '"><ol>' +
      crumbs.map((c, i) => i < crumbs.length - 1 ? '<li><a href="' + c[1] + '">' + esc(c[0]) + '</a></li>' : '<li aria-current="page">' + esc(c[0]) + '</li>').join('') + '</ol></nav>';
    // 28.11.2026 – ako je meni direktno u <header> (sticky, strane p5.js), putanja ide posle </header>, da ne ostane zalepljena preko sadržaja
    const nm = /<nav class="navbar navbar-expand-lg sp-nav"[\s\S]*?<\/nav>/i.exec(html);
    if (nm) {
      let at = nm.index + nm[0].length;
      const hOpen = html.lastIndexOf('<header', nm.index), hClose = html.lastIndexOf('</header>', nm.index);
      if (hOpen > hClose) { const c = html.indexOf('</header>', at); if (c > 0) at = c + '</header>'.length; }
      html = html.slice(0, at) + '\n<!-- 28.11.2026 – Q3: putanja (scripts/seo.js) -->\n' + bc + html.slice(at);
    }
  }
  return html;
}

function sitemap(routes, idx) {
  const today = new Date().toISOString().slice(0, 10);
  const seen = new Set(); const urls = [];
  for (const r of routes) {
    const p = norm(r.path);
    if (seen.has(p) || !idx.isPage(r) || /\/\d+$/.test(p)) continue;       // bez delova strana i bez /:id varijanti
    seen.add(p);
    const pair = r.pair ? norm(r.pair) : null;
    const alt = pair ? [[r.lang, p], [r.lang === 'sr' ? 'en' : 'sr', pair]].sort()
      .map(([l, u]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${encodeURI(u)}"/>`).join('') : '';
    urls.push(`  <url>\n    <loc>${SITE}${encodeURI(p)}</loc>\n    <lastmod>${today}</lastmod>${alt}\n  </url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<!-- 28.11.2026 – napravio scripts/seo.js -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

const robots = () => `# 28.11.2026 – simulacije.svetprogramiranja.com\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`;

// jednostavna strana 404 (stari server je imao app.use(... render('404')), ali šablon 404 ne postoji)
const page404 = () => `<!DOCTYPE html>
<html lang="sr">
<head>
<meta charset="utf-8">
<!-- 28.11.2026 – strana 404 za simulacije.svetprogramiranja.com (scripts/seo.js) -->
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Strana nije pronađena – Page not found</title>
<link rel="stylesheet" href="/css/bootstrap.min.css">
<link rel="stylesheet" href="/css/main.css">
</head>
<body>
<div class="container py-5">
  <h1>Strana nije pronađena</h1>
  <p>Adresa koju ste otvorili ne postoji. Pogledajte <a href="/">spisak simulacija</a> ili posetite <a href="https://svetprogramiranja.com">svetprogramiranja.com</a>.</p>
  <hr>
  <h2 lang="en">Page not found</h2>
  <p lang="en">The address you opened does not exist. See the <a href="/en/">list of simulations</a> or visit <a href="https://svetprogramiranja.com">svetprogramiranja.com</a>.</p>
</div>
</body>
</html>
`;

module.exports = { makeIndex, process, sitemap, robots, page404, SITE };
