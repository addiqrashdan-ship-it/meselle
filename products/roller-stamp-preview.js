/* The complete roller stamp for the product picker: roller, axle, arms and grip, rolling across paper and printing "meselle".
   Same scene as the 3D picture on roller-stamp.html. It is not a product by itself: core/app.js asks for MZ.stampHero(core)
   when the "Roller stamp maker" card is shown, and calls tick(viewer, seconds, firstPartIndex) every frame. */
(function () {
  MZ.stampHero = function (core) {
    var GLV = core.GLV, MB = GLV.MB, R = 15, HW = 20, L = 2 * Math.PI * R, X0 = -47, TILT = 0.42, SEG = 64;
    var SAND = [0.88, 0.84, 0.77], INK = [0.1, 0.1, 0.11], BLACK = [0.17, 0.17, 0.18], METAL = [0.62, 0.62, 0.64], PAPER = [0.97, 0.96, 0.93];
    function part(mb, col, o) { var r = mb.out(); o = o || {}; return { pos: r.pos, idx: r.idx, col: col, pat: 0, bump: o.bump, spec: o.spec == null ? 0.25 : o.spec, mat: o.mat, tex: o.tex, texCol: o.texCol }; }
    function T(x, y, z) { return GLV.trans(x, y, z); }
    function RZ(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); }
    function cyl(mb, r, z0, z1, uvf) {
      var k, a0, a1;
      for (k = 0; k < SEG; k++) {
        a0 = k / SEG * 6.2831853; a1 = (k + 1) / SEG * 6.2831853;
        mb.q([Math.cos(a0) * r, Math.sin(a0) * r, z0], [Math.cos(a1) * r, Math.sin(a1) * r, z0], [Math.cos(a1) * r, Math.sin(a1) * r, z1], [Math.cos(a0) * r, Math.sin(a0) * r, z1], uvf);
      }
    }
    function disc(mb, r, z) {
      var c = mb.v(0, 0, z), ids = [], k; for (k = 0; k < SEG; k++) ids.push(mb.v(Math.cos(k / SEG * 6.2831853) * r, Math.sin(k / SEG * 6.2831853) * r, z));
      for (k = 0; k < SEG; k++) mb.tri(c, ids[k], ids[(k + 1) % SEG]);
    }
    // the artwork on the roller: the word "meselle"
    var TW = 1024, TH = Math.round(TW * (2 * HW) / L), ink = document.createElement('canvas'); ink.width = TW; ink.height = TH;
    var rev = document.createElement('canvas'); rev.width = TW; rev.height = TH;
    function drawInk() {
      var c = ink.getContext('2d'); c.clearRect(0, 0, TW, TH); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      var px = 200; c.font = '800 ' + px + 'px Montserrat, Arial, sans-serif'; var w = c.measureText('meselle').width; px = px * TW * 0.8 / w;
      c.font = '800 ' + px + 'px Montserrat, Arial, sans-serif'; var m = c.measureText('meselle'), asc = m.actualBoundingBoxAscent, dsc = m.actualBoundingBoxDescent;
      c.fillText('meselle', TW / 2, TH / 2 + (asc - dsc) / 2);
    }
    drawInk();
    var side = new MB(), caps = new MB();
    cyl(side, R, -HW, HW, function (p) { var th = Math.atan2(p[1], p[0]); th = (th + 6.2831853) % 6.2831853; return [th / 6.2831853, (p[2] + HW) / (2 * HW)]; });
    disc(caps, R, -HW); disc(caps, R, HW);
    // handle: axle, two arms, cross bar and grip (the handle leans back)
    var hd = new MB(); cyl(hd, 2.2, -29, 29); hd.box(-3.2, -3, -29, 3.2, 54, -23); hd.box(-3.2, -3, 23, 3.2, 54, 29);
    var hg = new MB(); hg.box(-5, 52, -29, 5, 60, 29); hg.box(-3.2, 54, -3, 3.2, 62, 3);
    var grip = new MB(); (function () {
      var k, a0, a1, y0 = 68, r = 7;
      for (k = 0; k < SEG; k++) { a0 = k / SEG * 6.2831853; a1 = (k + 1) / SEG * 6.2831853; grip.q([Math.cos(a0) * r, y0 + Math.sin(a0) * r, -30], [Math.cos(a1) * r, y0 + Math.sin(a1) * r, -30], [Math.cos(a1) * r, y0 + Math.sin(a1) * r, 30], [Math.cos(a0) * r, y0 + Math.sin(a0) * r, 30]); }
      var c0 = grip.v(0, y0, -30), c1 = grip.v(0, y0, 30), a = [], b = [];
      for (k = 0; k < SEG; k++) { a.push(grip.v(Math.cos(k / SEG * 6.2831853) * r, y0 + Math.sin(k / SEG * 6.2831853) * r, -30)); b.push(grip.v(Math.cos(k / SEG * 6.2831853) * r, y0 + Math.sin(k / SEG * 6.2831853) * r, 30)); }
      for (k = 0; k < SEG; k++) { grip.tri(c0, a[k], a[(k + 1) % SEG]); grip.tri(c1, b[k], b[(k + 1) % SEG]); }
    })();
    // paper: the printed word shows on its top as the roller passes
    var pt = new MB(), pb = new MB(), pu = function (x, z) { return [(x - X0) / L, (z + HW) / (2 * HW)]; };
    var A = pu(-95, -34), B = pu(95, -34), C = pu(95, 34), D = pu(-95, 34);
    var a = pt.v(-95, 0.02, -34, A[0], A[1]), b = pt.v(95, 0.02, -34, B[0], B[1]), c = pt.v(95, 0.02, 34, C[0], C[1]), d = pt.v(-95, 0.02, 34, D[0], D[1]); pt.tri(a, b, c); pt.tri(a, c, d);
    pb.box(-95, -1.2, -34, 95, 0, 34);
    var table = new MB(); table.box(-230, -3, -160, 230, -1.2, 160);
    var parts = [
      part(table, [0.2, 0.19, 0.18], { spec: 0.05 }), part(pb, PAPER, { spec: 0.05 }), part(pt, PAPER, { spec: 0.05, bump: 0, tex: rev, texCol: INK }),
      part(side, SAND, { spec: 0.2, bump: 1.6, tex: ink, texCol: INK, mat: T(0, R, 0) }), part(caps, SAND, { spec: 0.2, mat: T(0, R, 0) }),
      part(hd, METAL, { spec: 0.6 }), part(hg, BLACK, { spec: 0.35 }), part(grip, BLACK, { spec: 0.4 })
    ];
    parts.forEach(function (q) { q.nopick = true; });
    var ease = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
    var CYC = 8, T0 = 0.9, T1 = 6.1, lastFrac = -1;
    function set(v, off, x, frac) {
      var rho = -Math.PI / 2 - (x - X0) / R, rm = core.MS.mul(T(x, R, 0), RZ(rho)), hm = core.MS.mul(T(x, R, 0), RZ(TILT));
      v.parts[off + 3].mat = rm; v.parts[off + 4].mat = rm; v.parts[off + 5].mat = hm; v.parts[off + 6].mat = hm; v.parts[off + 7].mat = hm;
      if (Math.abs(frac - lastFrac) > 0.0015) {
        lastFrac = frac; var cx = rev.getContext('2d'); cx.clearRect(0, 0, TW, TH);
        if (frac > 0) { cx.save(); cx.beginPath(); cx.rect(0, 0, TW * Math.min(1, frac), TH); cx.clip(); cx.drawImage(ink, 0, 0); cx.restore(); }
        v.retex(off + 2, rev);
      }
      v.dirty = true;
    }
    if (document.fonts && document.fonts.load) document.fonts.load('800 100px Montserrat', 'meselle').then(function () { drawInk(); lastFrac = -1; }).catch(function () {});
    return {
      parts: parts, cam: { yaw: 0.32, pitch: 0.36, dist: 250, t: [4, 32, 0] },
      tick: function (v, secs, off) { var t = secs % CYC, k = t < T0 ? 0 : t > T1 ? 1 : ease((t - T0) / (T1 - T0)); set(v, off || 0, X0 + k * L, k); }
    };
  };
})();
