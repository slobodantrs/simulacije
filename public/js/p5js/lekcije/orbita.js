// Keplerove orbite – program iz lekcije „Programiraj simulaciju“ (simulacije.svetprogramiranja.com)
const GM = 4 * Math.PI * Math.PI;  // Sunce: GM u AJ³/god² (Math.PI: p5-ov PI još ne postoji pri učitavanju fajla)
const dt = 0.002;        // korak vremena, godina
const KORACI = 10;       // koraka po jednoj slici

let faktor = 0.8;        // početna brzina u odnosu na brzinu kružne orbite
let x, y, vx, vy, t;
let trag, poslednjiProlaz, period, rMin, rMax, razmera;

function setup() {
  const platno = createCanvas(320, 360);
  platno.parent('lekcija-platno');
  pocetak();
}

function pocetak() {
  x = 1;                       // planeta kreće sa udaljenosti 1 AJ
  y = 0;
  vx = 0;
  vy = 2 * PI * faktor;        // brzina kružne orbite na 1 AJ je 2π AJ/god
  t = 0;
  trag = [];
  poslednjiProlaz = 0;
  period = null;
  rMin = 1;
  rMax = 1;
  const a = 1 / (2 - faktor * faktor);       // velika poluosa (iz zakona održanja energije)
  razmera = 130 / max(1, 2 * a - 1);         // da cela orbita stane na platno
}

function korak() {
  const r = sqrt(x * x + y * y);
  const ax = -GM * x / (r * r * r);          // gravitacija: ka Suncu, slabi sa 1/r²
  const ay = -GM * y / (r * r * r);
  vx = vx + ax * dt;                         // Ojler–Kromer
  vy = vy + ay * dt;
  const staroY = y;
  x = x + vx * dt;
  y = y + vy * dt;
  t = t + dt;
  rMin = min(rMin, sqrt(x * x + y * y));
  rMax = max(rMax, sqrt(x * x + y * y));
  // planeta prelazi pozitivni deo x ose (odozdo nagore): završen je jedan obilazak
  if (staroY < 0 && y >= 0 && x > 0) {
    const tProlaz = t - dt * y / (y - staroY);
    period = tProlaz - poslednjiProlaz;
    poslednjiProlaz = tProlaz;
  }
}

function draw() {
  background(11, 19, 36);
  for (let i = 0; i < KORACI; i++) {
    korak();
  }
  trag.push([x, y]);
  if (trag.length > 3000) {
    trag.shift();
  }

  // Sunce, putanja i planeta (y naviše)
  const sx = 175;
  const sy = 200;
  noStroke();
  fill(250, 204, 21);
  circle(sx, sy, 18);
  noFill();
  stroke(71, 85, 105);
  strokeWeight(1);
  beginShape();
  for (const tacka of trag) {
    vertex(sx + tacka[0] * razmera, sy - tacka[1] * razmera);
  }
  endShape();
  noStroke();
  fill(96, 165, 250);
  circle(sx + x * razmera, sy - y * razmera, 12);

  // brojevi
  const a = (rMin + rMax) / 2;
  fill(226, 232, 240);
  textSize(13);
  text('početna brzina = ' + faktor.toFixed(1) + ' · kružna (↑ ↓)', 10, 20);
  text('T izmereno = ' + (period === null ? '…' : period.toFixed(3) + ' god.'), 10, 40);
  text('a = (rmin + rmax) / 2 = ' + a.toFixed(3) + ' AJ', 10, 60);
  text('T = a^1,5 = ' + pow(a, 1.5).toFixed(3) + ' god.', 10, 80);
}

function keyPressed() {
  if (keyCode === UP_ARROW && faktor < 1.25) {
    faktor = faktor + 0.1;
    pocetak();
    return false;
  }
  if (keyCode === DOWN_ARROW && faktor > 0.55) {
    faktor = faktor - 0.1;
    pocetak();
    return false;
  }
}
