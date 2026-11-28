# Za kasnije (posle prelaska, korak K8)

Ovde se upisuju greške i ideje za sadržaj, uočene tokom prelaska. Za vreme prelaska sadržaj ostaje 1:1 i ništa od ovoga se ne ispravlja. Uz svaku stavku ide datum.

- 28.11.2026 – Kontakt forma (`/kontakt`, `/en/contact`) šalje `POST /send-contact`, a te rute nema u `routes/index.js`. Forma ne radi ni na starom sajtu. U K4 se privremeno zamenjuje sa `mailto:`, a trajno rešenje je API servis.
- 28.11.2026 – U `routes/index.js` dve rute nemaju početnu kosu crtu (`en/animacija_kruznog_kretanja`, `en/klizanje_tela_niz_strmu_ravan`), pa nikad ne odgovaraju. Iste strane imaju ispravne EN rute `/en/circular-motion` i `/en/inclined-plane-slide`.
- 28.11.2026 – U `slugMap` (`app.js`) stoji `/contents_plobodan_pad` (verovatno `/contents_slobodan_pad`) i `/slobodan_pad_2` (verovatno `/slobodan_pad_intro_2`). Proveriti u K1.
- 28.11.2026 – `/slobodan_pad_intro_2` i `/en/free_fall_intro_2` vraćaju grešku 500 i na starom sajtu. U statički sajt za sada ne ulaze; u K2 proveriti uzrok (verovatno šablon koji nedostaje).
- 28.11.2026 – `/test` (500) i `/en/test` (404) su u sitemap-u i slugMap-u, a nisu prave strane. U novi sitemap ne ulaze.
- 28.11.2026 – Stari `sitemap.xml` sadrži doslovno `/upotreba_p5js/vektori_animacija/:id` i nepostojeće adrese (tabela u `docs/spisak_putanja.md`). Novi sitemap se pravi u K4.
- 28.11.2026 – 69 od 134 putanje nemaju `<title>`. Većina su delovi strana (uvod, sadržaj), koje glavna strana simulacije učitava preko `fetch`. Proveriti u K3 da li neka od njih treba da bude samostalna strana sa naslovom; ako ne, staviti `noindex` i izostaviti je iz sitemap-a (K4).
- 28.11.2026 – Express ne razlikuje velika i mala slova u putanjama (`/rotacija_diska_Intro_4` = `/rotacija_diska_intro_4`), a statički sajt razlikuje. U build ulaze obe varijante koje se pojavljuju u kodu i sitemap-u. Za ostale varijante velikih slova važe pravila 301 (`docs/preusmeravanja.md`).
- 28.11.2026 – U starom repou `kosi-hitac` su u git-u i `.env` i `node_modules`. `.env` (20 bajtova) nije kopiran u novi projekat. Ako sadrži bilo šta tajno, smatrati da je javno (repo je na GitHub-u) i promeniti tu vrednost.
- 28.11.2026 – U `C:\websites\kosi-hitac` postoji necommit-ovana izmena `views/partials/head.ejs` (samo prazni redovi). U novi projekat je kopirana verzija iz poslednjeg commit-a (16a04cf), ista kao objavljena.
- 28.11.2026 (K2) – **Relativne putanje do slika i skripti ne rade ni na starom sajtu** (provereno na kosi-hitac.onrender.com, 404). U build-u su ostale iste, 1:1:
  - `/osp/ide_okruzenje` i `/osp/primer_osp_matematicko_klatno`: slike `public/images/OSP/...` (treba `/images/OSP/...`) – 5 slika se ne vidi;
  - `/upotreba_p5js/vektori_animacija`: skripta `js/p5js/VektoriOperacije/vektori_operacije.js` (treba `/js/...`) – **animacija vektora verovatno ne radi**; ista greška je i na EN strani;
  - strane `/:id` (npr. `/kosi_hitac/1`, `/kruzno_kretanje/1`): slike `images/...` i jedna skripta (`KruznoKretanjeSimulacijaNaprednoSile.js`) su relativne, pa se ne vide kada se otvori adresa sa brojem.
  - Ispravka je jednostavna (dodati `/` na početak putanje), ali menja sadržaj, pa ide posle K8 ili ranije, ako odobriš.
- 28.11.2026 (K2) – 30 putanja su delovi strana bez `<head>` (`contents_*`, `*_intro_*`, `simulacija_*`). Ako se otvore direktno, prikazuju se bez stilova, isto kao na starom sajtu. Tačna slova (UTF-8) zavise od zaglavlja koje šalje Render – proveriti u K5/K6.
