# Prelazak simulacija na statički sajt `simulacije.svetprogramiranja.com`

Glavni radni dokument, započet 28.11.2026. Ovde se upisuje sve što se radi: koraci, odluke, stanje i šta je ostalo.

Dokument je pisan i za druge Claude sesije. Pre rada pročitaj odeljke 1–3, pa nastavi od prvog koraka koji u tabeli **Stanje** nije označen kao urađen.

- Osnova za ovaj plan je `C:\websites\svetprogramiranja\docs\strategija_simulacije_i_web_servis.md`, sa odlukama od 25.11.2026 (poddomen, statički sajt, API na `api.svetprogramiranja.com`). Ovaj dokument je razrada tačke 6 iz tog fajla.
- Za Claude sesije: pravila rada su u `CLAUDE.md` u korenu ovog foldera.

**Oznake u koracima:**
- **[TI – obavezno]** – mora da uradi vlasnik naloga: Render, GitHub, DNS, Search Console, plaćanje, push.
- **[TI – možeš]** – nije obavezno; uradi ako želiš ili ako imaš vremena.
- **[CLAUDE]** – radi Claude sesija u ovom folderu (`C:\websites\simulacije`).

---

## Stanje

| Korak | Šta | Ko | Stanje |
|---|---|---|---|
| K0 | Odluke i priprema naloga (GitHub repo) | ti | ☑ 28.11.2026 |
| K1 | Kostur projekta, kopija izvora, spisak svih putanja | Claude | ☑ 28.11.2026 |
| K2 | Skripta za build: EJS → statički HTML (SR) | Claude | ☑ 28.11.2026 |
| K3 | Build za EN strane + poređenje sa sadašnjim sajtom | Claude | ☑ 28.11.2026 |
| K4 | Tehničke dopune: canonical, hreflang, sitemap, robots, 404, spisak preusmeravanja | Claude | ☑ 28.11.2026 |
| K5 | Render Static Site (proba na `*.onrender.com`) | ti | ☑ 28.11.2026 – `https://simulacije.onrender.com` |
| K6 | Provera svih putanja na Render probnoj adresi | Claude | ☑ 28.11.2026 |
| K7 | Poddomen: Custom Domain na Render-u + CNAME kod DNS-a | ti | ☑ 28.11.2026 |
| K8 | Provera na `simulacije.svetprogramiranja.com` (HTTPS, sve putanje) | Claude | ☑ 28.11.2026 |
| K9 | Stari servis `kosi-hitac` → 301 na novu adresu | Claude piše kod, ti objavljuješ | ☑ 28.11.2026 |
| K10 | Linkovi na svetprogramiranja.com → novi domen; build; commit | Claude (u folderu svetprogramiranja) | ☑ 28.11.2026 (čeka push) |
| K11 | Google Search Console: svojstvo Domain, sitemap | ti | ☑ 28.11.2026 |
| K12 | Posle 6–12 meseci: provera saobraćaja na staroj adresi | ti | ☐ |
| P1 | Posle prelaska: dizajn naslovne strane i menija | Claude, ti pregledaš | ☑ 28.11.2026 (meni, naslovna, footer, tekst, znak – objavljeno) |
| P2 | Posle prelaska: ispravke iz `docs/za_kasnije.md` (naslovi strana, kontakt adresa …) | Claude | ☑ 28.11.2026; nastavak po planu Q1–Q7 (`docs/ocena_strana_i_plan.md`) |
| P3 | AdSense za simulacije.svetprogramiranja.com | ti | ☑ 28.11.2026 – oglasi se prikazuju, bez novog zahteva |
| P4 | Link „Simulacije iz fizike“ u meniju i footeru svetprogramiranja.com | Claude | ☑ 28.11.2026 (čeka push svetprogramiranja) |

Koraci K2–K4 i K6 su otprilike iste veličine kao jedan korak prevoda (10 strana). Svaki se može raditi u posebnoj sesiji. Posle svakog koraka Claude upisuje u **Dnevnik rada** (na kraju dokumenta) šta je urađeno i šta je sledeće.

API servis (`api.svetprogramiranja.com`, odeljak 5 strategije) je **posebna celina**. Radi se posle K12 ili paralelno, kada bude potreban. Nije uslov za ovaj prelazak.

---

## 1. Odgovori na pitanja (28.11.2026)

### Folder: poseban projekat ili podfolder sajta svetprogramiranja?
**Poseban folder: `C:\websites\simulacije`.** Napravio sam ga 28.11.2026. Ti ne moraš ništa da praviš na disku.

Razlozi:
- Simulacije su poseban sajt sa posebnim build-om. Strane se prave iz EJS šablona, a EJS biblioteke su velike (oko 57 MB). U Astro projektu bi to usporilo build svetprogramiranja.com i mešalo stilove.
- Render Static Site se pravi iz jednog GitHub repozitorijuma. Poseban repo znači da izmena simulacija ne pokreće build svetprogramiranja.com, i obrnuto.
- Stari projekat `C:\websites\kosi-hitac` se **ne menja** do koraka K9. Tamo ostaje Node servis koji sada radi, pa ako nešto krene loše, stari sajt i dalje radi.

### Dokumentacija: gde?
**U `C:\websites\simulacije\docs\`**, odvojeno od dokumentacije sveta programiranja.
- Sva dokumentacija simulacija je u istom repozitorijumu kao i kod, pa je svaka sesija koja radi u tom folderu vidi.
- U `svetprogramiranja\docs\` ostaje samo strategija, sa linkom na ovaj dokument.
- Korak K10 (linkovi na svetprogramiranja.com) se upisuje u oba projekta, jer menja svetprogramiranja.

### Da li sadržaj u početku treba da bude isti kao sada?
**Da – prvo prelazak 1:1, pa tek onda izmene sadržaja.**
- HTML strana (tekst, slike, simulacije, raspored) ostaje isti kao na `kosi-hitac.onrender.com`. Menja se samo ono što zahteva statički sajt: canonical, hreflang, apsolutni linkovi na staru adresu i kontakt forma.
- **Zašto:**
  - Lako se proveri da je prelazak uspeo, jer svaka nova strana mora da izgleda kao stara.
  - Google vidi isti sadržaj na novoj adresi, uz 301 preusmeravanje, pa zadržava pozicije u pretrazi.
  - Ako nešto ne radi, zna se da je uzrok prelazak, a ne nova izmena sadržaja.
- Izmene sadržaja (dizajn kao na svetprogramiranja.com, novi tekstovi, ispravke) idu posle K8, kao posebni koraci. Spisak uočenih problema vodim u `docs/za_kasnije.md`.

---

## 2. Kako radi sadašnji sajt (pregled 28.11.2026)

| Šta | Detalj |
|---|---|
| Projekat | `C:\websites\kosi-hitac`, GitHub `slobodantrs/kosi-hitac`, Render web servis `kosi-hitac.onrender.com` (plaćeni plan) |
| Tehnologija | Node.js + Express. Strane su **EJS šabloni** (`views/pages`, `views/pages-en`, `views/partials`) koje server pravi pri svakom zahtevu. |
| Jezik | paket `i18n` (`locales/sr.json`, `locales/en.json`). Jezik se bira po putanji (`/en/...`), kolačiću `lang` ili parametru `?lang=`. Tabela `slugMap` u `app.js` povezuje SR i EN putanje. |
| Rute | `routes/index.js`, oko 137 GET ruta (SR + EN). Neke imaju delove `/:id` (npr. `/kosi_hitac/1`). |
| Stare putanje | `/Kruzno_Kretanje_MT`, `/Rotacija_Diska`, `/vertikalan_Hitac`, `/kos_Hitac`, `/RavnoKretanjeTocka` (i `/:id`) → 301 na nove (u `app.js`) |
| Statički fajlovi | `public/` (41 MB: `_ejs_library`, css, js, slike, video, zvuk) |
| Server-only stvari | kontakt forma šalje `POST /send-contact`, ali ta ruta **ne postoji** (forma ni sada ne radi); proxy `/analytics` ka Google Analytics; `express-seo` |
| `fetch(a.href)` | stranice simulacija učitavaju svoje delove (`/kosi_hitac/1` …) preko `fetch`. Radiće i na statičkom sajtu ako ti delovi postoje kao fajlovi. |

**Posledica:** statički sajt ne može prosto da kopira folder. Strane moraju da se **unapred naprave (prerender)** iz EJS šablona, za svaki jezik posebno. To radi build skripta (K2–K3).

---

## 3. Tehnička odluka: kako se prave statičke strane

**Plan (K2):**
1. Novi projekat sadrži kopiju izvora iz kosi-hitac: `views/`, `locales/`, `public/`, `controllers/`, `routes/` i `app.js`, bez `node_modules` i bez `.env`.
2. Skripta `scripts/build.js`:
   - pokrene postojeću Express aplikaciju lokalno, na slučajnom portu;
   - otvori svaku putanju sa spiska (`docs/spisak_putanja.md` / `scripts/routes.json`);
   - sačuva HTML u `dist/<putanja>/index.html`;
   - iskopira `public/` u `dist/`;
   - ugasi server.
3. Tako strane ostaju **iste kao sada**, jer ih pravi isti kod. Render pri svakom push-u pokreće `npm ci && npm run build` i objavljuje folder `dist`.

Kasnije (posle K8), ako želiš, build može da se pojednostavi: da direktno pravi strane iz EJS-a, bez Express-a. To nije potrebno za prelazak.

**Otvoreno pitanje – proverava se u K5 (proba na Render-u):** kako Render Static Site služi `/kosi_hitac`.
- Moguće ponašanje: direktno iz `kosi_hitac/index.html`, ili posle preusmeravanja na `/kosi_hitac/` (sa kosom crtom).
- Ako se pojavi preusmeravanje na kosu crtu, u K4/K6 se dodaju pravila „Rewrite“ (bez promene adrese). Putanje moraju ostati iste kao sada.

---

## 4. Koraci

### K0 – Odluke i priprema naloga  **[TI – obavezno]** (≈ 15 min)

1. Pročitaj odeljak 1 i potvrdi u chatu:
   - poseban folder `C:\websites\simulacije`;
   - dokumentacija u `simulacije\docs`;
   - prvo sadržaj 1:1.
2. **Napravi prazan GitHub repozitorijum:**
   1. Otvori https://github.com/new (prijavljen kao `slobodantrs`).
   2. *Repository name*: `simulacije`.
   3. *Description* (može): `Statički sajt sa simulacijama iz fizike – simulacije.svetprogramiranja.com`.
   4. *Public* ili *Private*. Render radi sa oba; za Private Render traži dozvolu za taj repo.
   5. **Ne štikliraj** „Add a README“, „.gitignore“ ni „license“, jer repo mora biti prazan.
   6. Klikni **Create repository** i javi mi u chatu da je napravljen.
3. ~~Zapiši gde je DNS za `svetprogramiranja.com`~~ – **Cloudflare** (javio si 28.11.2026). Lozinke ne upisuj nigde.

**Rezultat:** prazan repo `slobodantrs/simulacije`.

### K1 – Kostur projekta i spisak putanja  **[CLAUDE]**

1. `git init` u `C:\websites\simulacije`. Dodaju se `.gitignore` (`node_modules/`, `dist/`, `.env`), `README.md` i `package.json`.
2. Kopiranje izvora iz `C:\websites\kosi-hitac`: `app.js`, `routes/`, `controllers/`, `views/`, `locales/`, `public/`, `logger.js` i ostalo što `app.js` učitava. Bez `node_modules`, `.env`, `app1.js` i radnih fajlova (`new 1.html` …), koji idu u spisak za kasnije.
3. Iz `routes/index.js` i `slugMap` pravi se **spisak svih putanja**:
   - `docs/spisak_putanja.md` (za ljude): SR putanja, EN par, šablon, napomena;
   - `scripts/routes.json` (za build).
   - Svaka putanja se proveri na sadašnjem sajtu: status i naslov strane.
   - Putanje koje i sada vraćaju grešku idu u `docs/za_kasnije.md`.
4. Spisak starih preusmeravanja (velika slova) → `docs/preusmeravanja.md`.
5. Prvi commit (lokalno).

**[TI – obavezno] posle K1:** push na GitHub, prema komandama koje ću napisati u dnevniku (`git remote add origin …`, `git push -u origin main`).

### K2 – Build skripta, srpske strane  **[CLAUDE]**
1. `scripts/build.js` (odeljak 3).
2. `npm run build` lokalno → `dist/`, sa svim SR stranama.
3. Lokalni pregled (`npx serve dist` ili sličan statički server). Proveriti 5–10 strana u pregledaču, uključujući jednu EJS simulaciju koja se pokreće.
4. Upis u dnevnik: koliko strana je napravljeno i šta ne radi.

### K3 – EN strane i poređenje  **[CLAUDE]**
1. Build i za `/en/...` putanje.
2. Skripta poređenja: za svaku putanju uporedi novu (lokalnu) i staru stranu (`kosi-hitac.onrender.com`) – naslov, broj slika, glavni tekst.
3. Razlike se ili ispravljaju, ili upisuju u `docs/za_kasnije.md`.

### K4 – Tehničke dopune za statički sajt  **[CLAUDE]**
1. `<link rel="canonical" href="https://simulacije.svetprogramiranja.com/...">` na svakoj strani; `hreflang` sr/en gde postoji par (iz `slugMap`).
2. Apsolutni linkovi na `kosi-hitac.onrender.com` / `herokuapp.com` u šablonima (oko 58 mesta) → relativni ili nova adresa.
3. Kontakt forma (`POST /send-contact` ne postoji ni sada):
   - privremeno se zameni linkom `mailto:kontakt@svetprogramiranja.com`;
   - kasnije ide na API servis.
4. `/analytics` proxy:
   - proveri se da li ga neka strana koristi;
   - ako koristi, ide direktno na Google Analytics, uz napomenu.
5. `sitemap.xml` (sve putanje, SR i EN) i `robots.txt` sa linkom na sitemap.
6. Strana `404.html`.
7. `docs/render_pravila.md` – tačan spisak pravila za Render (Redirects/Rewrites), spreman za unos u K5:
   - stare putanje sa velikim slovom → 301;
   - po potrebi, rewrite za putanje bez kose crte.

### K5 – Render Static Site, proba  **[TI – obavezno]** (≈ 20 min)
Uslov: K1–K4 urađeni i push-ovani na GitHub.
1. Otvori https://dashboard.render.com i prijavi se.
2. Gore desno klikni **New +** → **Static Site**.
3. Ako se GitHub repozitorijumi ne vide, klikni **Configure account** / **Connect GitHub** i dozvoli Render-u pristup repou `simulacije`. Možeš izabrati „Only select repositories“ i štiklirati samo njega.
4. Izaberi repo **slobodantrs/simulacije** → **Connect**.
5. Popuni formu:
   - **Name:** `simulacije`. To daje probnu adresu `https://simulacije.onrender.com`; ako je ime zauzeto, Render doda sufiks. Zapiši tačnu adresu.
   - **Branch:** `main`
   - **Root Directory:** prazno
   - **Build Command:** `npm ci && npm run build`
   - **Publish Directory:** `dist`
6. Klikni **Create Static Site** (ili **Deploy Static Site**). Sačekaj da log pokaže „Your site is live“, obično nekoliko minuta.
7. U meniju levo otvori **Redirects/Rewrites** i unesi pravila iz `docs/render_pravila.md`. Za svako pravilo:
   1. klikni **Add Rule**;
   2. upiši *Source* i *Destination*;
   3. izaberi *Action* (`Redirect` sa 301 ili `Rewrite`);
   4. klikni **Save Changes**.
8. Otvori probnu adresu i nekoliko strana: `/kosi_hitac`, `/en/projectile_motion`, `/kos_Hitac`. Poslednja treba da preusmeri.
9. U chatu mi javi tačnu probnu adresu.

**Napomena:** Static Site je besplatan i ne uspavljuje se. Plaćeni servis `kosi-hitac` se u ovom koraku ne dira.

### K6 – Provera probne adrese  **[CLAUDE]**
Skripta otvori svaku putanju sa spiska na probnoj adresi i proveri:
- status 200, odnosno 301 za stara preusmeravanja;
- isti naslov kao na staroj strani;
- da li se učitavaju CSS, JS i EJS biblioteka.

Rezultat se upisuje u dnevnik. Ako treba promena pravila na Render-u, piše se tačno koje.

### K7 – Poddomen `simulacije.svetprogramiranja.com`  **[TI – obavezno]** (≈ 15 min + čekanje DNS-a)
Uslov: K6 bez grešaka.
1. **Render:** otvori Static Site `simulacije` → levo **Settings** → odeljak **Custom Domains** → **Add Custom Domain**.
2. Upiši `simulacije.svetprogramiranja.com` → **Save**.
3. Render prikaže šta treba upisati u DNS. Najčešće je to **CNAME** zapis sa vrednošću `simulacije.onrender.com`, odnosno tačnom probnom adresom bez `https://`. Ostavi tu stranu otvorenu.
4. **DNS je na Cloudflare-u** (potvrđeno 28.11.2026):
   1. Otvori https://dash.cloudflare.com i prijavi se.
   2. Na spisku izaberi domen **svetprogramiranja.com**.
   3. Levo otvori **DNS** → **Records**.
   4. Klikni **Add record** i popuni:
      - **Type:** `CNAME`
      - **Name:** `simulacije` (Cloudflare sam doda `.svetprogramiranja.com`)
      - **Target:** adresa koju je dao Render, npr. `simulacije.onrender.com` (bez `https://` i bez `/`)
      - **Proxy status:** isključi narandžasti oblak, da piše **DNS only** (siv oblak). U ovom koraku je to obavezno: sa uključenim proxy-jem Render ne može da proveri domen i izda sertifikat.
      - **TTL:** `Auto`
   5. Klikni **Save**.
   6. **Postojeće zapise ne menjaj:** `svetprogramiranja.com`, `www` i sve ostalo ostaje kako jeste.
   7. **[TI – možeš]** Kasnije, kada sve radi, proxy (narandžasti oblak) može da se uključi radi keša. Tada u Cloudflare → **SSL/TLS** mora biti **Full** ili **Full (strict)**, nikako „Flexible“, inače nastaje beskonačno preusmeravanje. Preporuka je da ostane **DNS only**: Render već služi sajt preko svog CDN-a.
