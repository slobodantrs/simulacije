// Masa i opruga – program iz lekcije „Programiraj simulaciju“ (simulacije.svetprogramiranja.com)
const m = 0.5;           // masa tega, kg
const k = 8;             // konstanta opruge, N/m
const A = 0.08;          // početno istezanje, m
const RAZMERA = 400;     // koliko piksela je jedan metar
const dt = 1 / 60;       // korak vremena, s

let ojler, kromer;       // dva tega: obični Ojler i Ojler–Kromer
let t;

function setup() {
  const platno = createCanvas(320, 380);
  platno.parent('lekcija-platno');
  pocetak();
}

function pocetak() {
  ojler = { x: A, v: 0 };      // x – istezanje iz ravnotežnog položaja (naniže), m
  kromer = { x: A, v: 0 };
  t = 0;
}

function energija(teg) {
  return 0.5 * k * teg.x * teg.x + 0.5 * m * teg.v * teg.v;   // J
}

function draw() {
  background(248, 250, 252);

  // obični Ojler: nov položaj iz STARE brzine
  const a1 = -k / m * ojler.x;
  ojler.x = ojler.x + ojler.v * dt;
  ojler.v = ojler.v + a1 * dt;

  // Ojler–Kromer: prvo nova brzina, pa nov položaj iz NOVE brzine
  const a2 = -k / m * kromer.x;
  kromer.v = kromer.v + a2 * dt;
  kromer.x = kromer.x + kromer.v * dt;

  t = t + dt;

  // tavanica
  stroke(51, 65, 85);
  strokeWeight(4);
  line(20, 40, width - 20, 40);

  crtajOprugu(85, ojler, 'obični Ojler');
  crtajOprugu(235, kromer, 'Ojler–Kromer');

  noStroke();
  fill(11, 19, 36);
  textSize(13);
  textAlign(LEFT);
  text('t = ' + t.toFixed(1) + ' s   (klikni za početak)', 10, height - 8);
}

function crtajOprugu(xc, teg, naziv) {
  const vrh = 40;
  const ravnoteza = 190;
  const y = constrain(ravnoteza + teg.x * RAZMERA, vrh + 40, height - 70);

  // opruga: cik-cak linija od tavanice do tega
  noFill();
  stroke(100, 116, 139);
  strokeWeight(2);
  beginShape();
  vertex(xc, vrh);
  for (let i = 1; i < 12; i++) {
    vertex(xc + (i % 2 === 0 ? -12 : 12), vrh + (y - 20 - vrh) * i / 12);
  }
  vertex(xc, y - 20);
  endShape();

  // teg
  noStroke();
  fill(249, 115, 22);
  rect(xc - 20, y - 20, 40, 40, 4);

  // natpisi
  fill(11, 19, 36);
  textSize(13);
  textAlign(CENTER);
  text(naziv, xc, 22);
  text('x = ' + (teg.x * 100).toFixed(1) + ' cm', xc, height - 46);
  text('E = ' + (energija(teg) * 1000).toFixed(1) + ' mJ', xc, height - 28);
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    pocetak();
  }
}
