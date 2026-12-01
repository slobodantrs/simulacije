# Ocena strana sajta simulacije.svetprogramiranja.com i plan daljeg rada

Pregled je urađen 28.11.2026. Ocenjeno je svih 48 samostalnih strana iz `sitemap.xml` (24 SR + 24 EN). Delovi strana koje simulacija učitava klikom (uvod 2, zadaci, simulacija) ocenjeni su u okviru svoje glavne strane.

**Izvori podataka:**
- metrike iz build-a (`tools/ocena.py` → `scripts/ocena_metrike.json`): naslov, opis, h1/h2, broj reči, slike bez `alt`, video, kod, srpske reči na EN stranama;
- čitanje teksta svake strane, uvoda i zadataka;
- provera izgleda na računaru i telefonu iz koraka P1/P2.

---

## 1. Kriterijumi i skala

Svaki kriterijum se ocenjuje od **1** (loše) do **5** (odlično).

| Kriterijum | Šta se gleda |
|---|---|
| **SEO** | `<title>` (jasan, do 60 znakova, ključne reči, bez „Početna strana za…“); opis (svoj, 120–160 znakova); jedan `h1`; struktura h2/h3; `alt` na slikama; canonical/hreflang (rešeno u K4, isto za sve) |
| **Sadržaj** | obim, tačnost i jasnoća objašnjenja; formule i slike; zadaci (postoje li, imaju li rešenje); pravopis |
| **Relevantnost** | koliko strana odgovara publici (učenici 6–8. razreda OŠ i srednja škola, nastavnici) i koliko ljudi to traži u pretrazi |
| **UX/tehnika** | raspored, navigacija, rad simulacije, prikaz na telefonu |
| **Prevod** (samo EN) | da li je strana zaista na engleskom: naslov, natpisi, tekst |

**Ukupno** je prosek ocena, zaokružen na 0,5.

---

## 2. Zajednički nalazi (važe za više strana)

| # | Nalaz | Koliko strana | Uticaj |
|---|---|---|---|
| Z1 | **Opšti opis sajta umesto opisa strane**: isti `meta description` stoji na 13 SR i 13 EN strana | 26 | visok – Google prikazuje isti tekst za različite strane, manje klikova |
| Z2 | **Opisi duži od 160 znakova** (do 269), pa se u pretrazi seku | 30+ | srednji |
| Z3 | **Slabi naslovi:** „Početna strana za slobodan pad“, „Home page for free fall“, „Početna strana za Kruzno Kretanje“ (bez kvačica), „Web ejs-uvod“, „Uvod u vektore“ | 12 | visok – naslov je najvažniji signal za pretragu |
| Z4 | **Srpski naslov na EN strani:** `/en/mass_and_spring` („Početna strana za Masa i opruga“), `/en/sun_earth_moon_animation`, `/en/usage_p5js/vector_animation`, `/en/osp/ide_environment` | 4 | visok za EN pretragu |
| Z5 | **Isti naslov na dve strane:** `/uvod_u_osp` i `/osp/ide_okruzenje` („Open Source Physics (OSP) – Fizika otvorenog koda“) | 2 | srednji |
| Z6 | **Naslov duži od 60 znakova:** `/osp/primer_osp_matematicko_klatno` (67), `/en/vertical_throw` (63) | 2 | nizak |
| Z7 | **Staro ime „Kosi-Hitac“** u naslovima i tekstu (O nama, Kontakt, SR i EN) | 4 | srednji – zbunjuje posle prelaska |
| Z8 | **h1:** bez h1 su `/masa_i_opruga`, `/en/mass_and_spring`, `/uvod_u_osp`, `/en/osp_introduction`; više h1 imaju `/kruzno_kretanje` (4, uključujući „Sadržaj“), `/en/circular_motion` (3), `/en/projectile_motion`, obe strane o vektorima (2); h1 VELIKIM SLOVIMA na 6 strana | 12 | srednji |
| Z9 | **Slike bez `alt` teksta:** `/rotacija_diska` i `/en/disk_rotation` (8+8), `/ravno_kretanje` (7), `/o_ejsu` i `/en/about-ejs` (6+6), `/en/mass_and_spring` (1) | 6 (36 slika) | srednji (pretraga slika, pristupačnost) |
| Z10 | **Zadaci su kratki** (37–69 reči), bez rešenja i bez provere znanja. Greška u zadatku kosog hica: drugo pitanje (o uglu) ponavlja pitanje o početnoj brzini | 14 | visok za nastavu |
| Z11 | **Pravopis:** tekst bez kvačica („pocetnom“, „smanjauje“, „gravitociono“, „recima“, „tak“, „kao sto“), ostaci prevoda sa ćirilice („KRETANjE“), neispravne rečenice (vertikalni hitac: „…brzinom V, dok je pocetna brzina V0 kada je po pravcu…“) | 5+ | srednji |
| Z12 | **Nedovršen EN prevod:** natpis „Sadržaj“ na `/en/rigid_body_motion` i `/en/mass_and_spring`, srpske reči na `/en/disk_rotation` i `/en/usage_p5js/vector_animation`; EN kružno kretanje u meniju nema zadatak | 5 | srednji |
| Z13 | **Tehnika:** svaka strana učitava 7 Bootstrap stilova (6 lokalnih Bootstrap 4 + Bootstrap 5 sa CDN), jQuery i MathJax; ugašeni Universal Analytics; moguće dvostruko brojanje (gtag + GTM); EJS model nije prilagođen telefonu | sve | srednji (brzina, Core Web Vitals) |
| Z14 | **Nema strukturiranih podataka** (JSON-LD `LearningResource`, `BreadcrumbList`) ni putanje (breadcrumb) na stranama | sve | srednji |
| Z16 | **Blokovi `<pre>` sitnim plavim slovima, bez bojenja koda** (primedba vlasnika, 28.11.2026). Oko 110 blokova `<pre><code>` bez klase jezika i 35 `div.moj_kod`. **Većina (~70) nisu kod nego formule** (npr. `r(t) = r0 + v · t`), oko 30 je JavaScript/Java (p5.js, OSP), a desetak su komande (bash/cmd) | ~25 | srednji (čitljivost, izgled koda kao na svetprogramiranja.com) |
| Z15 | **Slabo unutrašnje povezivanje:** simulacija ne vodi na sledeću simulaciju ni na srodnu lekciju; malo veza ka svetprogramiranja.com (kako se simulacija programira) | sve | srednji |