5. Vrati se na Render → kod domena klikni **Verify**. Ako javi da zapis još nije vidljiv, sačekaj 10–30 min (ponekad do nekoliko sati) i probaj ponovo.
6. Kada je domen verifikovan, Render sam izda HTTPS sertifikat (status „Certificate Issued“). To traje nekoliko minuta.
7. Otvori https://simulacije.svetprogramiranja.com/kosi_hitac i javi mi da radi.

### K8 – Provera na poddomenu  **[CLAUDE]**
- Ista skripta kao u K6, sada na `https://simulacije.svetprogramiranja.com`.
- Dodatno se proveri HTTPS: sertifikat važi, a `http://` preusmerava na `https://`.

### K9 – Stari servis preusmerava  **[CLAUDE piše kod, TI – obavezno objavljuješ]**
Uslov: K8 bez grešaka.
1. Claude radi u `C:\websites\kosi-hitac`, u novoj grani `preusmeravanje-na-simulacije`:
   - u `app.js`, pre svih ruta, dodaje pravilo: svaki GET zahtev → **301** na `https://simulacije.svetprogramiranja.com` + ista putanja i parametri;
   - stari kod strana ostaje u fajlovima, ne briše se;
   - jednostavan brojač u logu pokazuje koliko je preusmerenih zahteva.
2. **[TI – obavezno]**:
   1. pregledaj izmenu i spoji granu u `main`;
   2. push, pa Render sam objavi servis `kosi-hitac`;
   3. otvori `https://kosi-hitac.onrender.com/kosi_hitac` – treba da završi na novoj adresi.
3. **[TI – možeš]** Prebaci servis `kosi-hitac` na besplatan plan (Render → servis → **Settings** → **Instance Type** → Free), osim ako ga planiraš za API (odeljak 5 strategije). Preusmeravanja rade i na besplatnom planu; samo prvi zahtev posle pauze traje 30–60 s.

### K10 – Linkovi na svetprogramiranja.com  **[CLAUDE, u folderu svetprogramiranja]**
- Svi linkovi `kosi-hitac.onrender.com` → `simulacije.svetprogramiranja.com`, sa istom putanjom (sada 16 linkova na 8 strana; broj proveriti ponovo).
- Svaka izmena dobija komentar sa datumom; posle toga build i provere (`seo:check`, `links:check`) i commit.
- **[TI – obavezno]** push.

### K11 – Google Search Console  **[TI – obavezno]** (≈ 15 min)
1. Otvori https://search.google.com/search-console.
2. Ako svojstvo tipa **Domain** za `svetprogramiranja.com` još ne postoji:
   1. **Add property** → **Domain** → upiši `svetprogramiranja.com`;
   2. Google da TXT zapis (`google-site-verification=…`). Dodaj ga u **Cloudflare → svetprogramiranja.com → DNS → Records → Add record**: **Type:** `TXT`, **Name:** `@`, **Content:** taj tekst, **TTL:** Auto → **Save**;
   3. vrati se u Search Console i klikni **Verify**.
   - Ovo svojstvo pokriva i `simulacije.` i sve druge poddomene.
3. Levo otvori **Sitemaps** → upiši `https://simulacije.svetprogramiranja.com/sitemap.xml` → **Submit**.
4. **[TI – možeš]** U starom svojstvu za `kosi-hitac.onrender.com`, ako postoji, upotrebi **Settings → Change of address**. To nije uvek dostupno za onrender.com adrese; 301 preusmeravanja ionako rade svoj posao.

### K12 – Posle 6–12 meseci  **[TI]**
- U Render logovima servisa `kosi-hitac` pogledaj da li još ima preusmerenih zahteva (brojač iz K9).
- Kada mesecima nema zahteva, servis može da se ugasi ili prepusti API-ju.
- Preporuka iz strategije: preusmeravanja čuvati dok god servis postoji.

---

## 4a. Posle prelaska (P1–P3) – dodato 28.11.2026

Ovi koraci počinju **posle K8** (sajt radi na `simulacije.svetprogramiranja.com`). Pravilo „sadržaj 1:1“ tada više ne važi.

### P1 – Dizajn naslovne strane i menija  **[CLAUDE, TI – obavezno pregledaš]**
- Naslovna strana (`/` i `/en/`) i meni (`views/partials/header.ejs`) se uređuju **u izvoru** (EJS šabloni), ne u `dist/`.
- Predlog: izgled usklađen sa svetprogramiranja.com (boje, font, meni koji radi na telefonu), kartice simulacija sa slikom i kratkim opisom.
- Postupak:
  1. Claude napravi predlog i proveri ga lokalno na telefonskoj i desktop širini;
  2. ti pregledaš snimke ekrana ili lokalni pregled;
  3. tek tada push, posle čega Render sam objavi.
- Putanje se ne menjaju. Posle izmene `python -I tools/poredi.py` pokazuje samo očekivane razlike, na naslovnoj strani i u meniju.
- Veličina: 1–2 koraka (naslovna SR+EN, pa meni).

### P2 – Ispravke iz `docs/za_kasnije.md`  **[CLAUDE]**
- Naslovi (`<title>`) i opisi za 6 strana bez naslova, kontakt adresa, stare greške u rutama i ostalo sa spiska. Radi se po potrebi, u koracima.

### P3 – AdSense  **[TI – obavezno]**
- **Stanje (provereno 28.11.2026):**
  - stari sajt i svetprogramiranja.com koriste **isti AdSense nalog** (`pub-5922755666309688`);
  - na svetprogramiranja.com postoji `ads.txt` sa tim nalogom;
  - AdSense kod je u šablonu `views/partials/head.ejs`, pa je i na svim novim stranama.
- **Za poddomen se po pravilu ne podnosi poseban zahtev.** AdSense odobrava glavni domen (`svetprogramiranja.com`), a odobrenje važi i za njegove poddomene. Važeći `ads.txt` je onaj na glavnom domenu, a on već postoji.
- **Kada tačno:**
  1. **Sada (bilo kada):** u AdSense → **Sites** proveri status `svetprogramiranja.com`.
     - Ako piše **Ready**, za simulacije ne treba novi zahtev;
     - ako piše „Needs attention“ ili „Getting ready“, javi mi poruku.
  2. **Posle K8:** otvori 2–3 strane na `simulacije.svetprogramiranja.com` i proveri da li se oglasi prikazuju. Novim adresama ponekad treba dan-dva.
  3. **Posle P1 i P2:** ako AdSense ipak traži da se poddomen pregleda (Sites → Add site → `simulacije.svetprogramiranja.com`), zahtev se podnosi tek tada. Pregledač tada vidi sređenu naslovnu stranu, meni, naslove strana i politiku privatnosti. Odbijanje zbog „low value content“ ili lošeg rasporeda je češće kod nesređenih strana.
- **Ne podnositi zahtev pre K8:** na probnoj adresi `*.onrender.com` AdSense ne može da se odobri (adresa nije tvoja).

---

## 5. Pravila rada (sažetak, detaljno u `CLAUDE.md`)
- Ništa se ne briše u `C:\websites\kosi-hitac` – stari sajt mora da radi do K9.
- Putanje simulacija se ne menjaju (`/kosi_hitac`, `/en/projectile_motion` …).
- Prvo sadržaj 1:1; izmene sadržaja tek posle K8, i upisuju se u `docs/za_kasnije.md`.
- Push, Render, DNS i Search Console radi vlasnik; Claude piše tačne korake.
- Svaka izmena koda dobija komentar sa datumom.

---

## Dnevnik rada

### 28.11.2026 – priprema (Claude)
- Pregledan je projekat `C:\websites\kosi-hitac` (odeljak 2): EJS + i18n, oko 137 ruta, 41 MB statičkih fajlova. Kontakt forma ni sada ne radi (nema rute `POST /send-contact`).
- Napravljeni su folder `C:\websites\simulacije`, ovaj dokument i `CLAUDE.md`.
- **Sledeće:** K0 (ti) – potvrda odluka i prazan GitHub repo `simulacije`. Posle toga K1 (Claude).

### 28.11.2026 – K0 (ti) i K1 (Claude)
- **K0:** odluke potvrđene; napravljen je prazan repo `slobodantrs/simulacije`.
- **K1 – urađeno:**
  - `git init` (grana `main`), `.gitignore` (`node_modules/`, `dist/`, `.env`, `*.log`).
  - Izvor je kopiran iz poslednjeg commit-a projekta kosi-hitac (`16a04cf`) pomoću `git archive`, dakle samo fajlovi koji su u git-u. Nisu kopirani `node_modules`, `.env`, `app1.js`, `Procfile` ni `broken_links.txt`. Stari folder nije menjan.
  - `tools/putanje.py` obilazi stari sajt: putanje iz `routes/index.js`, `slugMap`, `sitemap.xml` i sa svetprogramiranja.com, plus svi linkovi pronađeni na stranama. Proverenih adresa je 339.
  - `tools/spisak.py` od toga pravi `scripts/routes.json` (**134 putanje za build: 66 SR, 68 EN**) i `docs/spisak_putanja.md` (tabela sa parovima SR↔EN i naslovima).
  - `docs/preusmeravanja.md`: 5 starih 301 pravila i 6 predloga za stare adrese koje danas vode na 404.
- **Nalazi** (detalji u `docs/za_kasnije.md`):
  - Link za promenu jezika i `hreflang` na starom sajtu prave pogrešne parove; 127 adresa vodi na 404. To se ispravlja u K4.
  - 11 adresa ne radi ni sada (404/500), među njima `/slobodan_pad_intro_2` i dva linka sa svetprogramiranja.com.
  - 69 putanja nema `<title>`. Većinom su to delovi strana koje simulacija učitava preko `fetch`.
- **[TI – obavezno] sada:** push na GitHub. U cmd-u:
  ```
  cd /d C:\websites\simulacije
  git remote add origin https://github.com/slobodantrs/simulacije.git
  git push -u origin main
  ```
  Push prenosi oko 57 MB (EJS biblioteke, video, slike), pa može da potraje nekoliko minuta.
- **Sledeće:** K2 (Claude) – `npm install`, skripta `scripts/build.js`, lokalni build srpskih strana u `dist/`.

### 28.11.2026 – K2 (Claude): build skripta, srpske strane
- Push iz K1 je urađen.
- `npm ci` (206 paketa); u `package.json` dodati `"build": "node scripts/build.js"` i `"engines": {"node": ">=20"}`.
- `scripts/build.js`:
  - pokrene `app.js` na slučajnom portu, otvori svaku putanju iz `scripts/routes.json` i sačuva `dist/<putanja>/index.html`;
  - kopira `public/` i fajlove iz korena (`ads.txt`, `favicon.ico`, Google verifikacija);
  - fajlove koje strane traže iz `node_modules` doda sam;
  - izveštaj piše u `build-izvestaj.json` (nije u git-u).
  - Opcija `--lang=sr` pravi samo srpske strane.
- **Tehničke izmene HTML-a** (sadržaj se ne menja):
  1. Relativne adrese u `src`/`href` pretvaraju se u apsolutne prema adresi strane na starom sajtu. Strana tako radi isto i kada hosting doda kosu crtu na kraj (`/kosi_hitac/`).
  2. `<meta charset="utf-8">` se dodaje odmah posle `<head>`. U šablonu je posle `<title>`, a stari server je kodnu stranu slao u HTTP zaglavlju. Bez ove izmene lokalni server je prikazivao pogrešna slova.
- **Rezultat:** 66/66 SR strana bez greške.
- **Provera:**
  - lokalni statički server (`python -m http.server --directory dist`);
  - u pregledaču je otvoren `/kosi_hitac`, a simulacija je učitana klikom (fetch radi, konzola bez grešaka);
  - za 23 glavne SR strane proveren je svaki fajl koji strana traži (CSS, JS, slike). Sve se učitava, osim 6 fajlova koji ne rade ni na starom sajtu (`docs/za_kasnije.md`).
- **Za tebe:** ništa obavezno. **[TI – možeš]** odobriti ispravku relativnih putanja (OSP slike, animacija vektora) pre prelaska; ona menja HTML, pa po pravilu 1:1 čeka K8.
- Napomena: i18n u `app.js` (`syncFiles: true`) prepisuje `locales/*.json` dok server radi. Build zato sačuva originale i vrati ih posle rada. Na Render-u to nije važno, jer se tamo fajlovi ne commit-uju.
- **Sledeće:** K3 (Claude) – EN strane i skripta poređenja nove i stare strane.

### 28.11.2026 – K3 (Claude): EN strane i poređenje sa starim sajtom
- Pun build: **134/134 strane** (66 SR + 68 EN), bez grešaka i bez fajlova koji nedostaju.
- **Ispravljena greška iz K2.** Šablon `views/partials/head.ejs` ima `<base href="/">`, pa pregledač relativne adrese računa od korena sajta, a ne od adrese strane. Funkcija za apsolutne adrese u `scripts/build.js` sada koristi `<base href>`. Za delove strana bez `<head>` koristi `/`, jer se ti delovi ubacuju u stranu sa `<base href="/">`.
  - Posledica: beleška iz K2 da „slike i skripte ne rade ni na starom sajtu“ bila je **pogrešna** i ispravljena je u `docs/za_kasnije.md`.
  - Build dodaje 6 OSP slika na adresu `/public/images/OSP/...`, jer ih neke strane traže tako, a stari server ih je služio iz korena projekta.
- **Poređenje** (`tools/poredi.py`, izveštaj `docs/poredjenje.md`):
  - za svaku od 134 putanje porede se `<title>`, vidljivi tekst i skup fajlova koje strana učitava, između `dist/` i `kosi-hitac.onrender.com`;
  - **sve 134 strane su iste.**
- **U pregledaču** (lokalni statički server): na 26 glavnih EN strana proverena su 450 učitavanja fajlova i sva rade. Animacija vektora (`/upotreba_p5js/vektori_animacija`) učitava svoju skriptu.
- Skripta poređenja radi i sa adresom umesto foldera, pa se ista koristi u K6 i K8: `python -I tools/poredi.py --novo=https://….onrender.com`.
- **DNS je na Cloudflare-u.** Koraci K7 i K11 su prepravljeni za Cloudflare.
- **Sledeće:** K4 (Claude):
  - canonical i hreflang (ispravni parovi iz `slugMap`), link za promenu jezika;
  - linkovi na staru adresu, kontakt forma;
  - `sitemap.xml`, `robots.txt`, `404.html`;
  - `docs/render_pravila.md`.

### 28.11.2026 – K4 (Claude): tehničke dopune za novu adresu
- Novi modul `scripts/seo.js`, koji `scripts/build.js` poziva za svaku stranu:
  1. **canonical** → `https://simulacije.svetprogramiranja.com/<putanja>`. Gde je šablon imao canonical na glavnu stranu (npr. `/kosi_hitac/1` → `/kosi_hitac`), to je zadržano.
  2. **hreflang** sr/en/x-default iz parova u `scripts/routes.json` (`slugMap`). Stari šablon je pravio pogrešne parove dodavanjem ili brisanjem `/en`, što je davalo 404.
  3. **Link za promenu jezika** (`div.language-switcher`) vodi na isti par. Ako para nema, vodi na početnu stranu drugog jezika.
  4. **Stara adresa** `kosi-hitac.onrender.com` / `herokuapp.com` → nova, u svim stranama (og:url, linkovi). Izuzetak je jedan `meta author`.
  5. **Kontakt forma:** `POST /send-contact` (ne postoji) zamenjen je sa `mailto:kontakt@svetprogramiranja.com`.
  6. `dist/sitemap.xml` sadrži 48 samostalnih strana sa hreflang parovima, bez delova strana i `/:id` varijanti. Napravljeni su i `dist/robots.txt` (sa linkom na sitemap) i `dist/404.html` (SR + EN).
- Proxy `/analytics` iz `app.js` ne koristi nijedna strana; nije potreban.
- `docs/render_pravila.md`:
  - 10 obaveznih pravila 301 (stare putanje sa velikim slovom);
  - 9 preporučenih (stare adrese koje danas daju 404);
  - provera kose crte na kraju adrese;
  - neobavezna zaglavlja `noindex` za delove strana.
- **Provera:**
  - build 134/134;
  - poređenje sa starim sajtom: i dalje 134/134 iste (tekst, naslovi, fajlovi);
  - svi canonical, hreflang, linkovi za jezik i adrese iz sitemap-a vode na postojeće strane (0 neispravnih);
  - u stranama nema stare adrese, osim `meta author`.
