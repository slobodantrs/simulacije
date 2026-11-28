# Pravila za Render Static Site (Redirects/Rewrites i Headers)

Napravljeno 28.11.2026 (K4). Pravila se unose u K5: Render → Static Site `simulacije` → levo **Redirects/Rewrites** (odnosno **Headers**). Unose se redom kao u tabeli; Render primenjuje prvo pravilo koje odgovara.

Za svako pravilo:
1. klikni **Add Rule**;
2. upiši *Source* i *Destination*;
3. izaberi *Action*;
4. kada uneseš sva pravila, klikni **Save Changes**.

## 1. Stare putanje sa velikim slovom (obavezno)

Isto ponašanje kao u `app.js` starog sajta (301).

| # | Source | Destination | Action |
|---|---|---|---|
| 1 | `/Kruzno_Kretanje_MT/*` | `/kruzno_kretanje` | Redirect |
| 2 | `/Kruzno_Kretanje_MT` | `/kruzno_kretanje` | Redirect |
| 3 | `/Rotacija_Diska/*` | `/rotacija_diska` | Redirect |
| 4 | `/Rotacija_Diska` | `/rotacija_diska` | Redirect |
| 5 | `/vertikalan_Hitac/*` | `/vertikalan_hitac` | Redirect |
| 6 | `/vertikalan_Hitac` | `/vertikalan_hitac` | Redirect |
| 7 | `/kos_Hitac/*` | `/kosi_hitac` | Redirect |
| 8 | `/kos_Hitac` | `/kosi_hitac` | Redirect |
| 9 | `/RavnoKretanjeTocka/*` | `/ravno_kretanje` | Redirect |
| 10 | `/RavnoKretanjeTocka` | `/ravno_kretanje` | Redirect |

*Redirect* na Render-u je trajno preusmeravanje (301).

**Ispravka 28.11.2026 (K6):** Render ne podržava `:splat` u odredištu; adresa `/kos_Hitac/1` je vodila doslovno na `/kosi_hitac`. U pravilima 1, 3, 5, 7 i 9 odredište treba da bude **samo glavna strana**, bez `/:splat` (npr. `/kos_Hitac/*` → `/kosi_hitac`).

## 2. Stare adrese koje danas vode na 404 (preporuka)

Na ove adrese vode linkovi sa svetprogramiranja.com ili sa starog sitemap-a (`docs/preusmeravanja.md`). Na starom sajtu ne rade, a ovim pravilima posetilac stiže na pravu stranu.

| # | Source | Destination | Action |
|---|---|---|---|
| 11 | `/simulacija_Kos_Hitac` | `/kosi_hitac` | Redirect |
| 12 | `/simulacija_Kruzno_Kretanje_MT` | `/kruzno_kretanje` | Redirect |
| 13 | `/simulacija_Masa_i_Opruga/MassAndSpring_Intro_1` | `/masa_i_opruga` | Redirect |
| 14 | `/simulacija_Masa_i_Opruga/MassAndSpring_Intro_2` | `/masa_i_opruga` | Redirect |
| 15 | `/contents_plobodan_pad` | `/slobodan_pad` | Redirect |
| 16 | `/slobodan_pad_2` | `/slobodan_pad` | Redirect |
| 17 | `/contents_kruzno_kretanje` | `/kruzno_kretanje` | Redirect |
| 18 | `/test` | `/` | Redirect |
| 19 | `/en/test` | `/en/` | Redirect |
| 20 | `/slobodan_pad_intro_2` | `/slobodan_pad` | Redirect |
| 21 | `/en/free_fall_intro_2` | `/en/free_fall` | Redirect |

*Pravila 20 i 21 dodata 28.11.2026 (P2):* za drugi uvod slobodnog pada ne postoji šablon (na starom sajtu greška 500), a nijedna strana ne linkuje te adrese; pominju ih samo stari sitemap i `slugMap`.

Destinacija je glavna strana simulacije, a ne deo strane (`simulacija_*`, `contents_*`). Delovi strana se otvaraju bez stilova, jer ih glavna strana učitava preko `fetch`.

## 3. Kosa crta na kraju adrese – proveriti u K6: **ne treba pravilo** (Render služi `/kosi_hitac` i `/kosi_hitac/` direktno)

Svaka strana je u `dist/<putanja>/index.html`. Zavisno od Render-a, adresa `/kosi_hitac` se može:
- **a)** služiti direktno – ništa ne treba dodavati; ili
- **b)** preusmeriti na `/kosi_hitac/` – i to je u redu: strane rade (provereno lokalno), a canonical u svakoj strani pokazuje na adresu bez kose crte.

Ako se desi nešto treće (npr. 404 za `/kosi_hitac`), javi mi. Tada se dodaje pravilo **Rewrite** `/*` → `/:splat/index.html` ili slično, prema onome što Render prikaže.

## 4. Headers (nije obavezno)

Delovi strana (`contents_*`, `*_intro_*`, `simulacija_*`, `simulation_*`) nisu u sitemap-u. Da ih Google ne bi prikazivao kao zasebne strane, može im se dodati zaglavlje `X-Robots-Tag: noindex`.

Unosi se u Render → **Headers** → **Add Header**: *Path* `/contents_*`, *Name* `X-Robots-Tag`, *Value* `noindex`. Isto za:

| Path |
|---|
| `/contents_*` |
| `/en/contents_*` |
| `/simulacija_*` |
| `/en/simulation_*` |

Delove `*_intro_*` ostavljamo bez ovog pravila. Render podržava `*` na kraju putanje, a ti delovi nemaju zajednički početak; nije štetno ni ako ostanu.

## 5. Šta Render ne treba da radi
- **Nema pravila `/*` → `/index.html`** (to je za aplikacije sa jednom stranom). Nepostojeće adrese treba da daju 404, a `dist/404.html` je strana za taj slučaj.
