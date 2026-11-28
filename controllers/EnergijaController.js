// controllers/EnergijaController.js
// 28.11.2026 – Prioritet 4.4: zakon održanja energije (SR /zakon_odrzanja_energije, EN /en/conservation_of_energy)
var methods = {
  ZakonOdrzanjaEnergije: function (req, res) {
    res.render('pages/energija/zakon_odrzanja_energije');
  },
  ZakonOdrzanjaEnergije_EN: function (req, res) {
    res.render('pages-en/energy/conservation_of_energy');
  }
};
module.exports = methods;