- **Pitanje (28.11.2026): javni ili privatni GitHub repo?** Javni je u redu. Sadržaj je ionako javni sajt, a u repou nema tajni: `.env` nije kopiran, a pretraga po rečima password/secret/api key/token nije našla ništa osim koda biblioteka. Privatni repo takođe radi sa Render-om (u K5 treba dati pristup tom repou). Pravilo i ubuduće: tajne nikad u repo, samo u Render → Environment.
- **[TI – obavezno] sada:**
  1. push na GitHub: `cd /d C:\websites\simulacije`, pa `git push`;
  2. zatim **K5** (Render Static Site), po uputstvu iz odeljka 4 i `docs/render_pravila.md`.
- **Sledeće posle K5:** K6 (Claude) – provera svih putanja na probnoj adresi: `python -I tools/poredi.py --novo=https://<probna adresa>`.

### 28.11.2026 – K5 (ti) i K6 (Claude): probna adresa `https://simulacije.onrender.com`
- **K5:** Static Site je napravljen. Build na Render-u: 134/134 strane, bez grešaka (Node 26.13.1). Pravila iz `docs/render_pravila.md`, odeljak 1, su unesena.
- **K6 – provera:**
  - **Poređenje sa starim sajtom** (`tools/poredi.py --novo=https://simulacije.onrender.com`): sve 134 strane iste (naslov, tekst, fajlovi).
  - **Fajlovi:** svih 153 CSS/JS/slike/EJS fajla koje strane traže vraćaju 200.
  - **Kosa crta na kraju:** Render služi i `/kosi_hitac` i `/kosi_hitac/` direktno, bez preusmeravanja. Pravilo za kosu crtu ne treba.
  - **UTF-8:** Render šalje `text/html; charset=utf-8`, pa se i delovi strana bez `<head>` prikazuju ispravno.
  - **404:** nepostojeća adresa vraća 404 sa našom stranom `404.html`. `sitemap.xml` i `robots.txt` su dostupni.
  - **Preusmeravanja bez `*` rade** (`/kos_Hitac` → `/kosi_hitac`, 301).
  - **Problem:** pravila sa `*` šalju na doslovnu adresu `/kosi_hitac/:splat`, jer Render ne podržava `:splat` u odredištu.
- **[TI – obavezno] ispravka 5 pravila** (Render → simulacije → Redirects/Rewrites): kod pravila 1, 3, 5, 7 i 9 (Source sa `/*`) promeni **Destination** tako da bude bez `/:splat`:
  - `/Kruzno_Kretanje_MT/*` → `/kruzno_kretanje`
  - `/Rotacija_Diska/*` → `/rotacija_diska`
  - `/vertikalan_Hitac/*` → `/vertikalan_hitac`
  - `/kos_Hitac/*` → `/kosi_hitac`
  - `/RavnoKretanjeTocka/*` → `/ravno_kretanje`
  - Klikni **Save Changes**. Stare adrese sa brojem (npr. `/kos_Hitac/1`) tako vode na glavnu stranu simulacije, a to je dovoljno.
- **[TI – možeš, preporuka]** Unesi i pravila 11–19 iz odeljka 2 u `docs/render_pravila.md`. Sada te adrese daju 404, a na neke vode linkovi sa svetprogramiranja.com.
- `package.json`: `"engines": {"node": "22.x"}`, umesto `>=20`, da Render ne prelazi sam na najnoviju verziju Node-a. Posle sledećeg push-a build ide sa Node 22.
- **Novo u planu:** odeljak 4a – P1 (dizajn naslovne strane i menija), P2 (ispravke iz `za_kasnije.md`), P3 (AdSense: kada i kako).
- **Sledeće:** K7 (ti) – Custom Domain na Render-u i CNAME na Cloudflare-u (uputstvo u K7).

### 28.11.2026 – K7 (ti) i K8 (Claude): sajt radi na `https://simulacije.svetprogramiranja.com`
- **K7:**
  - Render Custom Domain je dodat. Plan ima 2 besplatna custom domena, koja su već zauzeta, pa treći košta **$0.25 mesečno** (odluka vlasnika).
  - Cloudflare: `CNAME simulacije → simulacije.onrender.com`, **DNS only**.
  - Pravila sa `*` su ispravljena (bez `:splat`), a unesena su i preporučena pravila 11–19.
- **K8 – provera:**
  - DNS: `simulacije.svetprogramiranja.com` je CNAME na `simulacije.onrender.com`;
  - HTTPS sertifikat važi, a `http://` daje 301 na `https://`;
  - poređenje sa starim sajtom (`tools/poredi.py --novo=https://simulacije.svetprogramiranja.com`): **134/134 iste**;
  - svih 153 fajla (CSS/JS/slike/EJS) vraćaju 200;
  - preusmeravanja: `/kos_Hitac`, `/kos_Hitac/1`, `/RavnoKretanjeTocka/2`, `/simulacija_Kos_Hitac` i `/test` → 301 na pravu stranu;
  - nepostojeća adresa → 404; `sitemap.xml` i `robots.txt` → 200;
  - u pregledaču je otvorena `/kosi_hitac` i učitana simulacija: EJS se pokrenuo, a u konzoli nema grešaka ni neuspelih zahteva.
- **Uočeno u Cloudflare DNS-u:** već postoji TXT zapis `google-site-verification=…` za `svetprogramiranja.com`. Svojstvo **Domain** u Search Console je verovatno već potvrđeno, pa se u K11 verovatno samo šalje sitemap.
- **Sledeće:**
  - **K9** – stari servis `kosi-hitac` preusmerava na novu adresu (301): Claude piše kod u grani `preusmeravanje-na-simulacije` u `C:\websites\kosi-hitac`, ti pregledaš, spajaš i objavljuješ;
  - zatim **K10** (linkovi na svetprogramiranja.com) i **K11** (Search Console).
  - **P3 (AdSense):** sada je pravo vreme da proveriš da li se oglasi prikazuju na novoj adresi (odeljak 4a).

### 28.11.2026 – K9 (Claude): stari servis preusmerava – čeka objavljivanje
- `C:\websites\kosi-hitac`, nova grana **`preusmeravanje-na-simulacije`**, commit `dd650e3`. Grana nije push-ovana.
- U `app.js`, odmah posle `const PORT = …`, dodato je pravilo pre svih ostalih:
  - svaki GET/HEAD zahtev → **301** na `https://simulacije.svetprogramiranja.com` + ista putanja i parametri;
  - izuzeci: `/health` (vraća `ok`) i `/v1/…` (budući API);
  - brojač u logu (`[preusmeravanje] ukupno N …` na svakih 100 zahteva) služi za K12;
  - stari kod strana je ostao u fajlovima, ništa nije obrisano.
- **Provera (lokalno, `PORT=5977`):**
  - `/`, `/kosi_hitac`, `/kosi_hitac/1?lang=en`, `/en/free_fall` i `/css/main.css` → 301 na istu putanju na novom sajtu;
  - `/kos_Hitac` → novi sajt, koji dalje preusmerava na `/kosi_hitac`;
  - `/health` → 200 `ok`.
  - `locales/*.json` su vraćeni na original posle testa.
- Tvoja necommit-ovana izmena `views/partials/head.ejs` (prazni redovi) nije dirana i nije u commit-u.
- **[TI – obavezno] objavljivanje.** U cmd-u, redom:
  ```
  cd /d C:\websites\kosi-hitac
  git switch main
  git merge preusmeravanje-na-simulacije
  git push
  ```
  - Render sam objavi servis `kosi-hitac`, ako je uključen Auto-Deploy. Ako nije: Render → kosi-hitac → **Manual Deploy** → **Deploy latest commit**.
  - Posle 2–3 minuta otvori `https://kosi-hitac.onrender.com/kosi_hitac`; treba da završi na `https://simulacije.svetprogramiranja.com/kosi_hitac`. Javi mi i proveriću sve stare adrese skriptom.
- **[TI – možeš]**:
  - Render → kosi-hitac → **Settings → Health Check Path** → `/health`.
  - Plan servisa: ako `kosi-hitac` neće postati API (odeljak 5 strategije), može na **Free** (Settings → Instance Type). Preusmeravanja rade i na besplatnom planu; prvi zahtev posle pauze traje 30–60 s. Ako planiraš API, ostavi kako jeste.
- **Sledeće:** posle objave – provera starih adresa (Claude), pa K10 (linkovi na svetprogramiranja.com).

### 28.11.2026 – K9: objavljeno (ti) i provera (Claude)
- Grana je spojena u `main` i push-ovana. Render je objavio `kosi-hitac` (commit `dd650e3`); u logu se vidi `[preusmeravanje] ukupno 1 …`.
  - Render za taj servis i dalje koristi **Node 14.17.0** (zastareo) i `yarn`. Za preusmeravanje je to svejedno; upisano u `za_kasnije.md`.
- **Provera svih starih adresa** (201 adresa koju je stari sajt služio sa 200 ili 301):
  - 139 → 301 na istu putanju na novom sajtu, gde strana vraća 200;
  - 62 → 301 na novom sajtu daje 404. To su numerisane varijante (`/kosi_hitac/3`, `/en/disk_rotation/1` …) koje sam u K1 izostavio iz build-a, jer ih ništa ne linkuje.
- **Ispravka:** `tools/spisak.py` sada uključuje sve numerisane varijante koje je stari sajt služio.
  - Build: **194 strane** (bilo je 134); sitemap ostaje 48 strana.
  - Te strane imaju canonical na glavnu stranu (npr. `/kosi_hitac`).
  - Literal `/…/:id` iz starog sitemap-a i dalje ne ulazi.
- **Poređenje sa starim sajtom više nije moguće** – stara adresa sada preusmerava na novu. Poslednje pravo poređenje je iz K8 (134/134 iste); `docs/poredjenje.md` je ostavljen u tom stanju.
- **[TI – obavezno]:** push projekta simulacije (`cd /d C:\websites\simulacije`, pa `git push`). Render tada napravi i 60 numerisanih strana. Posle toga ću ponovo proveriti da sve stare adrese daju 200.
- **[TI – možeš]:** prelazak `kosi-hitac` na Free plan (Settings → Instance Type), ako servis neće biti API.
- **Sledeće:** K10 (Claude) – linkovi na svetprogramiranja.com.

### 28.11.2026 – posle push-a simulacija i K10 (Claude)
- **Ponovna provera starih adresa:** od 201 adrese koje je stari sajt služio, **199** sada preko 301 završavaju na stranici koja radi (200). Preostale 2 su doslovno `/upotreba_p5js/vektori_animacija/:id` i `/en/usage_p5js/vector_animation/:id`, iz greške u starom sitemap-u; to nisu prave strane.
- **K10** (projekat svetprogramiranja, commit „Simulacije: linkovi na kosi-hitac…“):
  - u 28 strana zamenjena su **74** pominjanja `kosi-hitac.onrender.com` / `kosi-hitac.herokuapp.com` sa `https://simulacije.svetprogramiranja.com`, u linkovima i u vidljivom tekstu;
  - `/kos_Hitac` → `/kosi_hitac`, da se preskoči jedno preusmeravanje;
  - svaka strana dobila je komentar sa datumom; komentari i `<template class="duplikat">` nisu menjani (stari linkovi su tamo samo kao sačuvan stari sadržaj).
  - `npm run build`, `seo:check` i `links:check`: bez grešaka.
- **[TI – obavezno]:** push projekta svetprogramiranja (`cd /d C:\websites\svetprogramiranja`, pa `git push`).
- **Sledeće:**
  - **K11 (ti):** Search Console. TXT zapis `google-site-verification` već postoji na Cloudflare-u, pa je svojstvo Domain verovatno već tu; ostaje da pošalješ `https://simulacije.svetprogramiranja.com/sitemap.xml`.
  - Zatim **P1** (dizajn naslovne strane i navigacije), kada kažeš.

### 28.11.2026 – P1 (Claude): novi meni i naslovna strana – čeka pregled
- **Izgled** je usklađen sa svetprogramiranja.com: tamnoplava (`#0b1324`–`#16233f`, meni `#143d59`), linija u prelazu cijan → plava → narandžasta, dugme narandžasto, font Inter. Stil je u `public/css/sp-tema.css`, ograničen na `.sp-nav` i `.sp-home`; učitava se u `views/partials/head.ejs` posle `main.css`.
- **Meni** (`views/partials/header.ejs`, važi za sve strane, SR i EN):
  - umesto dva menija (računar i telefon), koji nisu bili isti (na telefonu je falio „napredno 2“), sada je jedan Bootstrap 5 navbar sa padajućim listama: Početna · Simulacije · p5.js · EJS · Alati za simulacije · promena jezika;
  - na telefonu se otvara dugmetom ☰;
  - meni ide preko cele širine ekrana (kratka skripta ga poravna sa ivicama, jer stari raspored nije simetričan);
  - stari meni je sačuvan u `views/partials/header_staro_2026-11-28.ejs`;
  - link za jezik i dalje je `<div class="language-switcher">`, pa ga `scripts/seo.js` ispravlja kao i do sada.
- **Naslovna strana** (`views/partials/home_hero.ejs`, uključen u `views/pages/index.ejs` i `views/pages-en/index.ejs`):
  - uvod sa naslovom, kratkim opisom i dva dugmeta;
  - kartice: 7 EJS simulacija sa slikom i opisom, 4 p5.js animacije i 3 alata (EJS, p5.js, OSP). Tekst je SR ili EN prema jeziku strane.
  - Stari naslov i stari spisak simulacija su u `<template class="duplikat">`. Stari tekst „O sajtu“, p5 animacije (slobodan pad, horizontalni hitac) i deo o Javi ostali su ispod kartica.
  - p5 animacije na naslovnoj strani više ne šire stranu na telefonu (ograničene na širinu ekrana).
- **Provera** (lokalno, `dist/`):
  - build 194/194, bez fajlova koji nedostaju;
  - naslovna SR i EN, na širini računara (1280) i telefona (420): meni i uvod idu od ivice do ivice;
  - na telefonu se meni otvara; na strani `/kosi_hitac` padajuća lista „Simulacije“ radi;
  - kartice na EN strani vode na EN adrese; link za jezik na `/en/` vodi na `/`;
  - na strani simulacije nema neuspelih zahteva.
- **[TI – obavezno] pregled pre objave:** pogledaj lokalno; uputstvo je u poruci uz ovaj korak. Kada odobriš, push (`cd /d C:\websites\simulacije`, pa `git push`) i Render objavi.
- **Ostaje za P1 (posle tvog pregleda):** sitnije izmene po tvojim primedbama. Ostale strane imaju novi meni, ali stari raspored sadržaja; njihovo sređivanje je P2.

### 28.11.2026 – P1, dopuna (Claude): novi footer – čeka pregled
- `views/partials/footer.ejs` (sve strane, SR i EN). Izgled je kao footer na svetprogramiranja.com: tamna pozadina sa blagim cijan i narandžastim sjajem, linija u prelazu na vrhu, 4 kolone i donja traka.
  - Kolone: o sajtu (sa linkom na svetprogramiranja.com) · Simulacije (7) · Alati i animacije (7) · Svet programiranja (7 linkova na srodne lekcije i vodiče; EN strana vodi na EN lekcije).
  - Donja traka: © 2026 · O nama · Kontakt · Politika privatnosti · Na vrh.
  - Na telefonu su kolone jedna ispod druge (dve ili jedna kolona).
- Stari footer je sačuvan u `views/partials/footer_staro_2026-11-28.ejs`. Ikone društvenih mreža u njemu nisu radile (klase Font Awesome 5, a učitan je 4.7), a Twitter i LinkedIn su vodili na `#`, pa nisu prenete.
- Footer ide preko cele širine (ista skripta kao za meni). Uklonjen je prazan prostor ispod njega i sivi blok iznad njega na naslovnoj strani (stari `jumbotron`).
- **Provera:** build 194/194; 72 interna linka iz footera na 4 strane (SR/EN) vode na postojeće strane; spoljni linkovi na svetprogramiranja.com vraćaju 200; skrolovanje strane radi normalno.

### 28.11.2026 – P1, dopuna 2 (Claude): tekst strana (body) – čeka pregled
- **Novi sloj za tekst** na kraju `public/css/sp-tema.css` (važi za sve strane):
  - **pre:** tri fonta (Georgia, Helvetica, Roboto koji se ne učitava), tekst `#00008F`, h1 21,6 px jarko plav, obostrano poravnanje, sivi linkovi;
  - **sada:** font Inter, tekst `#1f2937`, naslovi tamnoplavi `#0b1324` (h1 oko 34 px), levo poravnanje, prored 1,7, linkovi `#2563eb` (podvučeni na prelaz);
  - okviri `.moj_pasus` i kod `.moj_kod` dobijaju svetlu pozadinu `#f8fafc`, a kod font za kod (Consolas) i cijan liniju levo.
- **Izuzeci:**
  - sama simulacija (EJS model, `#_topFrame`) zadržava svoj izgled;
  - meni, footer, uvod i kartice naslovne strane imaju svoj stil.
- **Telefon:**
  - bez bočnih margina od 7rem iz `main.css`;
  - slike, blokovi koda i dugi linkovi ne šire stranu;
  - ispravljeno je izlaženje `.content-wrapper` van ekrana.
- **Provera** (lokalno, širina 1280 i 400):
  - `/kosi_hitac` (i učitana simulacija), `/o_ejsu_primer`, `/osp/ide_okruzenje`, `/en/p5js`, `/kontakt`, naslovna SR/EN;
  - na telefonu je širina strane jednaka ekranu, osim `/o_ejsu_primer` (7 px šire; upisano u `za_kasnije.md`).

