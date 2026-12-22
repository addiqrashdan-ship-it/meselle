/* Cake topper: flat 2D letters in cute fonts on a pointed stick.
   Pick a font and a look (plain / sticker outline / hearts / stars). Prints flat on the bed, no supports.
   The letter shapes come from the core text-to-mesh helper (core.balloonGeo with the flat option). */
(function () {
  var FONTS = {
    bubble: { n: 'Bubble', css: 'Fredoka', w: 600, bold: 0.6 },
    script: { n: 'Script', css: 'Pacifico', w: 400, bold: 1.4 },
    retro: { n: 'Retro', css: 'Lobster', w: 400, bold: 0.9 },
    cartoon: { n: 'Cartoon', css: 'Chewy', w: 400, bold: 0.5 },
    fat: { n: 'Fat italic', css: 'Shrikhand', w: 400, bold: 0.3 },
    play: { n: 'Playful', css: 'Sniglet', w: 800, bold: 0.5 }
  };
  var LOOKS = { plain: { n: 'Plain', border: 0, deco: '' }, sticker: { n: 'Sticker outline', border: 2.2, deco: '' }, hearts: { n: 'Hearts', border: 2.2, deco: 'heart' }, stars: { n: 'Stars', border: 2.2, deco: 'star' }, spark: { n: 'Sparkles', border: 2.2, deco: 'spark' } };
  var T = 3.2, ZT = 1.6;
  function fontOpt(m) {
    var f = FONTS[m.font] || FONTS.bubble, lk = LOOKS[m.look] || LOOKS.sticker;
    return { font: f.css, weight: f.w, bold: f.bold, border: lk.border, deco: lk.deco, flat: ZT };
  }
  function ensureFont(m, core) {
    var f = FONTS[m.font] || FONTS.bubble, spec = f.w + ' 40px ' + f.css;
    try { if (document.fonts && document.fonts.check && !document.fonts.check(spec)) document.fonts.load(spec, 'Aa').then(function () { cache = null; core.refresh(); }); } catch (e) { }
  }
  // flat pick with a pointed tip (built as its own shell so it fuses with the letters in the slicer)
  function stick(sx, len) {
    var pts = [[-4, 6], [-4, -len + 14], [0, -len], [4, -len + 14], [4, 6]], pos = [], idx = [], i, n = 10, j, a, b, ex, ey, el;
    for (i = 0; i < 5; i++) pos.push(sx + pts[i][0], pts[i][1], ZT, 0, 0, 0, 0, 1);
    for (i = 0; i < 5; i++) pos.push(sx + pts[i][0], pts[i][1], -ZT, 0, 0, 0, 0, -1);
    for (i = 1; i < 4; i++) { idx.push(0, i, i + 1); idx.push(5, 5 + i + 1, 5 + i); }
    for (i = 0; i < 5; i++) {
      j = (i + 1) % 5; a = pts[i]; b = pts[j]; ex = b[0] - a[0]; ey = b[1] - a[1]; el = Math.sqrt(ex * ex + ey * ey) || 1;
      var nx = ey / el, ny = -ex / el;
      pos.push(sx + a[0], a[1], ZT, 0, 0, nx, ny, 0, sx + b[0], b[1], ZT, 0, 0, nx, ny, 0, sx + b[0], b[1], -ZT, 0, 0, nx, ny, 0, sx + a[0], a[1], -ZT, 0, 0, nx, ny, 0);
      idx.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4;
    }
    return { stride: 8, pos: new Float32Array(pos), idx: new Uint16Array(idx) };
  }
  function sticks(runs, W, len) {
    var tg = W > 240 ? [-W * 0.3, W * 0.3] : [0], out = [], used = {};
    tg.forEach(function (t) {
      var best = null, bd = 1e9;
      (runs || []).forEach(function (r, i) { if (r[1] - r[0] < 8.5) return; var c = Math.max(r[0] + 4.5, Math.min(r[1] - 4.5, t)), dd = Math.abs(c - t); if (dd < bd && !used[Math.round(c)]) { bd = dd; best = c; } });
      if (best === null && runs && runs.length) { var rb = runs.slice().sort(function (a, b) { return (b[1] - b[0]) - (a[1] - a[0]); })[0]; best = (rb[0] + rb[1]) / 2; }
      if (best !== null) { used[Math.round(best)] = 1; out.push(stick(best, len)); }
    });
    return out;
  }
  function cylinder(core, r, y0, y1) {
    var mb = new core.GLV.MB(), n = 64, k, ring = [], c0 = mb.v(0, y1, 0), top = [];
    for (k = 0; k < n; k++) { var a0 = k / n * 6.2832, a1 = (k + 1) / n * 6.2832; mb.q([Math.sin(a0) * r, y0, Math.cos(a0) * r], [Math.sin(a1) * r, y0, Math.cos(a1) * r], [Math.sin(a1) * r, y1, Math.cos(a1) * r], [Math.sin(a0) * r, y1, Math.cos(a0) * r]); top.push(mb.v(Math.sin(a0) * r, y1, Math.cos(a0) * r)); }
    for (k = 0; k < n; k++) mb.tri(c0, top[(k + 1) % n], top[k]);
    return mb;
  }
  var cache = null;
  function geo(m, core, cell) {
    var k = [m.txt, m.h, m.font, m.look, cell].join('|');
    if (cache && cache.k === k) return cache.g;
    var g = core.balloonGeo(m.txt, m.h, ZT, true, cell, 12, fontOpt(m));
    cache = { k: k, g: g }; return g;
  }
  MZ.register({
    id: 'topper', name: 'Cake topper', pickName: 'Cake topper',
    desc: 'Type a name or message in a cute font. It prints flat on a pointed stick that goes into the cake.',
    defaults: { w: 100, d: 70, h: 28, txt: 'Happy Bday', font: 'bubble', look: 'hearts', col: 'pink', peg: 0 },
    colors: 'silk', peg: false, askPrice: true, use: { w: false },
    controls: [
      { key: 'txt', type: 'text', label: 'Your text', max: 14, placeholder: 'e.g. Happy Bday', allow: "A-Za-z0-9!?&+\\-.,' " },
      { key: 'font', type: 'seg', label: 'Font', options: Object.keys(FONTS).map(function (k) { return [k, FONTS[k].n]; }) },
      { key: 'look', type: 'seg', label: 'Look', options: Object.keys(LOOKS).map(function (k) { return [k, LOOKS[k].n]; }) }
    ],
    limits: function () { return { w: [40, 600], d: [30, 150], h: [20, 100] }; },
    labels: function () { return { w: 'Width', d: 'Stick length (mm)', h: 'Letter height (mm)' }; },
    title: function () { return 'cake topper'; },
    dims: function (m) { return 'text "' + String(m.txt || '') + '", ' + (FONTS[m.font] || FONTS.bubble).n.toLowerCase() + ' font, ' + (LOOKS[m.look] || LOOKS.sticker).n.toLowerCase() + ', letter height ' + m.h + ' mm, stick length ' + m.d + ' mm, flat 3.2 mm thick'; },
    build: function (m, core) {
      var MS = core.MS, col = MS.COLS[m.col] || MS.COLS.pink, cell, est, g, lift = m.d, parts = [], ss, cakeTop, cr;
      ensureFont(m, core);
      est = Math.max(3, String(m.txt || '').length) * m.h * 0.8; cell = Math.max(0.5, Math.sqrt(est * m.h * 1.6 / 170000));
      g = geo(m, core, Math.round(cell * 100) / 100);
      parts.push({ stride: 8, pos: g.pos, idx: g.idx, col: col, pat: 0, spec: 0.45, bump: 0, mat: MS.T(0, lift, 0) });
      sticks(g.runs, g.W, m.d).forEach(function (sg) { sg.col = col; sg.pat = 0; sg.spec = 0.45; sg.bump = 0; sg.mat = MS.T(0, lift, 0); parts.push(sg); });
      // a little cake so people see how it is used: the stick goes in, about 25 mm of it shows
      cakeTop = Math.max(6, lift - 25); cr = 90;
      var cake = MS.part(cylinder(core, cr, 0, cakeTop), [0.86, 0.74, 0.60], { spec: 0.1 }); cake.nopick = true; parts.push(cake);
      var icing = MS.part(cylinder(core, cr + 1.2, Math.max(0, cakeTop - 9), cakeTop), [1, 0.78, 0.84], { spec: 0.3 }); icing.nopick = true; parts.push(icing);
      var W = Math.round(g.W), H = Math.round(g.H);
      return { parts: parts, W: W, D: T, H: H, lift: lift, cy: lift + H / 2, fitH: H + lift, noCard: true, cam: { yaw: 0.3, pitch: 0.2 },
        labs: [{ k: 'k', txt: 'stick ' + m.d + ' mm', p: [W / 2 + 30, lift / 2, 0] }],
        exp: { name: 'meselle cake topper', file: 'meselle-topper-' + String(m.txt || 'text').replace(/[^A-Za-z0-9]+/g, '-') + '-' + m.h + 'mm', flat: true, dz: 0, parts: [],
          lazy: function () { var g2 = core.balloonGeo(m.txt, m.h, ZT, true, 0.4, 12, fontOpt(m)), out = [{ stride: 8, pos: g2.pos, idx: g2.idx }]; this.dz = g2.zmax; sticks(g2.runs, g2.W, m.d).forEach(function (sg) { out.push({ stride: 8, pos: sg.pos, idx: sg.idx }); }); return out; } } };
    },
    preview: function (core) {
      var MS = core.MS, m = { txt: 'Hi!', h: 50, font: 'bubble', look: 'hearts' }, g = core.balloonGeo(m.txt, m.h, ZT, true, 0.9, 12, fontOpt(m)), out = [];
      out.push({ stride: 8, pos: g.pos, idx: g.idx, col: MS.COLS.pink, pat: 0, spec: 0.45, bump: 0, mat: MS.T(0, 60, 0) });
      sticks(g.runs, g.W, 60).forEach(function (sg) { sg.col = MS.COLS.pink; sg.pat = 0; sg.spec = 0.45; sg.bump = 0; sg.mat = MS.T(0, 60, 0); out.push(sg); });
      return out;
    }
  });
})();
