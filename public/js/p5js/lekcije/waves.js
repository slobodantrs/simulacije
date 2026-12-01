// Waves – program from the lesson “Program a physics simulation” (simulacije.svetprogramiranja.com)
const A = 40;            // amplitude, pixels
let lambda = 160;        // wavelength, pixels
let f = 0.5;             // frequency, Hz
let standing = false;    // whether we also add a wave travelling the other way
let t = 0;               // time, s

function setup() {
  const canvas = createCanvas(320, 260);
  canvas.parent('lesson-canvas');
}

function draw() {
  background(248, 250, 252);
  t = t + deltaTime / 1000;          // real time since the previous frame, s

  const k = TWO_PI / lambda;         // wave number
  const w = TWO_PI * f;              // angular frequency
  const y0 = 140;                    // equilibrium position of the particles

  stroke(203, 213, 225);
  strokeWeight(1);
  line(0, y0, width, y0);

  // particles every 10 pixels: each one only moves up and down
  noStroke();
  for (let x = 0; x <= width; x += 10) {
    let y = A * sin(k * x - w * t);              // a wave travelling to the right
    if (standing) {
      y = y + A * sin(k * x + w * t);            // and a wave travelling to the left
    }
    if (x === 80) {
      fill(220, 38, 38);                         // one particle is red
    } else {
      fill(59, 130, 246);
    }
    circle(x, y0 - y, x === 80 ? 12 : 8);
  }

  // numbers
  fill(11, 19, 36);
  textSize(13);
  text('λ = ' + lambda + ' px (← →),  f = ' + f.toFixed(1) + ' Hz (↑ ↓)', 10, 20);
  text('v = λ · f = ' + (lambda * f).toFixed(0) + ' px/s', 10, 40);
  text('S – standing wave: ' + (standing ? 'on' : 'off'), 10, 60);
}

function keyPressed() {
  if (key === 's' || key === 'S') { standing = !standing; }
  if (keyCode === UP_ARROW && f < 1.95) { f = f + 0.1; }
  if (keyCode === DOWN_ARROW && f > 0.15) { f = f - 0.1; }
  if (keyCode === RIGHT_ARROW && lambda < 320) { lambda = lambda + 20; }
  if (keyCode === LEFT_ARROW && lambda > 40) { lambda = lambda - 20; }
  if ([UP_ARROW, DOWN_ARROW, LEFT_ARROW, RIGHT_ARROW].includes(keyCode)) {
    return false;        // the arrow keys do not scroll the page (other keys work as usual)
  }
}