### 28.11.2026 – P1, primedbe (ti) i ispravke (Claude)
- **Primedba:** naziv „Simulacije iz fizike“ u meniju i dugme „Napravi svoju simulaciju“ su ljubičasti na tamnoj pozadini.
  - **Uzrok:** `main.css` ima `a { color … !important }` i `a:visited { color: #8d2467 !important }`, a to pregazi boje novog izgleda za posećene linkove. Isto je pogađalo stavke padajućeg menija i linkove u footeru.
  - **Ispravka:** u `sp-tema.css` boje za meni, dugmad, kartice i footer imaju `!important`, i za `:visited`. Dugme za jezik dobilo je providnu pozadinu (bilo je sivo) i ostaje u jednom redu.
- **Pitanje o logu:** stari `logo1.png` (2000×1500, bela pozadina, natpis „Kosi hitac“, roze-ljubičasto) nije čitljiv u meniju visine 34 px i ne odgovara paleti.
  - Napravljen je novi znak `public/images/sp/logo-simulacije.svg`: putanja kosog hica u bojama sajta (cijan → plava → narandžasta) na tamnoj podlozi. Postavljen je u meni i footer.
  - Stari logo je ostao u `public/images/logo1.png`; u šablonima stoji komentar sa starom putanjom.

### 28.11.2026 – K11 (ti) i P2, prvi deo (Claude)
- **K11:** sitemap je poslat u Search Console (javio si 28.11.2026). Novi izgled (P1) je objavljen; `sp-tema.css` se učitava na pravoj adresi.
- **P2 – urađeno:**
  1. **Naslovi** (`<title>`, najviše 60 znakova) za 6 strana koje ih nisu imale:
     - `/o_ejsu` – „Easy Java Simulations (EJS) – uvod i instalacija“;
     - `/o_ejsu_primer` – „Kosi hitac u EJSS-u – primer izrade simulacije“;
     - `/politika_privatnosti` – „Politika privatnosti – Simulacije iz fizike“;
     - `/en/about-ejs` – „Easy Java Simulations (EJS) – introduction and setup“;
     - `/en/ejs-example-advanced-2` – „3D disk rotation simulation in EJS – advanced example“;
     - `/en/privacy` – „Privacy Policy – Physics simulations“.
     - Strane o privatnosti dobile su i svoj opis (`PrivacyController.js`), umesto opšteg opisa sajta.
  2. **`/slobodan_pad_intro_2` i `/en/free_fall_intro_2`:** šablon `SlobodanPad_Intro_2` / `FreeFall_Intro_2` ne postoji, a nijedna strana ne vodi na te adrese. Strana se ne pravi; u `docs/render_pravila.md` dodata su pravila 20–21 (301 na glavnu stranu slobodnog pada).
  3. **`/ravno_kretanje`:** `meta author` je bio „kosi-hitac.onrender.com“, sada je „Svet programiranja“.
  4. **Telefon** (provereno svih 48 strana iz sitemap-a na širini 400 px):
     - `<hr>` u `.row` je izlazio van ekrana (`/o_ejsu_primer`);
     - p5 platna širine 600 px (strma ravan, vektori, SR i EN) sada se skroluju unutar svog okvira; ne smanjuju se, da miš u animaciji pogađa prave koordinate;
     - video (iframe) se smanjuje na širinu ekrana.
     - Ostaje samo `/osp/ide_okruzenje` sa 2 px viška, što se ne primećuje.
- **Provera:** build 194/194; svih 48 strana iz sitemap-a imaju `<title>`.
- **[TI – obavezno]:**
  - push (`cd /d C:\websites\simulacije`, pa `git push`);
  - u Render → Redirects/Rewrites unesi pravila 20 i 21 iz `docs/render_pravila.md`.
- **Otvoreno pitanje za tebe:** koja e-adresa treba da stoji na stranama Kontakt i Politika privatnosti. Sada u tekstu piše `svetprogramiranja23@gmail.com`, a forma šalje na `kontakt@svetprogramiranja.com`.
- **Sledeće u P2:** raspored sadržaja na stranama simulacija (uvod, sadržaj sa leve strane, slike), po koracima.
- **Odluka (28.11.2026):** kontakt adresa je svuda `kontakt@svetprogramiranja.com`. U `locales/sr.json` i `locales/en.json` adresa `svetprogramiranja23@gmail.com` je zamenjena (2 mesta po fajlu: politika privatnosti i strana Kontakt). U JSON-u nema mesta za komentar, pa je izmena zabeležena ovde. Posle build-a na sajtu nema gmail adrese.

### 28.11.2026 – P2, drugi deo (Claude): raspored strana simulacija – čeka pregled
- Svih 7 simulacija (14 strana, SR i EN) ima isti raspored: meni „Sadržaj“ (`[id^="contents_"]`), a ispod njega deo koji se menja klikom (`[id^="uvod_"]` / `[id^="introduction_"]`). Izmene su samo u CSS-u (`sp-tema.css`) i jednoj kratkoj skripti u `header.ejs`; šabloni simulacija nisu menjani.
  - **meni „Sadržaj“:** umesto plavih traka sa crnom ivicom (`ejsContentsLeft.css`) sada je red dugmadi: uvodi i zadaci su svetla dugmad, „▶ Simulacija“ je narandžasto dugme, aktivna stavka je tamna (klasa `is-active`, menja se na klik; početna prema adresi: `/…/2` → drugi uvod, `/…/3+` → simulacija). Natpis „Sadržaj“ je mali, velikim slovima;
  - **sadržaj:** beli okvir sa zaobljenim uglovima i blagom senkom; slike su centrirane, zaobljene, sa tankom ivicom; potpisi slika su sivi i centrirani;
  - **EN strane:** naslov uvoda je bio gurnut udesno, jer ga je obilazio plutajući (float) element iz menija; okvir sada ima `clear: both`.
- **Provera:** svih 14 strana ima meni sa jednom aktivnom stavkom i naslov uvoda na pravom mestu; na `/kosi_hitac` klik na „Simulacija“ pokreće EJS model; na telefonu (400 px) strana nije šira od ekrana (`/rotacija_diska`).

### 28.11.2026 – Pitanja: ulaz sa svetprogramiranja.com, GA, StatCounter (odgovori)
- **Kako se sa svetprogramiranja.com dolazi na simulacije:** preko 74 linka u 28 lekcija (zamenjeni u K10) i strane Korisni linkovi.
  - Tekst linka na Korisnim linkovima bio je „Kosi hitac“, a sada je „Simulacije iz fizike“; EN strana vodi na `/en/` (projekat svetprogramiranja, commit „Korisni linkovi…“).
  - U glavnom meniju i footeru svetprogramiranja.com link još ne postoji. Predlog (P4): stavka „Simulacije iz fizike“ u meniju (Učenje programiranja) i u footeru (kolona Učenje), SR i EN.
- **Merenja na simulacije (stanje u kodu, 28.11.2026):**
  - GA4 `G-6CY7MHR5MD` (gtag u `head.ejs`) – stari kosi-hitac property;
  - GTM `GTM-KDQ4LT95`;
  - Universal Analytics `UA-131356564-7` – **ugašen od 2024**, ne radi ništa;
  - StatCounter projekat `12833628` (stari kosi-hitac).
  - svetprogramiranja.com: GTM `GTM-K862T7MX` (GA je u njemu) i StatCounter `13026997`.
- **Preporuka za GA (ti, u Google Analytics):**
  1. **Ne treba novi proizvod niti nalog.** Ostaje GA4 property `G-6CY7MHR5MD`, sa istorijom kosi-hitac sajta. U GA → Admin → Data streams → (web stream) promeni URL toka na `https://simulacije.svetprogramiranja.com`; ime može biti „Simulacije“. Merenje nastavlja da radi i bez toga, jer je kod isti; menja se samo opis.
  2. Ako želiš **jedan izveštaj za oba sajta**: kasnije se na simulacije može dodati i GTM `GTM-K862T7MX` sa glavnog sajta; razdvajanje je onda po dimenziji „Hostname“. Za sada nije potrebno.
  3. **[TI – možeš]:** proveri u GTM `GTM-KDQ4LT95` (tagmanager.google.com) šta sadrži. Ako je u njemu isti GA4 tag, svaki pregled se broji dvaput, pa jedan od njih treba ukloniti.
- **Praćenje saobraćaja na poddomenu:**
  - GA4 property simulacija (Reports → Engagement → Pages and screens);
  - Search Console, svojstvo Domain `svetprogramiranja.com` → Performance → filter Page sadrži `simulacije.`;
  - StatCounter, projekat 12833628;
  - za staru adresu: Render logovi servisa kosi-hitac (`[preusmeravanje] …`, K12).
- **StatCounter (ti):** postojeći projekat 12833628 ostaje; u StatCounter → Project → Settings promeni ime i URL u `simulacije.svetprogramiranja.com`. Novi projekat nije potreban.
- **AdSense:** oglasi se prikazuju na novoj adresi, pa P3 ne traži dodatni zahtev (odobrenje glavnog domena važi za poddomen).

### 28.11.2026 – P4 (Claude): link na simulacije u meniju i footeru svetprogramiranja.com
- Projekat svetprogramiranja, commit „Meni i footer: link Simulacije…“:
  - `src/components/Navigation.astro`: stavka **Simulacije** (EN: **Simulations**), na kraju glavnog menija pre Kontakt. Vodi na `https://simulacije.svetprogramiranja.com/`, a na EN stranama na `/en/`.
    - Stavka je u komponenti, a ne u `siteStructure.js`, jer meni iz `siteStructure.js` gradi samo interne kategorije sa člancima; spoljni link bi tamo pokvario breadcrumb, sitemap stranu i navigaciju. Komentar sa datumom je u kodu.
  - `src/components/Footer.astro`: u koloni Učenje / Learning dodato je „Simulacije iz fizike“ / „Physics simulations“.
- **Provera:** `npm run build` i `links:check` bez grešaka. Na početnoj SR i EN strani u `dist` link je i u meniju i u footeru. Lokalno na širini 1280 meni ostaje u jednom redu (Početna … Resursi · Simulacije · Kontakt).
- **[TI – obavezno]:** push projekta svetprogramiranja.

### 28.11.2026 – Ocena strana i plan daljeg rada (Claude)
- Novi dokument **`docs/ocena_strana_i_plan.md`**:
  - kriterijumi: SEO, sadržaj, relevantnost, UX/tehnika, prevod;
  - 15 zajedničkih nalaza;
  - ocene za svih 48 strana;
  - predlozi po strani;
  - plan po prioritetima i nove oblasti;
  - redosled koraka Q1–Q7.
- Metrike: `tools/ocena.py` → `scripts/ocena_metrike.json`.
- **Sledeći predloženi korak:** Q1 – naslovi i opisi za svih 48 strana.

### 28.11.2026 – Q1 (Claude): naslovi i opisi za svih 48 strana
- Novi fajl **`scripts/meta.json`** sadrži naslov (`t`, najviše 60 znakova) i opis (`d`, 120–160 znakova) za svaku stranu iz sitemap-a. Build ih upisuje u `<title>` i `<meta name="description">` (`scripts/seo.js`, funkcija `process`). Šabloni nisu menjani.
  - Za izmenu naslova ili opisa menja se samo `meta.json`, pa build.
  - Stari naslovi i opisi zabeleženi su u `scripts/ocena_metrike.json` (stanje pre Q1).
- **Rešeno:**
  - 26 strana sa istim opštim opisom (Z1);
  - predugi opisi (Z2);
  - generički naslovi „Početna strana za…“ / „Home page for…“ (Z3);
  - srpski naslovi na 4 EN strane (Z4);
  - isti naslov na dve OSP strane (Z5);
  - naslovi duži od 60 znakova (Z6);
  - „Kosi-Hitac“ u naslovima (Z7 – tekst strana O nama i Kontakt ostaje za Q2).
- **Provera posle build-a:** 48/48 strana ima naslov i opis iz `meta.json`; nema duplih naslova ni opisa; svi naslovi su do 60 znakova, a svi opisi između 120 i 160.
- **[TI – obavezno]:** push. **[TI – možeš]:** u Search Console → Sitemaps ponovo pošalji `sitemap.xml`, a za 3–4 najvažnije strane (`/`, `/kosi_hitac`, `/slobodan_pad`, `/en/`) zatraži indeksiranje (URL Inspection → Request indexing).
- **Sledeće:** Q2 – h1, alt tekstovi, EN natpisi, pravopis, „Kosi-Hitac“ u tekstu.

### 28.11.2026 – Q2 (Claude): h1, alt, EN natpisi, pravopis, „Kosi-Hitac“
- **h1** (17 šablona):
  - kružno kretanje SR/EN: „Sadržaj“ više nije h1, a od tri h1 jedan je ostao h1, a dva su h2, normalnim slovima („KRETANjE“ → „kretanje“);
  - ravno kretanje SR/EN, rotacija diska EN i EJS napredni primeri SR/EN: normalna slova, bez duplog razmaka. EN rigid body: „Rigid body translation“ → „Plane motion of a rigid body“ (SR: ravno kretanje);
  - vektori SR/EN i kosi hitac EN: drugi h1 → h2;
  - dodat h1 na masa i opruga SR/EN; OSP uvod SR/EN: prvi h2 → h1;
  - SR OSP uvod: ćirilica „у Maven пројекту“ → „u Maven projektu“.
- **alt tekst:** 71 slika u 13 šablona (SR/EN prema jeziku; rotacija diska, ravno kretanje, instalacija EJS-a, masa i opruga, uključujući delove koji se učitavaju klikom).
- **EN natpisi:** „Sadržaj“ → „Contents“ (rigid body, mass and spring); „Kamp u Idvoru“ → „the summer camp in Idvor“.
- **Tekst:**
  - kosi hitac, zadatak 2 – pitanje o uglu više ne ponavlja pitanje o brzini, nego pita „pri kom uglu je domet najveći?“;
  - vertikalni hitac – prepisan prvi pasus (kvačice, nerazumljiva rečenica, H<sub>max</sub>, g = 9,81 m/s²);
  - rotacija diska, rešenje 1 – pravopis;
  - slobodan pad SR/EN – uklonjena ponovljena rečenica.
  - Stari tekst je ostao u EJS komentaru (`<%# … %>`).
- **„Kosi-Hitac“ → „Simulacije iz fizike“ / „Physics simulations“:** naslovi O nama i Kontakt (SR/EN) i uvod i opis O nama u `locales/sr.json` i `locales/en.json`.
- **Provera:**
  - build 194/194;
  - metrike za 48 strana: svaka ima tačno jedan h1, nijedan VELIKIM SLOVIMA, nijedna slika bez `alt`;
  - „Kosi-Hitac“ i „Sadržaj“ na EN stranama ostali su samo u komentarima koda.
- **[TI – obavezno]:** push.
- **Sledeće:** Q3 – tehnika (jedan Bootstrap, UA/GTM, JSON-LD, breadcrumb, EJS na telefonu).

### 28.11.2026 – Primedba: kod u `<pre>` (ti) → u plan kao Q3b (Claude)
- Primedba: tekst u `pre code` je sitan i plav; razmotriti Prism.js kao na svetprogramiranja.com.
- **Stanje:**
  - svetprogramiranja.com ne služi Prism sa svog domena, nego ga učitava sa cdnjs (1.29.0, tema `prism`, toolbar i copy-to-clipboard, autoloader), i to samo na stranama koje imaju `code[class*="language-"]` (`src/layouts/BaseLayout.astro`, kraj fajla). Isti učitavač može da se prenese u `views/partials/scripts.ejs`.
  - Na simulacijama je ~110 blokova `<pre><code>` bez klase jezika i 35 `div.moj_kod`. **~70 su formule, ~30 kod (JS/Java), ~10 komande.**
- **Plan Q3b:**
  1. Kod → `<pre class="code-block"><code class="language-javascript|java|bash">`, uz Prism (bojenje i dugme „Kopiraj“).
  2. Formule → `pre.formula` (bez Prism-a): veći font, tamna slova, svetla pozadina; kasnije, po želji, MathJax (već se učitava).
  3. Ispis programa → `language-text`.
- Detalji su u `docs/ocena_strana_i_plan.md` (nalaz Z16, korak Q3b).

### 28.11.2026 – Q3b (Claude): kod (Prism.js) i formule
- **Označavanje blokova** (18 šablona, skripta pregleda sadržaj svakog `<pre>`; sve je ručno pregledano pre upisa):
  - **kod**: `<pre class="code-block"><code class="language-…">`, kao na svetprogramiranja.com – JavaScript 12 (p5.js), Java 9 (OSP, ACM), bash 10 (instalacija IntelliJ IDEA), HTML/XML 6 (`language-markup`: index.html primeri, Maven `pom.xml`);
  - **formule**: `<pre class="formula">` – 74 bloka (npr. `Hmax = v0² / (2·g)`, `x = r · cos(φ)`).
- **Prism.js** (skripta na kraju `views/partials/header.ejs`):
  - isto kao na glavnom sajtu: cdnjs 1.29.0, tema `prism`, toolbar i dugme „Copy“, autoloader jezika;
  - učitava se samo na stranama sa kodom i na stranama simulacija;
  - deo koji se učitava klikom (uvod, zadaci) boji se čim se ubaci (`MutationObserver`).
- **Stil** (`sp-tema.css`):
  - kod: zaobljen okvir, font za kod, 0,9 rem;
  - formule: tamna slova (`#0b1324`), font Cambria Math, 1,12 rem, svetla podloga i plava linija levo – umesto sitnih plavih slova;
  - pravilo za `code` u tekstu više ne utiče na kod u `<pre>`.
