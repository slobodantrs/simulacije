// controllers/PrivacyController.js
module.exports = {
  privacy: function(req, res) {
    res.render('pages/politika_privatnosti', {   // 28.11.2026 – P2: opis strane (ranije opšti opis sajta)
      pageDescription: 'Politika privatnosti sajta Simulacije iz fizike: koje podatke prikupljamo, kako koristimo kolačiće, koja su prava korisnika i kako da nas kontaktirate.'
    });            // path до вашем EJS фајлу
  },
  privacy_EN: function(req, res) {
    res.render('pages-en/privacy', {   // 28.11.2026 – P2: page description (was the generic site description)
      pageDescription: 'Privacy policy of the Physics simulations website: what data we collect, how we use cookies, what rights users have and how to contact us.'
    });
  }
};
