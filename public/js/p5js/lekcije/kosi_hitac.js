// Kosi hitac – program iz lekcije „Programiraj simulaciju“ (simulacije.svetprogramiranja.com)
const g = 9.81;          // ubrzanje Zemljine teže, m/s²
const v0 = 20;           // početna brzina, m/s
const RAZMERA = 7;       // koliko piksela je jedan metar
const dt = 1 / 60;       // korak vremena, s

let ugao = 45;           // ugao izbačaja, u stepenima
let x, y, vx, vy, t, leti;
let trag = [];           // tačke putanje

function setup() {
  const platno = createCanvas(320, 300);
  platno.parent('lekcija-platno');
  pocetak();
}

function pocetak() {
  const a = radians(ugao);
  x = 0;
  y = 0;
  vx = v0 * cos(a);      // horizontalna komponenta brzine
  vy = v0 * sin(a);      // vertikalna komponenta (pozitivna naviše)
  t = 0;
  leti = true;
  trag = [];
}

function draw() {
  background(248, 250, 252);

  if (leti) {
    vy = vy - g * dt;    // menja se samo vertikalna brzina
    x = x + vx * dt;
    y = y + vy * dt;
    t = t + dt;
    if (y <= 0) {        // telo je palo na tlo
      y = 0;
      leti = false;
    }
    trag.push([x, y]);
  }

  // tlo
  const tloY = height - 30;
  const x0 = 15;
  stroke(51, 65, 85);
  strokeWeight(3);
  line(0, tloY, width, tloY);

  // putanja: metri → pikseli
  noFill();
  stroke(59, 130, 246);
  strokeWeight(2);
  beginShape();
  for (const tacka of trag) {
    vertex(x0 + tacka[0] * RAZMERA, tloY - tacka[1] * RAZMERA);
  }
  endShape();

  // telo
  noStroke();
  fill(249, 115, 22);
  circle(x0 + x * RAZMERA, tloY - y * RAZMERA, 14);

  // brojevi
  fill(11, 19, 36);
  textSize(14);
  text('ugao = ' + ugao + '° (strelice ↑ ↓)', 10, 22);
  text('t = ' + t.toFixed(2) + ' s, x = ' + x.toFixed(1) + ' m', 10, 42);
  if (!leti) {
    const D = v0 * v0 * sin(radians(2 * ugao)) / g;
    text('domet: ' + x.toFixed(1) + ' m', 10, 62);
    text('po formuli: ' + D.toFixed(1) + ' m', 10, 82);
  }
}

function keyPressed() {
  if (keyCode === UP_ARROW && ugao < 85) {
    ugao = ugao + 5;
    pocetak();
    return false;        // strelica ne pomera stranu
  }
  if (keyCode === DOWN_ARROW && ugao > 5) {
    ugao = ugao - 5;
    pocetak();
    return false;
  }
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    pocetak();
  }
}
