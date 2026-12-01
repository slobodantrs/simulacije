// Matematičko klatno – program iz lekcije „Programiraj simulaciju“ (simulacije.svetprogramiranja.com)
const g = 9.81;          // ubrzanje Zemljine teže, m/s²
const L = 1;             // dužina konca, m
const RAZMERA = 130;     // koliko piksela je jedan metar
const dt = 1 / 60;       // korak vremena, s

let ugao0 = 20;          // početni ugao, u stepenima
let theta, omega, t;     // ugao (rad), ugaona brzina (rad/s), vreme (s)
let poslednjiProlaz, period;

function setup() {
  const platno = createCanvas(320, 330);
  platno.parent('lekcija-platno');
  pocetak();
}

function pocetak() {
  theta = radians(ugao0);
  omega = 0;
  t = 0;
  poslednjiProlaz = null;
  period = null;
}

function draw() {
  background(248, 250, 252);

  // Ojler–Kromer: ugaono ubrzanje → nova ugaona brzina → nov ugao
  const alfa = -g / L * sin(theta);
  const stariUgao = theta;
  omega = omega + alfa * dt;
  theta = theta + omega * dt;
  t = t + dt;

  // prolaz kroz ravnotežni položaj nadesno: od prethodnog takvog prolaza prošao je jedan period
  if (stariUgao < 0 && theta >= 0) {
    const tProlaz = t - dt * theta / (theta - stariUgao);
    if (poslednjiProlaz !== null) {
      period = tProlaz - poslednjiProlaz;
    }
    poslednjiProlaz = tProlaz;
  }

  // crtanje: tačka vešanja u sredini platna
  const x0 = width / 2;
  const y0 = 170;
  const x = x0 + L * RAZMERA * sin(theta);
  const y = y0 + L * RAZMERA * cos(theta);
  stroke(51, 65, 85);
  strokeWeight(2);
  line(x0, y0, x, y);
  noStroke();
  fill(51, 65, 85);
  circle(x0, y0, 8);
  fill(249, 115, 22);
  circle(x, y, 26);

  // brojevi
  const tFormula = 2 * PI * sqrt(L / g);
  fill(11, 19, 36);
  textSize(14);
  text('početni ugao = ' + ugao0 + '° (strelice ↑ ↓)', 10, 22);
  text('T po formuli = ' + tFormula.toFixed(3) + ' s', 10, 42);
  text('T izmereno = ' + (period === null ? '…' : period.toFixed(3) + ' s'), 10, 62);
}

function keyPressed() {
  if (keyCode === UP_ARROW && ugao0 < 170) {
    ugao0 = ugao0 + 10;
    pocetak();
    return false;
  }
  if (keyCode === DOWN_ARROW && ugao0 > 10) {
    ugao0 = ugao0 - 10;
    pocetak();
    return false;
  }
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    pocetak();
  }
}
