// controllers/ONamaController.js
// 11.12.2026 – autor i saradnici iz data/oSajtu.js (prikaz na kraju strane samo ako su popunjeni)
const { autor, saradnici } = require('../data/oSajtu');
const podaciOSajtu = () => ({
  autor,
  imaAutora: Boolean(autor && autor.ime && autor.ime.trim()),
  saradnici: (saradnici || []).filter(s => s && s.naziv && s.naziv.trim()),
});

var methods = {
  // Serbian “O nama”
  show: function(req, res) {
    res.render('pages/o_nama', {
      locale: req.getLocale(),
      title:  res.__('about.title'),
      metaDesc: res.__('about.meta.description'),
      ...podaciOSajtu()   // 11.12.2026
    });
  },

  // English “About Us”
  show_EN: function(req, res) {
    res.render('pages-en/about', {
      locale: req.getLocale(),
      title:    res.__('about.title'),
      metaDesc: res.__('about.meta.description'),
      ...podaciOSajtu()   // 11.12.2026
    });
  }
};

module.exports = methods;
