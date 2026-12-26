/* The front page: a small 3D room with every meselle product in it.
   core/app.js calls MZ.homeRoom(viewer, narrow) once the viewer exists. Everything here is built from the same meshes the
   designers use (pegboard, trays, cups, stand, wraps, raiser, balloon letters, keychain, holster, concrete roller, roller stamp).
   Units are millimetres, x right, y up, z toward the viewer. Floor is y = 0, the back wall is the plane z = -60. */
(function () {
  'use strict';
  window.MZ = window.MZ || {};
  var H = null, MS, GLV;

  var I4 = null;
  function mulM(a, b) { return MS.mul(a, b); }
  function cl(p, M) { var q = {}, k; for (k in p) q[k] = p[k]; q.mat = M ? mulM(M, p.mat || MS.T(0, 0, 0)) : (p.mat || MS.T(0, 0, 0)); return q; }
  function RX(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); }
  function RZ(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); }
  function basis(x, y, z, o) { return new Float32Array([x[0], x[1], x[2], 0, y[0], y[1], y[2], 0, z[0], z[1], z[2], 0, o[0], o[1], o[2], 1]); }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }

  // ----- small builders -----
  function box(col, x0, y0, z0, x1, y1, z1, o) { var mb = new GLV.MB(); mb.box(x0, y0, z0, x1, y1, z1); return MS.part(mb, col, o || { spec: 0.12 }); }
  function cylZ(col, cx, cy, z0, z1, r0, r1, o, seg) {
    var mb = new GLV.MB(), n = seg || 20, a = [], b = [], k, t0, t1;
    for (k = 0; k < n; k++) { t0 = k / n * 6.2831853; a.push(mb.v(cx + r0 * Math.cos(t0), cy + r0 * Math.sin(t0), z0)); b.push(mb.v(cx + r1 * Math.cos(t0), cy + r1 * Math.sin(t0), z1)); }
    for (k = 0; k < n; k++) { var k2 = (k + 1) % n; mb.quad(a[k], a[k2], b[k2], b[k]); }
    var c0 = mb.v(cx, cy, z0), c1 = mb.v(cx, cy, z1);
    for (k = 0; k < n; k++) { var j = (k + 1) % n; mb.tri(c0, a[j], a[k]); mb.tri(c1, b[k], b[j]); }
    return MS.part(mb, col, o || { spec: 0.3 });
  }
  function cylY(col, cx, cz, y0, y1, r0, r1, o, seg) {
    var mb = new GLV.MB(), n = seg || 20, a = [], b = [], k, t0;
    for (k = 0; k < n; k++) { t0 = k / n * 6.2831853; a.push(mb.v(cx + r0 * Math.cos(t0), y0, cz + r0 * Math.sin(t0))); b.push(mb.v(cx + r1 * Math.cos(t0), y1, cz + r1 * Math.sin(t0))); }
    for (k = 0; k < n; k++) { var k2 = (k + 1) % n; mb.quad(a[k2], a[k], b[k], b[k2]); }
    var c0 = mb.v(cx, y0, cz), c1 = mb.v(cx, y1, cz);
    for (k = 0; k < n; k++) { var j = (k + 1) % n; mb.tri(c0, a[k], a[j]); mb.tri(c1, b[j], b[k]); }
    return MS.part(mb, col, o || { spec: 0.3 });
  }
  function quad(col, a, b, c, d, o) { var mb = new GLV.MB(); mb.q(a, b, c, d); return MS.part(mb, col, o || { spec: 0.05 }); }
  function shadow(cx, y, cz, rx, rz, a) {
    var mb = new GLV.MB(), c = mb.v(cx, y, cz), ids = [], k, n = 28;
    for (k = 0; k < n; k++) { var t = k / n * Math.PI * 2; ids.push(mb.v(cx + Math.cos(t) * rx, y, cz + Math.sin(t) * rz)); }
    for (k = 0; k < n; k++) mb.tri(c, ids[k], ids[(k + 1) % n]);
    var p = MS.part(mb, [0.02, 0.015, 0.01], { alpha: a == null ? 0.3 : a, spec: 0 }); p.nopick = true; return p;
  }
  function sphere(R, col) {
    var NL = 26, NO = 64, pos = [], idx = [], i, j;
    for (i = 0; i <= NL; i++) {
      var la = -Math.PI / 2 + Math.PI * i / NL, cy = Math.sin(la), cr = Math.cos(la);
      for (j = 0; j <= NO; j++) {
        var lo = j / NO * Math.PI * 2, nx = cr * Math.cos(lo), nz = cr * Math.sin(lo);
        pos.push(nx * R, cy * R, nz * R, lo * R * 0.8, la * R * 0.8, nx, cy, nz);
      }
    }
    for (i = 0; i < NL; i++) for (j = 0; j < NO; j++) { var a = i * (NO + 1) + j, b = a + 1, c = a + NO + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    return { stride: 8, pos: new Float32Array(pos), idx: new Uint16Array(idx), col: col, pat: 1, bump: 0.8, spec: 0.55, mat: MS.T(0, 0, 0) };
  }
  function tube(pts, r, col) {
    var N = 8, pos = [], idx = [], i, k, prev = null;
    for (i = 0; i < pts.length; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], tl = Math.hypot(t[0], t[1], t[2]) || 1; t = [t[0] / tl, t[1] / tl, t[2] / tl];
      var up = Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], s = cross(t, up), sl = Math.hypot(s[0], s[1], s[2]) || 1; s = [s[0] / sl, s[1] / sl, s[2] / sl]; var u = cross(s, t);
      for (k = 0; k < N; k++) { var an = k / N * Math.PI * 2, nx = s[0] * Math.cos(an) + u[0] * Math.sin(an), ny = s[1] * Math.cos(an) + u[1] * Math.sin(an), nz = s[2] * Math.cos(an) + u[2] * Math.sin(an); pos.push(pts[i][0] + nx * r, pts[i][1] + ny * r, pts[i][2] + nz * r, 0, 0, nx, ny, nz); }
    }
    for (i = 0; i < pts.length - 1; i++) for (k = 0; k < N; k++) { var a0 = i * N + k, b0 = i * N + (k + 1) % N, c0 = a0 + N, d0 = b0 + N; idx.push(a0, c0, b0, b0, c0, d0); }
    return { stride: 8, pos: new Float32Array(pos), idx: new Uint16Array(idx), col: col, pat: 0, spec: 0.2, mat: MS.T(0, 0, 0), nopick: true };
  }
  function bez(p0, p1, p2, p3, n) { var o = [], i; for (i = 0; i <= n; i++) { var t = i / n, u = 1 - t; o.push([0, 1, 2].map(function (k) { return u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]; })); } return o; }

  // phone: rounded slab 71 x 147 x 8, screen toward +z, lock screen lettering on the glass
  function phone(body, glow) {
    var w = 71, h = 147, t = 8, r = 10, SEG = 6, o = [], k, i, mb = new GLV.MB(), mf = new GLV.MB(), cs = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 90], [-w / 2 + r, -h / 2 + r, 180], [w / 2 - r, -h / 2 + r, 270]];
    for (k = 0; k < 4; k++) for (i = 0; i <= SEG; i++) { var a = (cs[k][2] + i / SEG * 90) * Math.PI / 180; o.push([cs[k][0] + Math.cos(a) * r, cs[k][1] + Math.sin(a) * r]); }
    var n = o.length, z0 = -t / 2, z1 = t / 2, c0 = mb.v(0, 0, z0), ids = o.map(function (p) { return mb.v(p[0], p[1], z0); });
    for (k = 0; k < n; k++) { var A = o[k], B = o[(k + 1) % n]; mb.q([A[0], A[1], z0], [B[0], B[1], z0], [B[0], B[1], z1], [A[0], A[1], z1]); }
    for (k = 0; k < n; k++) mb.tri(c0, ids[(k + 1) % n], ids[k]);
    var cf = mb.v(0, 0, z1), fi = o.map(function (p) { return mb.v(p[0], p[1], z1 - 0.05); });
    var body_p = MS.part(mb, body, { spec: 0.5 });
    // screen: slightly smaller rounded face, with a lock-screen alpha mask
    var sw = w - 4, sh = h - 4, sr = 7, so = [], sc = [[sw / 2 - sr, sh / 2 - sr, 0], [-sw / 2 + sr, sh / 2 - sr, 90], [-sw / 2 + sr, -sh / 2 + sr, 180], [sw / 2 - sr, -sh / 2 + sr, 270]];
    for (k = 0; k < 4; k++) for (i = 0; i <= SEG; i++) { var a2 = (sc[k][2] + i / SEG * 90) * Math.PI / 180; so.push([sc[k][0] + Math.cos(a2) * sr, sc[k][1] + Math.sin(a2) * sr]); }
    var uv = function (x, y) { return [(x + sw / 2) / sw, 1 - (y + sh / 2) / sh]; }, u0 = uv(0, 0), cc = mf.v(0, 0, z1 + 0.12, u0[0], u0[1]);
    var fids = so.map(function (p) { var u = uv(p[0], p[1]); return mf.v(p[0], p[1], z1 + 0.12, u[0], u[1]); });
    for (k = 0; k < so.length; k++) mf.tri(cc, fids[k], fids[(k + 1) % so.length]);
    var scr = MS.part(mf, [0.03, 0.04, 0.07], { spec: 0.9, bump: 0.1 });
    var cv = document.createElement('canvas'); cv.width = 256; cv.height = 512; var x = cv.getContext('2d');
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '300 118px Montserrat, "Helvetica Neue", Arial, sans-serif'; x.fillText('9:41', 128, 150);
    x.font = '700 26px Montserrat, Arial, sans-serif'; x.fillStyle = glow || '#8CF0A8'; x.fillText('Charging  \u26A1', 128, 262);
    x.fillStyle = '#fff'; x.globalAlpha = 0.9; x.fillRect(108, 470, 40, 5);
    scr.tex = cv; scr.texCol = [0.92, 0.96, 1];
    var cam = new GLV.MB(); cam.box(-w / 2 + 9, h / 2 - 34, z0 - 0.7, -w / 2 + 33, h / 2 - 10, z0);
    var camp = MS.part(cam, [0.08, 0.08, 0.09], { spec: 0.7 });
    return [body_p, scr, camp];
  }


  // rounded rectangle outline (w x h, corner radius r), same point count every time so outlines can be joined
  function ol(w, h, r, seg) {
    var o = [], k, i, cs = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 90], [-w / 2 + r, -h / 2 + r, 180], [w / 2 - r, -h / 2 + r, 270]];
    for (k = 0; k < 4; k++) for (i = 0; i <= seg; i++) { var an = (cs[k][2] + i / seg * 90) * Math.PI / 180; o.push([cs[k][0] + Math.cos(an) * r, cs[k][1] + Math.sin(an) * r]); }
    return o;
  }
  function capFan(mb, o, z, flip) { var c = mb.v(0, 0, z), ids = o.map(function (p) { return mb.v(p[0], p[1], z); }), n = o.length, k; for (k = 0; k < n; k++) { if (flip) mb.tri(c, ids[(k + 1) % n], ids[k]); else mb.tri(c, ids[k], ids[(k + 1) % n]); } }
  function band(mb, o1, z1, o2, z2) { var n = o1.length, k; for (k = 0; k < n; k++) { var j = (k + 1) % n; mb.q([o1[k][0], o1[k][1], z1], [o1[j][0], o1[j][1], z1], [o2[j][0], o2[j][1], z2], [o2[k][0], o2[k][1], z2]); } }
  // rounded prism from z0 to z1 with a small chamfer c on both faces
  function rprism(w, h, z0, z1, r, c, seg) {
    var mb = new GLV.MB(), o = ol(w, h, r, seg || 6), oi = ol(w - 2 * c, h - 2 * c, Math.max(0.5, r - c), seg || 6);
    band(mb, o, z0 + c, o, z1 - c); band(mb, o, z1 - c, oi, z1); band(mb, o, z0 + c, oi, z0);
    capFan(mb, oi, z1, false); capFan(mb, oi, z0, true); return mb;
  }
  // a closed laptop standing on its edge: aluminium shell with chamfered rounded edges, seam line, ports, glossy lid logo
  function realLaptop() {
    var W = 304, Hh = 212, T = 14, out = [];
    var mb = rprism(W, Hh, -T / 2, T / 2, 13, 2.2, 7), body = MS.part(mb, [0.74, 0.75, 0.78], { spec: 0.95, mat: MS.T(W / 2, Hh / 2, 0) });
    // body was built around its own centre; keep the same box as the old laptop: x -152..152, y 0..212
    body.mat = MS.T(0, Hh / 2, 0); out.push(body);
    var sm = new GLV.MB(), sx = W / 2 - 13, sy = Hh / 2 - 13;
    sm.box(-sx, Hh / 2 - 0.15, -0.5, sx, Hh / 2 + 0.2, 0.5); sm.box(-sx, -Hh / 2 - 0.2, -0.5, sx, -Hh / 2 + 0.15, 0.5);
    sm.box(-W / 2 - 0.2, -sy, -0.5, -W / 2 + 0.15, sy, 0.5); sm.box(W / 2 - 0.15, -sy, -0.5, W / 2 + 0.2, sy, 0.5);
    out.push(MS.part(sm, [0.1, 0.1, 0.11], { spec: 0.2, mat: MS.T(0, Hh / 2, 0) }));
    // hinge band along the bottom edge (the laptop stands on its hinge side) and two rubber feet on the base side
    var hg = new GLV.MB(); hg.box(-120, -Hh / 2 + 1, -T / 2 + 2.4, 120, -Hh / 2 + 9, T / 2 - 2.4);
    out.push(MS.part(hg, [0.32, 0.33, 0.35], { spec: 0.6, mat: MS.T(0, Hh / 2, 0) }));
    // two USB-C ports and a headphone jack on the right edge
    var pt = new GLV.MB(); [60, 85].forEach(function (yy) { pt.box(W / 2 - 0.6, yy - 106 - 1.4, -4.2, W / 2 + 0.1, yy - 106 + 1.4, 4.2); });
    pt.box(W / 2 - 0.6, 128 - 106 - 1.4, -1.4, W / 2 + 0.1, 128 - 106 + 1.4, 1.4);
    out.push(MS.part(pt, [0.03, 0.03, 0.035], { spec: 0.1, mat: MS.T(0, Hh / 2, 0) }));
    // lid: mirror-black logo with the shop name, plus a polished disc emblem
    var lc = document.createElement('canvas'); lc.width = 1024; lc.height = 724; var lx = lc.getContext('2d');
    lx.fillStyle = '#fff'; lx.textAlign = 'center'; lx.textBaseline = 'middle'; lx.font = '800 118px Montserrat, "Helvetica Neue", Arial, sans-serif'; lx.fillText('meselle', 512, 430);
    lx.beginPath(); lx.arc(512, 250, 78, 0, 7); lx.fill();
    var lg = new GLV.MB(); lg.q([-W / 2 + 5, -Hh / 2 + 5, T / 2 + 0.06], [W / 2 - 5, -Hh / 2 + 5, T / 2 + 0.06], [W / 2 - 5, Hh / 2 - 5, T / 2 + 0.06], [-W / 2 + 5, Hh / 2 - 5, T / 2 + 0.06], function (q) { return [(q[0] + W / 2 - 5) / (W - 10), 1 - (q[1] + Hh / 2 - 5) / (Hh - 10)]; });
    var logo = MS.part(lg, [0.74, 0.75, 0.78], { spec: 0.98, bump: 0.15, mat: MS.T(0, Hh / 2, 0) }); logo.tex = lc; logo.texCol = [0.12, 0.12, 0.14]; out.push(logo);
    return out;
  }
  MZ.realLaptop = realLaptop;

  // a friendly orange tabby cat sitting on the floor, built from ellipsoids; faces +z (towards the viewer)
  function ell(col, cx, cy, cz, rx, ry, rz, o) { var p = sphere(1, col); p.spec = (o && o.spec) || 0.15; p.mat = [rx, 0, 0, 0, 0, ry, 0, 0, 0, 0, rz, 0, cx, cy, cz, 1]; p.nopick = true; return p; }
  function earPart(col, sx) { var mb = new GLV.MB(), b = 13, a0 = mb.v(sx * 8, 0, 0), a1 = mb.v(sx * (8 + b), 0, 0), ap = mb.v(sx * (8 + b * 0.35), 26, 2), c0 = mb.v(sx * 8, 0, -7), c1 = mb.v(sx * (8 + b), 0, -7), cp = mb.v(sx * (8 + b * 0.35), 26, -5);
    mb.tri(a0, a1, ap); mb.tri(a0, ap, a1); mb.tri(c0, cp, c1); mb.tri(c0, c1, cp); mb.quad(a0, ap, cp, c0); mb.quad(ap, a1, c1, cp); mb.quad(a1, a0, c0, c1);
    mb.quad(a0, c0, cp, ap); mb.quad(ap, cp, c1, a1); mb.quad(a1, c1, c0, a0); var p = MS.part(mb, col, { spec: 0.1 }); p.nopick = true; return p; }
  function theCat(cx, cz, ang) {
    var OR = [0.93, 0.6, 0.27], OD = [0.78, 0.4, 0.14], CR = [0.98, 0.9, 0.78], PK = [0.95, 0.6, 0.62], out = [], i;
    out.push(ell(OR, 0, 52, -4, 36, 52, 34));                 // body
    out.push(ell(CR, 0, 46, 20, 22, 34, 14));                 // cream chest
    out.push(ell(OR, -30, 26, -6, 16, 26, 28)); out.push(ell(OR, 30, 26, -6, 16, 26, 28)); // haunches
    [-15, 15].forEach(function (x) { var lg = cylY(OR, x, 24, 8, 54, 8.5, 9.5, { spec: 0.15 }, 14); lg.nopick = true; out.push(lg); out.push(ell(CR, x, 6, 29, 10.5, 7, 13)); }); // front legs and paws
    out.push(ell(OR, 0, 124, 12, 31, 28, 28));                // head
    out.push(ell(CR, 0, 113, 33, 15, 11, 9));                 // muzzle
    var e1 = earPart(OR, 1), e2 = earPart(OR, 1); e1.mat = MS.T(10, 143, 12); out.push(e1); var e3 = earPart(OR, -1); e3.mat = MS.T(-10, 143, 12); out.push(e3);
    [-1, 1].forEach(function (sx) { out.push(ell([0.55, 0.85, 0.4], sx * 12, 128, 36, 6.2, 7, 3.2)); out.push(ell([0.04, 0.04, 0.05], sx * 12, 128, 38.6, 2.4, 5.4, 1.2)); out.push(ell([1, 1, 1], sx * 13.6, 130.5, 39.6, 1.4, 1.4, 0.6)); });
    out.push(ell(PK, 0, 118, 41, 3.6, 2.6, 2.4));             // nose
    [-1, 0, 1].forEach(function (k) { out.push(ell(OD, k * 9, 148, 28, 2.6, 1.2, 8)); }); // forehead stripes
    [0, 1, 2].forEach(function (k) { out.push(ell(OD, -35, 62 + k * 12, 4 + k * 0, 1.8, 3.6, 12)); out.push(ell(OD, 35, 62 + k * 12, 4, 1.8, 3.6, 12)); });  // side stripes
    // tail curling round to the front
    var tp = [[-26, 8, -26], [-38, 10, -14], [-47, 10, 4], [-50, 12, 22], [-44, 15, 38], [-32, 20, 48], [-20, 28, 52]];
    for (i = 0; i < tp.length; i++) out.push(ell(i === tp.length - 1 ? CR : (i % 2 ? OD : OR), tp[i][0], tp[i][1] + 6, tp[i][2], 8.2 - i * 0.2, 8.2 - i * 0.2, 8.2 - i * 0.2));
    var M = MS.mul(MS.T(cx, 0, cz), MS.RY(ang));
    out = out.map(function (q) { var c = {}, k; for (k in q) c[k] = q[k]; c.mat = MS.mul(M, q.mat || MS.T(0, 0, 0)); c.nopick = true; return c; });
    out.unshift(shadow(cx, 0.6, cz, 62, 58, 0.28));
    return out;
  }
  // UK-style 20 W USB-C power adapter, plug axis along +z, back at z = 0. Body 44 x 44 x 40 so a wrap-around sleeve fits around it.
  function adapter() {
    var out = [], W = 44, D = 40;
    var bd = rprism(W, W, 0, D, 6, 1.4, 5); out.push(MS.part(bd, [0.95, 0.95, 0.93], { spec: 0.55, mat: MS.T(0, 0, 0) }));
    var pins = new GLV.MB(); pins.box(-3.2, 9, -13, 3.2, 14.5, 0.2); pins.box(-14.2, -13.5, -13, -7.8, -8.5, 0.2); pins.box(7.8, -13.5, -13, 14.2, -8.5, 0.2);
    out.push(MS.part(pins, [0.82, 0.82, 0.84], { spec: 0.9, mat: MS.T(0, 0, 0) }));
    var pr = new GLV.MB(); pr.box(-5.6, -1.9, D - 0.05, 5.6, 1.9, D + 0.25); out.push(MS.part(pr, [0.04, 0.04, 0.05], { spec: 0.2, mat: MS.T(0, 0, 0) }));
    var tg = new GLV.MB(); tg.box(-3.8, -0.45, D + 0.2, 3.8, 0.45, D + 0.4); out.push(MS.part(tg, [0.7, 0.7, 0.72], { spec: 0.8, mat: MS.T(0, 0, 0) }));
    return out;
  }

  // lay a group (parts already positioned in its own space) into the room with a matrix M
  function put(list, parts, M) { var s = list.length; parts.forEach(function (p) { list.push(cl(p, M)); }); return [s, list.length]; }

  // bounding box of a range of parts
  function rbox(list, r) { return H.pbox(list.slice(r[0], r[1])); }

  MZ.homeRoom = function (av, opt) {
    H = MZ.hooks; MS = H.MS; GLV = H.GLV; var C = MS.COLS, narrow = !!(opt && opt.narrow);
    var P = [], prods = [], S = H.dec;
    var WALL = [0.8, 0.76, 0.69], WALL2 = [0.7, 0.66, 0.6], OAK = [0.74, 0.56, 0.38], DARKOAK = [0.5, 0.37, 0.25], WHITE = [0.92, 0.9, 0.86], BLK = [0.16, 0.16, 0.18];
    var RW = 1600, X0 = -600, X1 = 1000, ZB = -60, ZF = 800, RH = 900;

    // --- room shell: floor boards, back wall, left wall, skirting ---
    var bw = 100, nb = Math.round(RW / bw), bi;
    for (bi = 0; bi < nb; bi++) { var fc = bi % 2 ? [0.46, 0.34, 0.24] : [0.5, 0.37, 0.26]; P.push(box(fc, X0 + bi * bw + 0.8, -18, ZB, X0 + (bi + 1) * bw - 0.8, 0, ZF, { spec: 0.14 })); }
    P.push(box([0.3, 0.22, 0.16], X0, -40, ZB, X1, -18, ZF, { spec: 0.05 }));
    P.push(box(WALL, X0, 0, ZB - 22, X1, RH, ZB, { spec: 0.04 }));
    P.push(box(WALL2, X0 - 22, 0, ZB - 22, X0, RH, ZF, { spec: 0.04 }));
    P.push(box(WHITE, X0, 0, ZB, X1, 24, ZB + 7, { spec: 0.2 }));
    P.push(box(WHITE, X0, 0, ZB, X0 + 7, 24, ZF, { spec: 0.2 }));
    P.push(box(WHITE, X0, RH - 14, ZB, X1, RH, ZB + 12, { spec: 0.2 }));

    // --- window on the left wall (z 120..420), light patch on the floor ---

    // --- desk against the back wall ---
    var DX0 = -200, DX1 = 450, DZ1 = 250, DY = 330;
    // wall-mounted floating desk: a flat oak plank on L brackets, held by titanium rainbow screws
    P.push(box(OAK, DX0, DY - 30, ZB, DX1, DY, DZ1, { spec: 0.2 }));
    var STEEL = [0.2, 0.2, 0.22], RB = [[0.95, 0.78, 0.35], [0.35, 0.5, 0.95], [0.7, 0.35, 0.9], [0.3, 0.85, 0.65], [0.95, 0.4, 0.6], [0.95, 0.55, 0.25]], bi2 = 0;
    [DX0 + 70, DX1 - 70].forEach(function (bx) {
      P.push(box(STEEL, bx - 18, DY - 33, ZB, bx + 18, DY - 30, ZB + 190, { spec: 0.6 }));          // horizontal leg under the plank
      P.push(box(STEEL, bx - 18, DY - 150, ZB, bx + 18, DY - 30, ZB + 4, { spec: 0.6 }));           // vertical leg on the wall
      [DY - 132, DY - 96].forEach(function (sy) { [bx - 9, bx + 9].forEach(function (sx) { if (sy === DY - 96 && sx > bx) return; P.push(cylZ(RB[bi2++ % RB.length], sx, sy, ZB + 4, ZB + 8.5, 7.5, 7.5, { spec: 0.9 }, 16)); }); });
    });

    // --- pegboard with tray, two cups and a plate keychain (above the desk's left, real size) ---
    var Gx = -380, PY = 250;
    var pgrp = [], panel = MS.panelPart(H.MODELS.panel, 72, 0); panel.mat = MS.mul(MS.T(Gx, PY, 0), panel.mat); pgrp.push(panel);
    var tr = MS.stretch(S('trayC'), H.TRAYCFG, 160, 80, 30, C.black), c1 = MS.stretch(S('cupB'), H.CUPCFG, 70, 71, 91, C.tan), c2 = MS.stretch(S('cupB'), H.CUPCFG, 70, 71, 91, C.grey);
    tr.part.mat = MS.T(Gx, PY + 205 - tr.tot, 0); c1.part.mat = MS.T(Gx - 60, PY + 125 - c1.tot, -4.5); c2.part.mat = MS.T(Gx + 60, PY + 125 - c2.tot, -4.5);
    pgrp.push(tr.part, c1.part, c2.part);
    var kpl = MS.plate('wide', 3, C.black, H.kText('wide', { l1: 'ABC 1234', l2: 'MESELLE', font: 0, size: 100, th: 3, col: 'black', tcol: 'white' }), H.KCOL.white, 0, 0);
    pgrp.push(box([0.75, 0.75, 0.78], Gx - 4, PY + 74, -46, Gx + 4, PY + 78, -20, { spec: 0.6 }), box([0.75, 0.75, 0.78], Gx - 4, PY + 62, -22, Gx + 4, PY + 78, -18, { spec: 0.6 }));
    kpl.forEach(function (p) { pgrp.push(cl(p, MS.T(Gx, PY + 44, -14))); });
    var r0 = put(P, pgrp, null);
    prods.push({ id: 'peg', name: 'Pegboard organisers', go: 'made', r: [r0[0], r0[1] - 2] });
    var k0 = P.length; // keychain plate counts as its own product
    prods.push({ id: 'key', name: 'Plate keychains', go: 'key', r: [P.length - 2, P.length], box: [Gx - 30, PY + 22, -28, Gx + 30, PY + 70, -8] });

    // --- shelf above the desk with the three wrap sleeves ---
    var SY = 604, SX0 = -190, SX1 = 90;
    P.push(box(OAK, SX0, SY - 14, ZB, SX1, SY, ZB + 100, { spec: 0.2 }));
    P.push(box(DARKOAK, SX0 + 20, SY - 44, ZB, SX0 + 34, SY - 14, ZB + 70, { spec: 0.1 }), box(DARKOAK, SX1 - 34, SY - 44, ZB, SX1 - 20, SY - 14, ZB + 70, { spec: 0.1 }));
    var ws = [['diag', C.black], ['hex', C.blue], ['wave', C.white]], wr0 = P.length;
    var wrR = [];
    ws.forEach(function (w, n) {
      var wrA = P.length;
      var d = S(w[0]), sc = 1.55, x = SX0 + 48 + n * 90;
      P.push(shadow(x, SY + 0.4, ZB + 52, 38, 38, 0.3));
      P.push({ pos: d.pos, idx: d.idx, col: w[1], pat: 0, spec: 0.3, mat: MS.mul(MS.T(x, SY + 12 * sc, ZB + 52), MS.SC(sc)) });
      wrR.push([wrA, P.length]);
    });
    // three 20 W adapters plugged into the wall right of the desk, each wearing a wrap around
    var AX = 540, wsock = [[225, ws[0]], [340, ws[1]], [455, ws[2]]];
    var adR = [];
    wsock.forEach(function (s) {
      var adA = P.length;
      var yc = s[0], wd = S(s[1][0]), spl = new GLV.MB(); spl.box(AX - 44, yc - 44, ZB, AX + 44, yc + 44, ZB + 9);
      P.push(MS.part(spl, [0.93, 0.92, 0.89], { spec: 0.35 }));
      var hl = new GLV.MB(); hl.box(AX - 5, yc + 12, ZB + 9, AX + 5, yc + 24, ZB + 9.4); hl.box(AX - 19, yc - 22, ZB + 9, AX - 9, yc - 12, ZB + 9.4); hl.box(AX + 9, yc - 22, ZB + 9, AX + 19, yc - 12, ZB + 9.4); P.push(MS.part(hl, [0.05, 0.05, 0.05], { spec: 0.1 }));
      P.push(shadow(AX + 4, yc - 26, ZB + 30, 0, 0, 0));
      adapter().forEach(function (q) { P.push(cl(q, MS.T(AX, yc, ZB + 9 + 13))); });
      P.push({ pos: wd.pos, idx: wd.idx, col: s[1][1], pat: 0, spec: 0.3, mat: MS.mul(MS.T(AX, yc, ZB + 9 + 13 + 17), RX(Math.PI / 2)) });
      adR.push([adA, P.length]);
    });
    // every sleeve on the shelf and every adapter on the wall is its own product so each can be moved alone in the room editor
    prods.push({ id: 'wrap', name: 'Wrap arounds', go: 'wrap', r: wrR[0] });
    prods.push({ id: 'wrap2', name: 'Wrap 2 (shelf)', go: 'wrap', r: wrR[1] }, { id: 'wrap3', name: 'Wrap 3 (shelf)', go: 'wrap', r: wrR[2] });
    adR.forEach(function (r, n) { prods.push({ id: 'adapter' + (n + 1), name: 'Adapter ' + (n + 1) + ' + wrap (wall)', go: 'wrap', r: r }); });

    // --- wall cabinet (door open) holding the cabinet raiser with a food box on top ---
    var CX0 = 130, CX1 = 470, CY0 = 515, CY1 = 735, CZ = 70;
    P.push(box(WHITE, CX0, CY0, ZB, CX1, CY0 + 12, CZ, { spec: 0.2 }), box(WHITE, CX0, CY1 - 12, ZB, CX1, CY1, CZ, { spec: 0.2 }), box(WHITE, CX0, CY0, ZB, CX0 + 12, CY1, CZ, { spec: 0.2 }), box(WHITE, CX1 - 12, CY0, ZB, CX1, CY1, CZ, { spec: 0.2 }));
    P.push(box([0.55, 0.52, 0.47], CX0 + 12, CY0 + 12, ZB, CX1 - 12, CY1 - 12, ZB + 6, { spec: 0.05 }));
    var door = box(WHITE, -170, 0, 0, 0, CY1 - CY0, 12, { spec: 0.25 }); door.mat = MS.mul(MS.T(CX1, CY0, CZ), MS.RY(1.95)); P.push(door);
    var ru = MZ.raiserUse ? MZ.raiserUse(MZ.core) : MS.raiser({ w: 150, d: 75, h: 75, cr: 10, col: 'black' });
    P.push(shadow(300, CY0 + 12.4, 0, 90, 50, 0.3));
    var rr = put(P, ru.parts, MS.T(300, CY0 + 12, 0));
    prods.push({ id: 'raiser', name: 'Cabinet raiser', go: 'raiser', r: rr });

    // --- left wall: fishing rod holster on a hook, balloon letters under the window ---
    var rod = S('rodSpin'), rcx = (rod.min[0] + rod.max[0]) / 2, rcz = (rod.min[2] + rod.max[2]) / 2;
    var rodM = MS.mul(MS.T(X0 + 56, 400, 150 - 130), MS.mul(MS.RY(Math.PI / 2), MS.T(-rcx, 0, -rcz)));
    // holster lies on its side close to the wall, with a fishing rod in it
    var RODY = 175, RODZ = 20, rodI = P.length;
    P.push({ pos: rod.pos, idx: rod.idx, col: C.white, pat: 0, spec: 0.5, mat: MS.mul(MS.T(X0 + 56, RODY, RODZ + 100), MS.mul(RX(Math.PI / 2), MS.mul(MS.RY(Math.PI / 2), MS.T(-rcx, 0, -rcz)))) });
    // fishing rod: butt rests on the holster scoop floor and the handle leans on the scoop's side lip (measured from the holster mesh,
    // default layout frame). Flagged rel:'rod' so it follows the holster when the layout changes; not counted in the product bbox.
    var ROD_PIECES = [];
    (function () {
      var rm = MS.mul(MS.T(540, 470, ZB + 18), new Float32Array([0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])), rp = [];
      rp.push(cylY([0.82, 0.62, 0.38], 0, 0, 0, 72, 7.4, 7.4, { spec: 0.15 }, 18));         // cork handle
      rp.push(cylY([0.2, 0.2, 0.22], 0, 0, 72, 84, 8.2, 8.2, { spec: 0.7 }, 18));           // reel seat ring
      rp.push(cylY([0.07, 0.07, 0.08], 0, 0, 84, 430, 3.4, 1.3, { spec: 0.55 }, 12));      // carbon blank
      rp.push(cylZ([0.78, 0.8, 0.84], 21, 104, -7, 7, 15, 15, { spec: 0.85 }, 24));        // reel body
      rp.push(cylZ([0.9, 0.5, 0.16], 21, 104, -9, 9, 9.5, 9.5, { spec: 0.5 }, 18));        // spool
      rp.push(box([0.2, 0.2, 0.22], -2, 96, -3, 21, 104, 3, { spec: 0.6 }));                  // reel foot
      rp.forEach(function (q) { q.rel = 'rod'; q.mat = rm; });
      // two wall hooks the rod rests on (world coordinates)
      [[600, 7.6], [885, 2.6]].forEach(function (h) {
        var x = h[0], top = 470 - h[1], hk = [];
        hk.push(box(WHITE, x - 14, top - 14, ZB, x + 14, top + 22, ZB + 5, { spec: 0.3 }));
        hk.push(box(WHITE, x - 4, top - 5, ZB, x + 4, top, ZB + 34, { spec: 0.3 }));
        hk.push(box(WHITE, x - 4, top - 5, ZB + 28, x + 4, top + 11, ZB + 34, { spec: 0.3 }));
        hk.forEach(function (q) { q.rel = 'hook'; rp.push(q); });
      });
      ROD_PIECES = rp;
    })();
    var RX0 = X0 + 40, RXT = RODY - 2;
    prods.push({ id: 'rod', name: 'Fishing rod holster', go: 'rod', r: [rodI, P.length] });
    var fr0 = P.length; ROD_PIECES.forEach(function (q) { P.push(q); });
    prods.push({ id: 'fishrod', name: 'Fishing rod', go: 'rod', r: [fr0, P.length] });
    var bg = H.balloonGeo('HI!', 60, 13, true, 0.9), bsc = 2.0;
    P.push(shadow(Gx + 2, 497, ZB + 4, 10, 10, 0));
    P.push({ stride: 8, pos: bg.pos, idx: bg.idx, col: C.rose, pat: 0, spec: 0.95, bump: 0, mat: MS.mul(MS.T(Gx, 545, ZB + 15 * bsc + 4), MS.SC(bsc)) });
    prods.push({ id: 'balloon', name: 'Balloon letters', go: 'balloon', r: [P.length - 1, P.length] });

    // --- desk top: laptop stand with the laptop, two sphere chargers with phones, roller stamp ---
    var st = MS.stand({ w: 190, d: 90, h: 80, tp: 42, s: 20, f: 10, tex: 'diamond', ps: 26, cr: 10, res: 1.0, col: 'white' }).parts, sgrp = st.map(function (q) { return cl(q, null); });
    realLaptop().forEach(function (q) { sgrp.push(cl(q, MS.T(0, 10, 0))); });
    P.push(shadow(-20, DY + 0.5, ZB + 70, 140, 70, 0.3));
    var sr = put(P, sgrp, MS.T(-20, DY, ZB + 78));
    prods.push({ id: 'stand', name: 'Laptop stand', go: 'stand', r: sr });

    var sp0 = P.length, spheres = [[210, 20, C.black, 0.62, [0.4, 0.4, 0.45], '#8CF0A8'], [345, 40, [0.9, 0.9, 0.88], -0.5, [0.15, 0.15, 0.17], '#8CC8F0', false]];
    spheres.forEach(function (s) {
      var R = 50, cx = s[0], cz = s[1];
      P.push(shadow(cx, DY + 0.5, cz + 10, 62, 62, 0.35));
      var sp = sphere(R, s[2]); sp.mat = MS.T(cx, DY + R - 2, cz); P.push(sp);
      var psi = s[3], be = 0.35, n = [Math.cos(be) * Math.sin(psi), Math.sin(be), Math.cos(be) * Math.cos(psi)], u = [-Math.sin(be) * Math.sin(psi), Math.cos(be), -Math.sin(be) * Math.cos(psi)], rr2 = cross(u, n);
      var ctr = [cx + (R + 4.2) * n[0], DY + R - 2 + (R + 4.2) * n[1], cz + (R + 4.2) * n[2]];
      var pM = basis(rr2, u, n, ctr);
      if (s[6] !== false) phone(s[4], s[5]).forEach(function (q) { P.push(cl(q, pM)); });
      // cable from the back of the sphere to the wall socket
      var path = bez([cx - 6, DY + 6, cz - 44], [cx - 30, DY + 1.5, cz - 90], [cx - 20, DY + 1.5, ZB + 60], [cx - 10, DY + 40, ZB + 12], 14);
      P.push(tube(path, 2.4, [0.9, 0.9, 0.9]));
    });
    prods.push({ id: 'sphere', name: 'Sphere charger stands', go: 'sphere', r: [sp0, P.length] });
    // wall socket
    P.push(box(WHITE, 330, DY + 40, ZB, 400, DY + 100, ZB + 8, { spec: 0.3 }), box(BLK, 345, DY + 64, ZB + 8, 355, DY + 76, ZB + 9, { spec: 0.1 }), box(BLK, 375, DY + 64, ZB + 8, 385, DY + 76, ZB + 9, { spec: 0.1 }));

    // roller stamp rolling over its paper at the desk front (the same animation as the picker)
    var sh = MZ.stampHero ? MZ.stampHero(MZ.core) : null, stampOff = -1, stampM = null, stampStub = null;
    if (sh) {
      var sb = H.pbox(sh.parts.slice(1)), ss = 0.85;
      stampM = MS.mul(MS.T(175, DY + 0.7, 172), MS.mul(MS.RY(0.12), MS.SC(ss)));
      P.push(shadow(175, DY + 0.4, 172, 150, 70, 0.22));
      var tr0 = put(P, sh.parts, stampM); stampOff = tr0[0];
      P[stampOff].mat = MS.SC(0.0001);
      stampStub = { parts: sh.parts.map(function () { return { mat: null }; }), retex: function (i, cv) { av.retex(stampOff + i, cv); }, dirty: false };
      prods.push({ id: 'stamp', name: 'Roller stamp maker', go: 'stamp', r: [tr0[0] + 1, tr0[1]] });
    }

    // --- concrete texture roller rolling a concrete pattern onto the back wall, under the pegboard ---
    var cp = MZ.get && MZ.get('croller'), crOff = -1, crBase = [], crWall = null;
    if (cp && cp.preview) {
      var pv = cp.preview(MZ.core).filter(function (q) { return q && q.pos && q.idx; }), cx0 = -530, cx1 = -250, cy0 = 40, cy1 = 150, WZ = ZB;
      var cs0 = P.length;
      var pm = new GLV.MB(); pm.q([cx0, cy0, WZ + 0.3], [cx1, cy0, WZ + 0.3], [cx1, cy1, WZ + 0.3], [cx0, cy1, WZ + 0.3], function (q) { return [q[0] * 0.8, q[1] * 0.8]; });
      P.push(MS.part(pm, [0.56, 0.56, 0.54], { spec: 0.05, pat: 4, bump: 0.3 }));
      var cm = new GLV.MB(); cm.q([0, cy0 - 0.4, WZ + 0.6], [cx1 - cx0 + 30, cy0 - 0.4, WZ + 0.6], [cx1 - cx0 + 30, cy1 + 0.4, WZ + 0.6], [0, cy1 + 0.4, WZ + 0.6]);
      P.push(MS.part(cm, WALL, { spec: 0.04, bump: 0, mat: MS.T(cx0, 0, 0) }));
      var keep = [2, 3, 4, 5, 6, 7].filter(function (i) { return pv[i]; });
      crOff = P.length; keep.forEach(function (i) { crBase.push(pv[i].mat || MS.T(0, 0, 0)); P.push(cl(pv[i], null)); });
      crWall = { c0: cx0, c1: cx1, yc: (cy0 + cy1) / 2, WZ: WZ, cover: cs0 + 1 };
      prods.push({ id: 'croller', name: 'Concrete texture roller', go: 'croller', r: [cs0, P.length] });
    }

    // anchor + box per product after everything is placed
    var PIN = { peg: ['right', [Gx + 124, PY + 120, 10]], key: ['left', [Gx - 124, PY + 44, -14]], stand: ['down', [-80, DY + 2, ZB + 150]], sphere: ['down', [370, DY + 2, 130]], stamp: ['down', [110, DY + 2, 250]], wrap: ['up', [-50, SY + 52, ZB + 50]], croller: ['down', [-390, 36, ZB + 40]], rod: ['right', [X0 + 40, RODY + 34, RODZ + 120]], fishrod: ['right', [-530, 380, 40]] };
    prods.forEach(function (p) {
      var b = p.box ? { mn: p.box.slice(0, 3), mx: p.box.slice(3) } : rbox(P, p.r); p.b = b;
      p.top = [(b.mn[0] + b.mx[0]) / 2, b.mx[1] + 12, (b.mn[2] + b.mx[2]) / 2]; p.dir = 'up';
      if (PIN[p.id]) { p.dir = PIN[p.id][0]; p.top = PIN[p.id][1]; }
    });

    // ----- layout edits made in the room editor (edit.html): { productId: { move:[x,y,z], turn:[[axis,deg],...] } } -----
    var LAYOUT = window.MZ_LAYOUT || {"rod":{"move":[-20,80,570],"turn":[]},"fishrod":{"move":[-1340.2,218.2,450],"turn":[["y",-90],["y",90],["y",90]]}};
    (function () {
      function m4(a, b) { var o = new Float32Array(16), c, r, k, t; for (c = 0; c < 4; c++) for (r = 0; r < 4; r++) { t = 0; for (k = 0; k < 4; k++) t += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = t; } return o; }
      function Tm(x, y, z) { return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]); }
      function Rm(ax, d) { var a = d * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a); return ax === 'x' ? new Float32Array([1, 0, 0, 0, 0, c, sn, 0, 0, -sn, c, 0, 0, 0, 0, 1]) : ax === 'y' ? new Float32Array([c, 0, -sn, 0, 0, 1, 0, 0, sn, 0, c, 0, 0, 0, 0, 1]) : new Float32Array([c, sn, 0, 0, -sn, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); }
      prods.forEach(function (pr) {
        var L = LAYOUT[pr.id]; if (!L) return;
        var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], i, k, q, m, S, x, y, z, w, c;
        for (i = pr.r[0]; i < pr.r[1]; i++) { q = P[i]; if (!q || q.nopick || !q.pos) continue; m = q.mat || MS.T(0, 0, 0); S = q.stride === 8 ? 8 : (q.stride || 5);
          for (k = 0; k < q.pos.length; k += S * 7) { x = q.pos[k]; y = q.pos[k + 1]; z = q.pos[k + 2]; w = [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
            for (c = 0; c < 3; c++) { if (w[c] < mn[c]) mn[c] = w[c]; if (w[c] > mx[c]) mx[c] = w[c]; } } }
        if (pr.id === 'rod') { // the removed wall plate still defines the holster's pivot, so the layout the user chose stays exactly where it was
          var gp = [[X0, RODY - 60, RODZ - 30], [X0 + 5, RODY + 40, RODZ + 30]]; for (c = 0; c < 3; c++) { mn[c] = Math.min(mn[c], gp[0][c]); mx[c] = Math.max(mx[c], gp[1][c]); } }
        var cc = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2], R = Tm(0, 0, 0);
        (L.turn || []).forEach(function (o) { R = m4(Rm(o[0], o[1]), R); });
        var M = m4(Tm(L.move[0], L.move[1], L.move[2]), m4(Tm(cc[0], cc[1], cc[2]), m4(R, Tm(-cc[0], -cc[1], -cc[2]))));
        var DEF = { move: [0, 110, -80], turn: [['z', 90], ['x', -90]] }, Rd = Tm(0, 0, 0);
        DEF.turn.forEach(function (o) { Rd = m4(Rm(o[0], o[1]), Rd); });
        var Md = m4(Tm(DEF.move[0], DEF.move[1], DEF.move[2]), m4(Tm(cc[0], cc[1], cc[2]), m4(Rd, Tm(-cc[0], -cc[1], -cc[2]))));
        function rinv(a) { var o = new Float32Array(16), r, c2; for (r = 0; r < 3; r++) for (c2 = 0; c2 < 3; c2++) o[c2 * 4 + r] = a[r * 4 + c2]; for (r = 0; r < 3; r++) o[12 + r] = -(o[r] * a[12] + o[4 + r] * a[13] + o[8 + r] * a[14]); o[15] = 1; return o; }
        for (i = pr.r[0]; i < pr.r[1]; i++) if (P[i]) P[i].mat = m4(M, P[i].mat || MS.T(0, 0, 0));
        function tp(a) { return [M[0] * a[0] + M[4] * a[1] + M[8] * a[2] + M[12], M[1] * a[0] + M[5] * a[1] + M[9] * a[2] + M[13], M[2] * a[0] + M[6] * a[1] + M[10] * a[2] + M[14]]; }
        if (pr.top) pr.top = tp(pr.top);
        if (pr.b) { var bm = [1e9, 1e9, 1e9], bx = [-1e9, -1e9, -1e9]; for (i = 0; i < 8; i++) { var cp = tp([i & 1 ? pr.b.mx[0] : pr.b.mn[0], i & 2 ? pr.b.mx[1] : pr.b.mn[1], i & 4 ? pr.b.mx[2] : pr.b.mn[2]]); for (c = 0; c < 3; c++) { if (cp[c] < bm[c]) bm[c] = cp[c]; if (cp[c] > bx[c]) bx[c] = cp[c]; } } pr.b = { mn: bm, mx: bx }; }
      });
    })();

    theCat(300, 360, -0.35).forEach(function (q) { P.push(q); });
    av.setParts(P);
    av.refIdx = -1; av.occFrom = 1e9;

    // ----- camera, pins, interaction -----
    var box0 = av.cv.parentNode, pins = document.createElement('div'); pins.className = 'rpins'; pins.id = 'roomPins'; box0.appendChild(pins);
    var old = document.getElementById('roomPins'); if (old && old !== pins && old.parentNode) old.parentNode.removeChild(old);
    prods.forEach(function (p) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'rpin'; b.innerHTML = '<i></i><span></span>'; b.querySelector('span').textContent = p.name; b.setAttribute('aria-label', 'Open ' + p.name);
      b.addEventListener('click', function (e) { e.stopPropagation(); pick(p); }); p.el = b; if (p.id === 'fishrod' || /^(wrap[23]|adapter\d)$/.test(p.id)) b.style.display = 'none'; pins.appendChild(b);
    });
    function pick(p) { MZ.lastPick = p.id; if (p.go === 'sphere') H.openSphere(); else if (p.go === 'stamp') H.openStamp(); else H.openHome(p.go); }

    var base = narrow ? { yaw: 0.14, pitch: 0.16, dist: 2950, t: [150, 360, 150] } : { yaw: 0.3, pitch: 0.15, dist: 3250, t: [150, 340, 140] };
    av.minD = 1400; av.maxD = 4800; av.noPan = true; av.fov = 0.6;
    av.homeCam = base;
    var c = av.cam; c.yaw = base.yaw; c.pitch = base.pitch; c.dist = base.dist; c.t = base.t.slice();
    var ED = !!window.MZ_EDIT, YAW0 = ED ? -3.3 : -0.45, YAW1 = ED ? 3.3 : 0.7, PIT0 = ED ? -0.25 : 0.0, PIT1 = ED ? 1.5 : 0.6, last = 0;
    function offsetT() {
      var asp = av.cv.clientWidth / Math.max(1, av.cv.clientHeight), half = c.dist * Math.tan(av.fov / 2) * asp;
      var sh = (narrow || ED) ? 0 : Math.min(0.31, Math.max(0, (asp - 1.15) * 0.7)) * half, rx = Math.cos(c.yaw), rz = -Math.sin(c.yaw);
      return [base.t[0] - rx * sh, base.t[1], base.t[2] - rz * sh];
    }
    av.tick = function (now) {
      var idle = !av.userT || now - av.userT > 3500;
      if (idle && !ED) { var d = 0.1 * (Math.sin(now / 4200) - Math.sin((last || now) / 4200)); c.yaw += d; }
      last = now;
      c.yaw = Math.max(YAW0, Math.min(YAW1, c.yaw)); c.pitch = Math.max(PIT0, Math.min(PIT1, c.pitch));
      c.t = offsetT(); av.dirty = true;
      var secs = MZ.fakeSecs != null ? MZ.fakeSecs : now / 1000;
      if (stampStub) {
        sh.tick(stampStub, secs, 0);
        var si; for (si = 3; si < sh.parts.length; si++) if (stampStub.parts[si].mat && av.parts[stampOff + si]) av.parts[stampOff + si].mat = MS.mul(stampM, stampStub.parts[si].mat);
      }
      if (crWall && crOff >= 0 && av.parts[crOff]) {
        var CY = 9.5, t = secs % CY, zr, lift = 0, ez = function (u) { return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }, cover;
        if (t < 0.7) { zr = crWall.c0; lift = 60 * (1 - ez(t / 0.7)); cover = crWall.c0; }
        else if (t < 5.7) { var u = ez((t - 0.7) / 5); zr = crWall.c0 + u * (crWall.c1 - crWall.c0); cover = zr; }
        else if (t < 6.6) { zr = crWall.c1; lift = 60 * ez((t - 5.7) / 0.9); cover = crWall.c1; }
        else if (t < 8.5) { zr = crWall.c1 + (crWall.c0 - crWall.c1) * ez((t - 6.6) / 1.9); lift = 60; cover = crWall.c0; }
        else { zr = crWall.c0; lift = 60; cover = crWall.c0; }
        var Mr = MS.mul(MS.T(zr, crWall.yc, crWall.WZ + 0.6 + lift), MS.mul(RX(Math.PI / 2), MS.mul(MS.RY(Math.PI / 2), MS.T(0, -10, -13)))), sp = MS.mul(MS.T(0, 40, 13), MS.mul(RX(-zr / 30), MS.T(0, -40, -13)));
        crBase.forEach(function (bm, i) { av.parts[crOff + i].mat = MS.mul(Mr, i === 0 ? MS.mul(sp, bm) : bm); });
        av.parts[crWall.cover].mat = MS.T(cover, 0, 0);
      }
    };
    av.overlay = function (v, w, h) {
      var asp = w / h, show = true;
      prods.forEach(function (p) {
        var s = v.project(p.top);
        if (!s || s[0] < 8 || s[0] > w - 8 || s[1] < 8 || s[1] > h - 8) { p.el.style.visibility = 'hidden'; return; }
        p.el.style.visibility = 'visible'; p.el.style.transform = 'translate(' + s[0].toFixed(1) + 'px,' + s[1].toFixed(1) + 'px) translate(' + (p.dir === 'right' ? '0,-50%' : p.dir === 'left' ? '-100%,-50%' : p.dir === 'down' ? '-50%,0' : '-50%,-100%') + ')';
      });
    };
    function screenRect(b) {
      var mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9, i, s;
      for (i = 0; i < 8; i++) { s = av.project([i & 1 ? b.mx[0] : b.mn[0], i & 2 ? b.mx[1] : b.mn[1], i & 4 ? b.mx[2] : b.mn[2]]); if (!s) return null; if (s[0] < mnx) mnx = s[0]; if (s[0] > mxx) mxx = s[0]; if (s[1] < mny) mny = s[1]; if (s[1] > mxy) mxy = s[1]; }
      return [mnx - 6, mny - 6, mxx + 6, mxy + 6];
    }
    var owner = [];
    prods.forEach(function (p) { var i; for (i = p.r[0]; i < p.r[1]; i++) owner[i] = p; });
    function hit(x, y) {
      // 1) the surface that is really under the pixel
      var best = null, h = av.pick(x, y, 0, function (qi) { return !!owner[qi]; });
      if (h && owner[h.part]) return owner[h.part];
      // 2) near misses: the smallest product whose outline (a few pixels wider) holds the point
      var ba = 1e12;
      prods.forEach(function (p) { var r = screenRect(p.b); if (!r || x < r[0] || x > r[2] || y < r[1] || y > r[3]) return; var ar = (r[2] - r[0]) * (r[3] - r[1]); if (ar < ba) { ba = ar; best = p; } });
      return best;
    }
    av.onGrab = null; av.onDrag = null; av.onDrop = null;
    av.onTap = function (x, y) { var p = hit(x, y); if (p) pick(p); };
    var hvT = 0;
    av.onHover = function (x, y) { var nw = performance.now(); if (nw - hvT < 70) return; hvT = nw; var p = hit(x, y); av.cv.style.cursor = p ? 'pointer' : 'grab'; prods.forEach(function (q) { q.el.classList.toggle('hot', q === p); }); };
    av.cv.addEventListener('pointerleave', function () { prods.forEach(function (q) { q.el.classList.remove('hot'); }); });
    av.resetLayout = function () { c.yaw = base.yaw; c.pitch = base.pitch; c.dist = base.dist; av.userT = 0; av.dirty = true; };
    av.rm = { prods: prods, parts: P, hit: hit, rect: screenRect };
    if (ED) { av.minD = 400; av.maxD = 5200; } MZ.roomView = av;
    av.dirty = true;
  };
})();
