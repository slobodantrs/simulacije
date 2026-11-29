// 28.11.2026 – Prioritet 4.5: impuls i sudari (p5.js, instance mode) – simulacije.svetprogramiranja.com
// Dvoja kolica na pravoj šini (bez trenja) sudaraju se čeono. Koeficijent restitucije e: 1 – elastičan, 0 – savršeno neelastičan (slepe se).
//   v1' = (m1·v1 + m2·v2 − m2·e·(v1 − v2)) / (m1 + m2),   v2' = (m1·v1 + m2·v2 + m1·e·(v1 − v2)) / (m1 + m2)
// Ukupni impuls p = m1·v1 + m2·v2 je isti pre i posle sudara; kinetička energija se održava samo za e = 1.
// Kontrole su u HTML-u strane (id: sd-…), tekst prema <html lang>.
(function () {
  'use strict';
  const EN = /^en/i.test(document.documentElement.lang || '');
  const T = EN
    ? { start: 'Start', pause: 'Pause', p: 'momentum', tot: 'total p', Ek: 'kinetic energy', lost: 'turned into heat and deformation',
        before: 'before', after: 'after the collision', unit: 'kg·m/s', out: 'A cart has left the track.' }
    : { start: 'Pokreni', pause: 'Pauza', p: 'impuls', tot: 'ukupni p', Ek: 'kinetička energija', lost: 'prešlo u toplotu i deformaciju',
        before: 'pre', after: 'posle sudara', unit: 'kg·m/s', out: 'Kolica su izašla sa šine.' };
  const $ = id => document.getElementById(id);
  const fmt = (x, d) => { const s = (Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x).toFixed(d); return EN ? s : s.replace('.', ','); };
  const LEN = 10, CW = 0.8;
  const PRESETS = { kolevka: [1, 4, 1, 0, 1], teska: [4, 3, 1, 0, 1], laka: [1, 4, 4, 0, 1], cela: [1, 3, 1, -3, 1], slepe: [2, 3, 1, 0, 0], delim: [2, 3, 2, -1, 0.5] };

  const sketch = p => {
    let m1, m2, v1, v2, e, x1, x2, u1, u2, running = false, hit = false, slow = false, P0 = 0, E0 = 0;
    const W = () => Math.min(680, $('sd-platno').clientWidth || 680);
    const H = 330;

    function readControls() {
      m1 = parseFloat($('sd-m1').value); m2 = parseFloat($('sd-m2').value);
      v1 = parseFloat($('sd-v1').value); v2 = parseFloat($('sd-v2').value); e = parseFloat($('sd-e').value);
      slow = $('sd-sporo').checked;
      $('sd-m1-v').textContent = fmt(m1, 1) + ' kg'; $('sd-m2-v').textContent = fmt(m2, 1) + ' kg';
      $('sd-v1-v').textContent = fmt(v1, 1) + ' m/s'; $('sd-v2-v').textContent = fmt(v2, 1) + ' m/s';
      $('sd-e-v').textContent = fmt(e, 1) + (e === 1 ? (EN ? ' (elastic)' : ' (elastičan)') : e === 0 ? (EN ? ' (they stick)' : ' (slepe se)') : '');
    }
    function reset() {
      readControls(); x1 = 2.5; x2 = 7; u1 = v1; u2 = v2; hit = false; setRun(false);
      P0 = m1 * v1 + m2 * v2; E0 = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2; $('sd-poruka').textContent = '';
    }
    function setRun(r) { running = r; $('sd-start').textContent = r ? T.pause : T.start; }
    function step(dt) {
      x1 += u1 * dt; x2 += u2 * dt;
      if (x2 - x1 <= CW && u1 > u2) {                        // dodir i približavanje → sudar
        const P = m1 * u1 + m2 * u2, M = m1 + m2, d = u1 - u2;
        const n1 = (P - m2 * e * d) / M, n2 = (P + m1 * e * d) / M;
        u1 = n1; u2 = n2; hit = true; x1 = Math.min(x1, x2 - CW);
      }
    }

    p.setup = () => {
      p.createCanvas(W(), H).parent('sd-platno');
      p.textFont('Inter');   // 29.11.2026 – p5 listu fontova stavlja u navodnike kao jedno ime (bio je serifni font); Inter se učitava na svim stranama
      ['sd-m1', 'sd-m2', 'sd-v1', 'sd-v2', 'sd-e'].forEach(id => $(id).addEventListener('input', () => { $('sd-preset').value = ''; reset(); }));
      $('sd-sporo').addEventListener('input', () => { slow = $('sd-sporo').checked; });
      $('sd-preset').addEventListener('change', ev => {
        const v = PRESETS[ev.target.value]; if (!v) return;
        [['sd-m1', 0], ['sd-v1', 1], ['sd-m2', 2], ['sd-v2', 3], ['sd-e', 4]].forEach(([id, i]) => { $(id).value = v[i]; });
        reset();
      });
      $('sd-start').addEventListener('click', () => setRun(!running));
      $('sd-reset').addEventListener('click', reset);
      reset();
    };
    p.windowResized = () => p.resizeCanvas(W(), H);

    function harrow(x0, y, len, col, label) {
      p.stroke(...col); p.strokeWeight(5); p.line(x0, y, x0 + len, y);
      p.noStroke(); p.fill(...col);
      if (Math.abs(len) > 2) { const d = Math.sign(len); p.triangle(x0 + len + d * 8, y, x0 + len, y - 7, x0 + len, y + 7); }
      p.fill(11, 19, 36); p.textSize(11); p.textAlign(len >= 0 ? p.LEFT : p.RIGHT, p.CENTER);
      p.text(label, x0 + len + (len >= 0 ? 12 : -12), y);
    }

    p.draw = () => {
      if (running) {
        const n = 20, dt = Math.min(p.deltaTime / 1000, 0.05) * (slow ? 0.25 : 1) / n;
        for (let i = 0; i < n; i++) step(dt);
        if (x1 < -1 || x1 > LEN + 1 || x2 < -1 || x2 > LEN + 1) { setRun(false); $('sd-poruka').textContent = T.out; }
      }
      const Wd = p.width, S = (Wd - 40) / LEN, X = xx => 20 + xx * S, small = Wd < 460;
      p.background(248, 250, 252);
      // šina
      const ty = 95;
      p.stroke(51, 65, 85); p.strokeWeight(3); p.line(10, ty, Wd - 10, ty);
      p.noStroke(); p.fill(148, 163, 184); p.textSize(10); p.textAlign(p.CENTER, p.TOP);
      for (let m = 0; m <= LEN; m += 2) p.text(m + ' m', X(m), ty + 4);
      // kolica (visina raste sa masom)
      const cart = (xc, m, u, col, lab) => {
        const w = CW * S, h = 14 + 6 * Math.sqrt(m), l = X(xc) - w / 2;
        p.noStroke(); p.fill(...col); p.rect(l, ty - 6 - h, w, h, 4);
        p.fill(11, 19, 36); p.circle(l + w * 0.25, ty - 4, 9); p.circle(l + w * 0.75, ty - 4, 9);
        p.fill(255); p.textSize(10); p.textAlign(p.CENTER, p.CENTER); p.text(lab, X(xc), ty - 6 - h / 2);
        if (Math.abs(u) > 1e-9) {                            // strelica brzine
          const L = u * 10, yy = ty - 14 - h;
          p.stroke(22, 163, 74); p.strokeWeight(3); p.line(X(xc), yy, X(xc) + L, yy);
          p.noStroke(); p.fill(22, 163, 74); const d = Math.sign(L); p.triangle(X(xc) + L + d * 6, yy, X(xc) + L, yy - 5, X(xc) + L, yy + 5);
          p.textSize(10); p.textAlign(p.CENTER, p.BOTTOM); p.text(fmt(u, 2) + ' m/s', X(xc) + L / 2, yy - 5);
        }
      };
      cart(x1, m1, u1, [59, 130, 246], small ? '1' : fmt(m1, 1) + ' kg');
      cart(x2, m2, u2, [249, 115, 22], small ? '2' : fmt(m2, 1) + ' kg');
      // impuls: strelice p1, p2 i ukupni p (dužina srazmerna impulsu)
      const p1 = m1 * u1, p2 = m2 * u2, pt = p1 + p2, Ek = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;
      const pmax = Math.max(Math.abs(m1 * v1) + Math.abs(m2 * v2), Math.abs(p1) + Math.abs(p2), 1);
      const ps = (Wd / 2 - 110) / pmax, cx = Wd / 2;
      p.noStroke(); p.fill(11, 19, 36); p.textSize(12); p.textAlign(p.LEFT, p.TOP);
      p.text(T.p + ' (' + T.unit + ')', 10, 128);
      p.stroke(203, 213, 225); p.strokeWeight(1); p.line(cx, 146, cx, 222);
      harrow(cx, 156, p1 * ps, [59, 130, 246], 'p₁ = ' + fmt(p1, 2));
      harrow(cx, 180, p2 * ps, [249, 115, 22], 'p₂ = ' + fmt(p2, 2));
      harrow(cx, 208, pt * ps, [124, 58, 237], T.tot + ' = ' + fmt(pt, 2));
      // kinetička energija: sada + izgubljeno (u odnosu na početnu)
      const by = 246, bw = Wd - 40, es = E0 > 1e-9 ? bw / E0 : 0, lost = Math.max(0, E0 - Ek);
      p.noStroke(); p.fill(11, 19, 36); p.textSize(12); p.text(T.Ek, 20, by - 18);
      p.fill(226, 232, 240); p.rect(20, by, bw, 20, 4);
      p.fill(249, 115, 22); p.rect(20, by, Math.min(bw, Ek * es), 20);
      p.fill(220, 38, 38); p.rect(20 + Math.min(bw, Ek * es), by, Math.min(lost * es, bw), 20);
      p.fill(11, 19, 36); p.textSize(small ? 10 : 12); p.textAlign(p.LEFT, p.TOP);
      p.text('Ek = ' + fmt(Ek, 2) + ' J   (' + T.before + ': ' + fmt(E0, 2) + ' J)', 20, by + 26);
      p.fill(220, 38, 38); p.text(fmt(lost, 2) + ' J – ' + T.lost, 20, by + 44);
      if (hit && !small) { p.fill(124, 58, 237); p.textAlign(p.RIGHT, p.TOP); p.text(T.after + ': p = ' + fmt(pt, 2) + ' (' + T.before + ' ' + fmt(P0, 2) + ')', Wd - 10, 128); }
    };
  };
  if (window.p5 && document.getElementById('sd-platno')) new p5(sketch);
})();
