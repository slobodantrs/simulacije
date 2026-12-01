// Talasi – program iz lekcije „Programiraj simulaciju“ (simulacije.svetprogramiranja.com)
const A = 40;            // amplituda, piksela
let lambda = 160;        // talasna dužina, piksela
let f = 0.5;             // frekvencija, Hz
let stojeci = false;     // da li dodajemo i talas koji ide u suprotnom smeru
let t = 0;               // vreme, s

function setup() {
  const platno = createCanvas(320, 260);
  platno.parent('lekcija-platno');
}

function draw() {
  background(248, 250, 252);
  t = t + deltaTime / 1000;          // stvarno proteklo vreme od prethodne slike, s

  const k = TWO_PI / lambda;         // talasni broj
  const w = TWO_PI * f;              // kružna frekvencija
  const y0 = 140;                    // ravnotežni položaj čestica

  stroke(203, 213, 225);
  strokeWeight(1);
  line(0, y0, width, y0);

  // čestice na svakih 10 piksela: svaka se pomera samo gore-dole
  noStroke();
  for (let x = 0; x <= width; x += 10) {
    let y = A * sin(k * x - w * t);              // talas koji ide udesno
    if (stojeci) {
      y = y + A * sin(k * x + w * t);            // i talas koji ide ulevo
    }
    if (x === 80) {
      fill(220, 38, 38);                         // jedna čestica je crvena
    } else {
      fill(59, 130, 246);
    }
    circle(x, y0 - y, x === 80 ? 12 : 8);
  }

  // brojevi
  fill(11, 19, 36);
  textSize(13);
  text('λ = ' + lambda + ' px (← →),  f = ' + f.toFixed(1) + ' Hz (↑ ↓)', 10, 20);
  text('v = λ · f = ' + (lambda * f).toFixed(0) + ' px/s', 10, 40);
  text('S – stojeći talas: ' + (stojeci ? 'uključen' : 'isključen'), 10, 60);
}

function keyPressed() {
  if (key === 's' || key === 'S') { stojeci = !stojeci; }
  if (keyCode === UP_ARROW && f < 1.95) { f = f + 0.1; }
  if (keyCode === DOWN_ARROW && f > 0.15) { f = f - 0.1; }
  if (keyCode === RIGHT_ARROW && lambda < 320) { lambda = lambda + 20; }
  if (keyCode === LEFT_ARROW && lambda > 40) { lambda = lambda - 20; }
  if ([UP_ARROW, DOWN_ARROW, LEFT_ARROW, RIGHT_ARROW].includes(keyCode)) {
    return false;        // strelice ne pomeraju stranu (ostali tasteri rade normalno)
  }
}
