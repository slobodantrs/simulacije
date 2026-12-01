// controllers/KolaController.js
// 01.12.2026 – Prioritet 4.8: električna kola (SR /elektricna_kola, EN /en/electric_circuits)
var methods = {
  ElektricnaKola: function (req, res) {
    res.render('pages/kola/elektricna_kola');
  },
  ElektricnaKola_EN: function (req, res) {
    res.render('pages-en/circuits/electric_circuits');
  }
};
module.exports = methods;
