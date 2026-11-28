// controllers/KlatnoController.js
// 28.11.2026 – Prioritet 4, oblast 1: matematičko klatno (SR /matematicko_klatno, EN /en/simple_pendulum)
var methods = {
  MatematickoKlatno: function (req, res) {
    res.render('pages/klatno/matematicko_klatno');
  },
  MatematickoKlatno_EN: function (req, res) {
    res.render('pages-en/pendulum/simple_pendulum');
  }
};
module.exports = methods;
