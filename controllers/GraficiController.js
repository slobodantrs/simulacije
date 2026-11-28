// controllers/GraficiController.js
// 28.11.2026 – Prioritet 4.2: kretanje i grafici (SR /kretanje_i_grafici, EN /en/motion_graphs)
var methods = {
  KretanjeIGrafici: function (req, res) {
    res.render('pages/grafici/kretanje_i_grafici');
  },
  KretanjeIGrafici_EN: function (req, res) {
    res.render('pages-en/graphs/motion_graphs');
  }
};
module.exports = methods;