---

## 3. Ocene po stranama

Legenda kolona: **S** = SEO, **Sa** = Sadržaj, **R** = Relevantnost, **U** = UX/tehnika, **P** = Prevod (EN), **Σ** = ukupno. Reči = obim teksta koji pretraga vidi na glavnoj strani (+ delovi koji se učitavaju klikom).

### 3.1 Naslovna i informativne strane

| Strana | S | Sa | R | U | P | Σ | Napomena |
|---|---|---|---|---|---|---|---|
| `/` | 4 | 4 | 5 | 5 | – | **4,5** | nov izgled (P1); opis 180 znakova; naslov „Kreiranje kompjuterskih simulacija…“ ne sadrži „simulacije iz fizike“ |
| `/en/` | 4 | 4 | 4 | 5 | 5 | **4,5** | isto; EN opis 193 znaka |
| `/o-nama` | 2 | 2 | 3 | 4 | – | **2,5** | 90 reči; „Kosi-Hitac“, „3D animacije“; zastarelo posle prelaska |
| `/en/about-us` | 2 | 2 | 3 | 4 | 4 | **3** | isto |
| `/kontakt` | 2 | 3 | 3 | 3 | – | **3** | naslov „Kontakt \| Kosi-Hitac“; forma radi preko `mailto:` |
| `/en/contact` | 2 | 3 | 3 | 3 | 5 | **3** | isto |
| `/politika_privatnosti` | 4 | 3 | 3 | 4 | – | **3,5** | sređeno u P2; tekst je opšti i ne pominje AdSense/GA po imenu |
| `/en/privacy` | 4 | 3 | 3 | 4 | 5 | **4** | isto |

### 3.2 EJS simulacije (glavni sadržaj sajta)

