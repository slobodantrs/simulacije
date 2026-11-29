// 28.11.2026 – Prioritet 4.2: kretanje i grafici (p5.js, instance mode) – simulacije.svetprogramiranja.com
// Telo (automobil) se kreće duž puta od 0 do 100 m: s = s0 + v0·t + a·t²/2, v = v0 + a·t. Uživo se crtaju grafici s–t, v–t i a–t.
// „Izazov“: na jednom grafiku je isprekidano zadato kretanje, a učenik podešava s0, v0 i a dok se ne poklopi.
// Kontrole su u HTML-u strane (id: kg-…), tekst prema <html lang>.
(function () {
  'use strict';
  const EN = /^en/i.test(document.documentElement.lang || '');
  const T = EN
    ? { start: 'Start', pause: 'Pause', road: 'road (m)', s: 'position s (m)', v: 'velocity v (m/s)', a: 'acceleration a (m/s²)', t: 't (s)',
        goal: 'target', ok: '✔ Well done! Your motion matches the target.', off: 'Not yet: check ',
        names: { s0: 'the starting position s₀', v0: 'the initial velocity v₀', a: 'the acceleration a' }, and: ' and ',
        newCh: 'Challenge: set s₀, v₀ and a so that your graph matches the dashed line on the ', gS: 's–t graph', gV: 'v–t graph',
        left: 'The car has left the road.' }
    : { start: 'Pokreni', pause: 'Pauza', road: 'put (m)', s: 'položaj s (m)', v: 'brzina v (m/s)', a: 'ubrzanje a (m/s²)', t: 't (s)',
        goal: 'zadato', ok: '✔ Bravo! Tvoje kretanje se poklapa sa zadatim.', off: 'Još ne: proveri ',
        names: { s0: 'početni položaj s₀', v0: 'početnu brzinu v₀', a: 'ubrzanje a' }, and: ' i ',
        newCh: 'Izazov: podesi s₀, v₀ i a tako da se tvoj grafik poklopi sa isprekidanom linijom na ', gS: 'grafiku s–t', gV: 'grafiku v–t',
        left: 'Automobil je izašao sa puta.' };
  const $ = id => document.getElementById(id);
  const fmt = (x, d) => { const s = x.toFixed(d); return EN ? s : s.replace('.', ','); };
  const TMAX = 10;
  const PRESETS = { mir: [20, 0, 0], ravn: [0, 8, 0], ubrz: [0, 0, 2], uspor: [0, 15, -1.5], nazad: [80, -6, 0], okret: [10, 10, -2] };

  const sketch = p => {
    let s0 = 0, v0 = 8, a = 0, t = 0, running = false, done = false, trace = [], target = null, msg = '';
    const W = () => Math.min(680, $('kg-platno').clientWidth || 680);
    const ROAD = 100, GH = 112, GAP = 14, H = ROAD + 3 * (GH + GAP) + 10;
    const pos = tt => s0 + v0 * tt + a * tt * tt / 2;
    const vel = tt => v0 + a * tt;

    function readControls() {
      s0 = parseFloat($('kg-s0').value); v0 = parseFloat($('kg-v0').value); a = parseFloat($('kg-a').value);
      $('kg-s0-v').textContent = fmt(s0, 0) + ' m';
      $('kg-v0-v').textContent = fmt(v0, 0) + ' m/s';
      $('kg-a-v').textContent = fmt(a, 1) + ' m/s²';
    }
    // pri svakoj promeni ostaje samo tekst izazova (ako postoji), da stara poruka „Bravo“ ili „izašao sa puta“ ne zbunjuje
    function reset() { readControls(); t = 0; done = false; trace = [{ t: 0, s: s0, v: v0 }]; setRun(false); $('kg-poruka').textContent = msg; }
    function setRun(r) { running = r; $('kg-start').textContent = r ? T.pause : T.start; }
    function vRange() {
      const c = [v0, vel(TMAX), 5];
      if (target) c.push(target.v0, target.v0 + target.a * TMAX);
      const m = Math.ceil(Math.max(...c.map(Math.abs)) / 5) * 5;
      return [-m, m];
    }

    p.setup = () => {
      p.createCanvas(W(), H).parent('kg-platno');
      p.textFont('Inter');   // 29.11.2026 – p5 listu fontova stavlja u navodnike kao jedno ime (bio je serifni font); Inter se učitava na svim stranama
      ['kg-s0', 'kg-v0', 'kg-a'].forEach(id => $(id).addEventListener('input', () => { $('kg-preset').value = ''; reset(); }));
      $('kg-preset').addEventListener('change', e => {
        const v = PRESETS[e.target.value]; if (!v) return;
        $('kg-s0').value = v[0]; $('kg-v0').value = v[1]; $('kg-a').value = v[2]; reset();
      });
      $('kg-start').addEventListener('click', () => { if (done) reset(); setRun(!running); });
      $('kg-reset').addEventListener('click', reset);
      $('kg-izazov').addEventListener('click', () => {
        const pick = arr => arr[Math.floor(Math.random() * arr.length)];
        do { target = { s0: pick([0, 10, 20, 30]), v0: pick([0, 2, 4, 6, 8, 10]), a: pick([-1, -0.5, 0, 0.5, 1, 1.5]), g: pick(['s', 'v']) }; }
        while ([0, 2, 4, 6, 8, 10].some(tt => { const x = target.s0 + target.v0 * tt + target.a * tt * tt / 2; return x < 0 || x > 100; }));
        msg = T.newCh + (target.g === 's' ? T.gS : T.gV) + '.';
        $('kg-poruka').textContent = msg; $('kg-provera').disabled = false; reset();
      });
      $('kg-provera').addEventListener('click', () => {
        if (!target) return;
        const bad = ['s0', 'v0', 'a'].filter(k => Math.abs({ s0, v0, a }[k] - target[k]) > 1e-9);
        // na grafiku v–t se s0 ne vidi, pa se tada ne traži
        if (target.g === 'v') { const i = bad.indexOf('s0'); if (i >= 0) bad.splice(i, 1); }
        $('kg-poruka').textContent = bad.length ? T.off + bad.map(k => T.names[k]).join(T.and) + '.' : T.ok;
      });
      $('kg-provera').disabled = true;
      reset();
    };
    p.windowResized = () => p.resizeCanvas(W(), H);

    function graph(y0, label, yMin, yMax, key, color, tgtFn) {
      const x0 = 46, x1 = p.width - 12, y1 = y0 + GH;
      const X = tt => x0 + (tt / TMAX) * (x1 - x0);
      const Y = v => y1 - (v - yMin) / (yMax - yMin) * GH;
      p.noStroke(); p.fill(255); p.rect(x0, y0, x1 - x0, GH);
      p.stroke(226, 232, 240); p.strokeWeight(1);
      for (let tt = 0; tt <= TMAX; tt += 2) p.line(X(tt), y0, X(tt), y1);
      p.stroke(148, 163, 184); p.line(x0, y0, x0, y1);
      if (yMin < 0 && yMax > 0) { p.stroke(100, 116, 139); p.line(x0, Y(0), x1, Y(0)); } else p.line(x0, y1, x1, y1);
      p.noStroke(); p.fill(51, 65, 85); p.textSize(10); p.textAlign(p.RIGHT, p.CENTER);
      p.text(fmt(yMax, 0), x0 - 4, y0 + 5); p.text(fmt(yMin, 0), x0 - 4, y1 - 5);
      if (yMin < 0 && yMax > 0) p.text('0', x0 - 4, Y(0));
      p.textAlign(p.CENTER, p.TOP);
      for (let tt = 2; tt <= TMAX; tt += 2) p.text(tt, X(tt), y1 + 1);
      p.textAlign(p.LEFT, p.TOP); p.textSize(11); p.fill(11, 19, 36); p.text(label, x0 + 6, y0 + 3);
      p.textAlign(p.RIGHT, p.TOP); p.text(T.t, x1 - 2, y1 - 14);
      const clip = v => Math.max(yMin, Math.min(yMax, v));
      if (tgtFn) {                                         // zadato kretanje (izazov) – isprekidano
        p.noFill(); p.stroke(148, 163, 184); p.strokeWeight(2); p.drawingContext.setLineDash([6, 5]); p.beginShape();
        for (let tt = 0; tt <= TMAX + 1e-9; tt += 0.1) p.vertex(X(tt), Y(clip(tgtFn(tt))));
        p.endShape(); p.drawingContext.setLineDash([]);
        p.noStroke(); p.fill(100, 116, 139); p.textSize(10); p.textAlign(p.RIGHT, p.TOP); p.text('- - ' + T.goal, x1 - 2, y0 + 3);
      }
      p.noFill(); p.stroke(...color); p.strokeWeight(2.5); p.beginShape();
      trace.forEach(o => p.vertex(X(o.t), Y(clip(key === 'a' ? a : o[key]))));
      p.endShape();
    }

    p.draw = () => {
      if (running) {
        const dt = Math.min(p.deltaTime / 1000, 0.05);
        t = Math.min(t + dt, TMAX);
        const s = pos(t);
        trace.push({ t, s, v: vel(t) });
        if (t >= TMAX || s < 0 || s > 100) { done = true; setRun(false); if (s < 0 || s > 100) $('kg-poruka').textContent = T.left; }
      }
      const Wd = p.width;
      p.background(248, 250, 252);
      // put sa oznakama na svakih 10 m
      const rx0 = 20, rx1 = Wd - 20, RX = s => rx0 + Math.max(-3, Math.min(103, s)) / 100 * (rx1 - rx0);
      const Y0 = 18;                                       // put je pomeren naniže, iznad je red sa t, s i v
      p.noStroke(); p.fill(51, 65, 85); p.rect(0, Y0 + 44, Wd, 18);
      p.stroke(248, 250, 252); p.strokeWeight(2); p.drawingContext.setLineDash([10, 10]); p.line(0, Y0 + 53, Wd, Y0 + 53); p.drawingContext.setLineDash([]);
      p.noStroke(); p.fill(100, 116, 139); p.textSize(10); p.textAlign(p.CENTER, p.TOP);
      for (let m = 0; m <= 100; m += 10) { p.rect(RX(m) - 0.5, Y0 + 62, 1, 5); if (m % 20 === 0 || Wd > 420) p.text(m, RX(m), Y0 + 68); }
      // automobil
      const s = pos(t), v = vel(t), cx = RX(s), dir = v < 0 ? -1 : 1;
      p.fill(249, 115, 22); p.rect(cx - 16, Y0 + 30, 32, 12, 4); p.rect(cx - 9 + dir * 2, Y0 + 22, 16, 10, 3);
      p.fill(11, 19, 36); p.circle(cx - 9, Y0 + 43, 9); p.circle(cx + 9, Y0 + 43, 9);
      // strelice brzine (zelena) i ubrzanja (crvena)
      const arrow = (val, k, y, col) => {
        if (Math.abs(val) < 1e-9) return;
        const L = Math.max(-90, Math.min(90, val * k));
        p.stroke(...col); p.strokeWeight(3); p.line(cx, y, cx + L, y);
        p.noStroke(); p.fill(...col); const d = Math.sign(L);
        p.triangle(cx + L, y, cx + L - d * 7, y - 5, cx + L - d * 7, y + 5);
      };
      arrow(v, 4, Y0 + 14, [22, 163, 74]); arrow(a, 18, Y0 + 5, [220, 38, 38]);
      p.noStroke(); p.fill(11, 19, 36); p.textSize(12); p.textAlign(p.LEFT, p.TOP);
      p.text('t = ' + fmt(t, 1) + ' s   s = ' + fmt(s, 1) + ' m   v = ' + fmt(v, 1) + ' m/s', 8, 2);
      // grafici
      const vr = vRange(), tg = target;
      let y = ROAD + 4;
      graph(y, T.s, 0, 100, 's', [59, 130, 246], tg && tg.g === 's' ? tt => tg.s0 + tg.v0 * tt + tg.a * tt * tt / 2 : null); y += GH + GAP;
      graph(y, T.v, vr[0], vr[1], 'v', [22, 163, 74], tg && tg.g === 'v' ? tt => tg.v0 + tg.a * tt : null); y += GH + GAP;
      graph(y, T.a, -2.5, 2.5, 'a', [220, 38, 38], null);
    };
  };
  if (window.p5 && document.getElementById('kg-platno')) new p5(sketch);
})();
