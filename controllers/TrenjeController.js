// controllers/TrenjeController.js
// 28.11.2026 – Prioritet 4.3: Njutnovi zakoni i trenje (SR /njutnovi_zakoni_i_trenje, EN /en/newtons_laws_and_friction)
var methods = {
  NjutnoviZakoni: function (req, res) {
    res.render('pages/trenje/njutnovi_zakoni_i_trenje');
  },
  NjutnoviZakoni_EN: function (req, res) {
    res.render('pages-en/friction/newtons_laws_and_friction');
  }
};
module.exports = methods;
