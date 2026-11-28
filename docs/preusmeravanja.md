# Preusmeravanja (301) koja stari sajt sada radi

Spisak je napravljen 28.11.2026 iz `app.js` projekta kosi-hitac (rute `app.get(... res.redirect(301, ...))`).

Na statičkom sajtu ova pravila se unose u Render → Static Site → **Redirects/Rewrites**. Tačna pravila za unos (sa `*`) se prave u K4 u `docs/render_pravila.md`.

| Stara putanja | Nova putanja | Napomena |
|---|---|---|
| `/Kruzno_Kretanje_MT` | `/kruzno_kretanje` | i `/Kruzno_Kretanje_MT/:id` → `/kruzno_kretanje/:id` |
| `/Rotacija_Diska` | `/rotacija_diska` | i `/:id` |
| `/vertikalan_Hitac` | `/vertikalan_hitac` | i `/:id` |
| `/kos_Hitac` | `/kosi_hitac` | i `/:id` |
| `/RavnoKretanjeTocka` | `/ravno_kretanje` | i `/:id` |

## Stare adrese bez pravila (danas 404)

Ove adrese ne rade ni na sadašnjem sajtu, ali na njih vode linkovi sa svetprogramiranja.com ili sa starog sitemap-a. U K4 se predlaže pravilo 301 za svaku, a u K10 se popravljaju linkovi.

| Adresa | Odakle se linkuje | Predlog |
|---|---|---|
| `/simulacija_Kos_Hitac` | svetprogramiranja.com | → `/simulacija_kosi_hitac` |
| `/simulacija_Kruzno_Kretanje_MT` | svetprogramiranja.com | → `/simulacija_kruzno_kretanje` |
| `/simulacija_Masa_i_Opruga/MassAndSpring_Intro_1`, `_Intro_2` | slugMap, sitemap | → `/masa_i_opruga_intro_1`, `_intro_2` |
| `/contents_plobodan_pad` | slugMap (slovna greška) | → `/contents_slobodan_pad` |
| `/slobodan_pad_2` | slugMap | → `/slobodan_pad_intro_2` |
| `/contents_kruzno_kretanje` | slugMap | → `/contents_kruzno_kretanje_MT` |
