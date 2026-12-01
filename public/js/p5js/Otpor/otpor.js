// 01.12.2026 – Prioritet 4.10: hitac sa otporom vazduha (p5.js, instance mode) – simulacije.svetprogramiranja.com
// Sila otpora F = ½ · ρ · C · A · v² (suprotno brzini), ρ = 1,2 kg/m³, A = π·d²/4. Jednačine: a = g − (k/m)·|v|·v, k = ½ρCA.
// Putanja sa otporom (RK4, korak 1 ms) i idealna putanja (formule) računaju se unapred, pa se kuglice animiraju po vremenu.
// Kontrole su u HTML-u strane (id: ov-…), tekst prema <html lang>.
(function () {
  'use strict';
  const G = 9.81, RHO = 1.2;
  const BODIES = {                                  // masa (kg), prečnik (m), koeficijent oblika C
    fudbal: [0.43, 0.22, 0.25], tenis: [0.057, 0.067, 0.5], stoni: [0.0027, 0.04, 0.5], kugla: [7.26, 0.12, 0.47], badminton: [0.005, 0.065, 0.6]
  };
  function simulate(v0, deg, m, d, C, drag, dt) {
    dt = dt || 0.001;
    const k = drag ? 0.5 * RHO * C * Math.PI * d * d / 4 : 0, a = deg * Math.PI / 180;
    let s = [0, 0, v0 * Math.cos(a), v0 * Math.sin(a)], t = 0, pts = [[0, 0, 0]], H = 0;
    const f = q => { const v = Math.hypot(q[2], q[3]); return [q[2], q[3], -k / m * v * q[2], -G - k / m * v * q[3]]; };
    while (t < 600) {
      const k1 = f(s), k2 = f(s.map((x, i) => x + dt / 2 * k1[i])), k3 = f(s.map((x, i) => x + dt / 2 * k2[i])), k4 = f(s.map((x, i) => x + dt * k3[i]));
      const n = s.map((x, i) => x + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
      t += dt;
      if (n[1] < 0) {                                // pad na tlo: linearna interpolacija
        const fr = s[1] / (s[1] - n[1]); const x = s[0] + fr * (n[0] - s[0]), tt = t - dt + fr * dt;
        pts.push([x, 0, tt]); return { pts, D: x, H, T: tt, vEnd: Math.hypot(s[2], s[3]) };
      }
      s = n; H = Math.max(H, s[1]);
      if (Math.round(t / dt) % Math.max(1, Math.round(0.01 / dt)) === 0) pts.push([s[0], s[1], t]);
    }
    return { pts, D: s[0], H, T: t, vEnd: Math.hypot(s[2], s[3]) };
  }
  function bestAngle(v0, m, d, C) {                 // ugao najvećeg dometa (korak 1°)
    let best = 0, bd = -1;
    // grublji korak (4 ms) – dovoljno za ugao na 1°, a 81 proračun ostaje brz
    for (let deg = 5; deg <= 85; deg++) { const D = simulate(v0, deg, m, d, C, true, 0.004).D; if (D > bd) { bd = D; best = deg; } }
    return best;
  }
  const vTerm = (m, d, C) => Math.sqrt(2 * m * G / (RHO * C * Math.PI * d * d / 4));
  if (typeof module !== 'undefined') module.exports = { simulate, bestAngle, vTerm, BODIES };   // za proveru u Node-u
  if (typeof window === 'undefined') return;

  const EN = /^en/i.test(document.documentElement.lang || '');
  const T = EN
    ? { start: 'Throw', ideal: 'without air resistance', drag: 'with air resistance', D: 'range', H: 'max. height', T: 'time of flight', vt: 'terminal velocity',
        best: 'angle of maximum range with air resistance', less: 'shorter range' }
    : { start: 'Baci', ideal: 'bez otpora vazduha', drag: 'sa otporom vazduha', D: 'domet', H: 'maks. visina', T: 'vreme leta', vt: 'granična brzina',
        best: 'ugao najvećeg dometa sa otporom', less: 'kraći domet' };
  const $ = id => document.getElementById(id);
  const fmt = (x, dd) => { const s = x.toFixed(dd); return EN ? s : s.replace('.', ','); };

  const sketch = p => {
    let v0, deg, body, ideal, real, best, t = 0, running = false;
    const W = () => Math.min(680, $('ov-platno').clientWidth || 680);
    // visina platna prema putanji: na uskom ekranu niska putanja ne ostavlja prazan prostor iznad (01.12.2026)
    const hFor = () => { if (!ideal) return 380; const w = W(), sc = (w - 50) / Math.max(ideal.D, real.D, 1); return Math.round(Math.max(230, Math.min(380, Math.max(ideal.H, real.H) * sc + 150))); };

    function compute() {
      v0 = parseFloat($('ov-v0').value); deg = parseFloat($('ov-ugao').value); body = BODIES[$('ov-telo').value] || BODIES.tenis;
      $('ov-v0-v').textContent = fmt(v0, 0) + ' m/s'; $('ov-ugao-v').textContent = fmt(deg, 0) + '°';
      ideal = simulate(v0, deg, body[0], body[1], body[2], false);
      real = simulate(v0, deg, body[0], body[1], body[2], true);
      best = bestAngle(v0, body[0], body[1], body[2]);
      t = 0; running = false; $('ov-start').textContent = T.start;
      if (p.width) p.resizeCanvas(W(), hFor());
    }
    p.setup = () => {
      p.createCanvas(W(), 380).parent('ov-platno');
      p.textFont('Inter');
      ['ov-v0', 'ov-ugao', 'ov-telo'].forEach(id => $(id).addEventListener('input', compute));
      $('ov-start').addEventListener('click', () => { t = 0; running = true; });
      compute();
    };
    p.windowResized = () => p.resizeCanvas(W(), hFor());

    const posAt = (r, tt) => { const ps = r.pts; if (tt >= r.T) return ps[ps.length - 1]; let i = 1; while (i < ps.length && ps[i][2] < tt) i++; const a = ps[i - 1], b = ps[i]; const k = (tt - a[2]) / (b[2] - a[2] || 1); return [a[0] + k * (b[0] - a[0]), a[1] + k * (b[1] - a[1])]; };

    p.draw = () => {
      if (running) { t += Math.min(p.deltaTime / 1000, 0.05); if (t > Math.max(ideal.T, real.T) + 0.3) running = false; }
      const Wd = p.width, H = p.height, x0 = 34, y0 = H - 30;
      const xmax = Math.max(ideal.D, real.D, 1), ymax = Math.max(ideal.H, real.H, 1);
      const sc = Math.min((Wd - x0 - 16) / xmax, (H - 120) / ymax), X = x => x0 + x * sc, Y = y => y0 - y * sc;
      p.background(248, 250, 252);
      // tlo i osa
      p.stroke(51, 65, 85); p.strokeWeight(2); p.line(0, y0, Wd, y0);
      p.noStroke(); p.fill(100, 116, 139); p.textSize(10); p.textAlign(p.CENTER, p.TOP);
      const stepM = [1, 2, 5, 10, 20, 50, 100][[1, 2, 5, 10, 20, 50, 100].findIndex(s => xmax / s <= 8)] || 200;
      for (let m = 0; m <= xmax + 1e-9; m += stepM) { p.rect(X(m) - 0.5, y0, 1, 5); p.text(m + ' m', X(m), y0 + 6); }
      // putanje
      const path = (r, col, dash, wt) => { p.noFill(); p.stroke(...col); p.strokeWeight(wt); if (dash) p.drawingContext.setLineDash([6, 5]); p.beginShape(); r.pts.forEach(q => p.vertex(X(q[0]), Y(q[1]))); p.endShape(); p.drawingContext.setLineDash([]); };
      path(ideal, [148, 163, 184], true, 2); path(real, [249, 115, 22], false, 3);
      // kuglice
      const bi = posAt(ideal, t), br = posAt(real, t);
      p.noStroke(); p.fill(148, 163, 184); p.circle(X(bi[0]), Y(bi[1]), 10);
      p.fill(234, 88, 12); p.circle(X(br[0]), Y(br[1]), 12);
      // rezultati
      const small = Wd < 460;
      p.textSize(small ? 10 : 12); p.textAlign(p.LEFT, p.TOP);
      // na uskom ekranu kraći natpisi (D – domet, H – visina, t – vreme leta), da red stane u platno
      const row = (r, col, lab, y) => { p.fill(...col); p.text(small ? '■ ' + lab.split(' ').slice(0, 2).join(' ') + ': D = ' + fmt(r.D, 1) + ' m, H = ' + fmt(r.H, 1) + ' m, t = ' + fmt(r.T, 2) + ' s'
        : '■ ' + lab + ': ' + T.D + ' ' + fmt(r.D, 1) + ' m, ' + T.H + ' ' + fmt(r.H, 1) + ' m, ' + T.T + ' ' + fmt(r.T, 2) + ' s', 8, y); };
      row(ideal, [100, 116, 139], T.ideal, 6); row(real, [234, 88, 12], T.drag, 22);
      p.fill(11, 19, 36);
      p.text(T.vt + ' ≈ ' + fmt(vTerm(body[0], body[1], body[2]), 1) + ' m/s;  ' + T.less + ' ' + fmt(100 * (1 - real.D / ideal.D), 0) + ' %', 8, 40);
      p.text(T.best + ': ' + best + '° (' + (EN ? 'without' : 'bez otpora') + ' 45°)', 8, 56);
    };
  };
  if (window.p5 && document.getElementById('ov-platno')) new p5(sketch);
})();