| Strana | Reči | S | Sa | R | U | P | Σ | Napomena |
|---|---|---|---|---|---|---|---|---|
| `/kosi_hitac` | 758 + 56 | 3 | 4 | 5 | 4 | – | **4** | dobar uvod (formule, primene); naslov „Početna strana simulacije kosog hica“; opis 198; greška u zadatku 2 |
| `/en/projectile_motion` | 580 + 69 | 3 | 4 | 3 | 4 | 5 | **4** | 2 × h1; opis 234; EN konkurencija (PhET) je velika |
| `/slobodan_pad` | 177 | 2 | 2 | 5 | 3 | – | **3** | **najslabija važna strana**: kratak tekst, rečenica se ponavlja, nema zadatka ni formula; tema se mnogo traži (7. razred) |
| `/en/free_fall` | 204 | 2 | 2 | 3 | 3 | 4 | **3** | „Home page for free fall“ |
| `/vertikalan_hitac` | 1164 + 47 | 2 | 3 | 4 | 4 | – | **3,5** | dobar obim (energija, formule), ali pravopis i jedna nerazumljiva rečenica; opšti opis; u meniju i „Simulacija slobodan pad“ |
| `/en/vertical_throw` | 1284 + 59 | 3 | 4 | 3 | 4 | 4 | **3,5** | naslov 63; opšti opis |
| `/kruzno_kretanje` | 595 + 37 | 2 | 4 | 4 | 3 | – | **3,5** | 4 × h1 („Sadržaj“ je h1), VELIKA SLOVA, „KRETANjE“; naslov bez kvačica |
| `/en/circular_motion` | 702 + 39 | 2 | 4 | 3 | 3 | 4 | **3** | 3 × h1; u meniju nema zadatka |
| `/rotacija_diska` | 1210 + 108 | 3 | 4 | 3 | 4 | – | **3,5** | odličan uvod; rešenja zadataka (uvod 3 i 4) imaju samo slike i 22 reči, a EN ima tekst; 8 slika bez alt |
| `/en/disk_rotation` | 1194 + 641 | 3 | 5 | 3 | 4 | 4 | **4** | najpotpunija simulacija; opis 251; srpske reči; 8 slika bez alt |
| `/ravno_kretanje` | 163 + 413 | 3 | 3 | 3 | 3 | – | **3** | kratak prvi uvod; 7 slika bez alt; tema za srednju školu i fakultet |
| `/en/rigid_body_motion` | 176 + 479 | 3 | 3 | 2 | 3 | 3 | **3** | natpis „Sadržaj“; naslov sa „\|“ |
| `/masa_i_opruga` | 112 + 96 | 2 | 3 | 4 | 3 | – | **3** | nema h1; opšti opis; tekst preveden sa originalnog EJS modela; aktivnosti su dobre (period, energija) |
| `/en/mass_and_spring` | 154 + 123 | 1 | 3 | 3 | 3 | 2 | **2,5** | **srpski naslov**, nema h1, „Sadržaj“, slika bez alt |

### 3.3 Animacije u p5.js

| Strana | Reči | S | Sa | R | U | P | Σ | Napomena |
|---|---|---|---|---|---|---|---|---|
| `/animacija_kruznog_kretanja` | 616 | 3 | 3 | 4 | 4 | – | **3,5** | h1 „Kružno kretanje aplikacija“ ne odgovara naslovu; opšti opis; kod i video – dobro za programere |
| `/en/circular-motion` | 627 | 3 | 3 | 3 | 4 | 5 | **3,5** | isto |
| `/klizanje_tela_niz_strmu_ravan` | 1271 | 3 | 4 | 5 | 4 | – | **4** | odlična tema (trenje, 7. razred) i obim; opšti opis; platno 600 px skroluje na telefonu |
| `/en/inclined-plane-slide` | 1303 | 3 | 4 | 4 | 4 | 5 | **4** | isto |
| `/sunce_zemlja_mesec_animacija` | 1199 | 3 | 4 | 4 | 4 | – | **4** | 3D (WEBGL), dobar tekst; opšti opis |
| `/en/sun_earth_moon_animation` | 1289 | 2 | 4 | 3 | 4 | 3 | **3** | srpski naslov |
| `/upotreba_p5js/vektori_animacija` | 618 | 2 | 3 | 4 | 4 | – | **3** | naslov „Uvod u vektore“ (14 znakova); 2 × h1 |
| `/en/usage_p5js/vector_animation` | 619 | 2 | 3 | 3 | 4 | 3 | **3** | srpski naslov; srpske reči |
| `/p5js` | 275 | 2 | 2 | 3 | 4 | – | **2,5** | kratko; nema linkova na sve animacije ni na početni primer |
| `/en/p5js` | 287 | 2 | 2 | 3 | 4 | 5 | **3** | isto |

