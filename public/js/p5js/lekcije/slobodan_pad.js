// Slobodan pad – program iz lekcije „Programiraj simulaciju“ (simulacije.svetprogramiranja.com)
const g = 9.81;          // ubrzanje Zemljine teže, m/s²
const H = 20;            // početna visina, m
const RAZMERA = 15;      // koliko piksela je jedan metar
const dt = 1 / 60;       // korak vremena, s (60 slika u sekundi)

let y, v, t, pada;

function setup() {
  const platno = createCanvas(320, 380);
  platno.parent('lekcija-platno');
  pocetak();
}

function pocetak() {
  y = H;        // visina iznad tla, m
  v = 0;        // brzina, m/s (pozitivna naniže)
  t = 0;        // vreme, s
  pada = true;
}

function draw() {
  background(248, 250, 252);

  if (pada) {
    v = v + g * dt;   // nova brzina
    y = y - v * dt;   // nova visina
    t = t + dt;
    if (y <= 0) {     // telo je palo na tlo
      y = 0;
      pada = false;
    }
  }

  // tlo
  const tloY = height - 30;
  stroke(51, 65, 85);
  strokeWeight(3);
  line(0, tloY, width, tloY);

  // telo: visina u metrima → pikseli
  noStroke();
  fill(249, 115, 22);
  circle(width / 2, tloY - y * RAZMERA - 12, 24);

  // brojevi
  fill(11, 19, 36);
  textSize(14);
  text('t = ' + t.toFixed(2) + ' s', 10, 22);
  text('h = ' + y.toFixed(2) + ' m', 10, 42);
  text('v = ' + v.toFixed(2) + ' m/s', 10, 62);
  if (!pada) {
    const tFormula = Math.sqrt(2 * H / g);
    text('po formuli: t = ' + tFormula.toFixed(2) + ' s', 10, 82);
    text('klikni za ponovo', 10, 102);
  }
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    pocetak();
  }
}