- **Usput ispravljeno:** na nekim stranama simulacija (npr. `/vertikalan_hitac`) footer je zbog plutajućeg (float) sadržaja bio desno od sadržaja; dodato je `clear: both`.
- **Provera:**
  - build 194/194;
  - `/animacija_kruznog_kretanja`: Prism je obojio kod (256 tokena, 2 dugmeta „Copy“);
  - `/vertikalan_hitac`: 19 formula u novom stilu;
  - na svih 48 strana nijedan pasus, naslov, slika ni blok ne završava ispod vrha footera.
- **[TI – obavezno]:** push.
- **Sledeće:** Q3 – jedan Bootstrap, UA/GTM, JSON-LD, breadcrumb, EJS na telefonu.

### 28.11.2026 – Q3 (Claude): tehnika
- **Jedan Bootstrap:**
  - iz `views/partials/head.ejs` uklonjeno je 6 lokalnih stilova Bootstrap 4 (`bootstrap(.min).css`, `-grid`, `-reboot`); ostaje Bootstrap 5.0.2 sa CDN-a. Staro je u EJS komentaru;
  - klase samo iz Bootstrap-a 4 (`sr-only`, `jumbotron`) koriste se samo u delovima koji se ne prikazuju.
  - Vizuelno su proverene naslovna, `/kosi_hitac`, `/osp/ide_okruzenje` i `/kontakt`.
- **MathJax** (oko 1 MB):
  - učitava se samo na stranama sa TeX formulama (`\(`, `\[`, `$$`) i na stranama simulacija (`views/partials/scripts.ejs`), ranije na svakoj strani;
  - formule u delu koji se učitava klikom sada se obrađuju (`MutationObserver`). Do sada nisu, npr. EN rotacija diska, uvod 4.
- **Merenje (provera):**
  - **Universal Analytics** nije ni na jednoj objavljenoj strani; nalazi se samo u starim delovima šablona koji se ne koriste (`ejss_model_*/partials/head.ejs`). Ništa se ne uklanja.
  - **GTM `GTM-KDQ4LT95`** postoji samo kao `noscript` iframe, bez glavnog GTM skripta, pa je aktivan samo GA4 (`G-6CY7MHR5MD`); **dvostrukog brojanja nema.** Preporuka iz „Pitanja“ (provera GTM-a) više nije potrebna.
- **Strukturirani podaci** (`scripts/seo.js`, funkcija `structured`):
  - naslovna SR/EN – `WebSite`;
  - simulacije, animacije, uputstva – `LearningResource` (vrsta: interaktivna simulacija / animacija sa kodom / uputstvo; uzrast: osnovna i srednja škola; tema: fizika; besplatno);
  - sve strane osim naslovne – `BreadcrumbList`.
  - JSON-LD je proveren (ispravan JSON).
- **Putanja (breadcrumb)** ispod menija na svim stranama osim naslovne, npr. „Simulacije iz fizike › Simulacije › Kosi hitac“ i „… › OSP › IntelliJ IDEA i OSP“. Grupe: Simulacije, p5.js, EJS, OSP.
- **EJS na telefonu** (400 px):
  - kosi hitac i rotacija diska: sve kontrole i paneli staju na ekran (EJS sam premešta panele ispod grafikona);
  - dodato je zaštitno pravilo: ako je model negde širi od ekrana, skroluje se unutar okvira.
- **Provera:** build 194/194; na stranama je samo jedan `bootstrap.min.css`.
- **[TI – obavezno]:** push. **[TI – možeš]:** posle objave proveri jednu stranu u Google Rich Results Test (search.google.com/test/rich-results), npr. `/kosi_hitac`.
- **Sledeće:** Q4 – slobodan pad (SR+EN).

### 28.11.2026 – Q4 (Claude): slobodan pad proširen (SR i EN)
- `views/pages/ejss_model_SlobodanPad/SlobodanPad_Intro_1.ejs` i `views/pages-en/ejss_model_FreeFall/FreeFall_Intro_1.ejs`. Novi tekst je na vrhu; stari sadržaj je u EJS komentaru na kraju fajla (unutrašnji `<%` u njemu je zapisan kao `< %`, jer EJS ne dozvoljava ugnežđene oznake).
- **Ispravljeno u starom tekstu:**
  - nezatvoren `<code>` (ceo ostatak strane je bio „kod“);
  - formule `v = u + g·t`, `s = u·t + g·t²/2` sa početnom brzinom u opisuju hitac naniže, a slobodan pad počinje iz mirovanja.
- **Novi sadržaj** (SR 998 reči, EN 1173 reči, ranije 177/204):
  - definicija;
  - formule v = g·t, s = g·t²/2, v² = 2·g·s, vreme pada i brzina pri udaru;
  - masa ne utiče (Galilej);
  - energija (E<sub>p</sub> + E<sub>k</sub> = const, vezano za prikaz u simulaciji);
  - primer sa brojevima (H<sub>0</sub> = 20 m: 2,02 s, 19,8 m/s, tabela po sekundama);
  - dva SVG grafika (h–t parabola, v–t prava), sa tačkama izračunatim iz formula;
  - uputstvo za simulaciju (H<sub>0</sub>, m, računski / simulacijom, prikaz brzina i sila, odbijanje; EN sa engleskim natpisima simulacije);
  - otpor vazduha (pero i kamen, Apolo 15, granična brzina padobranca);
  - 5 zadataka sa rešenjima (`<details>`);
  - primene;
  - linkovi na vertikalan i kosi hitac i na lekciju o Processing-u na svetprogramiranja.com.
- Brojevi su provereni računom (Python): 20 m → 2,02 s i 19,8 m/s; 45 m → 3,03 s i 29,7 m/s; 2 s → 19,6 m; 2 kg sa 5 m → 98,1 J i 9,9 m/s.
- **Provera:** build 194/194 (prva verzija je pala zbog ugnežđenog `<%#` – ispravljeno); na `/slobodan_pad` 8 odeljaka (h2), 3 bloka formula, 2 grafika, 5 rešenja; strana nije šira od ekrana.
- **[TI – obavezno]:** push. **[TI – možeš]:** pročitaj tekst i javi ako želiš drugačiji ton ili nivo (sada je za 7. razred i dalje).
- **Sledeće:** Q5 – provera znanja (kviz) na 7 simulacija.

### 28.11.2026 – Q5 (Claude): kviz „Proveri znanje“ na 7 simulacija (SR i EN)
- **Kviz:**
  - 5 pitanja sa po 3 odgovora, na kraju prvog uvoda svake simulacije (14 šablona `*_Intro_1.ejs`), ispred skripti na kraju fajla;
  - posle netačnog odgovora prikazuje se objašnjenje (`data-hint`), a tačni odgovori su raspoređeni na a, b i c;
  - teme po simulaciji: kosi hitac (komponente brzine, najviša tačka, 45°, 30°/60°, parabola), slobodan pad (v = g·t, masa, prva sekunda, grafik, energija), vertikalan hitac (najviša tačka, H<sub>max</sub>, 2× brzina → 4× visina, simetrija, ubrzanje g), kružno kretanje, rotacija diska, ravno kretanje (kotrljanje), masa i opruga (period, k, amplituda, Hukov zakon, brzina u ravnoteži).
- **Format i skript su isti kao na svetprogramiranja.com:**
  - `.quiz > .question`, `button.check-btn[data-answer][data-hint]`, `p.result`;
  - `public/js/quiz.js` je preuzet sa glavnog sajta (V3) i učitava se u `header.ejs`; stil je u `sp-tema.css` (`.quiz`);
  - posle učitavanja uvoda klikom kviz se ponovo pokreće (`window.initQuizzes` + `MutationObserver`).
- **Usput ispravljeno:** stranama simulacija nedostajao je `lang` na `<html>` (12 SR/EN strana i njihove `/:id` varijante), pa je `quiz.js` na EN stranama prikazivao srpske poruke. Build sada dodaje `lang="sr"` ili `lang="en"` (`scripts/seo.js`); to je dobro i za pretragu i za čitače ekrana.
- **Provera:**
  - svih 70 ključeva odgovora proveren je skriptom prema podacima pitanja (0 grešaka);
  - u pregledaču na `/kosi_hitac`: tačan odgovor → „✔ Tačno!“, netačan → „✖ Netačno.“ + objašnjenje; posle prelaska na „Zadatak“ i nazad kviz i dalje radi;
  - na `/en/free_fall`: poruke na engleskom;
  - telefon: strana nije šira od ekrana.
- Izvor pitanja: `scratchpad/q5_quiz.py` (podaci u kodu); za kasnije izmene menjati direktno HTML u `*_Intro_1.ejs`.
- **[TI – obavezno]:** push.
- **Sledeće:** Q6 – „Za nastavnike“ i navigacija „prethodna/sledeća simulacija“.

### 28.11.2026 – Q6 (Claude): navigacija između simulacija i „Za nastavnike“
- **Podaci:** `scripts/nastavnici.json`:
  - redosled simulacija: slobodan pad → vertikalan hitac → kosi hitac → kružno kretanje → rotacija diska → ravno kretanje → masa i opruga;
  - link „napravi sam“ po simulaciji;
  - plan časa SR/EN: razred, 3 cilja, aktivnost sa simulacijom, 2 pitanja za diskusiju.
- **Build** (`scripts/seo.js`, funkcija `lessonBlock`) na 14 strana simulacija (SR/EN), ispred footera strane, dodaje:
  1. kartice **„← Prethodna simulacija / Sledeća simulacija →“**;
  2. **„🛠 Napravi ovakvu simulaciju sam“** – link na uputstvo (EJS primer, p5.js animacija, OSP klatno ili Processing lekciju na svetprogramiranja.com);
  3. **„👩‍🏫 Za nastavnike – plan časa“** (otvara se klikom): razred, ciljevi, predlog toka časa od 45 min (uvod, simulacija, zadaci, kviz, diskusija), aktivnost, pitanja za diskusiju i dugme **„🖨 Štampaj plan časa“**, koje štampa samo taj blok (CSS `@media print` + klasa `body.sp-print-teacher`, skripta u `header.ejs`).
  - Blok je izvan dela koji se menja klikom, pa je uvek vidljiv.
- **Razredi** su usklađeni sa nastavnim programom fizike: slobodan pad i vertikalan hitac – 7. razred i 1. razred SŠ; kosi hitac, kružno kretanje i rotacija – 1. razred SŠ; ravno kretanje – napredna nastava i fakultet; masa i opruga – 8. razred i 2. razred SŠ.
- **Provera:**
  - build 194/194;
  - na svih 14 strana blok postoji, navigacija ima 2 kartice (prva i poslednja simulacija po 1), a svi interni linkovi vraćaju 200;
  - na `/kosi_hitac` blok je iznad footera i izgleda dobro;
  - štampa nije isprobana kroz dijalog za štampanje (pravila su u CSS-u).
- **[TI – obavezno]:** push. **[TI – možeš]:** na jednoj strani klikni „Štampaj plan časa“ i u pregledu štampe proveri da se štampa samo plan; pregledaj ciljeve i razrede (ti najbolje znaš program).
- **Sledeće:** Prioritet 4 – nove oblasti (prva: matematičko klatno kao web simulacija).

### 28.11.2026 – Prioritet 4.1 (Claude): matematičko klatno (nova strana, SR i EN)
- **Nove adrese** (postojeće adrese nisu menjane): `/matematicko_klatno` (SR) i `/en/simple_pendulum` (EN), par u `hreflang`.
- **Simulacija** `public/js/p5js/Klatno/klatno.js` (p5.js, jedna skripta za oba jezika, natpisi prema `<html lang>`):
  - jednačina θ'' = −(g/l) · sin θ − b · θ' rešava se metodom Runge–Kuta 4. reda, **bez aproksimacije malih uglova**;
  - klizači: dužina 0,2–2 m, početni ugao 5–80°, masa 0,1–2 kg; izbor Zemlja / Mesec / Mars / Jupiter; otpor vazduha (prigušeno klatno);
  - kuglica se može povući mišem ili prstom;
  - prikaz: ugao, ugaona brzina, period po formuli i **izmereni period**, stubići Ep/Ek, grafik θ(t);
  - razmera se prilagođava širini (telefon).
- **Strane** `views/pages/klatno/matematicko_klatno.ejs` i `views/pages-en/pendulum/simple_pendulum.ejs`, stil `views/partials/klatno_stil.ejs`, kontroler `controllers/KlatnoController.js`:
  - definicija, sile (povratna sila), period T = 2π√(l/g), mali i veliki uglovi, primer (l = 1 m → 2,01 s; sekundno klatno 0,994 m; tabela Zemlja/Mars/Mesec), energija, istorija (Galilej, Hajgens, Fuko), 5 zadataka sa rešenjima, primene, kviz sa 5 pitanja.
- **Registracija:** `routes/index.js`, `slugMap` u `app.js`, `locales` (`nav.matematicko_Klatno`), `scripts/routes.json`, `scripts/meta.json` (naslov 49/50 znakova, opis 148/156), `scripts/nastavnici.json` (posle mase i opruge u redosledu; „napravi sam“ → OSP klatno; plan časa), `GROUPS` u `scripts/seo.js` (putanja „Simulacije“), meni, footer i kartica na naslovnoj (slika `public/images/Klatno/klatno.svg`).
- **Usput ispravljeno:** na p5.js stranama (meni direktno u `<header>`, koji je sticky) putanja (breadcrumb) je ostajala zalepljena preko sadržaja pri skrolovanju. Build je sada stavlja posle `</header>` (`scripts/seo.js`); proverom na 48 strana nijedna putanja nije u headeru.
- **Provera:**
  - build 196/196, 0 grešaka; sitemap ima obe nove strane;
  - fizika: period pri l = 1 m i 20° izmeren u pregledaču 2,02 s (formula 2,01 s; tačno rešenje 2,02 s); Python proverom: +0,8 % pri 20°, +7,3 % pri 60°, +13,8 % pri 80° – tako piše i u tekstu;
  - kviz SR/EN 5/5 tačnih odgovora, poruke na jeziku strane; bez grešaka u konzoli;
  - telefon (375 px): strana nije šira od ekrana; „sledeća simulacija“ na masi i opruzi vodi na klatno.
- **[TI – obavezno]:** push. **[TI – možeš]:** pregledaj stranu na telefonu i isprobaj povlačenje kuglice prstom; pošalji novu adresu u Search Console (sitemap se sam ažurira).
- **Sledeće:** Prioritet 4.2 – kretanje i grafici (s-t, v-t, a-t).

### 28.11.2026 – Prioritet 4.2 (Claude): kretanje i grafici (nova strana, SR i EN)
- **Nove adrese:** `/kretanje_i_grafici` (SR) i `/en/motion_graphs` (EN), par u `hreflang`.
- **Simulacija** `public/js/p5js/Grafici/grafici.js` (p5.js, natpisi prema `<html lang>`):
  - automobil na putu od 0 do 100 m: s = s₀ + v₀ · t + a · t² / 2, v = v₀ + a · t; strelice brzine (zelena) i ubrzanja (crvena);
  - uživo se crtaju grafici s–t, v–t i a–t (10 s); kretanje staje ako automobil izađe sa puta;
  - 6 gotovih kretanja (miruje, ravnomerno napred i nazad, ubrzava, koči do zaustavljanja, usporava i vraća se) i klizači s₀, v₀, a;
  - **„Novi izazov“**: na grafiku s–t ili v–t isprekidano je zadato kretanje, učenik podešava s₀, v₀ i a, a „Proveri“ kaže šta još ne valja.
- **Strane** `views/pages/grafici/kretanje_i_grafici.ejs`, `views/pages-en/graphs/motion_graphs.ejs`, stil `views/partials/grafici_stil.ejs`, kontroler `controllers/GraficiController.js`:
  - položaj, put i brzina; ravnomerno kretanje (primer i tabela, površina ispod v–t); ravnomerno ubrzano kretanje (formule, primer i tabela); pregled „kako se čitaju grafici“; česta greška; 5 zadataka sa rešenjima; kviz sa 5 pitanja.
- **Registracija:** kao kod klatna (`routes/index.js`, `slugMap`, `locales` – `nav.kretanje_I_Grafici`, `routes.json`, `meta.json` – naslov 46/44, opis 143/148, `GROUPS` u `seo.js`, meni, footer, kartica sa slikom `public/images/Grafici/grafici.svg`).
  - U `nastavnici.json` je **prva u redosledu** (osnova kinematike, 6–7. razred), pa je sledeća slobodan pad; „napravi sam“ → uvod u p5.js; plan časa sa radom u parovima na izazovima.
- **Provera:** build 198/198, 0 grešaka; izazov: pogrešna vrednost → „Još ne: proveri početnu brzinu v₀“, tačna (pronađena prolazom kroz sve kombinacije) → „Bravo“; gotova kretanja daju očekivane oblike grafika; kviz SR/EN 5/5; telefon 375 px bez horizontalnog skrola; bez grešaka u konzoli.
- **[TI – obavezno]:** push.
- **Sledeće:** Prioritet 4.3 – Njutnovi zakoni i trenje.

