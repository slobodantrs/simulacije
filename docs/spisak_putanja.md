# Spisak putanja starog sajta (kosi-hitac.onrender.com)

Napravljeno 28.11.2026 skriptama `tools/putanje.py` (obilazak sajta) i `tools/spisak.py`. Podaci: `scripts/routes_provera.json` (sve proverene adrese) i `scripts/routes.json` (putanje za build).

- Proverenih adresa: **339** (iz `routes/index.js`, `slugMap`, `sitemap.xml`, linkova sa svetprogramiranja.com i linkova na samim stranama).
- **Strana za statički sajt: 194** (SR: 96, EN: 98).
- Preusmeravanja 301: 5 (vidi `docs/preusmeravanja.md`).
- Adrese koje i sada ne rade, a imaju izvor u kodu/sitemap-u/svetprogramiranja: 11 (tabela na kraju).

## Strane (status 200)

| Putanja | Jezik | Par (SR↔EN) | Naslov |
|---|---|---|---|
| `/` | sr | `/en/` | Kreiranje kompjuterskih simulacija i animacija u fizici |
| `/animacija_kruznog_kretanja` | sr | `/en/circular-motion` | Kružna animacija objekta pomoću biblioteke p5.js |
| `/contents_kosi_hitac` | sr | `/en/contents_projectile_motion` |  |
| `/contents_kruzno_kretanje_MT` | sr | — |  |
| `/contents_masa_i_opruga` | sr | `/en/contents_mass_and_spring` |  |
| `/contents_ravno_kretanje` | sr | `/en/contents_rigid_body_motion` |  |
| `/contents_rotacija_diska` | sr | `/en/contents_disk_rotation` |  |
| `/contents_slobodan_pad` | sr | — |  |
| `/contents_vertikalan_hitac` | sr | `/en/contents_vertical_throw` |  |
| `/en` | en | `/` | Creating Computer Simulations and Animations in Physics |
| `/en/` | en | `/` | Creating Computer Simulations and Animations in Physics |
| `/en/about-ejs` | en | `/o_ejsu` |  |
| `/en/about-us` | en | `/o-nama` | About Us / Kosi-Hitac |
| `/en/circular-motion` | en | `/animacija_kruznog_kretanja` | Circular animation of an object using the p5.js library |
| `/en/circular_motion` | en | `/kruzno_kretanje` | Home Page for Circular Motion |
| `/en/circular_motion/1` | en | `/kruzno_kretanje/1` | Home Page for Circular Motion |
| `/en/circular_motion/2` | en | `/kruzno_kretanje/2` | Home Page for Circular Motion |
| `/en/circular_motion/3` | en | — | Home Page for Circular Motion |
| `/en/circular_motion/4` | en | — | Home Page for Circular Motion |
| `/en/circular_motion/5` | en | — | Home Page for Circular Motion |
| `/en/circular_motion_intro_1` | en | `/kruzno_kretanje_intro_1` |  |
| `/en/circular_motion_intro_2` | en | `/kruzno_kretanje_intro_2` | Activities |
| `/en/contact` | en | `/kontakt` | Contact Us / Kosi-Hitac |
| `/en/contents_circular_motion` | en | — |  |
| `/en/contents_disk_rotation` | en | `/contents_rotacija_diska` |  |
| `/en/contents_free_fall` | en | — |  |
| `/en/contents_mass_and_spring` | en | `/contents_masa_i_opruga` |  |
| `/en/contents_projectile_motion` | en | `/contents_kosi_hitac` |  |
| `/en/contents_rigid_body_motion` | en | `/contents_ravno_kretanje` |  |
| `/en/contents_vertical_throw` | en | `/contents_vertikalan_hitac` |  |
| `/en/disk_rotation` | en | `/rotacija_diska` | Disk Rotation Simulation – Rigid Body Circular Motion |
| `/en/disk_rotation/1` | en | — | Disk Rotation Simulation – Rigid Body Circular Motion |
| `/en/disk_rotation/2` | en | — | Disk Rotation Simulation – Rigid Body Circular Motion |
| `/en/disk_rotation/3` | en | — | Disk Rotation Simulation – Rigid Body Circular Motion |
| `/en/disk_rotation/4` | en | — | Disk Rotation Simulation – Rigid Body Circular Motion |
| `/en/disk_rotation/5` | en | — | Disk Rotation Simulation – Rigid Body Circular Motion |
| `/en/disk_rotation_intro_1` | en | `/rotacija_diska_intro_1` |  |
| `/en/disk_rotation_intro_2` | en | `/rotacija_diska_intro_2` |  |
| `/en/disk_rotation_intro_3` | en | `/rotacija_diska_intro_3` |  |
| `/en/disk_rotation_intro_4` | en | `/rotacija_diska_intro_4` |  |
| `/en/ejs-example` | en | `/o_ejsu_primer` | Example of Creating a Projectile Motion App in EJSS |
| `/en/ejs-example-advanced` | en | `/o_ejsu_primer_napredno` | CREATING A DISK ROTATION SIMULATION |
| `/en/ejs-example-advanced-2` | en | `/o_ejsu_primer_napredno_2` |  |
| `/en/free_fall` | en | `/slobodan_pad` | Home page for free fall |
| `/en/free_fall/1` | en | `/slobodan_pad/1` | Home page for free fall |
| `/en/free_fall/2` | en | `/slobodan_pad/2` | Home page for free fall |
| `/en/free_fall/3` | en | — | Home page for free fall |
| `/en/free_fall/4` | en | — | Home page for free fall |
| `/en/free_fall/5` | en | — | Home page for free fall |
| `/en/free_fall_intro_1` | en | `/slobodan_pad_intro_1` |  |
| `/en/inclined-plane-slide` | en | `/klizanje_tela_niz_strmu_ravan` | Sliding on an Inclined Plane |
| `/en/mass_and_spring` | en | `/masa_i_opruga` | Početna strana za Masa i opruga |
| `/en/mass_and_spring/1` | en | `/masa_i_opruga/1` | Početna strana za Masa i opruga |
| `/en/mass_and_spring/2` | en | `/masa_i_opruga/2` | Početna strana za Masa i opruga |
| `/en/mass_and_spring/3` | en | — | Početna strana za Masa i opruga |
| `/en/mass_and_spring/4` | en | — | Početna strana za Masa i opruga |
| `/en/mass_and_spring/5` | en | — | Početna strana za Masa i opruga |
| `/en/mass_and_spring_intro_1` | en | `/masa_i_opruga_intro_1` |  |
| `/en/mass_and_spring_intro_2` | en | `/masa_i_opruga_intro_2` |  |
| `/en/osp/example_osp_mathematics_pendulum` | en | `/osp/primer_osp_matematicko_klatno` | Creating a Simple Pendulum Simulation Using the OSP Library |
| `/en/osp/ide_environment` | en | `/osp/ide_okruzenje` | Open Source Physics (OSP) – Fizika otvorenog koda |
| `/en/osp/web_ejs_introduction` | en | `/osp/uvod_u_web_ejs` | Web ejs-introduction |
| `/en/osp_introduction` | en | `/uvod_u_osp` | Open Source Physics (OSP) – Open-Source Physics |
| `/en/p5js` | en | `/p5js` | About the P5.js (Processing) Tool |
| `/en/privacy` | en | `/politika_privatnosti` |  |
| `/en/projectile_motion` | en | `/kosi_hitac` | Projectile Motion Simulation – Interactive Physics with EJS |
| `/en/projectile_motion/1` | en | `/kosi_hitac/1` | Projectile Motion Simulation – Interactive Physics with EJS |
| `/en/projectile_motion/2` | en | `/kosi_hitac/2` | Projectile Motion Simulation – Interactive Physics with EJS |
| `/en/projectile_motion/3` | en | — | Projectile Motion Simulation – Interactive Physics with EJS |
| `/en/projectile_motion/4` | en | — | Projectile Motion Simulation – Interactive Physics with EJS |
| `/en/projectile_motion/5` | en | — | Projectile Motion Simulation – Interactive Physics with EJS |
| `/en/projectile_motion_intro_1` | en | `/kosi_hitac_intro_1` |  |
| `/en/projectile_motion_intro_2` | en | `/kosi_hitac_intro_2` |  |
| `/en/rigid_body_motion` | en | `/ravno_kretanje` | Rigid Body Motion Simulation / Rolling Without Slipping |
| `/en/rigid_body_motion/1` | en | — | Rigid Body Motion Simulation / Rolling Without Slipping |
| `/en/rigid_body_motion/2` | en | — | Rigid Body Motion Simulation / Rolling Without Slipping |
| `/en/rigid_body_motion/3` | en | — | Rigid Body Motion Simulation / Rolling Without Slipping |
| `/en/rigid_body_motion/4` | en | — | Rigid Body Motion Simulation / Rolling Without Slipping |
| `/en/rigid_body_motion/5` | en | — | Rigid Body Motion Simulation / Rolling Without Slipping |
| `/en/rigid_body_motion_intro_1` | en | `/ravno_kretanje_intro_1` |  |
| `/en/rigid_body_motion_intro_2` | en | `/ravno_kretanje_intro_2` |  |
| `/en/rigid_body_motion_intro_3` | en | `/ravno_kretanje_intro_3` |  |
| `/en/simulation_MassAndSpring` | en | `/simulacija_Masa_i_Opruga` |  |
| `/en/simulation_MassAndSpring/Intro_1` | en | — |  |
| `/en/simulation_MassAndSpring/Intro_2` | en | — |  |
| `/en/simulation_circular_motion` | en | `/simulacija_kruzno_kretanje` |  |
| `/en/simulation_disk_rotation` | en | `/simulacija_rotacija_diska` |  |
| `/en/simulation_free_fall` | en | `/simulacija_slobodan_pad` |  |
| `/en/simulation_mass_and_spring` | en | `/simulacija_masa_i_opruga` |  |
| `/en/simulation_projectile_motion` | en | `/simulacija_kosi_hitac` |  |
| `/en/simulation_rigid_body_motion` | en | `/simulacija_ravno_kretanje` |  |
| `/en/simulation_vertical_throw` | en | `/simulacija_vertikalan_hitac` |  |
| `/en/sun_earth_moon_animation` | en | `/sunce_zemlja_mesec_animacija` | Sistem Sunce–Zemlja–Mesec |
| `/en/usage_p5js/vector_animation` | en | `/upotreba_p5js/vektori_animacija` | Uvod u vektore |
| `/en/usage_p5js/vector_animation/1` | en | — | Uvod u vektore |
| `/en/usage_p5js/vector_animation/2` | en | — | Uvod u vektore |
| `/en/usage_p5js/vector_animation/3` | en | — | Uvod u vektore |
| `/en/usage_p5js/vector_animation/4` | en | — | Uvod u vektore |
| `/en/usage_p5js/vector_animation/5` | en | — | Uvod u vektore |
| `/en/vertical_throw` | en | `/vertikalan_hitac` | Vertical Throw Simulation – Explore Upward Motion Under Gravity |
| `/en/vertical_throw/1` | en | `/vertikalan_hitac/1` | Vertical Throw Simulation – Explore Upward Motion Under Gravity |
| `/en/vertical_throw/2` | en | `/vertikalan_hitac/2` | Vertical Throw Simulation – Explore Upward Motion Under Gravity |
| `/en/vertical_throw/3` | en | — | Vertical Throw Simulation – Explore Upward Motion Under Gravity |
| `/en/vertical_throw/4` | en | — | Vertical Throw Simulation – Explore Upward Motion Under Gravity |
| `/en/vertical_throw/5` | en | — | Vertical Throw Simulation – Explore Upward Motion Under Gravity |
| `/en/vertical_throw_intro_1` | en | `/vertikalan_hitac_intro_1` |  |
| `/en/vertical_throw_intro_2` | en | `/vertikalan_hitac_intro_2` |  |
| `/klizanje_tela_niz_strmu_ravan` | sr | `/en/inclined-plane-slide` | Klizanje tela niz strmu ravan |
| `/kontakt` | sr | `/en/contact` | Kontakt / Kosi-Hitac |
| `/kosi_hitac` | sr | `/en/projectile_motion` | Početna strana simulacije kosog hica |
| `/kosi_hitac/1` | sr | `/en/projectile_motion/1` | Početna strana simulacije kosog hica |
| `/kosi_hitac/2` | sr | `/en/projectile_motion/2` | Početna strana simulacije kosog hica |
| `/kosi_hitac/3` | sr | — | Početna strana simulacije kosog hica |
| `/kosi_hitac/4` | sr | — | Početna strana simulacije kosog hica |
| `/kosi_hitac/5` | sr | — | Početna strana simulacije kosog hica |
| `/kosi_hitac_intro_1` | sr | `/en/projectile_motion_intro_1` |  |
| `/kosi_hitac_intro_2` | sr | `/en/projectile_motion_intro_2` |  |
| `/kruzno_kretanje` | sr | `/en/circular_motion` | Početna strana za Kruzno Kretanje |
| `/kruzno_kretanje/1` | sr | `/en/circular_motion/1` | Početna strana za Kruzno Kretanje |
| `/kruzno_kretanje/2` | sr | `/en/circular_motion/2` | Početna strana za Kruzno Kretanje |
| `/kruzno_kretanje/3` | sr | — | Početna strana za Kruzno Kretanje |
| `/kruzno_kretanje/4` | sr | — | Početna strana za Kruzno Kretanje |
| `/kruzno_kretanje/5` | sr | — | Početna strana za Kruzno Kretanje |
| `/kruzno_kretanje_intro_1` | sr | `/en/circular_motion_intro_1` |  |
| `/kruzno_kretanje_intro_2` | sr | `/en/circular_motion_intro_2` | Aktivnosti |
| `/masa_i_opruga` | sr | `/en/mass_and_spring` | Simulacija sistema masa-opruga – interaktivno učenje fizike |
| `/masa_i_opruga/1` | sr | `/en/mass_and_spring/1` | Simulacija sistema masa-opruga – interaktivno učenje fizike |
| `/masa_i_opruga/2` | sr | `/en/mass_and_spring/2` | Simulacija sistema masa-opruga – interaktivno učenje fizike |
| `/masa_i_opruga/3` | sr | — | Simulacija sistema masa-opruga – interaktivno učenje fizike |
| `/masa_i_opruga/4` | sr | — | Simulacija sistema masa-opruga – interaktivno učenje fizike |
| `/masa_i_opruga/5` | sr | — | Simulacija sistema masa-opruga – interaktivno učenje fizike |
| `/masa_i_opruga_intro_1` | sr | `/en/mass_and_spring_intro_1` |  |
| `/masa_i_opruga_intro_2` | sr | `/en/mass_and_spring_intro_2` |  |
| `/o-nama` | sr | `/en/about-us` | O nama / Kosi-Hitac |
| `/o_ejsu` | sr | `/en/about-ejs` |  |
| `/o_ejsu_primer` | sr | `/en/ejs-example` |  |
| `/o_ejsu_primer_napredno` | sr | `/en/ejs-example-advanced` | KREIRANJE SIMULACIJE ROTACIJA DISKA |
| `/o_ejsu_primer_napredno_2` | sr | `/en/ejs-example-advanced-2` | KREIRANJE SIMULACIJE ROTACIJA DISKA 3D prikaz |
| `/osp/ide_okruzenje` | sr | `/en/osp/ide_environment` | Open Source Physics (OSP) – Fizika otvorenog koda |
| `/osp/primer_osp_matematicko_klatno` | sr | `/en/osp/example_osp_mathematics_pendulum` | Kreiranje simulacije matematičkog klatna korišćenjem OSP biblioteke |
| `/osp/uvod_u_web_ejs` | sr | `/en/osp/web_ejs_introduction` | Web ejs-uvod |
| `/p5js` | sr | `/en/p5js` | O alatu P5.js (Processing) |
| `/politika_privatnosti` | sr | `/en/privacy` |  |
| `/ravno_kretanje` | sr | `/en/rigid_body_motion` | Ravno kretanje krutog tela – Simulacija i objašnjenje |
| `/ravno_kretanje/1` | sr | — | Ravno kretanje krutog tela – Simulacija i objašnjenje |
| `/ravno_kretanje/2` | sr | — | Ravno kretanje krutog tela – Simulacija i objašnjenje |
| `/ravno_kretanje/3` | sr | — | Ravno kretanje krutog tela – Simulacija i objašnjenje |
| `/ravno_kretanje/4` | sr | — | Ravno kretanje krutog tela – Simulacija i objašnjenje |
| `/ravno_kretanje/5` | sr | — | Ravno kretanje krutog tela – Simulacija i objašnjenje |
| `/ravno_kretanje_intro_1` | sr | `/en/rigid_body_motion_intro_1` |  |
| `/ravno_kretanje_intro_2` | sr | `/en/rigid_body_motion_intro_2` |  |
| `/ravno_kretanje_intro_3` | sr | `/en/rigid_body_motion_intro_3` |  |
| `/rotacija_diska` | sr | `/en/disk_rotation` | Početna strana za simulaciju Rotacije Diska oko svoje ose |
| `/rotacija_diska/1` | sr | — | Početna strana za simulaciju Rotacije Diska oko svoje ose |
| `/rotacija_diska/2` | sr | — | Početna strana za simulaciju Rotacije Diska oko svoje ose |
| `/rotacija_diska/3` | sr | — | Početna strana za simulaciju Rotacije Diska oko svoje ose |
| `/rotacija_diska/4` | sr | — | Početna strana za simulaciju Rotacije Diska oko svoje ose |
| `/rotacija_diska/5` | sr | — | Početna strana za simulaciju Rotacije Diska oko svoje ose |
| `/rotacija_diska_Intro_4` | sr | — |  |
| `/rotacija_diska_intro_1` | sr | `/en/disk_rotation_intro_1` |  |
| `/rotacija_diska_intro_2` | sr | `/en/disk_rotation_intro_2` |  |
| `/rotacija_diska_intro_3` | sr | `/en/disk_rotation_intro_3` |  |
| `/rotacija_diska_intro_4` | sr | `/en/disk_rotation_intro_4` |  |
| `/simulacija_Masa_i_Opruga` | sr | `/en/simulation_MassAndSpring` |  |
| `/simulacija_kosi_hitac` | sr | `/en/simulation_projectile_motion` |  |
| `/simulacija_kruzno_kretanje` | sr | `/en/simulation_circular_motion` |  |
| `/simulacija_masa_i_opruga` | sr | `/en/simulation_mass_and_spring` |  |
| `/simulacija_ravno_kretanje` | sr | `/en/simulation_rigid_body_motion` |  |
| `/simulacija_rotacija_diska` | sr | `/en/simulation_disk_rotation` |  |
| `/simulacija_slobodan_pad` | sr | `/en/simulation_free_fall` |  |
| `/simulacija_vertikalan_hitac` | sr | `/en/simulation_vertical_throw` |  |
| `/slobodan_pad` | sr | `/en/free_fall` | Početna strana za slobodan pad |
| `/slobodan_pad/1` | sr | `/en/free_fall/1` | Početna strana za slobodan pad |
| `/slobodan_pad/2` | sr | `/en/free_fall/2` | Početna strana za slobodan pad |
| `/slobodan_pad/3` | sr | — | Početna strana za slobodan pad |
| `/slobodan_pad/4` | sr | — | Početna strana za slobodan pad |
| `/slobodan_pad/5` | sr | — | Početna strana za slobodan pad |
| `/slobodan_pad_intro_1` | sr | `/en/free_fall_intro_1` |  |
| `/sunce_zemlja_mesec_animacija` | sr | `/en/sun_earth_moon_animation` | Animacija Sunce–Zemlja–Mesec u p5.js |
| `/upotreba_p5js/vektori_animacija` | sr | `/en/usage_p5js/vector_animation` | Uvod u vektore |
| `/upotreba_p5js/vektori_animacija/1` | sr | — | Uvod u vektore |
| `/upotreba_p5js/vektori_animacija/2` | sr | — | Uvod u vektore |
| `/upotreba_p5js/vektori_animacija/3` | sr | — | Uvod u vektore |
| `/upotreba_p5js/vektori_animacija/4` | sr | — | Uvod u vektore |
| `/upotreba_p5js/vektori_animacija/5` | sr | — | Uvod u vektore |
| `/uvod_u_osp` | sr | `/en/osp_introduction` | Open Source Physics (OSP) – Fizika otvorenog koda |
| `/vertikalan_hitac` | sr | `/en/vertical_throw` | Početna strana za vertikalan hitac |
| `/vertikalan_hitac/1` | sr | `/en/vertical_throw/1` | Početna strana za vertikalan hitac |
| `/vertikalan_hitac/2` | sr | `/en/vertical_throw/2` | Početna strana za vertikalan hitac |
| `/vertikalan_hitac/3` | sr | — | Početna strana za vertikalan hitac |
| `/vertikalan_hitac/4` | sr | — | Početna strana za vertikalan hitac |
| `/vertikalan_hitac/5` | sr | — | Početna strana za vertikalan hitac |
| `/vertikalan_hitac_intro_1` | sr | `/en/vertical_throw_intro_1` |  |
| `/vertikalan_hitac_intro_2` | sr | `/en/vertical_throw_intro_2` |  |

