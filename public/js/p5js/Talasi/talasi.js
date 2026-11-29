// 28.11.2026 – Prioritet 4.6: talasi i zvuk (p5.js, instance mode) – simulacije.svetprogramiranja.com
// Režimi: transverzalni talas y = A·sin(k·x − ω·t); longitudinalni talas (pomeranje duž pravca prostiranja);
// interferencija dva talasa iste frekvencije sa faznom razlikom φ; stojeći talas y = 2A·sin(k·x)·cos(ω·t).
// k = 2π/λ, ω = 2π·f, λ = v / f. Generator tona (Web Audio) pušta sinusni ton izabrane frekvencije.
// Kontrole su u HTML-u strane (id: tl-…), tekst prema <html lang>.
(function () {
  'use strict';
  const EN = /^en/i.test(document.documentElement.lang || '');
  const T = EN
    ? { start: 'Start', pause: 'Pause', lam: 'wavelength λ', per: 'period T', w1: 'wave 1', w2: 'wave 2', sum: 'resultant wave', node: 'node', anti: 'antinode',
        play: '▶ Play tone', stop: '■ Stop', amp: 'amplitude of the resultant wave', dir: 'direction of the wave →', part: 'one particle only oscillates' }
    : { start: 'Pokreni', pause: 'Pauza', lam: 'talasna dužina λ', per: 'period T', w1: 'talas 1', w2: 'talas 2', sum: 'rezultujući talas', node: 'čvor', anti: 'trbuh',
        play: '▶ Pusti ton', stop: '■ Zaustavi', amp: 'amplituda rezultujućeg talasa', dir: 'smer talasa →', part: 'jedna čestica samo osciluje' };
  const $ = id => document.getElementById(id);
  const fmt = (x, d) => { const s = x.toFixed(d); return EN ? s : s.replace('.', ','); };
  const LEN = 10;

  const sketch = p => {
    let mode = 'trans', A = 0.3, f = 0.5, v = 2, phi = 0, t = 0, running = true;
    const W = () => Math.min(680, $('tl-platno').clientWidth || 680);
    const H = 300, MID = 160;

    function readControls() {
      mode = $('tl-mod').value; A = parseFloat($('tl-A').value); f = parseFloat($('tl-f').value); v = parseFloat($('tl-v').value);
      phi = parseFloat($('tl-faza').value) * Math.PI / 180;
      $('tl-A-v').textContent = fmt(A, 2) + ' m'; $('tl-f-v').textContent = fmt(f, 2) + ' Hz'; $('tl-v-v').textContent = fmt(v, 1) + ' m/s';
      $('tl-faza-v').textContent = Math.round(phi * 180 / Math.PI) + '°';
      $('tl-faza').disabled = mode !== 'inter';
    }
    function setRun(r) { running = r; $('tl-start').textContent = r ? T.pause : T.start; }

    p.setup = () => {
      p.createCanvas(W(), H).parent('tl-platno');
      p.textFont('Inter');   // 29.11.2026 – p5 listu fontova stavlja u navodnike kao jedno ime (bio je serifni font); Inter se učitava na svim stranama
      ['tl-mod', 'tl-A', 'tl-f', 'tl-v', 'tl-faza'].forEach(id => $(id).addEventListener('input', readControls));
      $('tl-start').addEventListener('click', () => setRun(!running));
      readControls(); setRun(true);
    };
    p.windowResized = () => p.resizeCanvas(W(), H);

    p.draw = () => {
      if (running) t += Math.min(p.deltaTime / 1000, 0.05);
      const Wd = p.width, S = (Wd - 40) / LEN, X = x => 20 + x * S, Yp = 100;   // 1 m visine = 100 px
      const lam = v / f, k = 2 * Math.PI / lam, w = 2 * Math.PI * f;
      p.background(248, 250, 252);
      p.noStroke(); p.fill(11, 19, 36); p.textSize(Wd < 420 ? 11 : 13); p.textAlign(p.LEFT, p.TOP);
      p.text(T.lam + ' = v / f = ' + fmt(lam, 2) + ' m     ' + T.per + ' = 1 / f = ' + fmt(1 / f, 2) + ' s', 10, 8);
      // osa i razmera
      p.stroke(203, 213, 225); p.strokeWeight(1); p.line(X(0), MID, X(LEN), MID);
      p.noStroke(); p.fill(148, 163, 184); p.textSize(10); p.textAlign(p.CENTER, p.TOP);
      for (let m = 0; m <= LEN; m += 2) p.text(m + ' m', X(m), H - 16);
      const wave = (fn, col, wt) => { p.noFill(); p.stroke(...col); p.strokeWeight(wt); p.beginShape(); for (let x = 0; x <= LEN + 1e-9; x += 0.02) p.vertex(X(x), MID - fn(x) * Yp); p.endShape(); };

      if (mode === 'trans') {
        const y = x => A * Math.sin(k * x - w * t);
        wave(y, [59, 130, 246], 2);
        p.noStroke();
        for (let i = 0; i <= 40; i++) { const x = i * 0.25; p.fill(i === 8 ? p.color(220, 38, 38) : p.color(30, 64, 175)); p.circle(X(x), MID - y(x) * Yp, i === 8 ? 12 : 7); }
        // talasna dužina: između dva susedna brega
        const c0 = ((w * t + Math.PI / 2) / k) % lam, crests = [];
        for (let x = c0; x <= LEN; x += lam) crests.push(x);
        if (crests.length >= 2) {
          const yb = MID - A * Yp - 16; p.stroke(249, 115, 22); p.strokeWeight(2);
          p.line(X(crests[0]), yb, X(crests[1]), yb); p.line(X(crests[0]), yb - 5, X(crests[0]), yb + 5); p.line(X(crests[1]), yb - 5, X(crests[1]), yb + 5);
          p.noStroke(); p.fill(249, 115, 22); p.textAlign(p.CENTER, p.BOTTOM); p.textSize(12); p.text('λ', (X(crests[0]) + X(crests[1])) / 2, yb - 3);
        }
        p.fill(220, 38, 38); p.textAlign(p.LEFT, p.TOP); p.textSize(11); p.text('● ' + T.part, 10, 28);
        p.fill(100, 116, 139); p.textAlign(p.RIGHT, p.TOP); p.text(T.dir, Wd - 10, 28);
      } else if (mode === 'long') {
        const amp = Math.min(A, 0.12 * lam), dx = x => amp * Math.sin(k * x - w * t);
        for (let row = 0; row < 7; row++) {
          const yy = MID - 75 + row * 25;
          for (let i = 0; i <= 50; i++) {                    // celobrojni brojač, da crvena čestica bude tačno na 2 m
            const x = i * 0.2, xx = x + dx(x), red = i === 10 && row === 3;
            p.noStroke(); p.fill(red ? p.color(220, 38, 38) : p.color(30, 64, 175)); p.circle(X(xx), yy, red ? 11 : 6);
          }
        }
        p.fill(220, 38, 38); p.textAlign(p.LEFT, p.TOP); p.textSize(11); p.text('● ' + T.part, 10, 28);
        p.fill(100, 116, 139); p.textAlign(p.RIGHT, p.TOP); p.text(T.dir, Wd - 10, 28);
      } else if (mode === 'inter') {
        const y1 = x => A * Math.sin(k * x - w * t), y2 = x => A * Math.sin(k * x - w * t + phi);
        wave(y1, [147, 197, 253], 1.5); wave(y2, [253, 186, 116], 1.5); wave(x => y1(x) + y2(x), [124, 58, 237], 3);
        const As = 2 * A * Math.abs(Math.cos(phi / 2));
        p.noStroke(); p.textSize(11); p.textAlign(p.LEFT, p.TOP);
        p.fill(59, 130, 246); p.text('— ' + T.w1, 10, 28); p.fill(249, 115, 22); p.text('— ' + T.w2, 90, 28);
        p.fill(124, 58, 237); p.text('— ' + T.sum + ': ' + T.amp + ' = ' + fmt(As, 2) + ' m', 10, 44);
      } else {
        const y = x => 2 * A * Math.sin(k * x) * Math.cos(w * t);
        wave(x => 2 * A * Math.sin(k * x), [226, 232, 240], 1); wave(x => -2 * A * Math.sin(k * x), [226, 232, 240], 1);
        wave(y, [124, 58, 237], 3);
        p.noStroke(); p.textSize(10); p.textAlign(p.CENTER, p.TOP);
        for (let n = 0; n * lam / 2 <= LEN + 1e-9; n++) { const xn = n * lam / 2; p.fill(220, 38, 38); p.circle(X(xn), MID, 8); if (Wd > 420 || n % 2 === 0) p.text(T.node, X(xn), MID + 8); }
        p.fill(11, 19, 36); p.textAlign(p.LEFT, p.TOP); p.textSize(11); p.text('● ' + T.node + ' (' + fmt(lam / 2, 2) + ' m)', 10, 28);
      }
    };
  };
  if (window.p5 && document.getElementById('tl-platno')) new p5(sketch);

  // generator tona (Web Audio): tihi sinusni ton, pali se samo klikom korisnika
  let ctx = null, osc = null, gain = null;
  function tonInfo() {
    const fz = parseFloat($('tl-ton-f').value);
    $('tl-ton-f-v').textContent = fz + ' Hz';
    $('tl-ton-info').textContent = 'λ = 340 / ' + fz + ' ≈ ' + fmt(340 / fz, 2) + ' m';
    if (osc) osc.frequency.setValueAtTime(fz, ctx.currentTime);
  }
  function stopTon() { if (osc) { osc.stop(); osc.disconnect(); osc = null; } $('tl-ton').textContent = T.play; }
  if ($('tl-ton')) {
    $('tl-ton').textContent = T.play;
    $('tl-ton-f').addEventListener('input', tonInfo);
    $('tl-ton').addEventListener('click', () => {
      if (osc) { stopTon(); return; }
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = ctx || new AC(); gain = gain || ctx.createGain(); gain.gain.value = 0.08; gain.connect(ctx.destination);
      osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = parseFloat($('tl-ton-f').value);
      osc.connect(gain); osc.start(); $('tl-ton').textContent = T.stop;
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stopTon(); });
    tonInfo();
  }
})();
