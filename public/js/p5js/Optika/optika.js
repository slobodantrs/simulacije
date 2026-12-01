// 01.12.2026 – Prioritet 4.7: geometrijska optika (p5.js, instance mode) – simulacije.svetprogramiranja.com
// Režimi: odbijanje od ravnog ogledala; prelamanje (n1 · sin α = n2 · sin β, totalna refleksija);
// sabirno i rasipno sočivo: 1/f = 1/p + 1/l, uvećanje u = l / p (l < 0 – imaginaran lik).
// Konstrukcija lika: svi prelomljeni zraci prolaze kroz lik (realan) ili njihovi produžeci (imaginaran).
// Kontrole su u HTML-u strane (id: op-…), tekst prema <html lang>.
(function () {
  'use strict';
  const EN = /^en/i.test(document.documentElement.lang || '');
  const T = EN
    ? { inc: 'angle of incidence α', refl: 'angle of reflection', refr: 'angle of refraction β', total: 'TOTAL INTERNAL REFLECTION', crit: 'critical angle',
        normal: 'normal', mirror: 'mirror', obj: 'object', img: 'image', inf: 'the image is at infinity (rays are parallel)',
        real: 'real', virt: 'virtual', inv: 'inverted', up: 'upright', big: 'magnified', small: 'reduced', same: 'same size', none: 'no total reflection (n₁ ≤ n₂)' }
    : { inc: 'upadni ugao α', refl: 'odbojni ugao', refr: 'prelomni ugao β', total: 'TOTALNA REFLEKSIJA', crit: 'granični ugao',
        normal: 'normala', mirror: 'ogledalo', obj: 'predmet', img: 'lik', inf: 'lik je u beskonačnosti (zraci su paralelni)',
        real: 'realan', virt: 'imaginaran', inv: 'obrnut', up: 'uspravan', big: 'uvećan', small: 'umanjen', same: 'iste veličine', none: 'nema totalne refleksije (n₁ ≤ n₂)' };
  const $ = id => document.getElementById(id);
  const fmt = (x, d) => { const s = x.toFixed(d); return EN ? s : s.replace('.', ','); };
  const DEG = Math.PI / 180;

  const sketch = p => {
    let mode = 'odb', a = 40 * DEG, n1 = 1, n2 = 1.33, f = 10, pp = 30;
    const W = () => Math.min(680, $('op-platno').clientWidth || 680);
    const H = 360;

    function readControls() {
      mode = $('op-mod').value; a = parseFloat($('op-ugao').value) * DEG;
      n1 = parseFloat($('op-n1').value); n2 = parseFloat($('op-n2').value);
      f = parseFloat($('op-f').value) * (mode === 'ras' ? -1 : 1); pp = parseFloat($('op-p').value);
      $('op-ugao-v').textContent = Math.round(a / DEG) + '°';
      $('op-f-v').textContent = fmt(f, 0) + ' cm'; $('op-p-v').textContent = fmt(pp, 0) + ' cm';
      $('op-g-ugao').style.display = (mode === 'odb' || mode === 'pre') ? '' : 'none';
      $('op-g-n').style.display = mode === 'pre' ? '' : 'none';
      $('op-g-soc').style.display = (mode === 'sab' || mode === 'ras') ? '' : 'none';
    }
    p.setup = () => {
      p.createCanvas(W(), H).parent('op-platno');
      p.textFont('Inter');
      ['op-mod', 'op-ugao', 'op-n1', 'op-n2', 'op-f', 'op-p'].forEach(id => $(id).addEventListener('input', readControls));
      readControls();
    };
    p.windowResized = () => p.resizeCanvas(W(), H);

    const ray = (x1, y1, x2, y2, col, wt, dash) => {
      p.stroke(...col); p.strokeWeight(wt || 2.5); if (dash) p.drawingContext.setLineDash([6, 5]);
      p.line(x1, y1, x2, y2); p.drawingContext.setLineDash([]);
    };
    const head = (x1, y1, x2, y2, col) => {          // strelica na sredini zraka
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return;
      const ux = (x2 - x1) / L, uy = (y2 - y1) / L; p.noStroke(); p.fill(...col);
      p.triangle(mx + 7 * ux, my + 7 * uy, mx - 5 * ux - 5 * uy, my - 5 * uy + 5 * ux, mx - 5 * ux + 5 * uy, my - 5 * uy - 5 * ux);
    };
    const arc = (cx, cy, r, from, to, col, lab) => {  // ugao u odnosu na uspravnu osu (0 = naviše), smer kazaljke
      p.noFill(); p.stroke(...col); p.strokeWeight(1.5);
      p.arc(cx, cy, 2 * r, 2 * r, Math.min(from, to) - Math.PI / 2, Math.max(from, to) - Math.PI / 2);
      const m = (from + to) / 2; p.noStroke(); p.fill(...col); p.textSize(12); p.textAlign(p.CENTER, p.CENTER);
      p.text(lab, cx + (r + 14) * Math.sin(m), cy - (r + 14) * Math.cos(m));
    };

    function boundaryScene(withN) {
      const Wd = p.width, Ox = Wd / 2, Oy = withN ? H / 2 + 10 : H - 90, R = Math.min(Wd / 2 - 20, 170);
      const yel = [234, 179, 8], blu = [59, 130, 246];
      if (withN) {
        p.noStroke(); p.fill(240, 249, 255, n1 > 1.01 ? 255 : 0); p.rect(0, 40, Wd, Oy - 40);
        p.fill(186, 230, 253, 90 + 60 * Math.min(n2 - 1, 1.4)); p.rect(0, Oy, Wd, H - Oy);
        p.fill(51, 65, 85); p.textSize(12); p.textAlign(p.LEFT, p.TOP);
        p.text('n₁ = ' + fmt(n1, 2), 10, Oy - 22); p.text('n₂ = ' + fmt(n2, 2), 10, Oy + 8);
      } else {
        p.noStroke(); p.fill(148, 163, 184); p.rect(Wd / 2 - 160, Oy, 320, 10);
        p.fill(100, 116, 139); p.textSize(11); p.textAlign(p.LEFT, p.TOP); p.text(T.mirror, Wd / 2 + 110, Oy + 14);
      }
      ray(Ox, Oy - R - 10, Ox, Oy + (withN ? R : 0) + 10, [148, 163, 184], 1, true);
      p.noStroke(); p.fill(148, 163, 184); p.textSize(10); p.textAlign(p.LEFT, p.TOP); p.text(T.normal, Ox + 4, Oy - R * 0.6);   // niže, da se ne preklapa sa tekstom gore levo
      const sx = Ox - R * Math.sin(a), sy = Oy - R * Math.cos(a);
      ray(sx, sy, Ox, Oy, yel, 3); head(sx, sy, Ox, Oy, yel);
      arc(Ox, Oy, 46, -a, 0, [180, 83, 9], 'α');
      const lines = [T.inc + ' = ' + Math.round(a / DEG) + '°'];
      if (!withN) {
        const rx = Ox + R * Math.sin(a), ry = Oy - R * Math.cos(a);
        ray(Ox, Oy, rx, ry, yel, 3); head(Ox, Oy, rx, ry, yel); arc(Ox, Oy, 46, 0, a, [180, 83, 9], 'α\'');
        lines.push(T.refl + ' = ' + Math.round(a / DEG) + '°');
      } else {
        const s = n1 * Math.sin(a) / n2, crit = n1 > n2 ? Math.asin(n2 / n1) : null;
        const rx = Ox + R * Math.sin(a), ry = Oy - R * Math.cos(a);
        if (s <= 1) {
          const b = Math.asin(s), bx = Ox + R * Math.sin(b), by = Oy + R * Math.cos(b);
          ray(Ox, Oy, rx, ry, [234, 179, 8, 90], 1.5); ray(Ox, Oy, bx, by, yel, 3); head(Ox, Oy, bx, by, yel);
          p.noFill(); p.stroke(...blu); p.strokeWeight(1.5); p.arc(Ox, Oy, 92, 92, Math.PI / 2 - b, Math.PI / 2);
          p.noStroke(); p.fill(...blu); p.textSize(12); p.textAlign(p.CENTER, p.CENTER); p.text('β', Ox + 60 * Math.sin(b / 2), Oy + 60 * Math.cos(b / 2));
          lines.push('n₁ · sin α = n₂ · sin β  →  ' + T.refr + ' = ' + fmt(b / DEG, 1) + '°');
        } else {
          ray(Ox, Oy, rx, ry, yel, 3); head(Ox, Oy, rx, ry, yel);
          lines.push(T.total);
        }
        lines.push(crit ? T.crit + ' = ' + fmt(crit / DEG, 1) + '°' : T.none);
      }
      p.noStroke(); p.fill(11, 19, 36); p.textSize(p.width < 420 ? 11 : 13); p.textAlign(p.LEFT, p.TOP);
      lines.forEach((s, i) => p.text(s, 10, 6 + i * 17));
    }

    function lensScene() {
      const Wd = p.width, yA = H / 2 + 20, x0 = Wd * 0.5, s = (x0 - 24) / 50, ho = 50;
      const xo = x0 - pp * s, yTop = yA - ho;
      // osa, sočivo, žiže
      ray(0, yA, Wd, yA, [148, 163, 184], 1);
      p.stroke(59, 130, 246); p.strokeWeight(3); p.line(x0, yA - 120, x0, yA + 120);
      p.noStroke(); p.fill(59, 130, 246);
      const tip = (y, d) => p.triangle(x0, y, x0 - 8, y - 8 * d, x0 + 8, y - 8 * d);
      if (f > 0) { tip(yA - 122, -1); tip(yA + 122, 1); } else { tip(yA - 112, 1); tip(yA + 112, -1); }
      [-1, 1].forEach(k => { const xf = x0 + k * Math.abs(f) * s; p.fill(220, 38, 38); p.circle(xf, yA, 7); p.textSize(11); p.textAlign(p.CENTER, p.TOP); p.text(k < 0 ? 'F' : 'F\'', xf, yA + 6); });
      // predmet
      ray(xo, yA, xo, yTop, [22, 163, 74], 3); p.noStroke(); p.fill(22, 163, 74); p.triangle(xo, yTop - 4, xo - 6, yTop + 6, xo + 6, yTop + 6);
      // lik iz jednačine sočiva
      const inv = 1 / f - 1 / pp, atInf = Math.abs(inv) < 1e-9, l = atInf ? Infinity : 1 / inv, u = atInf ? Infinity : l / pp;
      const xi = x0 + l * s, yi = yA + ho * (l / pp);            // l > 0: obrnut (ispod ose), l < 0: uspravan
      // tri karakteristična zraka: paralelan osi, kroz centar, kroz (ka) žiži
      const xF = x0 - f * s;
      const hits = [yTop, yA];
      if (Math.abs(xF - xo) > 1e-6) hits.push(yTop + (yA - yTop) * (x0 - xo) / (xF - xo));
      const cols = [[234, 179, 8], [249, 115, 22], [168, 85, 247]];
      hits.forEach((yl, i) => {
        if (Math.abs(yl - yA) > 140) return;
        ray(xo, yTop, x0, yl, cols[i], 2); head(xo, yTop, x0, yl, cols[i]);
        let dx, dy;
        if (atInf) { dx = x0 - xo; dy = yA - yTop; }                  // paralelno zraku kroz centar
        else if (l > 0) { dx = xi - x0; dy = yi - yl; }
        else { dx = x0 - xi; dy = yl - yi; ray(xi, yi, x0, yl, cols[i], 1.5, true); }
        const L = Math.hypot(dx, dy), k = (Wd - x0 + 400) / Math.max(Math.abs(dx), 1e-6);
        ray(x0, yl, x0 + dx * k, yl + dy * k, cols[i], 2); head(x0, yl, x0 + dx / L * 80, yl + dy / L * 80, cols[i]);
      });
      // lik
      if (!atInf && xi > -50 && xi < Wd + 50) {
        ray(xi, yA, xi, yi, [220, 38, 38], 3, l < 0);
        p.noStroke(); p.fill(220, 38, 38); const d = yi < yA ? -1 : 1; p.triangle(xi, yi + 4 * d, xi - 6, yi - 6 * d, xi + 6, yi - 6 * d);
      }
      p.noStroke(); p.fill(22, 163, 74); p.textSize(11); p.textAlign(p.CENTER, p.BOTTOM); p.text(T.obj, xo, yTop - 8);   // iznad strelice, da se ne preklapa sa oznakom F
      const lines = ['f = ' + fmt(f, 0) + ' cm,  p = ' + fmt(pp, 0) + ' cm'];
      if (atInf) lines.push(T.inf);
      else {
        const m = Math.abs(u), size = Math.abs(m - 1) < 1e-6 ? T.same : (m > 1 ? T.big : T.small);
        lines.push('1/f = 1/p + 1/l  →  l = ' + fmt(l, 1) + ' cm,  u = ' + fmt(m, 2));
        lines.push(T.img + ': ' + (l > 0 ? T.real + ', ' + T.inv : T.virt + ', ' + T.up) + ', ' + size);
      }
      p.fill(11, 19, 36); p.textSize(p.width < 420 ? 11 : 13); p.textAlign(p.LEFT, p.TOP);
      lines.forEach((s2, i) => p.text(s2, 10, 6 + i * 17));
    }

    p.draw = () => {
      p.background(248, 250, 252);
      if (mode === 'odb') boundaryScene(false);
      else if (mode === 'pre') boundaryScene(true);
      else lensScene();
    };
  };
  if (window.p5 && document.getElementById('op-platno')) new p5(sketch);
})();
