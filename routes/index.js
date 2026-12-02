
   
const express = require('express');
const router = express.Router();


 // index page 
/* router.get('/', function(req, res) {
	console.log(`Correct!!!!!`);
	res.render('pages/index');
    //res.render('pages/ejss_model_MassAndSpring/MassAndSpring_Simulation.xhtml');
});*/
// index page 
router.get('/', function(req, res) {
  console.log(`Correct!!!!!`);
  res.render('pages/index');
 /* res.render('pages/index', {
    locale:         req.locale,           // da bi <html lang> radio
    currentPath:    req.path,             // da bi hreflang linkovi radili
    pageDescription: res.__('meta.pocetna.description'),
    pageKeywords:    res.__('meta.pocetna.keywords')
  });*/
});


// index page of test
 router.get('/test', function(req, res) {
	console.log(`Correct!!!!!`);
	res.render('pages/testHTML5/index');
    //res.render('pages/ejss_model_MassAndSpring/MassAndSpring_Simulation.xhtml');
});

// about page 
var OpsteController = require('../controllers/OpsteController');
 router.get('/o_ejsu', OpsteController.O_Ejsu);
 router.get('/o_ejsu_primer', OpsteController.O_Ejsu_primer);
 router.get('/o_ejsu_primer_napredno', OpsteController.O_Ejsu_primer_napredno);
 router.get('/o_ejsu_primer_napredno_2', OpsteController.O_Ejsu_primer_napredno_2);
 
 



 
 // p5js 
var P5jsController = require('../controllers/P5JSController');
 router.get('/p5js', P5jsController.Uvod_u_p5js);
 router.get('/animacija_kruznog_kretanja', P5jsController.Animacija_kruznog_kretanja);
 router.get('/klizanje_tela_niz_strmu_ravan', P5jsController.Klizanje_tela_niz_strmu_ravan);
 router.get('/sunce_zemlja_mesec_animacija', P5jsController.Animacija_sunce_zemlja_mesec);
 
 
 //Slobodan pad
var SlobodanPadController = require('../controllers/SlobodanPadController');
 router.get('/slobodan_pad', SlobodanPadController.SlobodanPad);
router.get('/slobodan_pad/:id', SlobodanPadController.SlobodanPad);
router.get('/contents_slobodan_pad', SlobodanPadController.SlobodanPadContents);
router.get('/slobodan_pad_intro_1', SlobodanPadController.SlobodanPad1);
router.get('/slobodan_pad_intro_2', SlobodanPadController.SlobodanPad2);
router.get('/simulacija_slobodan_pad',SlobodanPadController.SlobodanPadSimulacija);

//Vertikalan hitac
var VertikalanHitacController = require('../controllers/VertikalanHitacController');
console.log(`VertikalanHitacController u index.js: `+VertikalanHitacController);
 router.get('/vertikalan_hitac', VertikalanHitacController.VertikalanHitac);
router.get('/vertikalan_hitac/:id', VertikalanHitacController.VertikalanHitac);
router.get('/contents_vertikalan_hitac', VertikalanHitacController.VertikalanHitacContents);
router.get('/vertikalan_hitac_intro_1', VertikalanHitacController.VertikalanHitac1);
router.get('/vertikalan_hitac_intro_2', VertikalanHitacController.VertikalanHitac2);
router.get('/simulacija_vertikalan_hitac', VertikalanHitacController.VertikalanHitac_Simulation);


//Kos hitac
var KosiHitacController = require('../controllers/KosiHitacController');
console.log(`KosiHitacController u index.js: `+KosiHitacController);
 router.get('/kosi_hitac', KosiHitacController.KosiHitac);
router.get('/kosi_hitac/:id', KosiHitacController.KosiHitac);
router.get('/contents_kosi_hitac', KosiHitacController.KosiHitacContents);
router.get('/kosi_hitac_intro_1', KosiHitacController.KosiHitac1);
router.get('/kosi_hitac_intro_2', KosiHitacController.KosiHitac2);
router.get('/simulacija_kosi_hitac', KosiHitacController.KosiHitac_Simulation);