### 3.4 Uputstva za EJS

| Strana | Reči | S | Sa | R | U | P | Σ | Napomena |
|---|---|---|---|---|---|---|---|---|
| `/o_ejsu` | 456 | 3 | 3 | 3 | 4 | – | **3** | 6 slika bez alt; nema linka za preuzimanje EJS-a na vrhu |
| `/en/about-ejs` | 480 | 3 | 3 | 3 | 4 | 5 | **3,5** | isto |
| `/o_ejsu_primer` | 1246 | 4 | 5 | 4 | 4 | – | **4,5** | najbolje uputstvo: korak po korak, 19 slika |
| `/en/ejs-example` | 1066 | 4 | 5 | 4 | 4 | 5 | **4,5** | isto; retka tema na engleskom – dobra prilika |
| `/o_ejsu_primer_napredno` | 1155 | 2 | 4 | 3 | 4 | – | **3,5** | naslov VELIKIM SLOVIMA sa duplim razmakom |
| `/en/ejs-example-advanced` | 1262 | 2 | 4 | 3 | 4 | 5 | **3,5** | isto |
| `/o_ejsu_primer_napredno_2` | 284 | 4 | 2 | 3 | 4 | – | **3** | kratak nastavak; bolje spojiti sa prethodnom stranom ili proširiti |
| `/en/ejs-example-advanced-2` | 284 | 4 | 2 | 3 | 4 | 5 | **3,5** | isto |

### 3.5 Open Source Physics (Java)

| Strana | Reči | S | Sa | R | U | P | Σ | Napomena |
|---|---|---|---|---|---|---|---|---|
| `/uvod_u_osp` | 1495 | 2 | 4 | 3 | 4 | – | **3,5** | nema h1; isti naslov kao `/osp/ide_okruzenje`; opšti opis |
| `/en/osp_introduction` | 1285 | 2 | 4 | 3 | 4 | 5 | **3,5** | nema h1 |
| `/osp/ide_okruzenje` | 1888 | 2 | 5 | 3 | 4 | – | **3,5** | odličan vodič (IntelliJ, ACM); pogrešan (dupli) naslov |
| `/en/osp/ide_environment` | 2079 | 2 | 5 | 3 | 4 | 3 | **3,5** | srpski naslov |
| `/osp/primer_osp_matematicko_klatno` | 1481 | 3 | 5 | 4 | 4 | – | **4** | naslov 67 znakova; opšti opis; klatno je tražena tema |
| `/en/osp/example_osp_mathematics_pendulum` | 1621 | 3 | 5 | 3 | 4 | 5 | **4** | opšti opis |
| `/osp/uvod_u_web_ejs` | 592 | 2 | 3 | 3 | 4 | – | **3** | naslov „Web ejs-uvod“ (12 znakova) |
| `/en/osp/web_ejs_introduction` | 642 | 2 | 3 | 3 | 4 | 5 | **3** | „Web ejs-introduction“ |

**Pregled:** najbolje ocenjene su naslovna strana i uputstvo „Kosi hitac u EJSS-u“ (4,5). Najslabije su `/en/mass_and_spring`, `/o-nama` i `/p5js` (2,5), a od važnih tema slobodan pad (3).

---

## 4. Predlozi za poboljšanje po stranama

Predlozi za naslove su do 60 znakova, a za opise 120–160 znakova. Sve EN strane dobijaju isto što i SR par, na engleskom.

