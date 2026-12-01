// Collisions – program from the lesson “Program a physics simulation” (simulacije.svetprogramiranja.com)
const m1 = 2;            // mass of cart 1, kg
const m2 = 1;            // mass of cart 2, kg
const LENGTH = 0.6;      // length of a cart, m
const SCALE = 30;        // how many pixels make one metre
const dt = 1 / 60;       // time step, s

let e = 1;               // coefficient of restitution: 1 – elastic, 0 – the carts stick together
let x1, v1, x2, v2, p0, E0;

function setup() {
  const canvas = createCanvas(320, 220);
  canvas.parent('lesson-canvas');
  start();
}

function start() {
  x1 = 2;                // position of the centre of the cart, m
  v1 = 3;                // velocity, m/s (positive to the right)
  x2 = 6;
  v2 = 0;
  p0 = m1 * v1 + m2 * v2;                          // momentum before the collision
  E0 = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;    // kinetic energy before the collision
}

function draw() {
  background(248, 250, 252);

  x1 = x1 + v1 * dt;
  x2 = x2 + v2 * dt;

  // collision: the carts touch and are moving towards each other
  if (x2 - x1 <= LENGTH && v1 > v2) {
    const p = m1 * v1 + m2 * v2;
    const u1 = (p - m2 * e * (v1 - v2)) / (m1 + m2);
    const u2 = (p + m1 * e * (v1 - v2)) / (m1 + m2);
    v1 = u1;
    v2 = u2;
  }

  // track and carts
  const trackY = 150;
  stroke(51, 65, 85);
  strokeWeight(3);
  line(0, trackY, width, trackY);
  noStroke();
  fill(59, 130, 246);
  rect(x1 * SCALE - LENGTH * SCALE / 2, trackY - 30, LENGTH * SCALE, 26, 4);
  fill(249, 115, 22);
  rect(x2 * SCALE - LENGTH * SCALE / 2, trackY - 24, LENGTH * SCALE, 20, 4);

  // numbers: momentum and energy now and before the collision
  const p = m1 * v1 + m2 * v2;
  const E = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
  fill(11, 19, 36);
  textSize(13);
  text('e = ' + e + '   (keys 1, 5, 0)', 10, 20);
  text('v1 = ' + v1.toFixed(2) + ' m/s,  v2 = ' + v2.toFixed(2) + ' m/s', 10, 40);
  text('p = ' + p.toFixed(2) + ' kg·m/s  (before: ' + p0.toFixed(2) + ')', 10, 60);
  text('Ek = ' + E.toFixed(2) + ' J  (before: ' + E0.toFixed(2) + ')', 10, 80);
  text('click to restart', 10, height - 12);
}

function keyPressed() {
  if (key === '1') { e = 1; }
  if (key === '5') { e = 0.5; }
  if (key === '0') { e = 0; }
  start();
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    start();
  }
}
