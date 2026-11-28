# CLAUDE.md – simulacije.svetprogramiranja.com

Uputstvo za Claude sesije u ovom folderu (zapisano 28.11.2026).

## O projektu
- Statički sajt sa simulacijama iz fizike (EJS/OSP, p5.js), na adresi `simulacije.svetprogramiranja.com` (Render Static Site).
- Nastaje prelaskom sa Node.js sajta `C:\websites\kosi-hitac` (`kosi-hitac.onrender.com`).
- **Glavni dokument:** `docs/postupak_prelaska.md`. Pre rada pročitaj odeljke 1–3, tabelu **Stanje** i **Dnevnik rada**, pa nastavi od prvog nezavršenog koraka.
- Strategija i odluke (25.11.2026): `C:\websites\svetprogramiranja\docs\strategija_simulacije_i_web_servis.md`.

## Stalna pravila (OBAVEZNO)
- **Prvo sadržaj 1:1.** HTML strana mora da bude isti kao na starom sajtu. Menja se samo ono što statički sajt zahteva (canonical, hreflang, linkovi na staru adresu, forma). Uočene greške u sadržaju se upisuju u `docs/za_kasnije.md`, ne ispravljaju se odmah.
- **Ne menjati putanje** simulacija. Ako je promena neizbežna, mora postojati 301 pravilo.
- **Ne brisati ništa u `C:\websites\kosi-hitac`** do koraka K9. Tamo se radi samo u posebnoj grani.
- **Korisnik sam briše fajlove**. Claude ne briše, nego predloži šta da se obriše.
- Svaka izmena koda dobija komentar sa datumom (npr. `// 28.11.2026 – ...`).
- Samo latinica; reč „vodič“, nikad „hub“.
- Ne objavljivati lične podatke. Kontakt adresa je `kontakt@svetprogramiranja.com`.
- Tajne (`.env`, ključevi) se nikad ne kopiraju u ovaj repo i ne commit-uju.
- Push, Render, DNS, Search Console i plaćanja radi korisnik. Claude piše tačne korake u `docs/postupak_prelaska.md`.
- Posle svakog koraka upisati u **Dnevnik rada**: šta je urađeno, kako je provereno, šta je sledeće, šta korisnik treba da uradi. U tabeli **Stanje** označiti korak.
- Odgovori korisniku: na srpskom, kratko.
