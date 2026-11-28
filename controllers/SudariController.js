// controllers/SudariController.js
// 28.11.2026 – Prioritet 4.5: impuls i sudari (SR /impuls_i_sudari, EN /en/momentum_and_collisions)
var methods = {
  ImpulsISudari: function (req, res) {
    res.render('pages/sudari/impuls_i_sudari');
  },
  ImpulsISudari_EN: function (req, res) {
    res.render('pages-en/collisions/momentum_and_collisions');
  }
};
module.exports = methods;
