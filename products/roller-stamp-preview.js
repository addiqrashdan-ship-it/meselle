/* The complete roller stamp for the product picker: roller, axle, arms and grip, rolling across paper and printing "meselle".
   Same scene as the 3D picture on roller-stamp.html. It is not a product by itself: core/app.js asks for MZ.stampHero(core)
   when the "Roller stamp maker" card is shown, and calls tick(viewer, seconds, firstPartIndex) every frame. */
(function () {
  MZ.stampHero = function (core) {
    var GLV = core.GLV, MB = GLV.MB, SH = window.STAMPH, R = SH ? SH.D / 2 : 15, HW = SH ? SH.H / 2 : 20, L = SH ? SH.C : 2 * Math.PI * R, X0 = SH ? -L / 2 : -47, TILT = 0.42, SEG = 64, PH = SH ? L / 2 + 48 : 95;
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
    function heart(c, x, y, sz) {
      c.beginPath(); c.moveTo(x, y + sz * 0.9); c.bezierCurveTo(x - sz * 1.3, y, x - sz * 0.7, y - sz * 1.1, x, y - sz * 0.35); c.bezierCurveTo(x + sz * 0.7, y - sz * 1.1, x + sz * 1.3, y, x, y + sz * 0.9); c.fill();
    }
    function drawInk() {
      var c = ink.getContext('2d'); c.clearRect(0, 0, TW, TH); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      var unit = TW / 2, px = 200; c.font = '800 ' + px + 'px Montserrat, Arial, sans-serif'; var w = c.measureText('meselle').width; px = px * unit * 0.66 / w;
      c.font = '800 ' + px + 'px Montserrat, Arial, sans-serif'; var m = c.measureText('meselle'), asc = m.actualBoundingBoxAscent, dsc = m.actualBoundingBoxDescent;
      for (var n = 0; n < 2; n++) { c.fillText('meselle', n * unit + unit * 0.36, TH / 2 + (asc - dsc) / 2); heart(c, n * unit + unit * 0.84, TH / 2, TH * 0.13); }
    }
    drawInk();
    var side = new MB(), caps = new MB();
    cyl(side, R, -HW, HW, function (p) { var th = Math.atan2(p[1], p[0]); th = (th + 6.2831853) % 6.2831853; return [th / 6.2831853, (p[2] + HW) / (2 * HW)]; });
    disc(caps, R, -HW); disc(caps, R, HW);
    // handle: the engineered yoke and round grip from the stamp page, else the plain first design
    function dec64(b, Cls) { var bin = atob(b), u = new Uint8Array(bin.length), k; for (k = 0; k < bin.length; k++) u[k] = bin.charCodeAt(k); return new Cls(u.buffer); }
    function meshPart(m, col, spec) {
      var q = dec64(m.v, Int16Array), f = dec64(m.i, Uint16Array), n = q.length / 3, pos = new Float32Array(n * 8), k, a, b, c, ux, uy, uz, vx, vy, vz, nx, ny, nz;
      for (k = 0; k < n; k++) { pos[k * 8] = q[k * 3] * m.s + m.c[0]; pos[k * 8 + 1] = q[k * 3 + 1] * m.s + m.c[1]; pos[k * 8 + 2] = q[k * 3 + 2] * m.s + m.c[2]; }
      for (k = 0; k < f.length; k += 3) {
        a = f[k] * 8; b = f[k + 1] * 8; c = f[k + 2] * 8; ux = pos[b] - pos[a]; uy = pos[b + 1] - pos[a + 1]; uz = pos[b + 2] - pos[a + 2]; vx = pos[c] - pos[a]; vy = pos[c + 1] - pos[a + 1]; vz = pos[c + 2] - pos[a + 2];
        nx = uy * vz - uz * vy; ny = uz * vx - ux * vz; nz = ux * vy - uy * vx;
        [a, b, c].forEach(function (o) { pos[o + 5] += nx; pos[o + 6] += ny; pos[o + 7] += nz; });
      }
      for (k = 0; k < n; k++) { var l = Math.hypot(pos[k * 8 + 5], pos[k * 8 + 6], pos[k * 8 + 7]) || 1; pos[k * 8 + 5] /= l; pos[k * 8 + 6] /= l; pos[k * 8 + 7] /= l; }
      return { stride: 8, pos: pos, idx: f, col: col, pat: 0, bump: 0, spec: spec };
    }
    var handleParts, TAN = [0.85, 0.71, 0.55];
    if (SH) {
      var d = SH.dims, knob = new MB(), bolt = new MB(), kz0 = d.zo + 2.5, kz1 = d.knobFace, kk, ka, kb;
      cyl(knob, d.Rko, kz0, kz1); disc(knob, d.Rko, kz1); disc(knob, d.Rko, kz0); cyl(knob, d.tubeOD / 2, -d.zi, kz0);
      for (kk = 0; kk < 6; kk++) { ka = kk * Math.PI / 3; kb = (kk + 1) * Math.PI / 3; bolt.q([4.04 * Math.cos(ka), 4.04 * Math.sin(ka), -d.zo - 0.2], [4.04 * Math.cos(kb), 4.04 * Math.sin(kb), -d.zo - 0.2], [4.04 * Math.cos(kb), 4.04 * Math.sin(kb), -d.zo - 3], [4.04 * Math.cos(ka), 4.04 * Math.sin(ka), -d.zo - 3]); }
      handleParts = [meshPart(SH.yoke, BLACK, 0.4), meshPart(SH.grip, BLACK, 0.4), part(knob, TAN, { spec: 0.35 }), part(bolt, METAL, { spec: 0.7 })];
    } else {
      var hd = new MB(); cyl(hd, 2.2, -29, 29); hd.box(-3.2, -3, -29, 3.2, 54, -23); hd.box(-3.2, -3, 23, 3.2, 54, 29);
      var hg = new MB(); hg.box(-5, 52, -29, 5, 60, 29); hg.box(-3.2, 54, -3, 3.2, 62, 3);
      var grip = new MB(); (function () {
        var k, a0, a1, y0 = 68, r = 7;
        for (k = 0; k < SEG; k++) { a0 = k / SEG * 6.2831853; a1 = (k + 1) / SEG * 6.2831853; grip.q([Math.cos(a0) * r, y0 + Math.sin(a0) * r, -30], [Math.cos(a1) * r, y0 + Math.sin(a1) * r, -30], [Math.cos(a1) * r, y0 + Math.sin(a1) * r, 30], [Math.cos(a0) * r, y0 + Math.sin(a0) * r, 30]); }
        var c0 = grip.v(0, y0, -30), c1 = grip.v(0, y0, 30), a = [], b = [];
        for (k = 0; k < SEG; k++) { a.push(grip.v(Math.cos(k / SEG * 6.2831853) * r, y0 + Math.sin(k / SEG * 6.2831853) * r, -30)); b.push(grip.v(Math.cos(k / SEG * 6.2831853) * r, y0 + Math.sin(k / SEG * 6.2831853) * r, 30)); }
        for (k = 0; k < SEG; k++) { grip.tri(c0, a[k], a[(k + 1) % SEG]); grip.tri(c1, b[k], b[(k + 1) % SEG]); }
      })();
      handleParts = [part(hd, METAL, { spec: 0.6 }), part(hg, BLACK, { spec: 0.35 }), part(grip, BLACK, { spec: 0.4 })];
    }
    // paper: the printed word shows on its top as the roller passes
    var pt = new MB(), pb = new MB(), pu = function (x, z) { return [(x - X0) / L, (z + HW) / (2 * HW)]; };
    var A = pu(-PH, -44), B = pu(PH, -44), C = pu(PH, 44), D = pu(-PH, 44);
    var a = pt.v(-PH, 0.02, -44, A[0], A[1]), b = pt.v(PH, 0.02, -44, B[0], B[1]), c = pt.v(PH, 0.02, 44, C[0], C[1]), d = pt.v(-PH, 0.02, 44, D[0], D[1]); pt.tri(a, b, c); pt.tri(a, c, d);
    pb.box(-PH, -1.2, -44, PH, 0, 44);
    var table = new MB(); table.box(-230, -3, -160, 230, -1.2, 160);
    var parts = [
      part(table, [0.2, 0.19, 0.18], { spec: 0.05 }), part(pb, PAPER, { spec: 0.05 }), part(pt, PAPER, { spec: 0.05, bump: 0, tex: rev, texCol: INK }),
      part(side, SAND, { spec: 0.2, bump: 1.6, tex: ink, texCol: INK, mat: T(0, R, 0) }), part(caps, SAND, { spec: 0.2, mat: T(0, R, 0) }),
    ].concat(handleParts);
    parts.forEach(function (q) { q.nopick = true; });
    var ease = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
    var CYC = 8, T0 = 0.9, T1 = 6.1, lastFrac = -1;
    function set(v, off, x, frac) {
      var rho = -Math.PI / 2 - (x - X0) / R, rm = core.MS.mul(T(x, R, 0), RZ(rho)), hm = core.MS.mul(T(x, R, 0), RZ(TILT));
      v.parts[off + 3].mat = rm; v.parts[off + 4].mat = rm; for (var hi = 5; hi < parts.length; hi++) v.parts[off + hi].mat = hm;
      if (Math.abs(frac - lastFrac) > 0.0015) {
        lastFrac = frac; var cx = rev.getContext('2d'); cx.clearRect(0, 0, TW, TH);
        if (frac > 0) { cx.save(); cx.beginPath(); cx.rect(0, 0, TW * Math.min(1, frac), TH); cx.clip(); cx.drawImage(ink, 0, 0); cx.restore(); }
        v.retex(off + 2, rev);
      }
      v.dirty = true;
    }
    if (document.fonts && document.fonts.load) document.fonts.load('800 100px Montserrat', 'meselle').then(function () { drawInk(); lastFrac = -1; }).catch(function () {});
    return {
      parts: parts, cam: SH ? { yaw: 0.32, pitch: 0.3, dist: 440, t: [-6, 60, 0] } : { yaw: 0.32, pitch: 0.36, dist: 250, t: [4, 32, 0] },
      tick: function (v, secs, off) { var t = secs % CYC, k = t < T0 ? 0 : t > T1 ? 1 : ease((t - T0) / (T1 - T0)); set(v, off || 0, X0 + k * L, k); }
    };
  };
})();
