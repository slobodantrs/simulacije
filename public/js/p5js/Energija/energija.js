// 28.11.2026 – Prioritet 4.4: zakon održanja energije (p5.js, instance mode) – simulacije.svetprogramiranja.com
// Kuglica (skejter) se kreće po šini y = f(x), x od 0 do 10 m. Jednačina kretanja tačke po krivoj (bez odvajanja od šine):
//   x'' = −f'(x) · (g + f''(x) · x'²) / (1 + f'(x)²) − c · x'      (c > 0 samo kada je uključeno trenje)
// rešava se metodom Runge–Kuta 4. reda. Energija: Ep = m·g·y, Ek = m·v²/2, toplota Q = E0 − Ep − Ek.
// Kontrole su u HTML-u strane (id: ez-…), tekst prema <html lang>.
(function () {
  'use strict';
  const EN = /^en/i.test(document.documentElement.lang || '');
  const T = EN
    ? { start: 'Start', pause: 'Pause', h: 'height h', v: 'speed v', Ep: 'Ep (potential)', Ek: 'Ek (kinetic)', Q: 'Q (heat)', E: 'total E',
        drag: 'Drag the ball to choose where it starts', lim: 'starting height' }
    : { start: 'Pokreni', pause: 'Pauza', h: 'visina h', v: 'brzina v', Ep: 'Ep (potencijalna)', Ek: 'Ek (kinetička)', Q: 'Q (toplota)', E: 'ukupna E',
        drag: 'Povuci kuglicu da izabereš odakle kreće', lim: 'početna visina' };
  const $ = id => document.getElementById(id);
  const fmt = (x, d) => { const s = x.toFixed(d); return EN ? s : s.replace('.', ','); };
  const LEN = 10, HMAX = 5, C_FR = 0.15;
  // staze: kontrolne tačke (x, y) spojene kosinusnom interpolacijom (glatko, f' = 0 u tačkama)
  const TRACKS = {
    roler: [[0, 4.5], [2.5, 0], [5, 3], [7.5, 0.5], [10, 5]],
    u: [[0, 5], [5, 0], [10, 5]],
    rampa: [[0, 5], [5, 0], [10, 0]]
  };
  let pts = TRACKS.roler;
  function seg(x) { let i = 0; while (i < pts.length - 2 && x > pts[i + 1][0]) i++; return i; }
  function f(x) { const i = seg(x), [x0, y0] = pts[i], [x1, y1] = pts[i + 1], u = (x - x0) / (x1 - x0); return y0 + (y1 - y0) * (1 - Math.cos(Math.PI * u)) / 2; }
  function f1(x) { const i = seg(x), [x0, y0] = pts[i], [x1, y1] = pts[i + 1], L = x1 - x0, u = (x - x0) / L; return (y1 - y0) * Math.PI * Math.sin(Math.PI * u) / (2 * L); }
  function f2(x) { const i = seg(x), [x0, y0] = pts[i], [x1, y1] = pts[i + 1], L = x1 - x0, u = (x - x0) / L; return (y1 - y0) * Math.PI * Math.PI * Math.cos(Math.PI * u) / (2 * L * L); }

  const sketch = p => {
    let m = 50, g = 9.81, fr = false, x0 = 0.2, x = 0.2, vx = 0, running = false, dragging = false, E0 = 0;
    const W = () => Math.min(680, $('ez-platno').clientWidth || 680);
    const H = 400, TOP = 50, TH = 190;                      // šina: y od TOP do TOP + TH
    const SX = () => (p.width - 40) / LEN, X = xx => 20 + xx * SX(), Y = yy => TOP + TH - yy / HMAX * TH;

    function acc(xx, v) { const d1 = f1(xx); return -d1 * (g + f2(xx) * v * v) / (1 + d1 * d1) - (fr ? C_FR * v : 0); }
    function step(dt) {
      const k1x = vx, k1v = acc(x, vx);
      const k2x = vx + dt / 2 * k1v, k2v = acc(x + dt / 2 * k1x, vx + dt / 2 * k1v);
      const k3x = vx + dt / 2 * k2v, k3v = acc(x + dt / 2 * k2x, vx + dt / 2 * k2v);
      const k4x = vx + dt * k3v, k4v = acc(x + dt * k3x, vx + dt * k3v);
      x += dt / 6 * (k1x + 2 * k2x + 2 * k3x + k4x); vx += dt / 6 * (k1v + 2 * k2v + 2 * k3v + k4v);
      if (x < 0) { x = -x; vx = -vx; } if (x > LEN) { x = 2 * LEN - x; vx = -vx; }   // elastični zid na krajevima
    }
    const speed = () => Math.abs(vx) * Math.sqrt(1 + f1(x) * f1(x));
    function readControls() {
      pts = TRACKS[$('ez-staza').value] || TRACKS.roler;
      m = parseFloat($('ez-masa').value); g = parseFloat($('ez-g').value); fr = $('ez-trenje').checked;
      x0 = parseFloat($('ez-x0').value);
      $('ez-masa-v').textContent = fmt(m, 0) + ' kg';
      $('ez-x0-v').textContent = fmt(x0, 1) + ' m (h = ' + fmt(f(x0), 2) + ' m)';
    }
    function reset() { readControls(); x = x0; vx = 0; E0 = m * g * f(x0); setRun(false); }
    function setRun(r) { running = r; $('ez-start').textContent = r ? T.pause : T.start; }

    p.setup = () => {
      p.createCanvas(W(), H).parent('ez-platno');
      p.textFont('Inter');   // 29.11.2026 – p5 listu fontova stavlja u navodnike kao jedno ime (bio je serifni font); Inter se učitava na svim stranama
      ['ez-staza', 'ez-masa', 'ez-g', 'ez-x0'].forEach(id => $(id).addEventListener('input', reset));
      $('ez-trenje').addEventListener('input', () => { fr = $('ez-trenje').checked; });
      $('ez-start').addEventListener('click', () => setRun(!running));
      $('ez-reset').addEventListener('click', reset);
      reset();
    };
    p.windowResized = () => p.resizeCanvas(W(), H);

    p.draw = () => {
      if (running && !dragging) {
        const n = 20, dt = Math.min(p.deltaTime / 1000, 0.05) / n;
        for (let i = 0; i < n; i++) step(dt);
      }
      const Wd = p.width;
      p.background(248, 250, 252);
      // mreža visina
      p.stroke(226, 232, 240); p.strokeWeight(1); p.noFill();
      p.textSize(10); p.textAlign(p.LEFT, p.CENTER);
      for (let hh = 0; hh <= HMAX; hh++) { p.stroke(226, 232, 240); p.line(20, Y(hh), Wd - 20, Y(hh)); p.noStroke(); p.fill(148, 163, 184); p.text(hh + ' m', Wd - 18, Y(hh)); }
      // šina
      p.noFill(); p.stroke(51, 65, 85); p.strokeWeight(4); p.beginShape();
      for (let xx = 0; xx <= LEN + 1e-9; xx += 0.05) p.vertex(X(xx), Y(f(xx)));
      p.endShape();
      // početna visina (bez trenja kuglica ne može više od nje)
      const h0 = E0 / (m * g);
      p.stroke(249, 115, 22); p.strokeWeight(1); p.drawingContext.setLineDash([5, 5]); p.line(20, Y(h0), Wd - 20, Y(h0)); p.drawingContext.setLineDash([]);
      p.noStroke(); p.fill(249, 115, 22); p.textAlign(p.LEFT, p.BOTTOM); p.text(T.lim, 24, Y(h0) - 2);
      // kuglica (malo iznad šine)
      const d1 = f1(x) * TH / HMAX / SX(), nl = Math.hypot(1, d1), bx = X(x) + 11 * d1 / nl, by = Y(f(x)) - 11 / nl;
      p.fill(59, 130, 246); p.stroke(255); p.strokeWeight(2); p.circle(bx, by, 22);
      // brojevi
      const y = f(x), v = speed(), Ep = m * g * y, Ek = 0.5 * m * v * v, Q = Math.max(0, E0 - Ep - Ek);
      p.noStroke(); p.fill(11, 19, 36); p.textSize(Wd < 420 ? 11 : 13); p.textAlign(p.LEFT, p.TOP);
      p.text(T.h + ' = ' + fmt(y, 2) + ' m    ' + T.v + ' = ' + fmt(v, 2) + ' m/s', 10, 8);
      if (!running && Math.abs(x - x0) < 1e-9) { p.fill(100, 116, 139); p.textSize(11); p.text(T.drag, 10, 26); }
      // energija: složeni stubić (Ep + Ek + Q = E0) i vrednosti
      const by0 = TOP + TH + 30, bw = Wd - 40, sc = E0 > 1e-9 ? bw / E0 : 0;
      const parts = [[Ep, [59, 130, 246], T.Ep], [Ek, [249, 115, 22], T.Ek], [Q, [220, 38, 38], T.Q]];
      let cx = 20;
      p.fill(226, 232, 240); p.rect(20, by0, bw, 26, 4);
      parts.forEach(([val, col]) => { const w = Math.min(val * sc, 20 + bw - cx); p.fill(...col); p.rect(cx, by0, Math.max(0, w), 26); cx += Math.max(0, w); });
      p.textSize(Wd < 420 ? 11 : 12); p.textAlign(p.LEFT, p.TOP);
      parts.forEach(([val, col, lab], i) => {
        const col2 = i % 2, row = Math.floor(i / 2), tx = 20 + col2 * bw / 2, ty = by0 + 36 + row * 22;
        p.fill(...col); p.rect(tx, ty + 2, 12, 12, 2); p.fill(11, 19, 36); p.text((Wd < 460 ? lab.split(' ')[0] : lab) + ' = ' + fmt(val, 0) + ' J', tx + 18, ty);   // na telefonu kratki natpisi
      });
      p.fill(11, 19, 36); p.text(T.E + ' = ' + fmt(Ep + Ek + Q, 0) + ' J', 20 + bw / 2 + 18, by0 + 58);
    };
    // izbor početnog položaja povlačenjem kuglice
    function near() { return p.dist(p.mouseX, p.mouseY, X(x), Y(f(x)) - 11) < 28; }
    function dragTo() {
      const xx = Math.max(0, Math.min(LEN, (p.mouseX - 20) / SX()));
      $('ez-x0').value = Math.round(xx * 10) / 10; reset();
    }
    p.mousePressed = () => { if (near()) { dragging = true; setRun(false); return false; } };
    p.mouseDragged = () => { if (dragging) { dragTo(); return false; } };
    p.mouseReleased = () => { dragging = false; };
    p.touchStarted = () => { if (near()) { dragging = true; setRun(false); return false; } };
    p.touchMoved = () => { if (dragging) { dragTo(); return false; } };
    p.touchEnded = () => { dragging = false; };
  };
  if (window.p5 && document.getElementById('ez-platno')) new p5(sketch);
})();
