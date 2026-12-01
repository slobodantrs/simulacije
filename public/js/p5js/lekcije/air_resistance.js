// Projectile with air resistance – program from the lesson “Program a physics simulation” (simulacije.svetprogramiranja.com)
const g = 9.81;          // acceleration due to gravity, m/s²
const v0 = 30;           // initial speed, m/s
const angle = 45;        // launch angle, in degrees
const SCALE = 3.2;       // how many pixels make one metre
const dt = 1 / 60;       // time step, s

// tennis ball
const m = 0.057;         // mass, kg
const d = 0.067;         // diameter, m
const C = 0.5;           // drag coefficient
const RHO = 1.2;         // air density, kg/m³
const K = 0.5 * RHO * C * Math.PI * d * d / 4;  // drag force = K · v² (Math.PI: p5's PI does not exist yet when the file loads)

let ideal, withDrag;     // two bodies: without and with air resistance

function setup() {
  const canvas = createCanvas(320, 220);
  canvas.parent('lesson-canvas');
  start();
}

function newBody(k) {
  const a = radians(angle);
  return { x: 0, y: 0, vx: v0 * cos(a), vy: v0 * sin(a), k: k, flying: true, trail: [] };
}

function start() {
  ideal = newBody(0);
  withDrag = newBody(K);
}

function step(body) {
  if (!body.flying) {
    return;
  }
  const v = sqrt(body.vx * body.vx + body.vy * body.vy);
  const ax = -body.k / m * v * body.vx;        // drag slows the horizontal motion
  const ay = -g - body.k / m * v * body.vy;    // and the vertical motion
  body.vx = body.vx + ax * dt;
  body.vy = body.vy + ay * dt;
  body.x = body.x + body.vx * dt;
  body.y = body.y + body.vy * dt;
  if (body.y <= 0) {
    body.y = 0;
    body.flying = false;
  }
  body.trail.push([body.x, body.y]);
}

function drawBody(body, colour) {
  const groundY = height - 25;
  const x0 = 12;
  noFill();
  stroke(colour);
  strokeWeight(2);
  beginShape();
  for (const point of body.trail) {
    vertex(x0 + point[0] * SCALE, groundY - point[1] * SCALE);
  }
  endShape();
  noStroke();
  fill(colour);
  circle(x0 + body.x * SCALE, groundY - body.y * SCALE, 12);
}

function draw() {
  background(248, 250, 252);
  step(ideal);
  step(withDrag);

  stroke(51, 65, 85);
  strokeWeight(3);
  line(0, height - 25, width, height - 25);

  drawBody(ideal, color(148, 163, 184));
  drawBody(withDrag, color(234, 88, 12));

  noStroke();
  fill(11, 19, 36);
  textSize(14);
  text('without drag: x = ' + ideal.x.toFixed(1) + ' m', 10, 22);
  text('with drag: x = ' + withDrag.x.toFixed(1) + ' m', 10, 42);
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    start();
  }
}