//Kružno kretanje
var KruznoKretanjeMTController = require('../controllers/KruznoKretanjeMTController');
console.log(`KruznoKretanjeMTController u index.js: `+KruznoKretanjeMTController);
 router.get('/kruzno_kretanje', KruznoKretanjeMTController.KruznoKretanjeMT);
router.get('/kruzno_kretanje/:id', KruznoKretanjeMTController.KruznoKretanjeMT);
router.get('/contents_kruzno_kretanje_MT', KruznoKretanjeMTController.KruznoKretanjeMTContents);
router.get('/kruzno_kretanje_intro_1', KruznoKretanjeMTController.KruznoKretanjeMT1);
router.get('/kruzno_kretanje_intro_2', KruznoKretanjeMTController.KruznoKretanjeMT2);
router.get('/simulacija_kruzno_kretanje', KruznoKretanjeMTController.KruznoKretanjeMT_Simulation);

// Rotacija diska
var RotacijaDiskaController = require('../controllers/RotacijaDiskaController');
console.log(`RotacijaDiskaController u index.js: `+RotacijaDiskaController);
router.get('/rotacija_diska', RotacijaDiskaController.RotacijaDiska);
router.get('/rotacija_diska/:id', RotacijaDiskaController.RotacijaDiska);
router.get('/contents_rotacija_diska', RotacijaDiskaController.RotacijaDiskaContents);
router.get('/rotacija_diska_intro_1', RotacijaDiskaController.RotacijaDiska1);
router.get('/rotacija_diska_intro_2', RotacijaDiskaController.RotacijaDiska2);
router.get('/rotacija_diska_intro_3', RotacijaDiskaController.RotacijaDiska3);
router.get('/rotacija_diska_Intro_4', RotacijaDiskaController.RotacijaDiska4)
router.get('/simulacija_rotacija_diska', RotacijaDiskaController.RotacijaDiskaSimulacija);


// Ravno kretanje
var RavnoKretanjeController = require('../controllers/RavnoKretanjeController');
console.log(`RavnoKretanjeController u index.js: ` + RavnoKretanjeController);

router.get('/ravno_kretanje', RavnoKretanjeController.RavnoKretanje);
router.get('/ravno_kretanje/:id', RavnoKretanjeController.RavnoKretanje);
router.get('/contents_ravno_kretanje', RavnoKretanjeController.RavnoKretanjeContents);
router.get('/ravno_kretanje_intro_1', RavnoKretanjeController.RavnoKretanje1);
router.get('/ravno_kretanje_intro_2', RavnoKretanjeController.RavnoKretanje2);
router.get('/ravno_kretanje_intro_3', RavnoKretanjeController.RavnoKretanje3);

router.get('/simulacija_ravno_kretanje', RavnoKretanjeController.RavnoKretanjeSimulacija);

// routes/index.js

// Masa i opruga
var MasaIOprugaController = require('../controllers/MasaIOprugaController');
console.log(`MasaIOprugaController u index.js: `, MasaIOprugaController);

// Intro pages
router.get('/masa_i_opruga_intro_1', MasaIOprugaController.MasaIOpruga1);
router.get('/masa_i_opruga_intro_2', MasaIOprugaController.MasaIOpruga2);

// Main dynamic page (optionally with id)
router.get('/masa_i_opruga', MasaIOprugaController.MasaIOpruga);
router.get('/masa_i_opruga/:id', MasaIOprugaController.MasaIOpruga);

// Contents partial
router.get('/contents_masa_i_opruga', MasaIOprugaController.MasaIOprugaContents);

// Simulation page
router.get('/simulacija_masa_i_opruga', MasaIOprugaController.MasaIOpruga_Simulation);

const VektoriController = require('../controllers/VektoriController');

console.log('VektoriController:', VektoriController);

// Serbian
router.get('/upotreba_p5js/vektori_animacija',           VektoriController.VektoriAnimacija);
router.get('/upotreba_p5js/vektori_animacija/:id?',     VektoriController.VektoriAnimacija);

