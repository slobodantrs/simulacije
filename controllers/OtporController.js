// controllers/OtporController.js
// 01.12.2026 – Prioritet 4.10: hitac sa otporom vazduha (SR /hitac_sa_otporom_vazduha, EN /en/projectile_with_air_resistance)
var methods = {
  HitacSaOtporom: function (req, res) {
    res.render('pages/otpor/hitac_sa_otporom_vazduha');
  },
  HitacSaOtporom_EN: function (req, res) {
    res.render('pages-en/drag/projectile_with_air_resistance');
  }
};
module.exports = methods;
