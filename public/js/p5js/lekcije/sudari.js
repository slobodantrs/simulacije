// Sudari – program iz lekcije „Programiraj simulaciju“ (simulacije.svetprogramiranja.com)
const m1 = 2;            // masa kolica 1, kg
const m2 = 1;            // masa kolica 2, kg
const DUZINA = 0.6;      // dužina kolica, m
const RAZMERA = 30;      // koliko piksela je jedan metar
const dt = 1 / 60;       // korak vremena, s

let e = 1;               // koeficijent restitucije: 1 – elastičan, 0 – kolica se slepe
let x1, v1, x2, v2, p0, E0;

function setup() {
  const platno = createCanvas(320, 220);
  platno.parent('lekcija-platno');
  pocetak();
}

function pocetak() {
  x1 = 2;                // položaj središta kolica, m
  v1 = 3;                // brzina, m/s (pozitivna udesno)
  x2 = 6;
  v2 = 0;
  p0 = m1 * v1 + m2 * v2;                          // impuls pre sudara
  E0 = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;    // kinetička energija pre sudara
}

function draw() {
  background(248, 250, 252);

  x1 = x1 + v1 * dt;
  x2 = x2 + v2 * dt;

  // sudar: kolica se dodiruju i približavaju se
  if (x2 - x1 <= DUZINA && v1 > v2) {
    const p = m1 * v1 + m2 * v2;
    const u1 = (p - m2 * e * (v1 - v2)) / (m1 + m2);
    const u2 = (p + m1 * e * (v1 - v2)) / (m1 + m2);
    v1 = u1;
    v2 = u2;
  }

  // šina i kolica
  const sinaY = 150;
  stroke(51, 65, 85);
  strokeWeight(3);
  line(0, sinaY, width, sinaY);
  noStroke();
  fill(59, 130, 246);
  rect(x1 * RAZMERA - DUZINA * RAZMERA / 2, sinaY - 30, DUZINA * RAZMERA, 26, 4);
  fill(249, 115, 22);
  rect(x2 * RAZMERA - DUZINA * RAZMERA / 2, sinaY - 24, DUZINA * RAZMERA, 20, 4);

  // brojevi: impuls i energija sada i pre sudara
  const p = m1 * v1 + m2 * v2;
  const E = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  fill(11, 19, 36);
  textSize(13);
  text('e = ' + e + '   (tasteri 1, 5, 0)', 10, 20);
  text('v1 = ' + v1.toFixed(2) + ' m/s,  v2 = ' + v2.toFixed(2) + ' m/s', 10, 40);
  text('p = ' + p.toFixed(2) + ' kg·m/s  (pre: ' + p0.toFixed(2) + ')', 10, 60);
  text('Ek = ' + E.toFixed(2) + ' J  (pre: ' + E0.toFixed(2) + ')', 10, 80);
  text('klikni za ponovo', 10, height - 12);
}

function keyPressed() {
  if (key === '1') { e = 1; }
  if (key === '5') { e = 0.5; }
  if (key === '0') { e = 0; }
  pocetak();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    pocetak();
  }
}