## Adrese koje i sada ne rade (404/500)

| Adresa | Status | Odakle |
|---|---|---|
| `/contents_kruzno_kretanje` | 404 | sitemap, slugMap |
| `/contents_plobodan_pad` | 404 | slugMap |
| `/en/free_fall_intro_2` | 500 | routes, sitemap, slugMap |
| `/en/test` | 404 | sitemap, slugMap |
| `/simulacija_Kos_Hitac` | 404 | svetprogramiranja |
| `/simulacija_Kruzno_Kretanje_MT` | 404 | svetprogramiranja |
| `/simulacija_Masa_i_Opruga/MassAndSpring_Intro_1` | 404 | sitemap, slugMap |
| `/simulacija_Masa_i_Opruga/MassAndSpring_Intro_2` | 404 | sitemap, slugMap |
| `/slobodan_pad_2` | 404 | sitemap, slugMap |
| `/slobodan_pad_intro_2` | 500 | routes |
| `/test` | 500 | sitemap, slugMap |

### Pogrešni linkovi za promenu jezika i hreflang
Još 127 adresa sa statusom 404 nastaje jer stari sajt pravi par jezika prostim dodavanjem ili brisanjem `/en` (npr. sa `/en/free_fall` vodi na `/free_fall`, sa `/kosi_hitac/3` na `/en/kosi_hitac/3`). To su `<link rel="alternate" hreflang>` i link za promenu jezika u meniju. Ispravlja se u K4 pomoću tabele parova (`slugMap`). Spisak: `scripts/routes_provera.json`, status 404.