| Strana (SR / EN) | Predlog |
|---|---|
| `/` · `/en/` | Naslov „Simulacije iz fizike – kosi hitac, slobodan pad, kružno kretanje“ / „Physics simulations – projectile motion, free fall, circular motion“; kraći opis; stari dugi tekst „O sajtu“ skratiti i prebaciti u odeljak „Za nastavnike“ |
| `/kosi_hitac` · `/en/projectile_motion` | Naslov „Kosi hitac – interaktivna simulacija, formule i zadaci“; ispraviti zadatak 2 (ugao); dodati rešenja zadataka i 3–5 pitanja za proveru (kao `quiz` na svetprogramiranja.com); jedan h1 na EN |
| `/slobodan_pad` · `/en/free_fall` | **Proširiti na 700+ reči**: formule (h = gt²/2, v = gt), primer sa brojevima, grafici v-t i h-t, otpor vazduha (zašto pero pada sporije), zadatak sa rešenjem; naslov „Slobodan pad – simulacija, formule i primeri“; obrisati ponovljenu rečenicu |
| `/vertikalan_hitac` · `/en/vertical_throw` | Ispraviti pravopis i rečenicu o početnoj brzini; svoj opis; ukloniti ili jasno označiti „Simulacija slobodan pad“ u meniju; EN naslov skratiti |
| `/kruzno_kretanje` · `/en/circular_motion` | „Sadržaj“ nije h1; jedan h1, ostalo h2; normalna slova umesto VELIKIH; „KRETANjE“ → „kretanje“; naslov „Kružno kretanje – simulacija, ugaona brzina i centripetalna sila“; EN meni dopuniti zadatkom |
| `/rotacija_diska` · `/en/disk_rotation` | SR rešenja zadataka (uvod 3 i 4) dopuniti tekstom sa EN strane; `alt` na 16 slika; skratiti opis; ukloniti srpske reči na EN |
| `/ravno_kretanje` · `/en/rigid_body_motion` | Proširiti prvi uvod (163 reči) primerom točka bicikla; `alt` na 7 slika; EN: „Sadržaj“ → „Contents“, naslov bez „\|“ |
| `/masa_i_opruga` · `/en/mass_and_spring` | **EN naslov na engleskom**; dodati h1 „Masa i opruga – harmonijsko oscilovanje“; formula T = 2π√(m/k) posle aktivnosti (sa „otkrij sam“ pristupom); svoj opis |
| `/animacija_kruznog_kretanja` · `/en/circular-motion` | h1 uskladiti sa naslovom; svoj opis; link na EJS simulaciju kružnog kretanja i na Processing lekciju na svetprogramiranja.com |
| `/klizanje_tela_niz_strmu_ravan` · `/en/inclined-plane-slide` | Svoj opis; naslov „Strma ravan sa trenjem – p5.js animacija i formule“; zadatak „pri kom uglu telo počinje da klizi“ sa rešenjem |
| `/sunce_zemlja_mesec_animacija` · `/en/sun_earth_moon_animation` | EN naslov na engleskom; svoj opis; dodati objašnjenje mesečevih mena i pomračenja (tražena tema u 5–6. razredu) |
| `/upotreba_p5js/vektori_animacija` · `/en/usage_p5js/vector_animation` | Naslov „Vektori – interaktivna animacija sabiranja i oduzimanja“; jedan h1; EN naslov na engleskom; proveriti jezik videa (označiti „in Serbian“) |
| `/p5js` · `/en/p5js` | Pretvoriti u vodič: šta je p5.js, kako početi (editor.p5js.org), spisak svih p5 animacija sa slikama, veza ka Processing/Python lekcijama |
| `/o_ejsu` · `/en/about-ejs` | `alt` na 6 slika; dugme „Preuzmi EJS“ (zvanični sajt); redosled koraka kao vodič: o_ejsu → primer → napredno → napredno 2 (prethodna/sledeća) |
| `/o_ejsu_primer_napredno` (i EN) | Naslov normalnim slovima: „Simulacija rotacije diska u EJS-u – napredni primer“ |
| `/o_ejsu_primer_napredno_2` (i EN) | Spojiti sa prethodnom stranom (kao poslednji odeljak) uz 301 sa ove adrese, ili proširiti (kamera, osvetljenje, izvoz) |
| `/uvod_u_osp` · `/en/osp_introduction` | Dodati h1; naslov „Open Source Physics (OSP) – uvod u simulacije u Javi“ |
| `/osp/ide_okruzenje` · `/en/osp/ide_environment` | Naslov „IntelliJ IDEA i OSP – podešavanje okruženja za simulacije“; EN naslov na engleskom; svoj opis |
| `/osp/primer_osp_matematicko_klatno` (i EN) | Skratiti naslov: „Matematičko klatno u Javi – simulacija sa OSP bibliotekom“; svoj opis |
| `/osp/uvod_u_web_ejs` (i EN) | Naslov „Web EJS – izrada simulacija u pregledaču (uvod)“; dodati prvi mali primer |
| `/o-nama` · `/en/about-us` | Ime „Simulacije iz fizike – Svet programiranja“ umesto „Kosi-Hitac“; ko pravi sajt, za koga (učenici, nastavnici), veza sa RCT „Mihajlo Pupin“; naslov „O nama – Simulacije iz fizike“ |
| `/kontakt` · `/en/contact` | Naslov bez „Kosi-Hitac“; kraći tekst forme; kasnije prava forma preko API servisa |

