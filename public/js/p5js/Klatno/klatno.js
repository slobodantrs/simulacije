// 28.11.2026 – Prioritet 4: matematičko klatno (p5.js, instance mode) – simulacije.svetprogramiranja.com
// Jednačina: θ'' = −(g / l) · sin θ − b · θ'  (bez aproksimacije malih uglova), rešava se metodom Runge–Kuta 4. reda.
// 28.11.2026 – kraći natpisi i razmera prema širini, da se tekst i stubići energije ne preklapaju na telefonu.
// Kontrole su u HTML-u strane (id: kl-duzina, kl-ugao, kl-masa, kl-g, kl-prig, kl-start, kl-reset), tekst prema <html lang>.
(function () {
  'use strict';
  const EN = /^en/i.test(document.documentElement.lang || '');
  const T = EN
    ? { angle: 'angle θ', omega: 'angular velocity ω', tMeas: 'T measured', tForm: 'T from formula', energy: 'Energy',
        ep: 'Ep', ek: 'Ek', graph: 'angle θ over time', start: 'Start', pause: 'Pause', drag: 'Drag the ball to set the angle', s: 's' }
    : { angle: 'ugao θ', omega: 'ugaona brzina ω', tMeas: 'T izmereno', tForm: 'T po formuli', energy: 'Energija',
        ep: 'Ep', ek: 'Ek', graph: 'ugao θ u vremenu', start: 'Pokreni', pause: 'Pauza', drag: 'Povuci kuglicu da podesiš ugao', s: 's' };
  const $ = id => document.getElementById(id);
  const fmt = (x, d) => (EN ? x.toFixed(d) : x.toFixed(d).replace('.', ','));

  const sketch = p => {
    let L = 1, g = 9.81, m = 0.5, b = 0, theta0 = 20 * Math.PI / 180;
    let th = theta0, w = 0, t = 0, running = false, dragging = false;
    let lastCross = null, measured = null, trace = [];
    const W = () => Math.min(560, p.select('#kl-platno').elt.clientWidth || 560);
    const H = 380;

    function readControls() {
      L = parseFloat($('kl-duzina').value);
      theta0 = parseFloat($('kl-ugao').value) * Math.PI / 180;
      m = parseFloat($('kl-masa').value);
      g = parseFloat($('kl-g').value);
      b = $('kl-prig').checked ? 0.15 : 0;
      $('kl-duzina-v').textContent = fmt(L, 2) + ' m';
      $('kl-ugao-v').textContent = Math.round(theta0 * 180 / Math.PI) + '°';
      $('kl-masa-v').textContent = fmt(m, 1) + ' kg';
    }
    function reset() {
      readControls(); th = theta0; w = 0; t = 0; lastCross = null; measured = null; trace = [];
    }
    function acc(a, v) { return -(g / L) * Math.sin(a) - b * v; }
    function step(dt) {                                   // RK4
      const k1t = w, k1w = acc(th, w);
      const k2t = w + dt / 2 * k1w, k2w = acc(th + dt / 2 * k1t, w + dt / 2 * k1w);
      const k3t = w + dt / 2 * k2w, k3w = acc(th + dt / 2 * k2t, w + dt / 2 * k2w);
      const k4t = w + dt * k3w, k4w = acc(th + dt * k3t, w + dt * k3w);
      const prev = th;
      th += dt / 6 * (k1t + 2 * k2t + 2 * k3t + k4t);
      w += dt / 6 * (k1w + 2 * k2w + 2 * k3w + k4w);
      t += dt;
      if (prev < 0 && th >= 0) {                          // prolaz kroz ravnotežu nadesno → jedan pun period
        const tc = t - dt * th / (th - prev);
        if (lastCross !== null) measured = tc - lastCross;
        lastCross = tc;
      }
    }
    function pivot() { return { x: W() / 2, y: 40 }; }
    // 28.11.2026 – razmera prilagođena širini platna (telefon): 2 m konca pri 80° mora da stane
    function scale() { return Math.min(130, (W() - 40) / 3.94); }
    function bobPos() { const pv = pivot(), r = L * scale(); return { x: pv.x + r * Math.sin(th), y: pv.y + r * Math.cos(th) }; }

    p.setup = () => {
      const c = p.createCanvas(W(), H); c.parent('kl-platno');
      p.textFont('Inter');   // 29.11.2026 – p5 listu fontova stavlja u navodnike kao jedno ime (bio je serifni font); Inter se učitava na svim stranama
      ['kl-duzina', 'kl-ugao', 'kl-masa', 'kl-g', 'kl-prig'].forEach(id => $(id).addEventListener('input', () => { running = false; $('kl-start').textContent = T.start; reset(); }));
      $('kl-start').addEventListener('click', () => { running = !running; $('kl-start').textContent = running ? T.pause : T.start; });
      $('kl-reset').addEventListener('click', () => { running = false; $('kl-start').textContent = T.start; reset(); });
      $('kl-start').textContent = T.start;
      reset();
    };
    p.windowResized = () => p.resizeCanvas(W(), H);

    p.draw = () => {
      if (running && !dragging) {
        const n = 8, dt = Math.min(p.deltaTime / 1000, 0.05) / n;
        for (let i = 0; i < n; i++) step(dt);
        trace.push(th); if (trace.length > 400) trace.shift();
      }
      p.background(248, 250, 252);
      const pv = pivot(), bp = bobPos();
      // tavanica i nit
      p.stroke(51, 65, 85); p.strokeWeight(4); p.line(pv.x - 60, pv.y, pv.x + 60, pv.y);
      p.stroke(148, 163, 184); p.strokeWeight(1); p.drawingContext.setLineDash([4, 4]); p.line(pv.x, pv.y, pv.x, pv.y + L * scale()); p.drawingContext.setLineDash([]);
      p.stroke(22, 35, 63); p.strokeWeight(2); p.line(pv.x, pv.y, bp.x, bp.y);
      // kuglica (veličina raste sa masom)
      const r = 10 + 8 * Math.sqrt(m);
      p.noStroke(); p.fill(249, 115, 22); p.circle(bp.x, bp.y, 2 * r);
      // brojevi
      const T0 = 2 * Math.PI * Math.sqrt(L / g);
      p.fill(11, 19, 36); p.textSize(W() < 420 ? 12 : 13); p.textAlign(p.LEFT, p.TOP);
      const deg = th * 180 / Math.PI;
      p.text(T.angle + ' = ' + fmt(deg, 1) + '°', 10, 60);
      p.text(T.omega + ' = ' + fmt(w, 2) + ' rad/s', 10, 78);
      p.text(T.tForm + ': ' + fmt(T0, 2) + ' ' + T.s, 10, 96);
      p.text(T.tMeas + ': ' + (measured ? fmt(measured, 2) + ' ' + T.s : '…'), 10, 114);
      // energija (relativno, u odnosu na početnu)
      const h = L * (1 - Math.cos(th)), v = L * w;
      const Ep = m * g * h, Ek = 0.5 * m * v * v, E0 = Math.max(m * g * L * (1 - Math.cos(theta0)), 1e-9);
      const bx = W() - 78, by = 60, bh = 120;
      p.text(T.energy, bx, by - 18);
      p.fill(226, 232, 240); p.rect(bx, by, 26, bh); p.rect(bx + 36, by, 26, bh);
      p.fill(59, 130, 246); const hp = Math.min(Ep / E0, 1) * bh; p.rect(bx, by + bh - hp, 26, hp);
      p.fill(249, 115, 22); const hk = Math.min(Ek / E0, 1) * bh; p.rect(bx + 36, by + bh - hk, 26, hk);
      p.fill(51, 65, 85); p.textSize(12); p.text(T.ep, bx + 5, by + bh + 4); p.text(T.ek, bx + 41, by + bh + 4);
      // grafik θ(t)
      const gy = H - 55, gw = W() - 20;
      p.stroke(203, 213, 225); p.strokeWeight(1); p.line(10, gy, 10 + gw, gy);
      p.noFill(); p.stroke(34, 211, 238); p.strokeWeight(2); p.beginShape();
      trace.forEach((a, i) => p.vertex(10 + i * gw / 400, gy - a / (Math.PI / 2) * 40));
      p.endShape();
      p.noStroke(); p.fill(100, 116, 139); p.textSize(11); p.text(T.graph, 12, gy + 44);
      if (!running && t === 0) { p.fill(100, 116, 139); p.textAlign(p.CENTER, p.TOP); p.text(T.drag, W() / 2, H - 20); }
    };
    // povlačenje kuglice mišem / prstom
    function near() { const bp = bobPos(); return p.dist(p.mouseX, p.mouseY, bp.x, bp.y) < 30; }
    function dragTo() {
      const pv = pivot(); let a = Math.atan2(p.mouseX - pv.x, p.mouseY - pv.y);
      a = Math.max(-Math.PI * 0.45, Math.min(Math.PI * 0.45, a));
      th = a; w = 0; t = 0; lastCross = null; measured = null; trace = [];
      $('kl-ugao').value = Math.round(Math.abs(a) * 180 / Math.PI); $('kl-ugao-v').textContent = Math.round(Math.abs(a) * 180 / Math.PI) + '°';
      theta0 = Math.abs(a);
    }
    p.mousePressed = () => { if (near()) { dragging = true; return false; } };
    p.mouseDragged = () => { if (dragging) { dragTo(); return false; } };
    p.mouseReleased = () => { dragging = false; };
    p.touchStarted = () => { if (near()) { dragging = true; return false; } };
    p.touchMoved = () => { if (dragging) { dragTo(); return false; } };
    p.touchEnded = () => { dragging = false; };
  };
  if (window.p5 && document.getElementById('kl-platno')) new p5(sketch);
})();
