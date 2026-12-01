// Mass and spring – program from the lesson “Program a physics simulation” (simulacije.svetprogramiranja.com)
const m = 0.5;           // mass, kg
const k = 8;             // spring constant, N/m
const A = 0.08;          // initial stretch, m
const SCALE = 400;       // how many pixels make one metre
const dt = 1 / 60;       // time step, s

let euler, cromer;       // two masses: plain Euler and Euler–Cromer
let t;

function setup() {
  const canvas = createCanvas(320, 380);
  canvas.parent('lesson-canvas');
  start();
}

function start() {
  euler = { x: A, v: 0 };      // x – stretch from the equilibrium position (downwards), m
  cromer = { x: A, v: 0 };
  t = 0;
}

function energy(mass) {
  return 0.5 * k * mass.x * mass.x + 0.5 * m * mass.v * mass.v;   // J
}

function draw() {
  background(248, 250, 252);

  // plain Euler: new position from the OLD velocity
  const a1 = -k / m * euler.x;
  euler.x = euler.x + euler.v * dt;
  euler.v = euler.v + a1 * dt;

  // Euler–Cromer: first the new velocity, then the new position from the NEW velocity
  const a2 = -k / m * cromer.x;
  cromer.v = cromer.v + a2 * dt;
  cromer.x = cromer.x + cromer.v * dt;

  t = t + dt;

  // ceiling
  stroke(51, 65, 85);
  strokeWeight(4);
  line(20, 40, width - 20, 40);

  drawSpring(85, euler, 'plain Euler');
  drawSpring(235, cromer, 'Euler–Cromer');

  noStroke();
  fill(11, 19, 36);
  textSize(13);
  textAlign(LEFT);
  text('t = ' + t.toFixed(1) + ' s   (click to restart)', 10, height - 8);
}

function drawSpring(xc, mass, label) {
  const top = 40;
  const equilibrium = 190;
  const y = constrain(equilibrium + mass.x * SCALE, top + 40, height - 70);

  // spring: a zigzag line from the ceiling to the mass
  noFill();
  stroke(100, 116, 139);
  strokeWeight(2);
  beginShape();
  vertex(xc, top);
  for (let i = 1; i < 12; i++) {
    vertex(xc + (i % 2 === 0 ? -12 : 12), top + (y - 20 - top) * i / 12);
  }
  vertex(xc, y - 20);
  endShape();

  // mass
  noStroke();
  fill(249, 115, 22);
  rect(xc - 20, y - 20, 40, 40, 4);

  // labels
  fill(11, 19, 36);
  textSize(13);
  textAlign(CENTER);
  text(label, xc, 22);
  text('x = ' + (mass.x * 100).toFixed(1) + ' cm', xc, height - 46);
  text('E = ' + (energy(mass) * 1000).toFixed(1) + ' mJ', xc, height - 28);
}

function mousePressed() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    start();
  }
}