---

## 5. Plan daljeg rada po prioritetima

### Prioritet 1 – brzo, a najveći efekat (1–2 koraka, kao jedan korak prevoda)
1. **Naslovi i opisi za svih 48 strana** (Z1–Z7). Naslov do 60 znakova sa ključnom rečju („simulacija“, „formule“, „zadaci“), svoj opis 120–160 znakova. Tehnički: centralni spisak naslova i opisa po putanji (`scripts/meta.json`, slično `pageMeta.js` na glavnom sajtu), koji build upisuje u strane.
2. **h1, alt i EN prevod natpisa** (Z8, Z9, Z12): jedan h1 po strani, normalna slova, `alt` za 36 slika, „Sadržaj“ → „Contents“, 4 srpska naslova na EN stranama.
3. **Pravopis i greške** (Z11, zadatak kosog hica).
4. **„Kosi-Hitac“ → „Simulacije iz fizike“** na O nama i Kontakt.

Posle ovoga u Search Console ponovo pošalji sitemap; efekat se vidi za 3–6 nedelja.

### Prioritet 2 – tehnika (1 korak)
1. **Jedan Bootstrap** (5.x) umesto 7 stilova; jQuery samo gde treba; MathJax samo na stranama sa formulama → brže učitavanje.
2. Ukloniti Universal Analytics; proveriti dvostruko brojanje GA/GTM (odeljak „Pitanja“ u `postupak_prelaska.md`).
3. **JSON-LD:** `LearningResource` (predmet: fizika, uzrast, tip: interaktivna simulacija) i `BreadcrumbList`; vidljiv breadcrumb „Simulacije → Kosi hitac“.
4. **EJS model na telefonu:** proveriti svih 7 simulacija; ako su šire od ekrana, okvir sa skrolom ili smanjenje (EJS ima opciju veličine panela).

### Prioritet 3 – bolji postojeći sadržaj (po 1 korak za 2–3 simulacije)
1. **Slobodan pad** (najtraženija tema, najslabija strana), zatim **masa i opruga** i **ravno kretanje**: proširenje teksta, formule, primeri sa brojevima.
2. **Zadaci sa rešenjima i provera znanja** na svakoj simulaciji: 3–5 pitanja sa dugmetom „Proveri“, kao kvizovi na svetprogramiranja.com. To najviše vredi učenicima i nastavnicima.
3. **„Za nastavnike“:** radni list (PDF ili strana za štampu) za svaku simulaciju, sa ciljem časa, trajanjem i pitanjima.
4. **Navigacija između strana:** „Prethodna / Sledeća simulacija“ i „Napravi ovu simulaciju sam“, sa linkom na uputstvo (EJS, p5.js, Processing na svetprogramiranja.com).

### Prioritet 4 – nove oblasti (širenje sajta)
Redosled po nastavnom programu fizike (OŠ 6–8. razred, gimnazija), po tome koliko se tema traži i koliko se može iskoristiti postojeći kod:

