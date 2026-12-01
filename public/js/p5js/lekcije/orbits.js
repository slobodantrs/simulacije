// Kepler orbits – program from the lesson “Program a physics simulation” (simulacije.svetprogramiranja.com)
const GM = 4 * Math.PI * Math.PI;  // the Sun: GM in AU³/year² (Math.PI: p5's PI does not exist yet when the file loads)
const dt = 0.002;        // time step, years
const STEPS = 10;        // steps per frame

let factor = 0.8;        // initial speed compared with the speed of a circular orbit
let x, y, vx, vy, t;
let trail, lastCrossing, period, rMin, rMax, pixelsPerAU;

function setup() {
  const canvas = createCanvas(320, 360);
  canvas.parent('lesson-canvas');
  start();
}

function start() {
  x = 1;                       // the planet starts 1 AU from the Sun
  y = 0;
  vx = 0;
  vy = 2 * PI * factor;        // the speed of a circular orbit at 1 AU is 2π AU/year
  t = 0;
  trail = [];
  lastCrossing = 0;
  period = null;
  rMin = 1;
  rMax = 1;
  const a = 1 / (2 - factor * factor);       // semi-major axis (from conservation of energy)
  pixelsPerAU = 130 / max(1, 2 * a - 1);           // so that the whole orbit fits on the canvas
}

function step() {
  const r = sqrt(x * x + y * y);
  const ax = -GM * x / (r * r * r);          // gravity: towards the Sun, weakens as 1/r²
  const ay = -GM * y / (r * r * r);
  vx = vx + ax * dt;                         // Euler–Cromer
  vy = vy + ay * dt;
  const oldY = y;
  x = x + vx * dt;
  y = y + vy * dt;
  t = t + dt;
  rMin = min(rMin, sqrt(x * x + y * y));
  rMax = max(rMax, sqrt(x * x + y * y));
  // the planet crosses the positive x axis (upwards): one orbit is complete
  if (oldY < 0 && y >= 0 && x > 0) {
    const tCross = t - dt * y / (y - oldY);
    period = tCross - lastCrossing;
    lastCrossing = tCross;
  }
}

function draw() {
  background(11, 19, 36);
  for (let i = 0; i < STEPS; i++) {
    step();
  }
  trail.push([x, y]);
  if (trail.length > 3000) {
    trail.shift();
  }

  // the Sun, the path and the planet (y upwards)
  const sx = 175;
  const sy = 200;
  noStroke();
  fill(250, 204, 21);
  circle(sx, sy, 18);
  noFill();
  stroke(71, 85, 105);
  strokeWeight(1);
  beginShape();
  for (const point of trail) {
    vertex(sx + point[0] * pixelsPerAU, sy - point[1] * pixelsPerAU);
  }
  endShape();
  noStroke();
  fill(96, 165, 250);
  circle(sx + x * pixelsPerAU, sy - y * pixelsPerAU, 12);

  // numbers
  const a = (rMin + rMax) / 2;
  fill(226, 232, 240);
  textSize(13);
  text('initial speed = ' + factor.toFixed(1) + ' · circular (↑ ↓)', 10, 20);
  text('T measured = ' + (period === null ? '…' : period.toFixed(3) + ' years'), 10, 40);
  text('a = (rmin + rmax) / 2 = ' + a.toFixed(3) + ' AU', 10, 60);
  text('T = a^1.5 = ' + pow(a, 1.5).toFixed(3) + ' years', 10, 80);
}

function keyPressed() {
  if (keyCode === UP_ARROW && factor < 1.25) {
    factor = factor + 0.1;
    start();
    return false;
  }
  if (keyCode === DOWN_ARROW && factor > 0.55) {
    factor = factor - 0.1;
    start();
    return false;
  }
}
