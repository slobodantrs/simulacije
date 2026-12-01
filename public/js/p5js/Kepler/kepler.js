// 01.12.2026 – Prioritet 4.9: Keplerovi zakoni (p5.js, instance mode) – simulacije.svetprogramiranja.com
// Planeta oko nepomičnog Sunca, Njutnov zakon gravitacije; jedinice: astronomska jedinica (AJ) i godina, GM = 4π² AJ³/god².
// Početak u perihelu: r = a(1 − e), v = √(GM(1 + e) / (a(1 − e))). Integracija RK4 sa korakom srazmernim r^1,5 (sitniji kod Sunca).
// Drugi zakon: za svaku dvanaestinu perioda boji se isečak koji spaja Sunce sa planetom – svi isečci imaju istu površinu.
// Kontrole su u HTML-u strane (id: kp-…), tekst prema <html lang>.
(function () {
  'use strict';
  const EN = /^en/i.test(document.documentElement.lang || '');
  const T = EN
    ? { start: 'Start', pause: 'Pause', r: 'distance r', v: 'speed v', Tk: 'period from the 3rd law T = a^1.5', Tm: 'measured period', per: 'perihelion', aph: 'aphelion',
        yr: 'years', au: 'AU', sun: 'Sun', area: 'each coloured sector: 1/12 of the period – equal areas' }
    : { start: 'Pokreni', pause: 'Pauza', r: 'udaljenost r', v: 'brzina v', Tk: 'period iz 3. zakona T = a^1,5', Tm: 'izmeren period', per: 'perihel', aph: 'afel',
        yr: 'god.', au: 'AJ', sun: 'Sunce', area: 'svaki obojeni isečak: 1/12 perioda – jednake površine' };
  const $ = id => document.getElementById(id);
  const fmt = (x, d) => { const s = x.toFixed(d); return EN ? s : s.replace('.', ','); };
  const GM = 4 * Math.PI * Math.PI, KMS = 4.7405;          // 1 AJ/god ≈ 4,74 km/s
  const PRESETS = { merkur: [0.387, 0.206], venera: [0.723, 0.007], zemlja: [1, 0.017], mars: [1.524, 0.093], jupiter: [5.203, 0.048], halej: [17.8, 0.967] };

  function acc(x, y) { const r3 = Math.pow(x * x + y * y, 1.5); return [-GM * x / r3, -GM * y / r3]; }
  function rk4(s, dt) {
    const f = q => { const a = acc(q[0], q[1]); return [q[2], q[3], a[0], a[1]]; };
    const add = (q, k, h) => q.map((v, i) => v + h * k[i]);
    const k1 = f(s), k2 = f(add(s, k1, dt / 2)), k3 = f(add(s, k2, dt / 2)), k4 = f(add(s, k3, dt));
    return s.map((v, i) => v + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
  }
  if (typeof module !== 'undefined') module.exports = { rk4, GM, KMS };   // za proveru u Node-u

  const sketch = p => {
    let a = 1.524, e = 0.093, st, t = 0, nextSec = 0, running = true, sectors = [], cur = [], lastCross = null, measured = null, showA = true;
    const W = () => Math.min(680, $('kp-platno').clientWidth || 680);
    const H = 420;

    function readControls() {
      a = parseFloat($('kp-a').value); e = parseFloat($('kp-e').value); showA = $('kp-povrsine').checked;
      $('kp-a-v').textContent = fmt(a, 2) + ' ' + T.au; $('kp-e-v').textContent = fmt(e, 3);
    }
    function reset() {
      readControls();
      const rp = a * (1 - e), vp = Math.sqrt(GM * (1 + e) / (a * (1 - e)));
      st = [rp, 0, 0, vp]; t = 0; nextSec = Math.pow(a, 1.5) / 12; sectors = []; cur = [[rp, 0]]; lastCross = null; measured = null;
    }
    function setRun(r) { running = r; $('kp-start').textContent = r ? T.pause : T.start; }

    p.setup = () => {
      p.createCanvas(W(), H).parent('kp-platno');
      p.textFont('Inter');
      ['kp-a', 'kp-e'].forEach(id => $(id).addEventListener('input', () => { $('kp-planeta').value = ''; reset(); }));
      $('kp-povrsine').addEventListener('input', () => { showA = $('kp-povrsine').checked; });
      $('kp-planeta').addEventListener('change', ev => { const v = PRESETS[ev.target.value]; if (!v) return; $('kp-a').value = v[0]; $('kp-e').value = v[1]; reset(); });
      $('kp-start').addEventListener('click', () => setRun(!running));
      $('kp-reset').addEventListener('click', reset);
      reset(); setRun(true);
    };
    p.windowResized = () => p.resizeCanvas(W(), H);

    p.draw = () => {
      const Tk = Math.pow(a, 1.5);
      if (running) {
        // jedan obilazak traje oko 10 s
        let left = Math.min(p.deltaTime / 1000, 0.05) * Tk / 10;
        while (left > 1e-12) {
          const r = Math.hypot(st[0], st[1]), dt = Math.min(left, 0.0015 * Math.pow(r, 1.5));
          const prevY = st[1]; st = rk4(st, dt); t += dt; left -= dt;
          // tačka isečka se pamti tek kada se planeta pomeri za 0,4 % velike poluose (inače kod komete ima hiljade tačaka i crtanje usporava)
          const lq = cur[cur.length - 1]; if (Math.hypot(st[0] - lq[0], st[1] - lq[1]) > 0.004 * a) cur.push([st[0], st[1]]);
          if (t >= nextSec) { cur.push([st[0], st[1]]); sectors.push(cur); cur = [[st[0], st[1]]]; nextSec += Tk / 12; if (sectors.length > 12) sectors.shift(); }
          if (prevY < 0 && st[1] >= 0 && st[0] > 0) { if (lastCross !== null) measured = t - lastCross; else measured = t; lastCross = t; }
        }
      }
      const Wd = p.width, rmax = a * (1 + e), cx0 = -a * e;           // središte elipse (Sunce je u koordinatnom početku)
      const sc = Math.min((Wd - 40) / (2 * a), (H - 90) / (2 * a * Math.sqrt(1 - e * e)));
      const ox = Wd / 2 - cx0 * sc, oy = H / 2 + 20, X = x => ox + x * sc, Y = y => oy - y * sc;
      p.background(11, 19, 36);
      // putanja (elipsa) iz formule
      p.noFill(); p.stroke(71, 85, 105); p.strokeWeight(1);
      p.ellipse(X(cx0), Y(0), 2 * a * sc, 2 * a * Math.sqrt(1 - e * e) * sc);
      // isečci jednakih vremena (2. zakon)
      if (showA) {
        sectors.concat([cur]).forEach((sec, i) => {
          if (sec.length < 2) return;
          p.noStroke(); p.fill(i % 2 ? p.color(59, 130, 246, 90) : p.color(249, 115, 22, 90));
          p.beginShape(); p.vertex(X(0), Y(0)); sec.forEach(q => p.vertex(X(q[0]), Y(q[1]))); p.endShape(p.CLOSE);
        });
      }
      // Sunce, perihel, afel
      p.noStroke(); p.fill(250, 204, 21); p.circle(X(0), Y(0), 18);
      p.fill(148, 163, 184); p.textSize(10); p.textAlign(p.CENTER, p.TOP);
      p.circle(X(a * (1 - e)), Y(0), 4); p.text(T.per, X(a * (1 - e)), Y(0) + 6);
      p.circle(X(-a * (1 + e)), Y(0), 4); p.text(T.aph, X(-a * (1 + e)), Y(0) + 6);
      // planeta i vektor brzine
      const r = Math.hypot(st[0], st[1]), v = Math.hypot(st[2], st[3]);
      const px = X(st[0]), py = Y(st[1]), vl = 40 / Math.sqrt(GM / a);
      p.stroke(34, 197, 94); p.strokeWeight(2); p.line(px, py, px + st[2] * vl, py - st[3] * vl);
      p.noStroke(); p.fill(96, 165, 250); p.circle(px, py, 12);
      // brojevi
      p.fill(226, 232, 240); p.textSize(Wd < 420 ? 11 : 12); p.textAlign(p.LEFT, p.TOP);
      [T.r + ' = ' + fmt(r, 3) + ' ' + T.au + '    ' + T.v + ' = ' + fmt(v * KMS, 1) + ' km/s',
       T.Tk + ' = ' + fmt(Tk, 2) + ' ' + T.yr,
       T.Tm + ': ' + (lastCross !== null && measured ? fmt(measured, 2) + ' ' + T.yr : '…'),
       't = ' + fmt(t, 2) + ' ' + T.yr].forEach((s, i) => p.text(s, 10, 8 + i * 16));
      if (showA) { p.fill(148, 163, 184); p.textSize(10); p.textAlign(p.LEFT, p.BOTTOM); p.text(T.area, 10, H - 6); }
    };
  };
  if (typeof window !== 'undefined' && window.p5 && document.getElementById('kp-platno')) new p5(sketch);
})();
