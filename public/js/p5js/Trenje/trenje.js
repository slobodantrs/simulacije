// 28.11.2026 – Prioritet 4.3: Njutnovi zakoni i trenje (p5.js, instance mode) – simulacije.svetprogramiranja.com
// Telo mase m na podlozi nagiba α (α = 0 je horizontalna podloga), vučna sila F deluje duž podloge naviše.
// Pravac duž podloge naviše je pozitivan: D = F − m·g·sin α, N = m·g·cos α.
//   miruje:   |D| ≤ μ·N  → trenje mirovanja Ftr = −D, a = 0
//   kreće se: Ftr = −znak(v)·μ·N, a = (D + Ftr) / m; kada brzina promeni znak, telo se zaustavi i ponovo se proverava mirovanje.
// Kontrole su u HTML-u strane (id: nz-…), tekst prema <html lang>.
(function () {
  'use strict';
  const EN = /^en/i.test(document.documentElement.lang || '');
  const T = EN
    ? { start: 'Start', pause: 'Pause', Fg: 'mg', N: 'N', F: 'F', Ftr: 'Ffr', net: 'net force', a: 'a', v: 'v', x: 'x',
        rest: 'at rest (static friction)', move: 'moving (sliding friction)', free: 'moving (no friction)', graph: 'velocity v (m/s) over time', end: 'The body has reached the end of the surface.' }
    : { start: 'Pokreni', pause: 'Pauza', Fg: 'mg', N: 'N', F: 'F', Ftr: 'Ftr', net: 'rezultujuća sila', a: 'a', v: 'v', x: 'x',
        rest: 'miruje (trenje mirovanja)', move: 'kreće se (trenje klizanja)', free: 'kreće se (bez trenja)', graph: 'brzina v (m/s) u vremenu', end: 'Telo je stiglo do kraja podloge.' };
  const $ = id => document.getElementById(id);
  const fmt = (x, d) => { const s = (Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x).toFixed(d); return EN ? s : s.replace('.', ','); };
  const G = 9.81, LEN = 10, X0 = 3;

  const sketch = p => {
    let F = 20, m = 5, al = 0, mu = 0.3, x = X0, v = 0, t = 0, running = false, trace = [];
    let st = { D: 0, Nf: 0, Ftr: 0, net: 0, a: 0, moving: false };
    const W = () => Math.min(680, $('nz-platno').clientWidth || 680);
    const H = 400, GR = 80;

    function readControls() {
      F = parseFloat($('nz-sila').value); m = parseFloat($('nz-masa').value);
      al = parseFloat($('nz-ugao').value) * Math.PI / 180; mu = parseFloat($('nz-podloga').value);
      $('nz-sila-v').textContent = fmt(F, 0) + ' N';
      $('nz-masa-v').textContent = fmt(m, 1) + ' kg';
      $('nz-ugao-v').textContent = Math.round(al * 180 / Math.PI) + '°';
      forces();
    }
    function forces() {
      const D = F - m * G * Math.sin(al), Nf = m * G * Math.cos(al), lim = mu * Nf;
      let Ftr, a, moving = Math.abs(v) > 1e-9;
      if (!moving) {
        if (Math.abs(D) <= lim + 1e-9) { Ftr = -D; a = 0; } else { Ftr = -Math.sign(D) * lim; a = (D + Ftr) / m; moving = true; }
      } else { Ftr = -Math.sign(v) * lim; a = (D + Ftr) / m; }
      st = { D, Nf, Ftr, net: D + Ftr, a, moving };
    }
    function step(dt) {
      forces();
      if (!st.moving) { v = 0; return; }
      const nv = v + st.a * dt;
      if (v !== 0 && Math.sign(nv) !== Math.sign(v)) { x += v * dt / 2; v = 0; forces(); }  // zaustavilo se u ovom koraku
      else { x += (v + nv) / 2 * dt; v = nv; }
    }
    function reset() { x = X0; v = 0; t = 0; trace = []; readControls(); setRun(false); $('nz-poruka').textContent = ''; }
    function setRun(r) { running = r; $('nz-start').textContent = r ? T.pause : T.start; }

    p.setup = () => {
      p.createCanvas(W(), H).parent('nz-platno');
      p.textFont('Inter');   // 29.11.2026 – p5 listu fontova stavlja u navodnike kao jedno ime (bio je serifni font); Inter se učitava na svim stranama
      ['nz-sila', 'nz-masa', 'nz-ugao', 'nz-podloga'].forEach(id => $(id).addEventListener('input', readControls));
      $('nz-start').addEventListener('click', () => setRun(!running));
      $('nz-reset').addEventListener('click', reset);
      $('nz-gurni').addEventListener('click', () => { v += 3; forces(); if (!running) setRun(true); });
      reset();
    };
    p.windowResized = () => p.resizeCanvas(W(), H);

    function arrow(x0, y0, dx, dy, col, label, val) {
      const len = Math.hypot(dx, dy);
      if (len < 2) return;
      p.stroke(...col); p.strokeWeight(3); p.line(x0, y0, x0 + dx, y0 + dy);
      const ux = dx / len, uy = dy / len;
      p.noStroke(); p.fill(...col);
      p.triangle(x0 + dx, y0 + dy, x0 + dx - 9 * ux - 5 * uy, y0 + dy - 9 * uy + 5 * ux, x0 + dx - 9 * ux + 5 * uy, y0 + dy - 9 * uy - 5 * ux);
      p.textSize(12); p.textAlign(p.CENTER, p.CENTER);
      p.text(label + ' = ' + fmt(val, 1) + ' N', x0 + dx + 30 * ux, y0 + dy + 16 * uy + (Math.abs(ux) > 0.9 ? -10 : 0));
    }

    p.draw = () => {
      if (running) {
        const n = 10, dt = Math.min(p.deltaTime / 1000, 0.05) / n;
        for (let i = 0; i < n; i++) step(dt);
        t += n * dt;
        trace.push({ t, v }); if (trace.length > 600) trace.shift();
        if (x < 0 || x > LEN) { x = Math.max(0, Math.min(LEN, x)); v = 0; setRun(false); forces(); $('nz-poruka').textContent = T.end; }
      } else forces();
      const Wd = p.width, area = H - GR - 10;
      p.background(248, 250, 252);
      // podloga: od donje leve tačke, dužina LEN m
      // 28.11.2026 – desno ostaje mesta za strelicu F kada je telo na kraju podloge
      const px = Math.min((Wd - 140) / Math.cos(al), (area - 120) / Math.max(Math.sin(al), 0.01)) / LEN;
      const bx = 40, by = area - 20, ux = Math.cos(al), uy = -Math.sin(al), nx = -Math.sin(al), ny = -Math.cos(al);
      p.noStroke(); p.fill(203, 213, 225);
      p.triangle(bx, by, bx + LEN * px * ux, by + LEN * px * uy, bx + LEN * px * ux, by);
      p.stroke(51, 65, 85); p.strokeWeight(3); p.line(bx, by, bx + LEN * px * ux, by + LEN * px * uy);
      // telo
      const bw = 34 + 3 * m, bh = 22 + 2 * m;
      const sx = bx + x * px * ux, sy = by + x * px * uy, cx = sx + nx * bh / 2, cy = sy + ny * bh / 2;
      p.push(); p.translate(cx, cy); p.rotate(-al); p.noStroke(); p.fill(249, 115, 22); p.rectMode(p.CENTER); p.rect(0, 0, bw, bh, 4);
      p.fill(255); p.textSize(11); p.textAlign(p.CENTER, p.CENTER); p.text(fmt(m, 1) + ' kg', 0, 0); p.pop();
      // sile (dužina srazmerna sili, najviše 110 px)
      const k = Math.min(1.4, Math.min(110, Wd * 0.25) / Math.max(m * G, F, 1));
      arrow(cx, cy, 0, m * G * k, [100, 116, 139], T.Fg, m * G);
      arrow(cx, cy, nx * st.Nf * k, ny * st.Nf * k, [59, 130, 246], T.N, st.Nf);
      if (F > 0) arrow(cx + ux * bw / 2, cy + uy * bw / 2, ux * F * k, uy * F * k, [22, 163, 74], T.F, F);
      if (Math.abs(st.Ftr) > 0.05) arrow(sx, sy, ux * st.Ftr * k, uy * st.Ftr * k, [220, 38, 38], T.Ftr, Math.abs(st.Ftr));
      // brojevi
      p.noStroke(); p.fill(11, 19, 36); p.textSize(Wd < 420 ? 11 : 13); p.textAlign(p.LEFT, p.TOP);
      const lines = [
        (st.moving ? (mu > 0 ? T.move : T.free) : T.rest),
        T.net + ' = ' + fmt(st.net, 1) + ' N',
        T.a + ' = ' + fmt(st.a, 2) + ' m/s²',
        T.v + ' = ' + fmt(v, 2) + ' m/s   ' + T.x + ' = ' + fmt(x, 2) + ' m'
      ];
      lines.forEach((s, i) => p.text(s, 10, 8 + i * 17));
      // grafik v(t)
      const gy0 = H - GR, gx0 = 40, gx1 = Wd - 10, mid = gy0 + GR / 2 - 4;
      p.fill(255); p.rect(gx0, gy0, gx1 - gx0, GR - 12);
      p.stroke(148, 163, 184); p.strokeWeight(1); p.line(gx0, mid, gx1, mid);
      p.noStroke(); p.fill(100, 116, 139); p.textSize(10); p.textAlign(p.RIGHT, p.CENTER);
      p.text('+6', gx0 - 3, gy0 + 6); p.text('0', gx0 - 3, mid); p.text('−6', gx0 - 3, gy0 + GR - 18);
      p.textAlign(p.LEFT, p.TOP); p.text(T.graph, gx0 + 4, gy0 + 2);
      if (trace.length > 1) {
        const t0 = trace[0].t, span = Math.max(10, trace[trace.length - 1].t - t0);
        p.noFill(); p.stroke(22, 163, 74); p.strokeWeight(2); p.beginShape();
        trace.forEach(o => p.vertex(gx0 + (o.t - t0) / span * (gx1 - gx0), mid - Math.max(-6, Math.min(6, o.v)) / 6 * (GR / 2 - 10)));
        p.endShape();
      }
    };
  };
  if (window.p5 && document.getElementById('nz-platno')) new p5(sketch);
})();