// Serbian
var OSPController = require('../controllers/OSPController');
router.get('/uvod_u_osp', OSPController.Uvod_U_Osp);
router.get('/osp/ide_okruzenje', OSPController.IDE_Okruzenje_Osp);
// OSP pendulum examples
router.get('/osp/primer_osp_matematicko_klatno', OSPController.Klatno_Primer_Osp);

// Uvod u Web EJS (srpska verzija)
router.get('/osp/uvod_u_web_ejs', OSPController.Uvod_U_Web_Ejs);



const PrivacyController = require('../controllers/PrivacyController');
console.log('PrivacyController u index.js:', PrivacyController);

// srpska verzija
router.get('/politika_privatnosti', PrivacyController.privacy);


router.get('/en', function(req, res) {
	
	res.render('pages-en/index');
/*	res.render('pages-en/index', {
    locale:         req.locale,           // da bi <html lang> radio
    currentPath:    req.path,             // da bi hreflang linkovi radili
    pageDescription: res.__('meta.home.description'),
    pageKeywords:    res.__('meta.home.keywords')
  });*/
    
});

// in routes/index.js
const ContactController = require('../controllers/ContactController');
router.get('/kontakt', ContactController.show);
router.get('/en/contact', ContactController.show_EN);

// O nama / About Us
const ONamaController = require('../controllers/ONamaController');
router.get('/o-nama',        ONamaController.show);
router.get('/en/about-us',   ONamaController.show_EN);

// енг верзија
router.get('/en/privacy', PrivacyController.privacy_EN);

// English - Mass and Spring
router.get('/en/simulation_MassAndSpring', function(req, res) {
    res.render('pages-en/ejss_model_MassAndSpring/MassAndSpring_Simulation', { samostalno: true });   // 02.12.2026
});
router.get('/en/simulation_MassAndSpring/Intro_1', function(req, res) {
    res.render('pages-en/ejss_model_MassAndSpring/MassAndSpring_Intro_1');
});
router.get('/en/simulation_MassAndSpring/Intro_2', function(req, res) {
    res.render('pages-en/ejss_model_MassAndSpring/MassAndSpring_Intro_2');
});
console.log('Registering EN route handler:', P5jsController.Animacija_kruznog_kretanja_EN);
router.get('/en/p5js', P5jsController.Uvod_u_p5js_EN);
 router.get('en/animacija_kruznog_kretanja', P5jsController.Animacija_kruznog_kretanja_EN);
 router.get('en/klizanje_tela_niz_strmu_ravan', P5jsController.Klizanje_tela_niz_strmu_ravan_EN);
 

 
 // p5js animations
 console.log('Registering EN route handler:', P5jsController.Uvod_u_p5js_EN);
router.get('/en/p5js', P5jsController.Uvod_u_p5js_EN);
router.get('/en/circular-motion', P5jsController.Animacija_kruznog_kretanja_EN);
router.get('/en/inclined-plane-slide', P5jsController.Klizanje_tela_niz_strmu_ravan_EN);

router.get('/en/sun_earth_moon_animation', P5jsController.Animacija_sunce_zemlja_mesec_EN);

// О EJS
console.log('Registering EN route handler:', OpsteController.O_Ejsu_EN);
router.get('/en/about-ejs',           OpsteController.O_Ejsu_EN);
router.get('/en/ejs-example',         OpsteController.O_Ejsu_primer_EN);
router.get('/en/ejs-example-advanced',    OpsteController.O_Ejsu_primer_napredno_EN);
router.get('/en/ejs-example-advanced-2',  OpsteController.O_Ejsu_primer_napredno_2_EN);


// English - Free Fall
console.log('Registering EN route handler:', SlobodanPadController.SlobodanPad_EN);
router.get('/en/free_fall', SlobodanPadController.SlobodanPad_EN);
router.get('/en/free_fall/:id', SlobodanPadController.SlobodanPad_EN);
router.get('/en/contents_free_fall', SlobodanPadController.SlobodanPadContents_EN);
router.get('/en/free_fall_intro_1', SlobodanPadController.SlobodanPad1_EN);
router.get('/en/free_fall_intro_2', SlobodanPadController.SlobodanPad2_EN);
router.get('/en/simulation_free_fall', SlobodanPadController.SlobodanPadSimulacija_EN);

