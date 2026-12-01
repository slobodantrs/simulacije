// controllers/ProgramirajController.js
// 01.12.2026 – Prioritet 5 (P5.1): vodič „Programiraj simulaciju“ i lekcije (SR /programiraj_simulaciju…, EN /en/program_a_simulation…)
var methods = {
  Vodic: function (req, res) { res.render('pages/programiraj/programiraj_simulaciju'); },
  Vodic_EN: function (req, res) { res.render('pages-en/program/program_a_simulation'); },
  SlobodanPad: function (req, res) { res.render('pages/programiraj/lekcija_slobodan_pad'); },
  SlobodanPad_EN: function (req, res) { res.render('pages-en/program/lesson_free_fall'); },
  // 01.12.2026 – Prioritet 5 (P5.2)
  KosiHitac: function (req, res) { res.render('pages/programiraj/lekcija_kosi_hitac'); },
  KosiHitac_EN: function (req, res) { res.render('pages-en/program/lesson_projectile_motion'); },
  OtporVazduha: function (req, res) { res.render('pages/programiraj/lekcija_otpor_vazduha'); },
  OtporVazduha_EN: function (req, res) { res.render('pages-en/program/lesson_air_resistance'); },
  // 01.12.2026 – Prioritet 5 (P5.3)
  MasaIOpruga: function (req, res) { res.render('pages/programiraj/lekcija_masa_i_opruga'); },
  MasaIOpruga_EN: function (req, res) { res.render('pages-en/program/lesson_mass_and_spring'); },
  Klatno: function (req, res) { res.render('pages/programiraj/lekcija_matematicko_klatno'); },
  Klatno_EN: function (req, res) { res.render('pages-en/program/lesson_simple_pendulum'); },
  // 01.12.2026 – Prioritet 5 (P5.4)
  Sudari: function (req, res) { res.render('pages/programiraj/lekcija_sudari'); },
  Sudari_EN: function (req, res) { res.render('pages-en/program/lesson_collisions'); },
  Orbite: function (req, res) { res.render('pages/programiraj/lekcija_keplerove_orbite'); },
  Orbite_EN: function (req, res) { res.render('pages-en/program/lesson_kepler_orbits'); },
  // 02.12.2026 – Prioritet 5 (P5.5)
  Talasi: function (req, res) { res.render('pages/programiraj/lekcija_talasi'); },
  Talasi_EN: function (req, res) { res.render('pages-en/program/lesson_waves'); },
  Prelamanje: function (req, res) { res.render('pages/programiraj/lekcija_prelamanje_svetlosti'); },
  Prelamanje_EN: function (req, res) { res.render('pages-en/program/lesson_refraction'); }
};
module.exports = methods;
