// 01.12.2026 – Prioritet 4.8: električna kola (p5.js, instance mode) – simulacije.svetprogramiranja.com
// Izvor napona U, otpornici R1 i R2: jedan otpornik, redna ili paralelna veza, prekidač.
//   redno:     Re = R1 + R2,  I1 = I2 = I = U / Re,  U1 = I · R1,  U2 = I · R2
//   paralelno: 1/Re = 1/R1 + 1/R2,  U1 = U2 = U,  I1 = U / R1,  I2 = U / R2,  I = I1 + I2
// Tačkice prikazuju tehnički smer struje (od + ka −), brzina je srazmerna jačini struje; otpornik svetli srazmerno snazi.
// Kontrole su u HTML-u strane (id: ek-…), tekst prema <html lang>.
(function () {
  'use strict';
  const EN = /^en/i.test(document.documentElement.lang || '');
  const T = EN
    ? { open: 'The switch is open – there is no current.', big: 'Large current – the resistors heat up!', dir: 'dots: direction of current (from + to −)',
        Re: 'equivalent resistance Re', P: 'power P = U · I' }
    : { open: 'Prekidač je otvoren – struje nema.', big: 'Velika struja – otpornici se greju!', dir: 'tačkice: smer struje (od + ka −)',
        Re: 'ekvivalentni otpor Re', P: 'snaga P = U · I' };
  const $ = id => document.getElementById(id);
  const fmt = (x, d) => { const s = x.toFixed(d); return EN ? s : s.replace('.', ','); };
  const amp = I => fmt(I, 3) + ' A' + (I > 0 && I < 1 ? ' (' + fmt(I * 1000, 0) + ' mA)' : '');

  function solve(mode, U, R1, R2, on) {
    if (!on) return { Re: mode === 'par' ? 1 / (1 / R1 + 1 / R2) : (mode === 'red' ? R1 + R2 : R1), I: 0, I1: 0, I2: 0, U1: 0, U2: 0 };
    if (mode === 'jed') { const I = U / R1; return { Re: R1, I, I1: I, I2: 0, U1: U, U2: 0 }; }
    if (mode === 'red') { const Re = R1 + R2, I = U / Re; return { Re, I, I1: I, I2: I, U1: I * R1, U2: I * R2 }; }
    const I1 = U / R1, I2 = U / R2; return { Re: 1 / (1 / R1 + 1 / R2), I: I1 + I2, I1, I2, U1: U, U2: U };
  }
  if (typeof module !== 'undefined') module.exports = { solve };    // za proveru u Node-u

  const sketch = p => {
    let mode = 'red', U = 9, R1 = 30, R2 = 60, on = true, t = 0, s = solve(mode, U, R1, R2, on);
    const W = () => Math.min(680, $('ek-platno').clientWidth || 680);
    const H = 396;

    function readControls() {
      mode = $('ek-mod').value; U = parseFloat($('ek-U').value); R1 = parseFloat($('ek-R1').value); R2 = parseFloat($('ek-R2').value); on = $('ek-prekidac').checked;
      $('ek-U-v').textContent = fmt(U, 1) + ' V'; $('ek-R1-v').textContent = fmt(R1, 0) + ' Ω'; $('ek-R2-v').textContent = fmt(R2, 0) + ' Ω';
      $('ek-g-R2').style.display = mode === 'jed' ? 'none' : '';
      s = solve(mode, U, R1, R2, on);
    }
    p.setup = () => {
      p.createCanvas(W(), H).parent('ek-platno');
      p.textFont('Inter');
      ['ek-mod', 'ek-U', 'ek-R1', 'ek-R2', 'ek-prekidac'].forEach(id => $(id).addEventListener('input', readControls));
      readControls();
    };
    p.windowResized = () => p.resizeCanvas(W(), H);

    // putanja kao niz tačaka; tačkice se kreću po njoj
    function pathLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += p.dist(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]); return L; }
    function pointAt(pts, d) {
      for (let i = 1; i < pts.length; i++) {
        const l = p.dist(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]);
        if (d <= l) { const k = d / l; return [pts[i - 1][0] + k * (pts[i][0] - pts[i - 1][0]), pts[i - 1][1] + k * (pts[i][1] - pts[i - 1][1])]; }
        d -= l;
      }
      return pts[pts.length - 1];
    }
    function wire(pts) { p.noFill(); p.stroke(51, 65, 85); p.strokeWeight(3); p.beginShape(); pts.forEach(q => p.vertex(q[0], q[1])); p.endShape(); }
    function dots(pts, I) {
      if (I <= 1e-9) return;
      const L = pathLen(pts), gap = 22, off = (t * Math.min(I, 3) * 60) % gap;
      p.noStroke(); p.fill(234, 179, 8);
      for (let d = off; d < L; d += gap) { const q = pointAt(pts, d); p.circle(q[0], q[1], 7); }
    }
    function resistor(x, y, R, Pw, lab, vert) {          // pravougaonik otpornika; sjaj srazmeran snazi
      const glow = Math.min(Pw / 5, 1);
      p.push(); p.translate(x, y); if (vert) p.rotate(p.HALF_PI);
      p.noStroke(); p.fill(255, 200 - 120 * glow, 60, 60 + 150 * glow); p.rect(-38, -16, 76, 32, 8);
      p.fill(255); p.stroke(51, 65, 85); p.strokeWeight(2); p.rect(-30, -10, 60, 20, 3);
      p.pop();
      p.noStroke(); p.fill(11, 19, 36); p.textSize(11);
      if (vert) { p.textAlign(p.RIGHT, p.CENTER); p.text(lab + ' = ' + fmt(R, 0) + ' Ω', x - 24, y); }   // natpis levo od uspravnog otpornika
      else { p.textAlign(p.CENTER, p.BOTTOM); p.text(lab + ' = ' + fmt(R, 0) + ' Ω', x, y - 18); }
    }

    p.draw = () => {
      t += Math.min(p.deltaTime / 1000, 0.05);
      const Wd = p.width, L = 40, R = Wd - 40, Tt = 70, B = 230, My = (Tt + B) / 2;
      p.background(248, 250, 252);
      // izvor (levo, + gore) i prekidač
      const bat = () => {
        p.noStroke(); p.fill(248, 250, 252); p.rect(L - 20, My - 14, 40, 28);
        p.stroke(11, 19, 36); p.strokeWeight(3); p.line(L - 16, My - 6, L + 16, My - 6); p.strokeWeight(6); p.line(L - 8, My + 6, L + 8, My + 6);
        p.noStroke(); p.fill(220, 38, 38); p.textSize(13); p.textAlign(p.RIGHT, p.CENTER); p.text('+', L - 20, My - 8);
        p.fill(37, 99, 235); p.text('−', L - 20, My + 8);
        // napon izvora je u prvom redu rezultata ispod kola (na uskom ekranu natpis pored izvora preklapa žice)
      };
      // prekidač je na donjoj žici (levo), da se na uskom ekranu ne preklapa sa otpornikom R₁
      const sx = L + 30;
      const sw = () => {
        p.noStroke(); p.fill(248, 250, 252); p.rect(sx - 2, B - 6, 34, 12);
        p.stroke(11, 19, 36); p.strokeWeight(3); p.fill(11, 19, 36); p.circle(sx, B, 6); p.circle(sx + 30, B, 6);
        if (on) p.line(sx, B, sx + 30, B); else p.line(sx, B, sx + 26, B - 16);
      };
      const loop = [[L, My - 6], [L, Tt], [R, Tt], [R, B], [L, B], [L, My + 6]];
      if (mode !== 'par') {
        wire(loop); dots(loop, s.I);
        if (mode === 'jed') resistor((L + R) / 2 + 20, Tt, R1, s.U1 * s.I1, 'R₁');
        else { resistor((L + R) / 2 - 40, Tt, R1, s.U1 * s.I1, 'R₁'); resistor(R, (Tt + B) / 2 + 10, R2, s.U2 * s.I2, 'R₂', true); }
      } else {
        const A = L + 60, Bx = R - 50, yb = Tt + 70;
        const main = [[L, My - 6], [L, Tt], [A, Tt]], back = [[Bx, Tt], [R, Tt], [R, B], [L, B], [L, My + 6]];
        const br1 = [[A, Tt], [Bx, Tt]], br2 = [[A, Tt], [A, yb], [Bx, yb], [Bx, Tt]];
        [main, back, br1, br2].forEach(wire);
        dots(main, s.I); dots(back, s.I); dots(br1, s.I1); dots(br2, s.I2);
        p.noStroke(); p.fill(11, 19, 36); p.circle(A, Tt, 9); p.circle(Bx, Tt, 9);
        resistor((A + Bx) / 2, Tt, R1, s.U1 * s.I1, 'R₁'); resistor((A + Bx) / 2, yb, R2, s.U2 * s.I2, 'R₂');
      }
      bat(); sw();
      // ampermetar (u glavnoj grani, dole) i rezultati
      const ax = (L + R) / 2;
      p.stroke(51, 65, 85); p.strokeWeight(2); p.fill(255); p.circle(ax, B, 30);
      p.noStroke(); p.fill(11, 19, 36); p.textSize(13); p.textAlign(p.CENTER, p.CENTER); p.text('A', ax, B);
      p.textSize(11); p.textAlign(p.CENTER, p.TOP); p.text(amp(s.I), ax, B + 18);
      const small = Wd < 460, lines = [];
      if (!on) lines.push(T.open);
      lines.push('U = ' + fmt(U, 1) + ' V');
      lines.push(T.Re + ' = ' + fmt(s.Re, 2) + ' Ω' + (mode === 'par' ? '   (1/Re = 1/R₁ + 1/R₂)' : mode === 'red' ? '   (Re = R₁ + R₂)' : ''));
      lines.push('I = U / Re = ' + amp(s.I));
      if (mode !== 'jed') {
        lines.push('R₁: U₁ = ' + fmt(s.U1, 2) + ' V,  I₁ = ' + amp(s.I1));
        lines.push('R₂: U₂ = ' + fmt(s.U2, 2) + ' V,  I₂ = ' + amp(s.I2));
      }
      lines.push(T.P + ' = ' + fmt(U * s.I, 2) + ' W');
      p.fill(11, 19, 36); p.textSize(small ? 11 : 12); p.textAlign(p.LEFT, p.TOP);
      lines.forEach((q, i) => p.text(q, 10, 272 + i * 16));
      p.fill(100, 116, 139); p.textSize(10); p.textAlign(p.LEFT, p.TOP); p.text(T.dir, 10, 8);
      if (s.I > 2) { p.fill(220, 38, 38); p.textSize(12); p.textAlign(p.RIGHT, p.TOP); p.text(T.big, Wd - 10, 8); }
    };
  };
  if (typeof window !== 'undefined' && window.p5 && document.getElementById('ek-platno')) new p5(sketch);
})();