// English - Vertical Throw
console.log('Registering EN route handler:', VertikalanHitacController.VertikalanHitac_EN);
router.get('/en/vertical_throw', VertikalanHitacController.VertikalanHitac_EN);
router.get('/en/vertical_throw/:id', VertikalanHitacController.VertikalanHitac_EN);
router.get('/en/contents_vertical_throw', VertikalanHitacController.VertikalanHitacContents_EN);
router.get('/en/vertical_throw_intro_1', VertikalanHitacController.VertikalanHitac1_EN);
router.get('/en/vertical_throw_intro_2', VertikalanHitacController.VertikalanHitac2_EN);
router.get('/en/simulation_vertical_throw', VertikalanHitacController.VertikalanHitac_Simulation_EN);

// English - Projectile Motion (Kosi hitac)
console.log('Registering EN route handler:', KosiHitacController.KosHitac_EN);
router.get('/en/projectile_motion',                            KosiHitacController.KosHitac_EN);
router.get('/en/projectile_motion/:id',                        KosiHitacController.KosHitac_EN);
router.get('/en/contents_projectile_motion',                   KosiHitacController.KosHitacContents_EN);
router.get('/en/projectile_motion_intro_1',                    KosiHitacController.KosHitac1_EN);
router.get('/en/projectile_motion_intro_2',                    KosiHitacController.KosHitac2_EN);
router.get('/en/simulation_projectile_motion',                 KosiHitacController.KosHitacSimulacija_EN);

// English - Disk Rotation
console.log('Registering EN route handler for Disk Rotation:', RotacijaDiskaController.RotacijaDiska_EN);
router.get('/en/disk_rotation',                              RotacijaDiskaController.RotacijaDiska_EN);
router.get('/en/disk_rotation/:id',                          RotacijaDiskaController.RotacijaDiska_EN);
router.get('/en/contents_disk_rotation',                     RotacijaDiskaController.RotacijaDiskaContents_EN);
router.get('/en/disk_rotation_intro_1',                      RotacijaDiskaController.RotacijaDiska1_EN);
router.get('/en/disk_rotation_intro_2',                      RotacijaDiskaController.RotacijaDiska2_EN);
router.get('/en/disk_rotation_intro_3',                      RotacijaDiskaController.RotacijaDiska3_EN);
router.get('/en/disk_rotation_intro_4',                      RotacijaDiskaController.RotacijaDiska4_EN);
router.get('/en/simulation_disk_rotation',                   RotacijaDiskaController.RotacijaDiskaSimulacija_EN);



// English routes for Circular Motion
router.get('/en/circular_motion', KruznoKretanjeMTController.KruznoKretanjeMT_EN);
router.get('/en/circular_motion/:id', KruznoKretanjeMTController.KruznoKretanjeMT_EN);
router.get('/en/contents_circular_motion', KruznoKretanjeMTController.KruznoKretanjeMTContents_EN);
router.get('/en/circular_motion_intro_1', KruznoKretanjeMTController.KruznoKretanjeMT1_EN);
router.get('/en/circular_motion_intro_2', KruznoKretanjeMTController.KruznoKretanjeMT2_EN);
router.get('/en/simulation_circular_motion', KruznoKretanjeMTController.KruznoKretanjeMT_Simulation_EN);

// ——— ENGLISH VERSION ———
// Prefiksujemo sa /en/rigid_body_motion
router.get('/en/rigid_body_motion',          RavnoKretanjeController.RavnoKretanje_EN);
router.get('/en/rigid_body_motion/:id',      RavnoKretanjeController.RavnoKretanje_EN);
router.get('/en/contents_rigid_body_motion', RavnoKretanjeController.RavnoKretanjeContents_EN);
router.get('/en/rigid_body_motion_intro_1',  RavnoKretanjeController.RavnoKretanje1_EN);
router.get('/en/rigid_body_motion_intro_2',  RavnoKretanjeController.RavnoKretanje2_EN);
router.get('/en/rigid_body_motion_intro_3',  RavnoKretanjeController.RavnoKretanje3_EN);

