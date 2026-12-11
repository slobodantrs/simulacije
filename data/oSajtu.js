// 11.12.2026 – podaci za stranu „O sajtu“ (/o-nama) i „About the site“ (/en/about-us).
// Isti princip kao na svetprogramiranja.com. Deo strane se prikazuje SAMO ako je popunjen:
//   - „Autor i vlasnik sajta“ – kada autor.ime nije prazno;
//   - „Saradnici“ – kada lista saradnici ima bar jedan unos.
// Politika privatnosti upućuje na /o-nama#autor (EN: /en/about-us#author) kao na podatke o rukovaocu.
// Posle izmene: npm run build (ili git push – Render sam napravi sajt).
'use strict';

const autor = {
  ime: '',        // npr. 'Ime Prezime' (ili naziv organizacije)
  opis_sr: '',    // opciono, jedna-dve rečenice na srpskom
  opis_en: '',    // opciono, isto na engleskom
};

const saradnici = [
  // Primer (skini // na početku redova i popuni):
  // {
  //   naziv: 'Naziv organizacije ili ime i prezime',
  //   link: 'https://primer.rs',          // opciono; prazno '' ako nema sajt
  //   opis_sr: 'Šta je zajednički rad (npr. simulacije, zadaci, stručni pregled).',
  //   opis_en: 'What the collaboration is (e.g. simulations, tasks, expert review).',
  // },
];

module.exports = { autor, saradnici };