| Red | Nova oblast | Razred | Zašto | Alat |
|---|---|---|---|---|
| 1 ☑ | **Matematičko klatno** (web simulacija) – urađeno 28.11.2026: `/matematicko_klatno`, `/en/simple_pendulum` | 8. razred, SŠ | Java/OSP primer već postoji, a web verzija nedostaje; tražena tema | p5.js (umesto EJS: bez Java alata, lakše za održavanje) |
| 2 ☑ | **Kretanje i grafici** (ravnomerno i ravnomerno ubrzano; grafici s-t, v-t, a-t) – urađeno 28.11.2026: `/kretanje_i_grafici`, `/en/motion_graphs` | 6–7. razred | osnova kinematike; učenici teško čitaju grafike | p5.js |
| 3 ☑ | **Njutnovi zakoni i trenje** (EJS strma ravan sa trenjem, sila i ubrzanje) – urađeno 28.11.2026: `/njutnovi_zakoni_i_trenje`, `/en/newtons_laws_and_friction` | 7. razred | nadovezuje se na p5 strmu ravan | p5.js (umesto EJS) |
| 4 ☑ | **Zakon održanja energije** (rolerkoster / klizaljka) – urađeno 28.11.2026: `/zakon_odrzanja_energije`, `/en/conservation_of_energy` | 7. razred | Ek, Ep, ukupna energija; vizuelno vrlo jasno | p5.js |
| 5 ☑ | **Impuls i sudari** (elastični i neelastični) – urađeno 28.11.2026: `/impuls_i_sudari`, `/en/momentum_and_collisions` | SŠ | česta takmičarska tema | p5.js |
| 6 ☑ | **Talasi i zvuk** (transverzalni/longitudinalni, frekvencija, interferencija) – urađeno 29.11.2026: `/talasi_i_zvuk`, `/en/waves_and_sound` | 8. razred | nema na sajtu | p5.js |
| 7 ☑ | **Optika** (odbijanje, prelamanje, sočiva) – urađeno 01.12.2026: `/geometrijska_optika`, `/en/geometrical_optics` | 8. razred | tražena tema, laka za interaktivni prikaz | p5.js |
| 8 ☑ | **Električna kola** (Omov zakon, redno i paralelno vezivanje) – urađeno 01.12.2026: `/elektricna_kola`, `/en/electric_circuits` | 8. razred | veza sa Arduino lekcijama na svetprogramiranja.com | p5.js |
| 9 ☑ | **Planete i Keplerovi zakoni** – urađeno 01.12.2026: `/keplerovi_zakoni`, `/en/keplers_laws` | SŠ | nadogradnja Sunce–Zemlja–Mesec | p5.js (2D, umesto WEBGL) |
| 10 ☑ | **Hitac sa otporom vazduha** – urađeno 01.12.2026: `/hitac_sa_otporom_vazduha`, `/en/projectile_with_air_resistance` | SŠ / takmičenja | nadogradnja kosog hica; poređenje sa idealnim slučajem | p5.js |

**01.12.2026 – Prioritet 4 je završen:** svih 10 oblasti ima SR i EN stranu sa simulacijom (p5.js), zadacima sa rešenjima, kvizom, „napravi sam“ linkom i planom časa; sajt sada ima 17 simulacija u redosledu.

Svaka nova oblast ima isti šablon kao postojeće simulacije: uvod sa formulama, zadatak sa rešenjem, simulacija, provera znanja, „napravi sam“ (kod) i EN par.

### Prioritet 5 – veza sa svetprogramiranja.com i engleski
1. **Serija „Programiraj simulaciju“** u p5.js (i Python/Processing na glavnom sajtu): za svaku simulaciju lekcija kako se pravi, sa linkovima u oba smera. Ovo je glavna razlika u odnosu na PhET, i najjača tema za EN pretragu.
2. **EN:** opšte simulacije na engleskom teško se probijaju (PhET, Physics Classroom). Fokus EN dela neka budu uputstva „how to build a physics simulation in EJS / p5.js“, gde konkurencija je mala.
3. **Merenje:** posle Prioriteta 1, u Search Console (svojstvo Domain, filter `simulacije.`) pratiti upite i klikove po strani; posle 6–8 nedelja izabrati koje oblasti iz Prioriteta 4 imaju najviše potražnje.

**Koraci Prioriteta 5 (dogovoreno 01.12.2026):** serija se zove **„Programiraj simulaciju“** (EN „Program a physics simulation“) i ima svoj vodič. Svaka lekcija gradi jednostavnu verziju simulacije u p5.js korak po korak (globalni režim, kao u p5.js editoru), sa programom koji radi na strani, zadacima za samostalni rad i linkovima u oba smera (simulacija ↔ lekcija ↔ svetprogramiranja.com).