router.get('/en/simulation_rigid_body_motion', RavnoKretanjeController.RavnoKretanjeSimulacija_EN);

//Mass and spring English
// Intro pages
router.get('/en/mass_and_spring_intro_1', MasaIOprugaController.MasaIOpruga1_EN);
router.get('/en/mass_and_spring_intro_2', MasaIOprugaController.MasaIOpruga2_EN);

// Main dynamic page (optionally with id)
router.get('/en/mass_and_spring', MasaIOprugaController.MasaIOpruga_EN);
router.get('/en/mass_and_spring/:id', MasaIOprugaController.MasaIOpruga_EN);

// Contents partial
router.get('/en/contents_mass_and_spring', MasaIOprugaController.MasaIOprugaContents_EN);

// Simulation page
router.get('/en/simulation_mass_and_spring', MasaIOprugaController.MasaIOpruga_Simulation_EN);

// 28.11.2026 – Prioritet 4: matematičko klatno (SR i EN)
var KlatnoController = require('../controllers/KlatnoController');
router.get('/matematicko_klatno', KlatnoController.MatematickoKlatno);
router.get('/en/simple_pendulum', KlatnoController.MatematickoKlatno_EN);
// 28.11.2026 – Prioritet 4.2: kretanje i grafici (SR i EN)
var GraficiController = require('../controllers/GraficiController');
router.get('/kretanje_i_grafici', GraficiController.KretanjeIGrafici);
router.get('/en/motion_graphs', GraficiController.KretanjeIGrafici_EN);
// 28.11.2026 – Prioritet 4.3: Njutnovi zakoni i trenje (SR i EN)
var TrenjeController = require('../controllers/TrenjeController');
router.get('/njutnovi_zakoni_i_trenje', TrenjeController.NjutnoviZakoni);
router.get('/en/newtons_laws_and_friction', TrenjeController.NjutnoviZakoni_EN);
// 28.11.2026 – Prioritet 4.4: zakon održanja energije (SR i EN)
var EnergijaController = require('../controllers/EnergijaController');
router.get('/zakon_odrzanja_energije', EnergijaController.ZakonOdrzanjaEnergije);
router.get('/en/conservation_of_energy', EnergijaController.ZakonOdrzanjaEnergije_EN);
// 28.11.2026 – Prioritet 4.5: impuls i sudari (SR i EN)
var SudariController = require('../controllers/SudariController');
router.get('/impuls_i_sudari', SudariController.ImpulsISudari);
router.get('/en/momentum_and_collisions', SudariController.ImpulsISudari_EN);
// 28.11.2026 – Prioritet 4.6: talasi i zvuk (SR i EN)
var TalasiController = require('../controllers/TalasiController');
router.get('/talasi_i_zvuk', TalasiController.TalasiIZvuk);
router.get('/en/waves_and_sound', TalasiController.TalasiIZvuk_EN);
// 01.12.2026 – Prioritet 4.7: geometrijska optika (SR i EN)
var OptikaController = require('../controllers/OptikaController');
router.get('/geometrijska_optika', OptikaController.GeometrijskaOptika);
router.get('/en/geometrical_optics', OptikaController.GeometrijskaOptika_EN);
// 01.12.2026 – Prioritet 4.8: električna kola (SR i EN)
var KolaController = require('../controllers/KolaController');
router.get('/elektricna_kola', KolaController.ElektricnaKola);
router.get('/en/electric_circuits', KolaController.ElektricnaKola_EN);
// 01.12.2026 – Prioritet 4.9: Keplerovi zakoni (SR i EN)
var KeplerController = require('../controllers/KeplerController');
router.get('/keplerovi_zakoni', KeplerController.KeplerZakoni);
router.get('/en/keplers_laws', KeplerController.KeplerZakoni_EN);
// 01.12.2026 – Prioritet 4.10: hitac sa otporom vazduha (SR i EN)
var OtporController = require('../controllers/OtporController');
router.get('/hitac_sa_otporom_vazduha', OtporController.HitacSaOtporom);
router.get('/en/projectile_with_air_resistance', OtporController.HitacSaOtporom_EN);
// 01.12.2026 – Prioritet 5 (P5.1): vodič „Programiraj simulaciju“ i lekcije (SR i EN)
var ProgramirajController = require('../controllers/ProgramirajController');
router.get('/programiraj_simulaciju', ProgramirajController.Vodic);
router.get('/en/program_a_simulation', ProgramirajController.Vodic_EN);
router.get('/programiraj_simulaciju/slobodan_pad', ProgramirajController.SlobodanPad);
router.get('/en/program_a_simulation/free_fall', ProgramirajController.SlobodanPad_EN);
// 01.12.2026 – Prioritet 5 (P5.2): lekcije kosi hitac i otpor vazduha
router.get('/programiraj_simulaciju/kosi_hitac', ProgramirajController.KosiHitac);
router.get('/en/program_a_simulation/projectile_motion', ProgramirajController.KosiHitac_EN);
router.get('/programiraj_simulaciju/otpor_vazduha', ProgramirajController.OtporVazduha);
router.get('/en/program_a_simulation/air_resistance', ProgramirajController.OtporVazduha_EN);
// 01.12.2026 – Prioritet 5 (P5.3): lekcije masa i opruga i matematičko klatno
router.get('/programiraj_simulaciju/masa_i_opruga', ProgramirajController.MasaIOpruga);
router.get('/en/program_a_simulation/mass_and_spring', ProgramirajController.MasaIOpruga_EN);
router.get('/programiraj_simulaciju/matematicko_klatno', ProgramirajController.Klatno);
router.get('/en/program_a_simulation/simple_pendulum', ProgramirajController.Klatno_EN);
// 01.12.2026 – Prioritet 5 (P5.4): lekcije sudari i Keplerove orbite
router.get('/programiraj_simulaciju/sudari', ProgramirajController.Sudari);
router.get('/en/program_a_simulation/collisions', ProgramirajController.Sudari_EN);
router.get('/programiraj_simulaciju/keplerove_orbite', ProgramirajController.Orbite);
router.get('/en/program_a_simulation/kepler_orbits', ProgramirajController.Orbite_EN);
// 02.12.2026 – Prioritet 5 (P5.5): lekcije talasi i prelamanje svetlosti
router.get('/programiraj_simulaciju/talasi', ProgramirajController.Talasi);
router.get('/en/program_a_simulation/waves', ProgramirajController.Talasi_EN);
router.get('/programiraj_simulaciju/prelamanje_svetlosti', ProgramirajController.Prelamanje);
router.get('/en/program_a_simulation/refraction', ProgramirajController.Prelamanje_EN);

// English
router.get('/en/usage_p5js/vector_animation',           VektoriController.VektoriAnimacija_EN);
router.get('/en/usage_p5js/vector_animation/:id?',      VektoriController.VektoriAnimacija_EN);

// English
router.get('/en/osp_introduction', OSPController.Uvod_U_Osp_EN);
router.get('/en/osp/ide_environment', OSPController.IDE_Environment_Osp_EN);
router.get('/en/osp/example_osp_mathematics_pendulum', OSPController.Pendulum_Example_Osp_EN);

// Uvod u Web EJS (engleska verzija)
router.get('/en/osp/web_ejs_introduction', OSPController.Uvod_U_Web_Ejs_EN);

const path = require('path');
const options = {
  root: path.join(__dirname, '/static'),
  headers: {
    'Content-Type': 'text/plain;charset=UTF-8',
  }
};
router.get('/robots.txt', (req, res) => (
  res.status(200).sendFile('robots.txt', options)
));
router.get('/robots.txt', function (req, res) {
    res.type('text/plain');
    res.send("User-agent: *\nDisallow: /");
});
router.get('/sitemap.xml', function(req, res) {
res.sendFile('sitemap.xml');
});



module.exports = router;

  
   





