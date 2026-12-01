// Simple pendulum – program from the lesson “Program a physics simulation” (simulacije.svetprogramiranja.com)
const g = 9.81;          // acceleration due to gravity, m/s²
const L = 1;             // length of the string, m
const SCALE = 130;       // how many pixels make one metre
const dt = 1 / 60;       // time step, s

let angle0 = 20;         // initial angle, in degrees
let theta, omega, t;     // angle (rad), angular velocity (rad/s), time (s)
let lastCrossing, period;

function setup() {
  const canvas = createCanvas(320, 330);
  canvas.parent('lesson-canvas');
  start();
}

function start() {
  theta = radians(angle0);
  omega = 0;
  t = 0;
  lastCrossing = null;
  period = null;
}

function draw() {
  background(248, 250, 252);

  // Euler–Cromer: angular acceleration → new angular velocity → new angle
  const alpha = -g / L * sin(theta);
  const oldAngle = theta;
  omega = omega + alpha * dt;
  theta = theta + omega * dt;
  t = t + dt;

  // crossing the equilibrium position to the right: one period has passed since the previous such crossing
  if (oldAngle < 0 && theta >= 0) {
    const tCross = t - dt * theta / (theta - oldAngle);
    if (lastCrossing !== null) {
      period = tCross - lastCrossing;
    }
    lastCrossing = tCross;
  }

  // drawing: the pivot is in the middle of the canvas
  const x0 = width / 2;
  const y0 = 170;
  const x = x0 + L * SCALE * sin(theta);
  const y = y0 + L * SCALE * cos(theta);
  stroke(51, 65, 85);
  strokeWeight(2);
  line(x0, y0, x, y);
  noStroke();
  fill(51, 65, 85);
  circle(x0, y0, 8);
  fill(249, 115, 22);
  circle(x, y, 26);

  // numbers
  const tFormula = 2 * PI * sqrt(L / g);
  fill(11, 19, 36);
  textSize(14);
  text('initial angle = ' + angle0 + '° (arrows ↑ ↓)', 10, 22);
  text('T from formula = ' + tFormula.toFixed(3) + ' s', 10, 42);
  text('T measured = ' + (period === null ? '…' : period.toFixed(3) + ' s'), 10, 62);
}

function keyPressed() {
  if (keyCode === UP_ARROW && angle0 < 170) {
    angle0 = angle0 + 10;
    start();
    return false;
  }
  if (keyCode === DOWN_ARROW && angle0 > 10) {
    angle0 = angle0 - 10;
    start();
    return false;
  }
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    start();
  }
}