| Korak | Sadržaj | Stanje |
|---|---|---|
| P5.1 | vodič „Programiraj simulaciju“ (SR/EN) + lekcija 1: slobodan pad (Ojlerov metod, razmera, poređenje sa formulom) | ☑ 01.12.2026 |
| P5.2 | lekcije: kosi hitac i hitac sa otporom vazduha (kretanje u 2D, vektori brzine) | ☑ 01.12.2026 |
| P5.3 | lekcije: masa i opruga i matematičko klatno (oscilacije, zašto Ojler „pumpa“ energiju, poboljšani Ojler) | ☑ 01.12.2026 |
| P5.4 | lekcije: sudari i Keplerove orbite (zakon održanja, gravitacija) | ☑ 01.12.2026 |
| P5.5 | lekcije: talasi (sinus u prostoru i vremenu) i optika (geometrija zraka) | ☑ 02.12.2026 |
| P5.6 | veza sa svetprogramiranja.com: linkovi sa p5.js / Processing / Python strana glavnog sajta na seriju i nazad (po pravilima tog sajta) | ☑ 02.12.2026 |
| P5.7 | **[TI]** merenje u Search Console posle 6–8 nedelja (EN lekcije: upiti tipa „p5.js physics simulation“) | |

---

## 6. Predlog redosleda koraka

| Korak | Sadržaj | Veličina |
|---|---|---|
| Q1 | Prioritet 1.1: naslovi i opisi (48 strana) – ☑ 28.11.2026 (`scripts/meta.json`) | 1 korak |
| Q2 | Prioritet 1.2–1.4: h1, alt, EN natpisi, pravopis, „Kosi-Hitac“ – ☑ 28.11.2026 | 1 korak |
| Q3 | Prioritet 2: Bootstrap, UA/GTM, JSON-LD, breadcrumb, EJS na telefonu – ☑ 28.11.2026 | 1 korak |
| Q3b | ☑ 28.11.2026 – **Kod i formule (Z16):** Prism.js kao na svetprogramiranja.com (isti CDN cdnjs, verzija 1.29.0, tema `prism`, dugme „Kopiraj“, autoloader jezika; učitava se samo na stranama sa `code[class*="language-"]`). Kod dobija klasu `language-javascript` / `language-java` / `language-bash` (kao `<pre class="code-block"><code class="language-…">` na glavnom sajtu); **formule ne idu u Prism**, nego dobijaju poseban stil (`pre.formula`: veći font, tamna boja, svetla pozadina) ili MathJax. Ispis programa `language-text`. | 1 korak |
| Q4 | Prioritet 3.1: slobodan pad (SR+EN) – ☑ 28.11.2026 | 1 korak |
| Q5 | Prioritet 3.2: provera znanja na 7 simulacija – ☑ 28.11.2026 | 1–2 koraka |
| Q6 | Prioritet 3.3–3.4: „Za nastavnike“, navigacija prethodna/sledeća – ☑ 28.11.2026 | 1 korak |
| Q7+ | Prioritet 4: nova oblast po koraku (redom iz tabele) | po 1–2 koraka |
| Q8 | ☑ 01.12.2026 – **Popravka menija** (zahtev korisnika 01.12.2026): (1) padajući meniji se otvaraju na **hover** na računaru (na telefonu i dalje klikom); (2) meni „Simulacije“ je preobiman (17 stavki) – **grupisati u podmenije**, npr. Kretanje (kretanje i grafici, slobodan pad, vertikalan hitac, kosi hitac, hitac sa otporom, kružno kretanje), Sile i zakoni održanja (Njutnovi zakoni, energija, impuls, Keplerovi zakoni), Kruto telo (rotacija diska, ravno kretanje), Oscilacije i talasi (masa i opruga, klatno, talasi i zvuk), Optika i elektricitet (optika, električna kola); po potrebi i meni p5.js (animacije / „Programiraj simulaciju“); (3) **dizajn**: ulepšati padajuće menije, efekat pri hover-u (npr. linija/border koja se pojavi ispod ili sa strane stavke, blaga promena pozadine), aktivna stavka istaknuta; proveriti tastaturu (Tab, Esc) i telefon. | 1 korak |
