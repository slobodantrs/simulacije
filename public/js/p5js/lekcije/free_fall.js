// Free fall – program from the lesson “Program a physics simulation” (simulacije.svetprogramiranja.com)
const g = 9.81;          // acceleration due to gravity, m/s²
const H = 20;            // initial height, m
const SCALE = 15;        // how many pixels make one metre
const dt = 1 / 60;       // time step, s (60 frames per second)

let y, v, t, falling;

function setup() {
  const canvas = createCanvas(320, 380);
  canvas.parent('lesson-canvas');
  start();
}

function start() {
  y = H;        // height above the ground, m
  v = 0;        // speed, m/s (positive downwards)
  t = 0;        // time, s
  falling = true;
}

function draw() {
  background(248, 250, 252);

  if (falling) {
    v = v + g * dt;   // new speed
    y = y - v * dt;   // new height
    t = t + dt;
    if (y <= 0) {     // the body has hit the ground
      y = 0;
      falling = false;
    }
  }

  // ground
  const groundY = height - 30;
  stroke(51, 65, 85);
  strokeWeight(3);
  line(0, groundY, width, groundY);

  // body: height in metres → pixels
  noStroke();
  fill(249, 115, 22);
  circle(width / 2, groundY - y * SCALE - 12, 24);

  // numbers
  fill(11, 19, 36);
  textSize(14);
  text('t = ' + t.toFixed(2) + ' s', 10, 22);
  text('h = ' + y.toFixed(2) + ' m', 10, 42);
  text('v = ' + v.toFixed(2) + ' m/s', 10, 62);
  if (!falling) {
    const tFormula = Math.sqrt(2 * H / g);
    text('formula: t = ' + tFormula.toFixed(2) + ' s', 10, 82);
    text('click to drop again', 10, 102);
  }
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    start();
  }
}
