// Projectile motion – program from the lesson “Program a physics simulation” (simulacije.svetprogramiranja.com)
const g = 9.81;          // acceleration due to gravity, m/s²
const v0 = 20;           // initial speed, m/s
const SCALE = 7;         // how many pixels make one metre
const dt = 1 / 60;       // time step, s

let angle = 45;          // launch angle, in degrees
let x, y, vx, vy, t, flying;
let trail = [];          // points of the path

function setup() {
  const canvas = createCanvas(320, 300);
  canvas.parent('lesson-canvas');
  start();
}

function start() {
  const a = radians(angle);
  x = 0;
  y = 0;
  vx = v0 * cos(a);      // horizontal component of velocity
  vy = v0 * sin(a);      // vertical component (positive upwards)
  t = 0;
  flying = true;
  trail = [];
}

function draw() {
  background(248, 250, 252);

  if (flying) {
    vy = vy - g * dt;    // only the vertical velocity changes
    x = x + vx * dt;
    y = y + vy * dt;
    t = t + dt;
    if (y <= 0) {        // the body has hit the ground
      y = 0;
      flying = false;
    }
    trail.push([x, y]);
  }

  // ground
  const groundY = height - 30;
  const x0 = 15;
  stroke(51, 65, 85);
  strokeWeight(3);
  line(0, groundY, width, groundY);

  // path: metres → pixels
  noFill();
  stroke(59, 130, 246);
  strokeWeight(2);
  beginShape();
  for (const point of trail) {
    vertex(x0 + point[0] * SCALE, groundY - point[1] * SCALE);
  }
  endShape();

  // body
  noStroke();
  fill(249, 115, 22);
  circle(x0 + x * SCALE, groundY - y * SCALE, 14);

  // numbers
  fill(11, 19, 36);
  textSize(14);
  text('angle = ' + angle + '° (arrows ↑ ↓)', 10, 22);
  text('t = ' + t.toFixed(2) + ' s, x = ' + x.toFixed(1) + ' m', 10, 42);
  if (!flying) {
    const R = v0 * v0 * sin(radians(2 * angle)) / g;
    text('range: ' + x.toFixed(1) + ' m', 10, 62);
    text('formula: ' + R.toFixed(1) + ' m', 10, 82);
  }
}

function keyPressed() {
  if (keyCode === UP_ARROW && angle < 85) {
    angle = angle + 5;
    start();
    return false;        // the arrow key does not scroll the page
  }
  if (keyCode === DOWN_ARROW && angle > 5) {
    angle = angle - 5;
    start();
    return false;
  }
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    start();
  }
}