### 28.11.2026 – GTM (Claude): uklonjen ostatak GTM-KDQ4LT95
- **Problem:** GTM je za kontejner `GTM-KDQ4LT95` javljao „Хитно – ознака је престала да шаље податке“. Na sajtu je od tog kontejnera (sa starog kosi-hitac sajta) postojao samo `<noscript>` iframe u `views/partials/header.ejs`, bez skripte `gtm.js`, pa se kontejner praktično nikad nije učitavao.
- **Odluka (korisnik):** simulacije mere samo direktnim GA4 (`gtag.js`, `G-6CY7MHR5MD`, u `head.ejs`). Noscript deo je stavljen u EJS komentar sa datumom (nije obrisan).
- **Provera:** build 198/198; `GTM-KDQ4LT95` se ne pojavljuje ni na jednoj strani u `dist`; GA4 je na 132 od 133 cele strane (izuzetak je `contents_ravno_kretanje`, deo menija koji se učitava u stranu, nije posebna strana u sitemap-u). Nekorišćeni fajlovi `header.html`, `header-s.html` i `header_staro_2026-11-28.ejs` i dalje sadrže stari kod, ali se ne uključuju u strane.
- svetprogramiranja.com i dalje koristi svoj kontejner `GTM-K862T7MX` (bez promene).
- **[TI – obavezno]:** push. **[TI – možeš]:** u GTM-u kontejner `GTM-KDQ4LT95` obriši ili ostavi (upozorenje će ostati dok postoji); dodaj drugog administratora naloga (Администратор → Управљање корисницима).

### 28.11.2026 – Prioritet 4.3 (Claude): Njutnovi zakoni i trenje (nova strana, SR i EN)
- **Nove adrese:** `/njutnovi_zakoni_i_trenje` (SR) i `/en/newtons_laws_and_friction` (EN), par u `hreflang`.
- **Simulacija** `public/js/p5js/Trenje/trenje.js` (p5.js, natpisi prema `<html lang>`):
  - telo na podlozi nagiba 0–45°, vučna sila F (0–60 N) duž podloge, masa 1–10 kg, 5 podloga (μ = 0; 0,03; 0,3; 0,4; 0,7);
  - trenje mirovanja (telo miruje dok sila ne nadjača μ · N, trenje je tada jednako vučnoj sili) i trenje klizanja (μ · N, suprotno kretanju; telo se zaustavi kada brzina padne na nulu);
  - strelice svih sila (mg, N, F, Ftr) sa vrednostima, rezultujuća sila, a, v, x, grafik v(t); dugme „Gurni“ daje +3 m/s (prvi Njutnov zakon i zaustavljanje trenjem).
- **Strane** `views/pages/trenje/njutnovi_zakoni_i_trenje.ejs`, `views/pages-en/friction/newtons_laws_and_friction.ejs`, stil `views/partials/trenje_stil.ejs`, kontroler `controllers/TrenjeController.js`:
  - sila i rezultujuća sila; tri Njutnova zakona (svaki sa ogledom u simulaciji); sila trenja (mirovanje i klizanje, korisno i štetno); primer; strma ravan; 5 zadataka sa rešenjima; kviz sa 5 pitanja.
- **Registracija:** routes, `slugMap`, `locales` (`nav.njutnovi_Zakoni_I_Trenje`), `routes.json`, `meta.json` (naslov 51/52, opis 145/157), `GROUPS`, meni, footer, kartica (`public/images/Trenje/trenje.svg`); u redosledu: kretanje i grafici → **Njutnovi zakoni i trenje** → slobodan pad; „napravi sam“ → p5.js strma ravan.
- **Provera:**
  - fizika testirana u Node-u (lažni p5 i DOM, `scratchpad/nz_test.js`): F = 20 N, m = 5 kg, μ = 0,3 → a = 1,06 m/s²; F = 10 N → miruje; „Gurni“ na drvetu → zaustavi se posle 1,53 m (isto za 5 i 10 kg); 16° miruje, 17° klizi; bez trenja posle guranja v = 3 m/s stalno; bez trenja F = 20 N, m = 5 kg → a = 4 m/s² – sve kao u tekstu;
  - build 200/200; kviz SR/EN 5/5; telefon 375 px bez horizontalnog skrola (strelica F ostaje na platnu i na kraju podloge); bez grešaka u konzoli.
- **[TI – obavezno]:** push.
- **Sledeće:** Prioritet 4.4 – zakon održanja energije.

### 28.11.2026 – Prioritet 4.4 (Claude): zakon održanja energije (nova strana, SR i EN)
- **Nove adrese:** `/zakon_odrzanja_energije` (SR) i `/en/conservation_of_energy` (EN), par u `hreflang`.
- **Simulacija** `public/js/p5js/Energija/energija.js` (p5.js, natpisi prema `<html lang>`):
  - kuglica na šini y = f(x) (rolerkoster sa dva brda, polucev U, rampa pa ravno; kontrolne tačke spojene kosinusnom interpolacijom);
  - jednačina kretanja tačke po krivoj, RK4; na krajevima elastičan zid; trenje kao prigušenje (deo energije → toplota Q);
  - početni položaj klizačem ili povlačenjem kuglice; masa 1–100 kg; Zemlja / Mesec;
  - složeni stubić Ep + Ek + Q (uvek iste dužine), vrednosti u džulima, isprekidana linija početne visine.
- **Strane** `views/pages/energija/zakon_odrzanja_energije.ejs`, `views/pages-en/energy/conservation_of_energy.ejs`, stil `views/partials/energija_stil.ejs`, kontroler `controllers/EnergijaController.js`:
  - rad i energija; kinetička i potencijalna energija; zakon održanja mehaničke energije i v = √(2g(h₀ − h)); primer rolerkostera (2207 J, 9,40 m/s, 5,42 m/s); trenje i opšti zakon održanja; 5 zadataka sa rešenjima; kviz sa 5 pitanja.
- **Registracija:** routes, `slugMap`, `locales` (`nav.zakon_Odrzanja_Energije`), `routes.json`, `meta.json` (naslov 53/56, opis 143/151), `GROUPS`, meni, footer, kartica (`public/images/Energija/energija.svg`); u redosledu posle vertikalnog hica, pre kosog hica (u 7. razredu rad i energija dolaze posle kretanja pod dejstvom sile teže); „napravi sam“ → uvod u p5.js.
- **Provera:**
  - fizika u Node-u (`scratchpad/ez_test.js`): bez trenja ukupna energija stalna na celu vrednost džula (2173 J tokom 20 s), kuglica se vraća tačno na početnu visinu; sa trenjem Ep + Ek + Q ostaje isto, a Q raste;
  - build 202/202; kviz SR/EN 5/5; telefon 375 px bez horizontalnog skrola (na uskom ekranu kraći natpisi energije); bez grešaka u konzoli;
  - animacija u pregledaču nije posmatrana uživo (panel pregledača je bio skriven, pa pregledač ne crta animaciju).
- **[TI – obavezno]:** push. **[TI – možeš]:** otvori stranu i pokreni rolerkoster sa i bez trenja.
- **Sledeće:** Prioritet 4.5 – impuls i sudari.

### 28.11.2026 – Prioritet 4.5 (Claude): impuls i sudari (nova strana, SR i EN)
- **Nove adrese:** `/impuls_i_sudari` (SR) i `/en/momentum_and_collisions` (EN), par u `hreflang`.
- **Simulacija** `public/js/p5js/Sudari/sudari.js` (p5.js, natpisi prema `<html lang>`):
  - dvoja kolica na šini bez trenja, čeoni sudar; mase 0,5–5 kg, brzine −5 do 5 m/s, koeficijent restitucije e od 0 (slepe se) do 1 (elastičan); usporeno ×4;
  - 6 gotovih sudara (jednake mase – razmena brzina, teška u laku, laka u tešku, čeoni, slepe se, e = 0,5);
  - strelice brzina, strelice impulsa p₁, p₂ i ukupnog p, stubić kinetičke energije sa delom koji je prešao u toplotu i deformaciju.
- **Strane** `views/pages/sudari/impuls_i_sudari.ejs`, `views/pages-en/collisions/momentum_and_collisions.ejs`, stil `views/partials/sudari_stil.ejs`, kontroler `controllers/SudariController.js`:
  - impuls; impuls sile (F · Δt = Δp, vazdušni jastuk); zakon održanja impulsa; vrste sudara i koeficijent restitucije; primer (2 kg + 1 kg, slepe se: 2 m/s, gubitak 3 J); primene; 5 zadataka sa rešenjima; kviz sa 5 pitanja.
- **Registracija:** routes, `slugMap`, `locales` (`nav.impuls_I_Sudari`), `routes.json`, `meta.json` (naslov 53/58, opis 149/157), `GROUPS`, meni, footer, kartica (`public/images/Sudari/sudari.svg`); u redosledu posle zakona održanja energije, pre kosog hica; „napravi sam“ → vektori i animacija u p5.js.
- **Provera:**
  - fizika u Node-u (`scratchpad/sd_test.js`) za svih 6 gotovih sudara: brzine posle sudara tačne (npr. 4 kg + 1 kg pri 3 m/s → 1,8 i 4,8 m/s; 1 kg u 4 kg pri 4 m/s → −2,4 i 1,6 m/s), ukupni impuls uvek isti, kinetička energija ista za e = 1, a za „slepe se“ izgubljeno 3 J kao u primeru;
  - build 204/204; kviz SR/EN 5/5; telefon 375 px bez horizontalnog skrola, sudar „slepe se“ pogledan u pregledaču; bez grešaka u konzoli.
- **[TI – obavezno]:** push.
- **Sledeće:** Prioritet 4.6 – talasi i zvuk.

### 29.11.2026 – Prioritet 4.6 (Claude): talasi i zvuk (nova strana, SR i EN)
- **Nove adrese:** `/talasi_i_zvuk` (SR) i `/en/waves_and_sound` (EN), par u `hreflang`.
- **Simulacija** `public/js/p5js/Talasi/talasi.js` (p5.js, natpisi prema `<html lang>`):
  - 4 režima: transverzalni talas (čestice na konopcu, oznaka λ), longitudinalni talas (zgušnjenja i razređenja), interferencija dva talasa sa faznom razlikom φ (amplituda rezultujućeg talasa 2A·|cos(φ/2)|), stojeći talas sa čvorovima na rastojanju λ/2;
  - klizači: amplituda, frekvencija, brzina talasa; prikaz λ = v/f i T = 1/f; crvena čestica pokazuje da čestice samo osciluju;
  - **generator tona** (Web Audio): sinusni ton 100–2000 Hz, tih (pojačanje 0,08), pali se samo klikom, gasi se kada se kartica sakrije; prikazuje λ = 340/f.
- **Strane** `views/pages/talasi/talasi_i_zvuk.ejs`, `views/pages-en/waves/waves_and_sound.ejs`, stil `views/partials/talasi_stil.ejs`, kontroler `controllers/TalasiController.js`:
  - šta je talas; transverzalni i longitudinalni; amplituda, λ, T, f i v = λ · f; zvuk (brzina, čujno područje, infrazvuk i ultrazvuk, visina i jačina, eho); primer kamertona 440 Hz (λ ≈ 0,77 m); interferencija i stojeći talas; 5 zadataka sa rešenjima; kviz sa 5 pitanja.
- **Registracija:** routes, `slugMap`, `locales` (`nav.talasi_I_Zvuk`), `routes.json`, `meta.json` (naslov 50/50, opis 145/143), `GROUPS`, meni, footer, kartica (`public/images/Talasi/talasi.svg`); u redosledu poslednja, posle matematičkog klatna; „napravi sam“ → animacija kružnog kretanja u p5.js (sinus i kosinus).
- **Usput ispravljeno (svih 6 novih simulacija):** `p.textFont('Inter, Arial, sans-serif')` p5 je pretvarao u jedno ime fonta pod navodnicima, pa je tekst na platnu bio serifni. Sada je `p.textFont('Inter')` (Inter se učitava na svim stranama).
- **Provera:** build 206/206; sva 4 režima pogledana u pregledaču (interferencija pri 120° daje amplitudu 0,30 m = 2 · 0,3 · cos 60°, stojeći talas ima čvorove na svaka 2 m pri λ = 4 m); kviz SR/EN 5/5; telefon 375 px bez horizontalnog skrola; bez grešaka u konzoli. **Zvuk generatora tona nije slušan** (ne puštam zvuk na tvom računaru bez pitanja).
- **[TI – obavezno]:** push. **[TI – možeš]:** isprobaj generator tona (prvo smanji jačinu).
- **Sledeće:** Prioritet 4.7 – optika.

