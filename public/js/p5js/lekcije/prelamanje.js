// Prelamanje svetlosti – program iz lekcije „Programiraj simulaciju“ (simulacije.svetprogramiranja.com)
let n1 = 1.0;            // indeks prelamanja gornje sredine (odakle svetlost dolazi)
let n2 = 1.33;           // indeks prelamanja donje sredine
let misPomeren = false;  // dok se miš ne pomeri, upadni ugao je 40°

function setup() {
  const platno = createCanvas(320, 320);
  platno.parent('lekcija-platno');
}

function mouseMoved() {
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY < height / 2) {
    misPomeren = true;
  }
}

function draw() {
  background(248, 250, 252);
  const ox = width / 2;              // tačka u kojoj zrak pada na granicu
  const oy = height / 2;
  const R = 150;                     // dužina zraka na crtežu, piksela

  // donja sredina i normala
  noStroke();
  fill(186, 230, 253);
  rect(0, oy, width, oy);
  stroke(148, 163, 184);
  strokeWeight(1);
  line(ox, 10, ox, height - 10);

  // upadni ugao α (od normale): iz položaja miša ili 40°
  let alfa = radians(40);
  if (misPomeren) {
    alfa = atan2(ox - constrain(mouseX, 0, width), oy - constrain(mouseY, 0, oy - 1));
  }

  // upadni zrak: od gore ka tački (ox, oy)
  stroke(234, 179, 8);
  strokeWeight(3);
  line(ox - R * sin(alfa), oy - R * cos(alfa), ox, oy);

  // Snelijusov zakon: n1 · sin α = n2 · sin β
  const s = n1 * sin(alfa) / n2;
  let tekst;
  if (abs(s) <= 1) {
    const beta = asin(s);
    line(ox, oy, ox + R * sin(beta), oy + R * cos(beta));                // prelomljeni zrak
    stroke(234, 179, 8, 90);
    strokeWeight(1.5);
    line(ox, oy, ox + R * sin(alfa), oy - R * cos(alfa));                // slab odbijeni zrak
    tekst = 'β = ' + degrees(beta).toFixed(1) + '°';
  } else {
    line(ox, oy, ox + R * sin(alfa), oy - R * cos(alfa));                // sva svetlost se odbija
    tekst = 'totalna refleksija';
  }

  noStroke();
  fill(11, 19, 36);
  textSize(13);
  text('n1 = ' + n1.toFixed(2) + ',  n2 = ' + n2.toFixed(2) + '   (1, 2, 3, Z)', 10, 20);
  text('α = ' + degrees(alfa).toFixed(1) + '°,  ' + tekst, 10, 40);
  if (n1 > n2) {
    text('granični ugao = ' + degrees(asin(n2 / n1)).toFixed(1) + '°', 10, 60);
  }
}

function keyPressed() {
  if (key === '1') { n2 = 1.33; }                 // voda
  if (key === '2') { n2 = 1.5; }                  // staklo
  if (key === '3') { n2 = 2.42; }                 // dijamant
  if (key === 'z' || key === 'Z') {               // zameni sredine
    const pom = n1;
    n1 = n2;
    n2 = pom;
  }
}
