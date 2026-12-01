// controllers/KeplerController.js
// 01.12.2026 – Prioritet 4.9: Keplerovi zakoni (SR /keplerovi_zakoni, EN /en/keplers_laws)
var methods = {
  KeplerZakoni: function (req, res) {
    res.render('pages/kepler/keplerovi_zakoni');
  },
  KeplerZakoni_EN: function (req, res) {
    res.render('pages-en/kepler/keplers_laws');
  }
};
module.exports = methods;
