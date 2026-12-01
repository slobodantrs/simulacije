// Refraction of light – program from the lesson “Program a physics simulation” (simulacije.svetprogramiranja.com)
let n1 = 1.0;            // refractive index of the upper medium (where the light comes from)
let n2 = 1.33;           // refractive index of the lower medium
let mouseMovedOnce = false;  // until the mouse moves, the angle of incidence is 40°

function setup() {
  const canvas = createCanvas(320, 320);
  canvas.parent('lesson-canvas');
}

function mouseMoved() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY < height / 2) {
    mouseMovedOnce = true;
  }
}

function draw() {
  background(248, 250, 252);
  const ox = width / 2;              // the point where the ray hits the boundary
  const oy = height / 2;
  const R = 150;                     // length of a ray in the drawing, pixels

  // lower medium and the normal
  noStroke();
  fill(186, 230, 253);
  rect(0, oy, width, oy);
  stroke(148, 163, 184);
  strokeWeight(1);
  line(ox, 10, ox, height - 10);

  // angle of incidence α (from the normal): from the mouse position or 40°
  let alpha = radians(40);
  if (mouseMovedOnce) {
    alpha = atan2(ox - constrain(mouseX, 0, width), oy - constrain(mouseY, 0, oy - 1));
  }

  // incident ray: from above to the point (ox, oy)
  stroke(234, 179, 8);
  strokeWeight(3);
  line(ox - R * sin(alpha), oy - R * cos(alpha), ox, oy);

  // Snell's law: n1 · sin α = n2 · sin β
  const s = n1 * sin(alpha) / n2;
  let label;
  if (abs(s) <= 1) {
    const beta = asin(s);
    line(ox, oy, ox + R * sin(beta), oy + R * cos(beta));                // refracted ray
    stroke(234, 179, 8, 90);
    strokeWeight(1.5);
    line(ox, oy, ox + R * sin(alpha), oy - R * cos(alpha));              // weak reflected ray
    label = 'β = ' + degrees(beta).toFixed(1) + '°';
  } else {
    line(ox, oy, ox + R * sin(alpha), oy - R * cos(alpha));              // all the light is reflected
    label = 'total internal reflection';
  }

  noStroke();
  fill(11, 19, 36);
  textSize(13);
  text('n1 = ' + n1.toFixed(2) + ',  n2 = ' + n2.toFixed(2) + '   (1, 2, 3, Z)', 10, 20);
  text('α = ' + degrees(alpha).toFixed(1) + '°,  ' + label, 10, 40);
  if (n1 > n2) {
    text('critical angle = ' + degrees(asin(n2 / n1)).toFixed(1) + '°', 10, 60);
  }
}

function keyPressed() {
  if (key === '1') { n2 = 1.33; }                 // water
  if (key === '2') { n2 = 1.5; }                  // glass
  if (key === '3') { n2 = 2.42; }                 // diamond
  if (key === 'z' || key === 'Z') {               // swap the media
    const temp = n1;
    n1 = n2;
    n2 = temp;
  }
}
