// controllers/ProgramirajController.js
// 01.12.2026 – Prioritet 5 (P5.1): vodič „Programiraj simulaciju“ i lekcije (SR /programiraj_simulaciju…, EN /en/program_a_simulation…)
var methods = {
  Vodic: function (req, res) { res.render('pages/programiraj/programiraj_simulaciju'); },
  Vodic_EN: function (req, res) { res.render('pages-en/program/program_a_simulation'); },
  SlobodanPad: function (req, res) { res.render('pages/programiraj/lekcija_slobodan_pad'); },
  SlobodanPad_EN: function (req, res) { res.render('pages-en/program/lesson_free_fall'); }
};
module.exports = methods;
