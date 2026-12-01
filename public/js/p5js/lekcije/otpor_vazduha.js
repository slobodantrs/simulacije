// Hitac sa otporom vazduha – program iz lekcije „Programiraj simulaciju“ (simulacije.svetprogramiranja.com)
const g = 9.81;          // ubrzanje Zemljine teže, m/s²
const v0 = 30;           // početna brzina, m/s
const ugao = 45;         // ugao izbačaja, u stepenima
const RAZMERA = 3.2;     // koliko piksela je jedan metar
const dt = 1 / 60;       // korak vremena, s

// teniska loptica
const m = 0.057;         // masa, kg
const d = 0.067;         // prečnik, m
const C = 0.5;           // koeficijent oblika
const RO = 1.2;          // gustina vazduha, kg/m³
const K = 0.5 * RO * C * Math.PI * d * d / 4;   // sila otpora = K · v² (Math.PI: p5-ov PI još ne postoji pri učitavanju fajla)

let idealno, sOtporom;   // dva tela: bez otpora i sa otporom

function setup() {
  const platno = createCanvas(320, 220);
  platno.parent('lekcija-platno');
  pocetak();
}

function novoTelo(k) {
  const a = radians(ugao);
  return { x: 0, y: 0, vx: v0 * cos(a), vy: v0 * sin(a), k: k, leti: true, trag: [] };
}

function pocetak() {
  idealno = novoTelo(0);
  sOtporom = novoTelo(K);
}

function korak(telo) {
  if (!telo.leti) {
    return;
  }
  const v = sqrt(telo.vx * telo.vx + telo.vy * telo.vy);
  const ax = -telo.k / m * v * telo.vx;        // otpor usporava i horizontalno
  const ay = -g - telo.k / m * v * telo.vy;    // i vertikalno kretanje
  telo.vx = telo.vx + ax * dt;
  telo.vy = telo.vy + ay * dt;
  telo.x = telo.x + telo.vx * dt;
  telo.y = telo.y + telo.vy * dt;
  if (telo.y <= 0) {
    telo.y = 0;
    telo.leti = false;
  }
  telo.trag.push([telo.x, telo.y]);
}

function crtaj(telo, boja) {
  const tloY = height - 25;
  const x0 = 12;
  noFill();
  stroke(boja);
  strokeWeight(2);
  beginShape();
  for (const tacka of telo.trag) {
    vertex(x0 + tacka[0] * RAZMERA, tloY - tacka[1] * RAZMERA);
  }
  endShape();
  noStroke();
  fill(boja);
  circle(x0 + telo.x * RAZMERA, tloY - telo.y * RAZMERA, 12);
}

function draw() {
  background(248, 250, 252);
  korak(idealno);
  korak(sOtporom);

  stroke(51, 65, 85);
  strokeWeight(3);
  line(0, height - 25, width, height - 25);

  crtaj(idealno, color(148, 163, 184));
  crtaj(sOtporom, color(234, 88, 12));

  noStroke();
  fill(11, 19, 36);
  textSize(14);
  text('bez otpora: x = ' + idealno.x.toFixed(1) + ' m', 10, 22);
  text('sa otporom: x = ' + sOtporom.x.toFixed(1) + ' m', 10, 42);
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    pocetak();
  }
}
