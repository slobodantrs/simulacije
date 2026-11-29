// controllers/TalasiController.js
// 28.11.2026 – Prioritet 4.6: talasi i zvuk (SR /talasi_i_zvuk, EN /en/waves_and_sound)
var methods = {
  TalasiIZvuk: function (req, res) {
    res.render('pages/talasi/talasi_i_zvuk');
  },
  TalasiIZvuk_EN: function (req, res) {
    res.render('pages-en/waves/waves_and_sound');
  }
};
module.exports = methods;