### 01.12.2026 – Prioritet 4.7 (Claude): geometrijska optika (nova strana, SR i EN)
- **Nove adrese:** `/geometrijska_optika` (SR) i `/en/geometrical_optics` (EN), par u `hreflang`.
- **Simulacija** `public/js/p5js/Optika/optika.js` (p5.js, natpisi prema `<html lang>`):
  - 4 režima: odbijanje od ravnog ogledala (α' = α); prelamanje sa izborom sredina (vazduh, voda, staklo, dijamant), n₁ · sin α = n₂ · sin β, slab odbijeni zrak, totalna refleksija i granični ugao; sabirno i rasipno sočivo;
  - kod sočiva: predmet, žiže, tri karakteristična zraka, lik iz jednačine 1/f = 1/p + 1/l (imaginaran lik isprekidano, sa isprekidanim produžecima zraka), uvećanje i osobine lika; p = f → lik u beskonačnosti;
  - kontrole se prikazuju prema režimu.
- **Strane** `views/pages/optika/geometrijska_optika.ejs`, `views/pages-en/optics/geometrical_optics.ejs`, stil `views/partials/optika_stil.ejs`, kontroler `controllers/OptikaController.js`:
  - svetlost i zraci; zakon odbijanja i ravno ogledalo; indeks prelamanja, prelamanje ka normali i od normale, Snelijusov zakon (za SŠ); totalna refleksija; sočiva, dioptrija, konstrukcija lika, jednačina sočiva i tabela položaja predmeta; primer (f = 10 cm, p = 30 cm → l = 15 cm, u = 0,5); oko i naočare; 5 zadataka sa rešenjima; kviz sa 5 pitanja.
- **Registracija:** routes, `slugMap`, `locales` (`nav.geometrijska_Optika` = „Optika“ / „Optics“), `routes.json`, `meta.json` (naslov 51/54, opis 145/157), `GROUPS`, meni, footer, kartica (`public/images/Optika/optika.svg`); u redosledu poslednja, posle talasa i zvuka; „napravi sam“ → uvod u p5.js.
- **Provera:**
  - brojevi u Node-u (`scratchpad/op_test.js`): f = 10 cm i p = 30 / 15 / 20 / 10 / 5 cm → l = 15 / 30 / 20 / ∞ / −10 cm sa tačnim osobinama lika; rasipno f = −10, p = 30 → l = −7,5 cm; lupa f = 5, p = 4 → l = −20 cm, u = 5; vazduh → voda 45° → β = 32,1°; granični ugao voda 48,8°, staklo 41,8° – kao u tekstu;
  - u pregledaču pogledana sva 4 režima (zraci kod sočiva se seku tačno u vrhu lika); kviz SR/EN 5/5; telefon 375 px bez horizontalnog skrola; bez grešaka u konzoli; build 208/208.
- **[TI – obavezno]:** push.
- **Sledeće:** Prioritet 4.8 – električna kola.

### 01.12.2026 – Prioritet 4.8 (Claude): električna kola (nova strana, SR i EN)
- **Nove adrese:** `/elektricna_kola` (SR) i `/en/electric_circuits` (EN), par u `hreflang`.
- **Simulacija** `public/js/p5js/Kola/kola.js` (p5.js, natpisi prema `<html lang>`):
  - izvor 1,5–12 V, otpornici R₁ i R₂ (1–100 Ω): jedan otpornik, redna ili paralelna veza; prekidač (na donjoj žici);
  - tačkice prikazuju tehnički smer struje, brzina srazmerna struji (u paralelnoj vezi posebno kroz svaku granu); otpornik svetli srazmerno snazi; ampermetar u glavnoj grani;
  - rezultati: U, Re (sa formulom), I, U₁/I₁, U₂/I₂, snaga; upozorenje za struju veću od 2 A;
  - funkcija `solve` se izvozi za proveru u Node-u.
- **Strane** `views/pages/kola/elektricna_kola.ejs`, `views/pages-en/circuits/electric_circuits.ejs`, stil `views/partials/kola_stil.ejs`, kontroler `controllers/KolaController.js`:
  - struja, napon, otpor; tehnički smer struje; Omov zakon; kolo i merni instrumenti; redna i paralelna veza; primer (30 Ω i 60 Ω na 9 V – tabela za obe veze); snaga, energija i bezbednost (230 V); veza sa Arduinom (link na stranu `merenje_nepoznatog_otpornika` / `measurement_of_the_unknown_resistor` na svetprogramiranja.com); 5 zadataka sa rešenjima; kviz sa 5 pitanja.
- **Registracija:** routes, `slugMap`, `locales` (`nav.elektricna_Kola`), `routes.json`, `meta.json` (naslov 53/53, opis 146/152), `GROUPS`, meni, footer, kartica (`public/images/Kola/kola.svg`); u redosledu poslednja, posle optike; „napravi sam“ → merenje nepoznatog otpornika pomoću Arduina (svetprogramiranja.com).
- **Provera:**
  - formule u Node-u za sve primere i zadatke (redno 9 V / 30 + 60 Ω → 0,1 A, 3 V, 6 V; paralelno → 20 Ω, 0,45 A, 0,3 A, 0,15 A; 6 V / 12 Ω → 0,5 A; 12 V / 10 + 20 Ω → 0,4 A, 4 V, 8 V; 6 V / 6 ∥ 3 Ω → 1 A, 2 A, 3 A, 2 Ω; 10 ∥ 10 Ω → 5 Ω);
  - u pregledaču (usko okno, 354 px): sva tri načina vezivanja i otvoren prekidač; ispravljena preklapanja (prekidač preko R₁, natpis napona preko grane) – napon je sada u prvom redu rezultata;
  - kviz SR/EN 5/5; bez horizontalnog skrola; bez grešaka u konzoli; build 210/210.
- **[TI – obavezno]:** push.
- **Sledeće:** Prioritet 4.9 – Keplerovi zakoni.

### 01.12.2026 – Prioritet 4.9 (Claude): Keplerovi zakoni (nova strana, SR i EN)
- **Nove adrese:** `/keplerovi_zakoni` (SR) i `/en/keplers_laws` (EN), par u `hreflang`.
- **Simulacija** `public/js/p5js/Kepler/kepler.js` (p5.js 2D, natpisi prema `<html lang>`):
  - planeta oko nepomičnog Sunca iz Njutnovog zakona gravitacije (AJ i godine, GM = 4π²), RK4 sa korakom srazmernim r^1,5; početak u perihelu;
  - izbor Merkur / Venera / Zemlja / Mars / Jupiter / Halejeva kometa ili klizači a (0,3–18 AJ) i e (0–0,97);
  - elipsa iz formule, Sunce u žiži, perihel i afel, vektor brzine; isečci za svaku 1/12 perioda (drugi zakon); r, v (km/s), period iz 3. zakona i izmeren period; jedan obilazak traje oko 10 s;
  - tačke isečaka se proređuju (pomak > 0,4 % od a), da kometa ne uspori crtanje.
- **Strane** `views/pages/kepler/keplerovi_zakoni.ejs`, `views/pages-en/kepler/keplers_laws.ejs`, stil `views/partials/kepler_stil.ejs`, kontroler `controllers/KeplerController.js`:
  - istorija (Kepler, Brahe, Njutn); tri zakona sa objašnjenjem i ogledima u simulaciji; tabela T² / a³ za 6 planeta; Njutnov zakon gravitacije; 5 zadataka sa rešenjima; kviz sa 5 pitanja.
- **Registracija:** routes, `slugMap`, `locales` (`nav.keplerovi_Zakoni`), `routes.json`, `meta.json` (naslov 46/43, opis 141/156), `GROUPS`, meni, footer, kartica (`public/images/Kepler/kepler.svg`); u redosledu poslednja, posle električnih kola; „napravi sam“ → Sunce, Zemlja i Mesec u p5.js.
- **Provera:**
  - Node (`scratchpad/kp_test.js` i proračun orbita): izmereni periodi = a^1,5 (Zemlja 1,000, Mars 1,881, Jupiter 11,868, Halejeva kometa 75,10, a = 2 / e = 0,5 → 2,828 god.); perihel i afel tačni; Zemlja 30,3 / 29,3 km/s; 12 isečaka imaju istu površinu (razlika 0,3 %, zbir = πab); pri 60 sličica/s kometa obiđe za oko 10 s, najviše 891 teme po sličici;
  - pregledač: kviz SR/EN 5/5, bez horizontalnog skrola i grešaka u konzoli. Okno pregledača je ovog puta radilo samo 1 sličicu u sekundi, pa animacija uživo nije posmatrana do kraja obilaska;
  - build 212/212.
- **[TI – obavezno]:** push. **[TI – možeš]:** otvori stranu i izaberi Halejevu kometu.
- **Sledeće:** Prioritet 4.10 – hitac sa otporom vazduha (poslednja oblast iz plana).

### 01.12.2026 – Prioritet 4.10 (Claude): hitac sa otporom vazduha (nova strana, SR i EN) – Prioritet 4 završen
- **Nove adrese:** `/hitac_sa_otporom_vazduha` (SR) i `/en/projectile_with_air_resistance` (EN), par u `hreflang`.
- **Simulacija** `public/js/p5js/Otpor/otpor.js` (p5.js, natpisi prema `<html lang>`):
  - 5 tela (kugla za bacanje, fudbalska lopta, teniska loptica, loptica za stoni tenis, loptica za badminton – masa, prečnik, C), v₀ 5–60 m/s, ugao 5–85°;
  - otpor F = ½ρCAv², RK4 (1 ms); idealna putanja (isprekidano) i putanja sa otporom, obe kuglice se animiraju istovremeno;
  - ispis: domet, visina i vreme leta za oba slučaja, granična brzina, za koliko je domet kraći i ugao najvećeg dometa sa otporom (81 proračun, korak 4 ms);
  - visina platna se prilagođava putanji (na uskom ekranu nema praznog prostora), kraći natpisi na uskom ekranu.
- **Strane** `views/pages/otpor/hitac_sa_otporom_vazduha.ejs`, `views/pages-en/drag/projectile_with_air_resistance.ejs`, stil `views/partials/otpor_stil.ejs`, kontroler `controllers/OtporController.js`:
  - podsetnik na kosi hitac; sila otpora; granična brzina; kako otpor menja putanju; primer (teniska loptica 30 m/s, 45°: 43,1 m umesto 91,7 m); **Pajton program (Ojlerov metod)** sa ispisom – program pokrenut, SR i EN verzija daju 43.1 m / 3.41 s / 91.7 m; 5 zadataka sa rešenjima; kviz sa 5 pitanja.
- **Registracija:** routes, `slugMap`, `locales` (`nav.hitac_Sa_Otporom`), `routes.json`, `meta.json` (naslov 49/50, opis 144/150), `GROUPS`, meni, footer, kartica (`public/images/Otpor/otpor.svg`); u redosledu **odmah posle kosog hica**; „napravi sam“ → kosi hitac u Processing-u (svetprogramiranja.com).
- **Provera:**
  - Node: za svih 5 tela pri 30 m/s i 45° (npr. teniska loptica D = 43,08 m, t = 3,41 s, granična brzina 23,0 m/s, najbolji ugao 39°; stoni tenis 12,2 m, 8,38 m/s, 32°; kugla 88,95 m, 45°); idealni domet 20 m/s → 40,77 m; sila na fudbalsku loptu 3,56 N prema težini 4,22 N – kao u tekstu;
  - pregledač: teniska i loptica za stoni tenis; kviz SR/EN 5/5; Prism boji Pajton kod; bez horizontalnog skrola i grešaka u konzoli; build 214/214.
- **Prioritet 4 je završen** (10 novih oblasti, 20 novih strana).
- **[TI – obavezno]:** push.

### 01.12.2026 – Prioritet 5, korak P5.1 (Claude): vodič „Programiraj simulaciju“ i lekcija 1 (slobodan pad)
- **Plan Prioriteta 5** (koraci P5.1–P5.7) upisan je u `docs/ocena_strana_i_plan.md`: serija lekcija u kojima učenik sam piše simulaciju u p5.js (globalni režim, kao u p5.js editoru), sa linkovima simulacija ↔ lekcija ↔ svetprogramiranja.com.
- **Nove adrese (4):**
  - vodič: `/programiraj_simulaciju` (SR) i `/en/program_a_simulation` (EN) – šta treba, „recept“ svake simulacije (stanje → korak → crtanje, Ojlerov metod), tabela lekcija (1 gotova, ostale „u pripremi“), veza sa Processing vodičem na svetprogramiranja.com (`/processing_hub`, `/processing_programming_guide`), deo za nastavnike;
  - lekcija 1: `/programiraj_simulaciju/slobodan_pad` (SR) i `/en/program_a_simulation/free_fall` (EN) – gotov program radi na vrhu strane, 5 koraka sa delovima koda, ceo program, 5 zadataka za samostalni rad sa rešenjima, linkovi dalje.
- **Programi:** `public/js/p5js/lekcije/slobodan_pad.js` (SR imena) i `free_fall.js` (sve na engleskom, i id elementa `lesson-canvas`). Blok „Ceo program“ na strani je doslovna kopija fajla (umetnut skriptom, HTML-escape) – u pregledaču provereno da je tekst identičan fajlu.
- **Provera brojeva:** program daje t = 2,02 s i v = 19,78 m/s (formula: 2,02 s i 19,81 m/s); zadaci: 45 m → 3,03 s; Mesec → 4,97 s; dt = 1/600 → 19,82 m/s – sve izračunato istim Ojlerovim korakom kao u programu.
- **Registracija:** `controllers/ProgramirajController.js`, 4 rute, `slugMap`, `locales` (`nav.programiraj_Simulaciju`), `routes.json`, `meta.json` (naslovi 52–55, opisi 140–151), nova grupa u `GROUPS` (putanja: Simulacije iz fizike › Programiraj simulaciju › lekcija), stavka u p5.js meniju, u footeru i na naslovnoj (p5.js kartice), stil `views/partials/lekcija_stil.ejs`.
- **„Napravi sam“ na strani slobodnog pada** sada vodi na novu lekciju (ranije: „Kosi hitac u Processing-u“ na svetprogramiranja.com – taj link je sada u samoj lekciji, u delu „Dalje“).
- **Provera:** build 218/218; u pregledaču: program radi i završava sa t = 2,02 s; Prism boji kod; putanja (breadcrumb) i hreflang tačni; na EN strani u kodu nema srpskih reči; nema horizontalnog skrola ni grešaka u konzoli.
- **[TI – obavezno]:** push.
- **Sledeće:** P5.2 – lekcije kosi hitac i hitac sa otporom vazduha.

### 01.12.2026 – Prioritet 5, korak P5.2 (Claude): lekcije kosi hitac i otpor vazduha
- **Nove adrese (4):**
  - lekcija 2: `/programiraj_simulaciju/kosi_hitac` ↔ `/en/program_a_simulation/projectile_motion` – komponente brzine (`radians`, `sin`, `cos`), Ojlerov korak u 2D, trag putanje (niz + `beginShape`), menjanje ugla strelicama (`keyPressed`, `return false`), provera sa formulom; 4 zadatka (30°/60°, najveća visina, Mesec, vektor brzine);
  - lekcija 3: `/programiraj_simulaciju/otpor_vazduha` ↔ `/en/program_a_simulation/air_resistance` – sila K · v², komponente ubrzanja, objekti (`novoTelo` / `newBody`), ista funkcija `korak` / `step` i `crtaj` / `drawBody` za dva tela; 4 zadatka (najbolji ugao, druge lopte, granična brzina, niz tela).
- **Programi:** `public/js/p5js/lekcije/kosi_hitac.js`, `otpor_vazduha.js` (SR) i `projectile_motion.js`, `air_resistance.js` (EN, sve na engleskom, id `lesson-canvas`); blok „Ceo program“ umetnut skriptom iz fajla.
- **Brojevi** (programi pokrenuti u Node-u sa lažnim p5, `scratchpad/lek_test.js`): 45° → 40,5 m (formula 40,8 m), dt = 1/600 → 40,75 m; 30° i 60° → 35,2 m; 85° → 7,1 m; najveća visina 10,08 m (formula 10,19 m); Mesec 246,8 m; otpor: 91,6 m / 42,7 m, dt = 1/600 → 43,0 m, uglovi 30–45° → 41,5 / 42,9 / 43,3 / 42,7 m, fudbalska lopta 49,6 m, stoni tenis 11,7 m, granična brzina 23,0 m/s. Crteži staju na platno pri svim uglovima 5–85°.
- **Vodič:** redovi 2 i 3 u tabeli lekcija postali su linkovi (SR i EN).
- **Veza simulacija → lekcija:** novi ključ `lekcije` u `scripts/nastavnici.json`; `scripts/seo.js` (`lessonBlock`) ispod reda „Napravi sam“ dodaje red **„💻 Programiraj je sam u p5.js“** (EN „Program it yourself in p5.js“) – sada na stranama slobodnog pada, kosog hica i hica sa otporom. „Napravi sam“ za slobodan pad je **vraćen** na raniji link (kosi hitac u Processing-u), jer lekcija sada ima svoj red.
- **Provera:** build 222/222; u pregledaču za sve 4 lekcije: prikazani kod identičan fajlu, putanja (breadcrumb) tačna, u EN kodu nema srpskih reči; kosi hitac radi (45° → 40,5 m), strelica ↓ tri puta → 30° → 35,2 m, a strana se pri tome ne pomera.
- **[TI – obavezno]:** push.
- **Sledeće:** P5.3 – lekcije masa i opruga i matematičko klatno.

### 01.12.2026 – Q8 (Claude): popravka menija – podmeniji, hover, dizajn
- **Zahtev korisnika:** meni na hover, grupisanje preobimnog menija „Simulacije u EJS-u“ u podmenije, lepši izgled i efekat pri hover-u.
- **`views/partials/header.ejs`** (stara verzija sačuvana kao `views/partials/header_staro_2026-12-01.ejs`):
  - meni **„Simulacije“** (ranije „Simulacije u EJS-u“, 17 stavki u jednoj listi) podeljen je u 5 podmenija: **Kretanje** (kretanje i grafici, slobodan pad, vertikalan hitac, kosi hitac, hitac sa otporom, kružno kretanje), **Sile i zakoni održanja** (Njutnovi zakoni, energija, impuls, Keplerovi zakoni), **Kruto telo** (rotacija diska, ravno kretanje), **Oscilacije i talasi** (masa i opruga, klatno, talasi i zvuk), **Optika i elektricitet** (optika, električna kola), i link „Sve simulacije →“ (`/#simulacije`); EN nazivi grupa na engleskom;
  - aktivna strana se ističe u meniju na sva tri nivoa (meni, grupa, stavka) – pomoćne funkcije `act` / `actAny` u EJS-u;
  - u meniju p5.js „Programiraj simulaciju“ je premešteno na kraj, odvojeno linijom;
  - skripta: na telefonu i sa tastature klik / Enter na naziv grupe otvara podmeni (glavni meni ostaje otvoren, istovremeno je otvorena samo jedna grupa, `aria-expanded`), a zatvaranjem menija zatvaraju se i grupe.
- **`locales`:** `nav.simulacije` „Simulacije u EJS-u“ → **„Simulacije“**, „Ejs Simulations“ → **„Simulations“** (meni sada sadrži i p5.js simulacije).
- **`public/css/sp-tema.css`** (blok „Q8“): na računaru sa mišem (`hover: hover`, ≥ 992 px) meniji i podmeniji se otvaraju na hover, sa kratkom animacijom (pojavljivanje i pomak), a otvaraju se i fokusom sa tastature (`:focus-within`); glavne stavke dobijaju **cijan liniju koja izraste ispod** pri hover-u (aktivni meni – narandžasta); stavke padajućih menija dobijaju **traku sa leve strane** i blagi pomak teksta; aktivna stavka – narandžasta traka i svetla pozadina; na telefonu podmeni je uvučen ispod naziva grupe sa linijom sa leve strane; poštuje se `prefers-reduced-motion`. Dugmad grupa dobijaju font Inter (`main.css` daje dugmadima Georgia).
- **Provera** (pregledač): 1280 px – hover otvara meni „Simulacije“, pa podmeni „Kretanje“ desno; na strani kosog hica istaknuti su „Simulacije“, „Kretanje“ i „Kosi hitac“; hover efekat (cijan traka) radi; tastatura – fokus na meni i na grupu otvara ih; 375 px – meni u kolapsu, klik na „Simulacije“ pa na „Sile i zakoni održanja“ otvara grupu ispod naziva, bez horizontalnog skrola; EN strana – nazivi grupa na engleskom, aktivno „Oscillations and waves › Simple pendulum“; build 222/222.
- **[TI – obavezno]:** push. **[TI – možeš]:** isprobaj meni na svom telefonu i računaru; ako želiš drugačije grupe ili nazive, javi.

### 01.12.2026 – Prioritet 5, korak P5.3 (Claude): lekcije masa i opruga i matematičko klatno
- **Nove adrese (4):**
  - lekcija 4: `/programiraj_simulaciju/masa_i_opruga` ↔ `/en/program_a_simulation/mass_and_spring` – Hukov zakon, **dva tega jedan pored drugog: obični Ojler i Ojler–Kromer** (razlika samo u redosledu dva reda), provera zakona održanja energije (tabela: obični Ojler 25,6 → 366 mJ za 10 s, Ojler–Kromer ostaje oko 25 mJ), crtanje opruge (cik-cak, `constrain`); 4 zadatka (k = 32 → 0,785 s, merenje perioda 1,571 s, manji korak → 33,4 mJ, prigušenje → 0,8 cm posle 10 s);
  - lekcija 5: `/programiraj_simulaciju/matematicko_klatno` ↔ `/en/program_a_simulation/simple_pendulum` – ugao i ugaona brzina kao stanje, Ojler–Kromer sa `sin(theta)`, merenje perioda prolazom kroz ravnotežu sa linearnom interpolacijom, početni ugao strelicama 10–170°; tabela perioda (10° 2,010 s … 170° 4,894 s; formula 2,006 s); 4 zadatka (l = 0,25 m → 1,010 s, Mesec → 4,974 s, obični Ojler → amplituda 20° → 41,8° za 10 s, prigušenje → period se približava 2,006 s).
- **Programi:** `public/js/p5js/lekcije/opruga.js`, `klatno.js` (SR) i `spring.js`, `pendulum.js` (EN, sve na engleskom); „Ceo program“ umetnut skriptom iz fajla.
- **Brojevi:** svi iz programa pokrenutih u Node-u sa lažnim p5 (`scratchpad/lek_test.js`) i istim Ojler / Ojler–Kromer koracima za zadatke.
- **Vodič:** redovi 4 (masa i opruga) i 5 (matematičko klatno) postali su linkovi; „Sudari i orbite“ je sada red 6 (SR i EN).
- **Veza simulacija → lekcija:** `lekcije` u `scripts/nastavnici.json` dopunjene za `/masa_i_opruga` i `/matematicko_klatno` – red „Programiraj je sam u p5.js“ sada je na 5 strana simulacija.
- **Provera:** build 226/226; u pregledaču za sve 4 lekcije prikazani kod je identičan fajlu, putanja (breadcrumb) tačna, u EN kodu nema srpskih reči, bez grešaka u konzoli; crtež opruga proveren (animacija uživo nije posmatrana jer je okno pregledača bilo skriveno).
- **[TI – obavezno]:** push.
- **Sledeće:** P5.4 – lekcije sudari i Keplerove orbite.

### 01.12.2026 – Prioritet 5, korak P5.4 (Claude): lekcije sudari i Keplerove orbite (+ ispravka lekcije o otporu vazduha)
- **Nove adrese (4):**
  - lekcija 6: `/programiraj_simulaciju/sudari` ↔ `/en/program_a_simulation/collisions` – kretanje bez sila, uslov za sudar (dodir **i** približavanje), brzine posle sudara iz zakona održanja impulsa i koeficijenta restitucije, tasteri 1 / 5 / 0 (`key`); tabela: e = 1 → 1,00 i 4,00 m/s (9 J), e = 0,5 → 1,50 i 3,00 m/s (6,75 J), e = 0 → 2,00 i 2,00 m/s (6 J), impuls uvek 6,00; 4 zadatka (laka u tešku → −1 i 2 m/s, jednake mase → razmena brzina, zid, izgubljena energija – trećina);
  - lekcija 7: `/programiraj_simulaciju/keplerove_orbite` ↔ `/en/program_a_simulation/kepler_orbits` – jedinice AJ i godina (GM = 4π²), gravitacija kao vektor (deljenje sa r³), Ojler–Kromer, 10 koraka po slici, početna brzina strelicama (0,5–1,3 · kružna), merenje perioda i provera T = a^1,5 (0,6 → 0,478 / 0,476; 0,8 → 0,631 / 0,631; 1,0 → 1,000; 1,2 → 2,387 / 2,387 god.); 4 zadatka (brzina u perihelu 50,6 i afelu 23,8 km/s, brzina oslobađanja, obični Ojler → spirala 1,51 / 2,19 AJ, dve planete).
- **Programi:** `public/js/p5js/lekcije/sudari.js`, `orbita.js` (SR), `collisions.js`, `orbits.js` (EN; u `orbits.js` promenljiva razmere se zove `pixelsPerAU`, jer je `scale` ime p5 funkcije).
- **Vodič:** „Sudari i orbite (u pripremi)“ zamenjeno sa dva reda-linka (6 i 7), SR i EN. **Red „Programiraj je sam u p5.js“** sada i na stranama impulsa i sudara i Keplerovih zakona (ukupno 7 simulacija).
- **Pronađena i ispravljena greška (i u lekciji 3 iz P5.2):** u globalnom režimu p5 konstanta `PI` ne postoji dok se fajl učitava, pa su redovi `const GM = 4 * PI * PI` i `const K = … * PI * …` na vrhu programa rušili program (`ReferenceError: PI is not defined`) – **lekcija o otporu vazduha (SR i EN) nije radila na sajtu od P5.2**. Sada se u konstantama na vrhu koristi `Math.PI` (sa komentarom zašto), u `otpor_vazduha.js`, `air_resistance.js`, `orbita.js`, `orbits.js` i u isečcima na stranama. Test u Node-u to nije mogao da otkrije (lažni p5 daje PI odmah). **Nova provera:** svih 14 strana lekcija učitano u pregledaču – platno postoji, nema grešaka; orbita i otpor provereni i uživo (period 0,631 god., K = 1,058·10⁻³, loptice lete).
- **Provera:** build 230/230; kod na svih 4 novih strana identičan fajlu; u EN kodu nema srpskih reči; putanje (breadcrumb) tačne.
- **[TI – obavezno]:** push (ovim se popravlja i lekcija o otporu vazduha na sajtu).
- **Sledeće:** P5.5 – lekcije talasi i optika.

### 01.12.2026 – Prioritet 5, korak P5.5 (Claude) – U TOKU (prekinuto zbog limita)
- **Urađeno:** programi `public/js/p5js/lekcije/talasi.js`, `waves.js`, `prelamanje.js`, `refraction.js` (provereni u Node-u: v = λ · f = 80 px/s; vazduh → voda 28,9°, staklo 25,4°, dijamant 15,4°, granični uglovi 48,8° / 41,8° / 24,4°); SR strane `views/pages/programiraj/lekcija_talasi.ejs` i `lekcija_prelamanje_svetlosti.ejs` (sa oznakom `@@KOD@@` za umetanje programa).
- **Ostalo:** EN strane (`lesson_waves.ejs`, `lesson_refraction.ejs`), umetanje koda skriptom (kao `scratchpad/p54_reg.py`), rute `/programiraj_simulaciju/talasi` ↔ `/en/program_a_simulation/waves` i `/programiraj_simulaciju/prelamanje_svetlosti` ↔ `/en/program_a_simulation/refraction`, kontroler, `slugMap`, `routes.json`, `meta.json`, red u vodiču (8 i 9), `lekcije` za `/talasi_i_zvuk` i `/geometrijska_optika`, build i **provera svih lekcija u pregledaču** (konzola + program radi), commit.
- Strane još nisu registrovane (nema ruta), pa build i sajt nisu pogođeni.

### 02.12.2026 – Prioritet 5, korak P5.5 (Claude): lekcije talasi i prelamanje svetlosti – završeno
- Nastavak unosa „P5.5 – U TOKU“ od 01.12.2026.
- **Nove adrese (4):**
  - lekcija 8: `/programiraj_simulaciju/talasi` ↔ `/en/program_a_simulation/waves` – talas zadat formulom y = A · sin(kx − ωt) (bez koraka), čestice na svakih 10 px (crvena samo osciluje), stvarno vreme `deltaTime`, v = λ · f (160 px · 0,5 Hz = 80 px/s), taster S – stojeći talas (čvorovi na λ / 2); strelice menjaju λ i f, a `return false` samo za strelice (ostali tasteri na strani rade); 4 zadatka (stalna brzina sredine, broj čvorova – 5, longitudinalni talas, interferencija φ = 0 / π);
  - lekcija 9: `/programiraj_simulaciju/prelamanje_svetlosti` ↔ `/en/program_a_simulation/refraction` – ugao iz položaja miša (`atan2`, `mouseMoved`), Snelijusov zakon (`asin`), totalna refleksija i granični ugao; tasteri 1 / 2 / 3 (voda, staklo, dijamant) i Z (zamena sredina); pri 40°: 28,9° / 25,4° / 15,4°, granični 48,8° / 41,8° / 24,4°; 4 zadatka (nestanak prelomljenog zraka, luk ugla, staklena pločica – paralelan izlazni zrak, disperzija 25,2° / 24,8°).
- **Registracija:** rute i kontroler, `slugMap`, `routes.json`, `meta.json` (naslovi 39–55, opisi 144–160), redovi 8 i 9 u vodiču (SR i EN), `lekcije` za `/talasi_i_zvuk` i `/geometrijska_optika` – red „Programiraj je sam u p5.js“ je sada na 9 strana simulacija.
- **Provera u pregledaču (prema novom pravilu): svih 18 strana lekcija** (9 SR + 9 EN) učitano jedna za drugom – kod na strani identičan fajlu, platno postoji, promenljive stanja postavljene (program se učitao bez greške), konzola bez grešaka. Animacija uživo nije posmatrana (okno skriveno). Build 234/234.
- **Prioritet 5, koraci P5.1–P5.5 su završeni:** serija „Programiraj simulaciju“ ima vodič i 9 lekcija na srpskom i engleskom.
- **[TI – obavezno]:** push.
- **Sledeće:** P5.6 – linkovi sa svetprogramiranja.com (p5.js / Processing / Python strane) na seriju i nazad, po pravilima tog sajta.

### 02.12.2026 – Prioritet 5, korak P5.6 (Claude): veza serije „Programiraj simulaciju“ sa svetprogramiranja.com
- **Glavni sajt** (`C:\websites\svetprogramiranja`, 12 strana, sve izmene sa datumskim komentarom, ništa obrisano, URL-ovi isti):
  - okvir `note-box` „Programiraj simulaciju u p5.js“ (EN „Program a simulation in p5.js“) posle kviza, a pre navigacije lekcije, sa 2 povezane lekcije i linkom na vodič serije:
    - `kos_hitac_u_processingu` / `projectile_motion_in_processing` → kosi hitac, otpor vazduha;
    - `animacija_kruznog_kretanja_processing` / `circular_motion_animation_in_processing` → Keplerove orbite, talasi;
    - `python_processing_jednostavna_fizika` / `python_processing_simple_physics` → slobodan pad, kosi hitac;
    - `java_i_simulacije_u_fizici` / `java_and_physics_simulations` → slobodan pad, masa i opruga;
  - Processing vodič `processing_hub` / `processing_programming_guide`: nova sekcija „Isto u pregledaču: p5.js“ (dve kartice: vodič serije i prva lekcija) pre „Ostali vodiči“;
  - Korisni linkovi `linkovi` / `links`: nova stavka „Programiraj simulaciju“ / „Program a physics simulation“.
  - Na EN stranama linkovi vode na EN lekcije serije.
- **Simulacije:** u vodiču serije (SR i EN) deo „Isto u Javi i Pajtonu“ dobio je listu povratnih linkova: Java i simulacije u fizici, jednostavna fizika u Pajtonu i Processing-u, animacija kružnog kretanja (EN parovi na EN strani). Lekcije već imaju linkove na Processing lekcije.
- **Napomena:** u radnom direktorijumu glavnog sajta postoje tvoje nedovršene izmene (`classes_and_objects_in_java.html` i nove slike u `public/images/theme/java/klase_i_objekti/`) – nisu deo ovog commit-a.
- **[TI – obavezno]:** push oba repozitorijuma.
- **Sledeće:** P5.7 – [TI] Search Console posle 6–8 nedelja.

### 02.12.2026 – Masa i opruga: sopstvena simulacija i slike (Claude)
- **Razlog:** simulacija, slike, uvod i aktivnosti na `/masa_i_opruga` ↔ `/en/mass_and_spring` bili su iz EJS primera drugih autora (CC BY-NC-SA).
- **Novo:** `public/js/p5js/MasaOpruga/masa_opruga.js` (p5.js, RK4; masa, krutost, pomeraj, prigušenje, energija, grafik x(t), izmeren period), `views/partials/masa_opruga_sim.ejs`, slike `public/images/MasaOpruga/` (uvod i kartica), nov uvod i 6 aktivnosti sa rešenjima (SR i EN). Kviz, objašnjenje i video su zadržani.
- **Obrisano na zahtev autora sajta:** 5 slika iz `public/images/MassAndSpring/`. Stari šabloni su u `*_staro_2026-12-02.ejs` (ne objavljuju se).
- Kartice na početnoj: oznaka „p5.js“ umesto „EJS“ za p5.js simulacije.
- **Provera:** Node – T = 0,9935 s (m = 0,5; k = 20), 1,9869 s (m = 2), 0,4967 s (k = 80), energija stalna; build 234/234; pregledač – Uvod / Aktivnosti / Simulacija i nazad na SR i EN, adresa /3, zasebna adresa, konzola bez grešaka. Puna brzina animacije nije posmatrana (okno skriveno).
- **[TI – predlog brisanja]:** `public/_metadata.txt`, stari EJS fajlovi (`MassAndSpring.ejss/.xhtml/.html/_opensocial.xml`, `MassAndSprings.ejs`) i `_staro_2026-12-02` kopije u dva foldera.
- **[TI – obavezno]:** push.

### 03.12.2026 – Masa i opruga: provera na sajtu i popravka za telefon (Claude)
- Objavljeno i provereno na sajtu (SR i EN): uvod, aktivnosti, simulacija i zasebne adrese – bez pomena ranijih autora.
- Popravljeno u `masa_opruga.js`: na uskom ekranu brojevi su bili odsečeni, a natpisi energije se preklapali (sada 4 reda i 3 reda).
- Provera na širini 375 px (EN): puna brzina, izmeren period 0,99 s = formula, konzola bez grešaka. Povlačenje tela nije isprobano.
- **[TI – obavezno]:** push.

### 11.12.2026 – Kolačići: baner, GA i oglasi uz saglasnost (Claude)
- **Problem:** sajt nije imao baner za kolačiće; GA, AdSense i StatCounter radili su odmah, bez pitanja.
- **Popravljeno:** `views/partials/head.ejs` – podrazumevano „odbijeno“ (Google consent mode) za GA i oglase dok posetilac ne dozvoli; AdSense dobija `requestNonPersonalizedAds` (personalizovani oglasi samo posle „Dozvoli“).
- `views/partials/footer.ejs` – novi baner (SR i EN) sa dugmadima „Dozvoli“ i „Odbij“, izbor u `localStorage` (`sp_kolacici`); u donjoj traci dugme „Podešavanja kolačića“ ponovo otvara baner.
- Politika privatnosti SR i EN – novi odeljak „Kolačići, statistika i oglasi“ (`#kolacici` / `#cookies`).
- StatCounter ostaje uvek uključen (odluka vlasnika 11.12.2026); to piše i u politici.
- Isto popravljeno na svetprogramiranja.com i tehnikavozila.com – opis u `C:\websites\svetprogramiranja\docs\strategija_web_servis_api.md`, odeljak 6.
- **[TI – obavezno]:** push.

### 11.12.2026 – Skrivena adresa bez oglasa (Claude)
- Skrivena adresa za prikazivanje sajta bez oglasa (11.12.2026): na kraj bilo koje adrese dodati `?bez_oglasa` (npr. `/python-uvod?bez_oglasa`). AdSense se tada ne učitava u toj kartici pregledača dok se ona ne zatvori (pamti se u `sessionStorage`, ključ `sp_bez_oglasa`), i pri prelasku na druge strane sajta. `?sa_oglasima` vraća oglase. Ne utiče na posetioce, AdSense ne dobija nikakav zahtev. Isto radi na svetprogramiranja.com, simulacije.svetprogramiranja.com i tehnikavozila.com.
- Kod: `views/partials/head.ejs` (AdSense se sada učitava kratkom skriptom umesto direktnog `<script src>`).
- **[TI – obavezno]:** push.

### 12.12.2026 – Naslovna strana (SR i EN): brojke, Novo na sajtu, Prati svoj napredak, česta pitanja (Claude)
- Po uzoru na naslovne svetprogramiranja.com (commit 85bb98d) i tehnikavozila.com (commit 744da04). Sve je u zajedničkom šablonu `views/partials/home_hero.ejs` (tekst bira `locale`), pa važi za `/` i `/en/`.
- **Brojke u uvodu** (prebrojano, ne procenjeno): 17 simulacija (7 EJS + 10 p5.js), 40 strana sa sadržajem (17 simulacija, 4 p5.js animacije, vodič i 9 lekcija „Programiraj simulaciju“, 9 uputstava za EJS, OSP i p5.js – po `scripts/meta.json`, bez naslovne, O nama, Kontakt i politike), 7 oblasti fizike, srpski i engleski. Ispod su brze veze ka oblastima (Kretanje, Sile i gravitacija, Energija i impuls, Oscilacije, Talasi i zvuk, Optika, Električna kola, Programiraj simulaciju).
- **Novo na sajtu** (4 kartice): Masa i opruga (nova p5.js simulacija), 10 novih p5.js simulacija, 9 lekcija „Programiraj simulaciju“, plan časa i kviz uz svih 17 simulacija.
- **Prati svoj napredak:** nalog zajednički sa svetprogramiranja.com (`/prijava`, EN `/login`) – samo nadimak i lozinka, bez e-adrese; rezultati na „Moj nalog“ (`/moj_nalog`, EN `/my_account`). Pošteno napisano da testovi iz fizike na ovom sajtu tek dolaze (odluka 11.12.2026), a do tada nalog služi za testove na svetprogramiranja.com. Link na politiku privatnosti (`#nalozi` / `#accounts`) i napomena za mlađe od 15 godina.
- **Česta pitanja** (4): registracija (ne mora), instalacija, uzrast, sopstvena simulacija. `scripts/seo.js` od istih `<details class="sp-faq-item">` pravi JSON-LD **FAQPage** (isti tekst) uz postojeći WebSite.
- **Opis (meta description)** u `scripts/meta.json` za `/` (150 znakova) i `/en/` (151); stari opis je sačuvan u polju `d_staro_2026-12-12`.
- Stil: `public/css/sp-tema.css` (odeljak 12.12.2026). Stari tekst u `views/pages/index.ejs` nije menjan.
- **Provera:** build 234/234, 0 grešaka; u `dist/index.html` i `dist/en/index.html` opis i FAQPage tačni; pregledač – SR na računaru, EN na 375 px (brojke u dve kolone, kartice jedna ispod druge), EN linkovi vode na EN strane i na `svetprogramiranja.com/login`, `/my_account`, `/python_basics_test`; konzola bez grešaka.
- **Sledeće:** kada budu napravljeni testovi iz fizike, u „Prati svoj napredak“ korak 2 zameniti linkom na prvi test sa ovog sajta.
- **[TI – obavezno]:** push.
