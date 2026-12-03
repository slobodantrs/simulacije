// 02.12.2026 – sopstvena simulacija „Masa i opruga“ (p5.js, instance mode) – zamena za EJS primer drugih autora.
// Telo mase m na horizontalnoj opruzi krutosti k: m·x'' = −k·x − b·x'  (x je pomeraj od ravnotežnog položaja).
// Računa se metodom Runge–Kuta 4. reda. Period se meri kao vreme između dva prolaska kroz ravnotežu udesno.
// Kontrole su u HTML-u (id: mo-…). Jezik daje data-lang na #mo-sim. Strana je delom dinamička (meni „Sadržaj“),
// zato se simulacija pokreće pozivom window.initMasaOpruga(), a gasi pozivom window.stopMasaOpruga().
(function () {
  'use strict';
  function rk4(s, dt, m, k, b) {
    const f = q => [q[1], (-k * q[0] - b * q[1]) / m];
    const k1 = f(s), k2 = f([s[0] + dt / 2 * k1[0], s[1] + dt / 2 * k1[1]]);
    const k3 = f([s[0] + dt / 2 * k2[0], s[1] + dt / 2 * k2[1]]), k4 = f([s[0] + dt * k3[0], s[1] + dt * k3[1]]);
    return [s[0] + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), s[1] + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
  }
  if (typeof module !== 'undefined') module.exports = { rk4 };      // za proveru u Node-u
  if (typeof window === 'undefined') return;

  const TXT = {
    sr: { start: 'Pokreni', pause: 'Pauza', x: 'pomeraj x', v: 'brzina v', tm: 'izmeren period', tf: 'period po formuli', ep: 'energija opruge', ek: 'kinetička', q: 'toplota',
          eq: 'ravnotežni položaj', drag: 'povuci telo mišem ili prstom', graph: 'x (cm) u vremenu t (s)' },
    en: { start: 'Start', pause: 'Pause', x: 'displacement x', v: 'velocity v', tm: 'measured period', tf: 'period from formula', ep: 'spring energy', ek: 'kinetic', q: 'heat',
          eq: 'equilibrium position', drag: 'drag the body with the mouse or finger', graph: 'x (cm) against time t (s)' }
  };
  let current = null;

  window.stopMasaOpruga = function () { if (current) { current.remove(); current = null; } };
  window.initMasaOpruga = function () {
    const box = document.getElementById('mo-sim');
    window.stopMasaOpruga();
    if (!box || !window.p5) return;
    const en = box.dataset.lang === 'en', T = TXT[en ? 'en' : 'sr'], $ = id => document.getElementById(id);
    const fmt = (z, d) => { const t = (Math.abs(z) < 0.5 * Math.pow(10, -d) ? 0 : z).toFixed(d); return en ? t : t.replace('.', ','); };
    const XM = 0.25, H = 400, GT = 10;                              // najveći pomeraj (m), visina platna, prozor grafika (s)

    current = new p5(p => {
      let m, k, A, b, s, t, E0, run = false, drag = false, last, T1, tr;
      const W = () => Math.min(680, $('mo-platno').clientWidth || 680);
      const x0 = () => p.width * 0.55, S = () => p.width * 0.36 / XM, YC = 120;
      // 03.12.2026 – uzak ekran (telefon): brojevi u 4 reda, crtež pomeren naniže za OFF(), energija u 3 reda
      const small = () => p.width < 460, OFF = () => small() ? 34 : 0, CH = w => H + (w < 460 ? 34 : 0);
      const setRun = r => { run = r; $('mo-start').textContent = r ? T.pause : T.start; };
      function begin(x) { s = [x, 0]; t = 0; E0 = 0.5 * k * x * x; last = null; T1 = null; tr = [[0, x]]; }
      function read() {
        m = +$('mo-m').value; k = +$('mo-k').value; A = +$('mo-a').value / 100; b = +$('mo-b').value;
        $('mo-m-v').textContent = fmt(m, 1) + ' kg'; $('mo-k-v').textContent = fmt(k, 0) + ' N/m';
        $('mo-a-v').textContent = fmt(A * 100, 0) + ' cm'; $('mo-b-v').textContent = fmt(b, 2) + ' kg/s';
      }
      const reset = () => { read(); begin(A); setRun(false); };

      p.setup = () => {
        p.createCanvas(W(), CH(W())).parent('mo-platno'); p.textFont('Inter');
        ['mo-m', 'mo-k', 'mo-a', 'mo-b'].forEach(id => { $(id).oninput = reset; });
        $('mo-start').onclick = () => setRun(!run);
        $('mo-reset').onclick = reset;
        reset();
      };
      p.windowResized = () => { if ($('mo-platno')) p.resizeCanvas(W(), CH(W())); };

      const arrow = (x, y, d, col, lab) => {
        if (Math.abs(d) < 3) return;
        const g = Math.sign(d); p.stroke(...col); p.strokeWeight(3); p.line(x, y, x + d, y);
        p.noStroke(); p.fill(...col); p.triangle(x + d + g * 8, y, x + d, y - 5, x + d, y + 5);
        p.textSize(12); p.textAlign(p.CENTER, p.BOTTOM); p.text(lab, x + d / 2, y - 5);
      };

      p.draw = () => {
        if (run && !drag) {
          const n = 8, dt = Math.min(p.deltaTime / 1000, 0.05) / n;
          for (let i = 0; i < n; i++) {
            const o = s[0]; s = rk4(s, dt, m, k, b); t += dt;
            if (o < 0 && s[0] >= 0) { const tc = t - dt * s[0] / (s[0] - o); if (last !== null) T1 = tc - last; last = tc; }
          }
          tr.push([t, s[0]]); while (tr.length && tr[0][0] < t - GT) tr.shift();
        }
        const w = p.width, sm = small(), bx = x0() + s[0] * S(), r = 17 + 7 * Math.sqrt(m);
        p.background(248, 250, 252);
        // brojevi
        p.noStroke(); p.fill(11, 19, 36); p.textSize(sm ? 11 : 13); p.textAlign(p.LEFT, p.TOP);
        const num = [T.x + ' = ' + fmt(s[0] * 100, 1) + ' cm', T.v + ' = ' + fmt(s[1], 2) + ' m/s',
          T.tf + ': ' + fmt(2 * Math.PI * Math.sqrt(m / k), 2) + ' s', T.tm + ': ' + (T1 ? fmt(T1, 2) + ' s' : '…')];
        if (sm) num.forEach((q, i) => p.text(q, 10, 8 + 15 * i));
        else { p.text(num[0] + '    ' + num[1], 10, 8); p.text(num[2] + '    ' + num[3], 10, 26); }
        p.translate(0, OFF());
        // podloga, zid, ravnotežni položaj
        p.stroke(51, 65, 85); p.strokeWeight(3); p.line(14, YC + 33, w - 10, YC + 33);
        p.noStroke(); p.fill(51, 65, 85); p.rect(14, YC - 45, 12, 79);
        p.stroke(148, 163, 184); p.strokeWeight(1); p.drawingContext.setLineDash([4, 4]); p.line(x0(), YC - 48, x0(), YC + 44); p.drawingContext.setLineDash([]);
        p.noStroke(); p.fill(100, 116, 139); p.textSize(10); p.textAlign(p.CENTER, p.TOP); p.text(T.eq, x0(), YC + 46);
        // opruga (cik-cak) i telo
        p.noFill(); p.stroke(8, 145, 178); p.strokeWeight(2.5); p.beginShape();
        const xs = 26, xe = bx - r, N = 22; p.vertex(xs, YC);
        for (let i = 0; i <= N; i++) p.vertex(xs + 10 + (xe - xs - 20) * i / N, YC + (i === 0 || i === N ? 0 : i % 2 ? -13 : 13));
        p.vertex(xe, YC); p.endShape();
        p.noStroke(); p.fill(249, 115, 22); p.rect(bx - r, YC + 32 - 2 * r, 2 * r, 2 * r, 5);
        p.fill(255); p.textSize(11); p.textAlign(p.CENTER, p.CENTER); p.text(fmt(m, 1) + ' kg', bx, YC + 32 - r);
        if ($('mo-vek').checked) {
          arrow(bx, YC - 47, -k * s[0] * 60 / (k * XM), [220, 38, 38], 'F');
          arrow(bx, YC - 25, s[1] * 60 / Math.max(XM * Math.sqrt(k / m), 1e-9), [22, 163, 74], 'v');
        }
        // energija: opruga + kinetička + toplota = početna
        const Ep = 0.5 * k * s[0] * s[0], Ek = 0.5 * m * s[1] * s[1], Q = Math.max(0, E0 - Ep - Ek), bw = w - 20, ey = 196;
        let cx = 10;
        p.fill(226, 232, 240); p.rect(10, ey, bw, 16);
        [[Ep, [8, 145, 178]], [Ek, [249, 115, 22]], [Q, [220, 38, 38]]].forEach(([e, c]) => { const q = E0 > 1e-9 ? Math.min(e / E0 * bw, 10 + bw - cx) : 0; p.fill(...c); p.rect(cx, ey, Math.max(0, q), 16); cx += Math.max(0, q); });
        p.textSize(sm ? 10 : 12); p.textAlign(p.LEFT, p.TOP);
        [[T.ep, Ep, [8, 145, 178]], [T.ek, Ek, [194, 65, 12]], [T.q, Q, [220, 38, 38]]].forEach(([l, e, c], i) => { p.fill(...c); p.text(l + ' ' + fmt(e * 1000, 0) + ' mJ', sm ? 10 : 10 + i * bw / 3, ey + (sm ? 19 + 11 * i : 21)); });
        // grafik x(t)
        const gx = 36, gy = 252, gh = 118, gm = gy + gh / 2, t0 = Math.max(0, t - GT), gw = w - gx - 12;
        p.fill(255); p.rect(gx, gy, gw, gh); p.stroke(203, 213, 225); p.strokeWeight(1); p.line(gx, gm, gx + gw, gm);
        p.noStroke(); p.fill(100, 116, 139); p.textSize(10); p.textAlign(p.RIGHT, p.CENTER); p.text('25', gx - 4, gy + 5); p.text('0', gx - 4, gm); p.text('−25', gx - 4, gy + gh - 5);
        p.textAlign(p.CENTER, p.TOP); for (let q = Math.ceil(t0); q <= t0 + GT; q += 2) p.text(q, gx + (q - t0) / GT * gw, gy + gh + 3);
        p.textAlign(p.LEFT, p.TOP); p.text(T.graph, gx + 5, gy + 3);
        p.noFill(); p.stroke(8, 145, 178); p.strokeWeight(2); p.beginShape(); tr.forEach(q => p.vertex(gx + (q[0] - t0) / GT * gw, gm - q[1] / XM * gh / 2)); p.endShape();
        if (!run && t === 0) { p.noStroke(); p.fill(100, 116, 139); p.textSize(11); p.textAlign(p.CENTER, p.TOP); p.text(T.drag, w / 2, 44); }
      };

      // povlačenje tela: pomeraj najviše ±20 cm; puštanjem počinje novo merenje
      const near = () => Math.abs(p.mouseX - (x0() + s[0] * S())) < 34 && Math.abs(p.mouseY - OFF() - YC - 8) < 40;
      const down = () => { if (near()) { drag = true; setRun(false); return false; } };
      const move = () => {
        if (!drag) return;
        const x = Math.max(-0.2, Math.min(0.2, (p.mouseX - x0()) / S()));
        $('mo-a').value = Math.round(x * 100); read(); begin(A); return false;
      };
      const up = () => { drag = false; };
      p.mousePressed = down; p.mouseDragged = move; p.mouseReleased = up;
      p.touchStarted = down; p.touchMoved = move; p.touchEnded = up;
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', window.initMasaOpruga);
  else window.initMasaOpruga();
})();
