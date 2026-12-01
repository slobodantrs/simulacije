// controllers/OptikaController.js
// 01.12.2026 – Prioritet 4.7: geometrijska optika (SR /geometrijska_optika, EN /en/geometrical_optics)
var methods = {
  GeometrijskaOptika: function (req, res) {
    res.render('pages/optika/geometrijska_optika');
  },
  GeometrijskaOptika_EN: function (req, res) {
    res.render('pages-en/optics/geometrical_optics');
  }
};
module.exports = methods;
