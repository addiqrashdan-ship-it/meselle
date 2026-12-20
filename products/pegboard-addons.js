/* Pegboard add-ons: hook, hook rack, shelf.
   The hook tabs are cut straight out of YOUR cup mesh (data/models.js, key "cupB"), so they are your exact hooks. */
(function () {
  var HOOKT = null;
  function hookTpl(core) {
    if (HOOKT) return HOOKT;
    var d = core.dec('cupB'), p = d.pos, I = d.idx, t, q, i, yt = -1e9, yb = 1e9, zb = -1e9, zm = 1e9, map = {}, np = [], ni = [];
    function ok(i) { return Math.abs(p[i * 5] - 20) <= 2.8 && p[i * 5 + 2] <= -27.35 && p[i * 5 + 1] >= 32; }
    function all(t) { return ok(I[t]) && ok(I[t + 1]) && ok(I[t + 2]); }
    for (t = 0; t < I.length; t += 3) if (all(t)) for (q = 0; q < 3; q++) { i = I[t + q] * 5; yt = Math.max(yt, p[i + 1]); yb = Math.min(yb, p[i + 1]); zb = Math.max(zb, p[i + 2]); zm = Math.min(zm, p[i + 2]); }
    for (t = 0; t < I.length; t += 3) if (all(t)) for (q = 0; q < 3; q++) {
      i = I[t + q]; if (map[i] === undefined) { map[i] = np.length / 5; np.push(p[i * 5] - 20, p[i * 5 + 1] - yt, p[i * 5 + 2] - zb, 0, 0); } ni.push(map[i]);
    }
    HOOKT = { pos: new Float32Array(np), idx: new Uint16Array(ni), h: yt - yb, dep: zb - zm };
    return HOOKT;
  }
  var LIM = { hook: { w: [12, 60], d: [25, 150], h: [10, 90] }, rack: { w: [40, 300], d: [20, 100], h: [8, 50] }, shelf: { w: [60, 300], d: [30, 200], h: [6, 60] } };
  var DEF = { hook: { w: 16, d: 60, h: 30 }, rack: { w: 100, d: 35, h: 15 }, shelf: { w: 120, d: 80, h: 15 } };
  var NAME = { hook: 'pegboard hook', rack: 'pegboard hook rack', shelf: 'pegboard shelf' };
  var LAB = {
    hook: { w: 'Hook width (left to right)', d: 'Reach (how far it sticks out)', h: 'Lip height (the end that curls up)' },
    rack: { w: 'Rack width (left to right)', d: 'Reach (how far each hook sticks out)', h: 'Hook tip height (curls up)' },
    shelf: { w: 'Shelf width (left to right)', d: 'Shelf depth (how far it sticks out)', h: 'Front lip height' }
  };
  // extrude a small convex profile (points are [z, y]) along x; flips itself inside-out if needed
  function prism(mb, x0, x1, pts) {
    var n = pts.length, i, a0 = [], a1 = [], s0 = mb.i.length, vol = 0, t, A, B, C;
    for (i = 0; i < n; i++) { a0.push(mb.v(x0, pts[i][1], pts[i][0])); a1.push(mb.v(x1, pts[i][1], pts[i][0])); }
    for (i = 1; i < n - 1; i++) { mb.tri(a1[0], a1[i], a1[i + 1]); mb.tri(a0[0], a0[i + 1], a0[i]); }
    for (i = 0; i < n; i++) { var j = (i + 1) % n; mb.quad(a0[i], a0[j], a1[j], a1[i]); }
    function P(k) { return [mb.p[k * 5], mb.p[k * 5 + 1], mb.p[k * 5 + 2]]; }
    for (t = s0; t < mb.i.length; t += 3) { A = P(mb.i[t]); B = P(mb.i[t + 1]); C = P(mb.i[t + 2]); vol += A[0] * (B[1] * C[2] - B[2] * C[1]) - A[1] * (B[0] * C[2] - B[2] * C[0]) + A[2] * (B[0] * C[1] - B[1] * C[0]); }
    if (vol < 0) for (t = s0; t < mb.i.length; t += 3) { var sw = mb.i[t + 1]; mb.i[t + 1] = mb.i[t + 2]; mb.i[t + 2] = sw; }
  }
  function geo(m, col, core) {
    var H0 = hookTpl(core), ty = m.acc, W = m.w, R = m.d, Hh = m.h, PT = 3.5, PH = 40, mb = new core.GLV.MB(), i;
    var hh = Math.max(20, 20 * Math.floor((W / 2 - 14) / 20)), hxs = W < 68 ? [0] : [-hh, hh];
    var Dt = H0.dep + PT - 0.25 + R, zTip = -Dt / 2, zb = zTip + H0.dep, zp0 = zb - 0.25, zf = zp0 + PT, tot = PH - 3;
    mb.box(-W / 2, 0, zp0, W / 2, PH, zf);
    function jhook(x0, x1, T, f1, f2) {
      mb.box(x0, 0, zf - 0.1, x1, T, zf + R);
      mb.box(x0, 0, zf + R - T, x1, Hh, zf + R);
      prism(mb, x0, x1, [[zf, T], [zf + f1, T], [zf, T + f1]]);
      prism(mb, x0, x1, [[zf + R - T - f2, T], [zf + R - T, T], [zf + R - T, T + f2]]);
    }
    if (ty === 'hook') jhook(-W / 2, W / 2, 5, 9, 8);
    else if (ty === 'rack') {
      var n = Math.max(1, Math.floor((W - 20) / 20) + 1);
      for (i = 0; i < n; i++) { var cx = (i - (n - 1) / 2) * 20; jhook(cx - 4.5, cx + 4.5, 4.5, 6, 5); }
    } else {
      mb.box(-W / 2, 0, zf - 0.1, W / 2, 3, zf + R);
      mb.box(-W / 2, 0, zf + R - 2.4, W / 2, Hh, zf + R);
      var gr = Math.min(R - 6, 50), gh = Math.min(PH - 5, gr);
      [-1, 1].forEach(function (s) { var gx = s * (W / 2 - 3.5); prism(mb, gx - 1.5, gx + 1.5, [[zf, 3], [zf + gr, 3], [zf, 3 + gh]]); });
    }
    var body = core.MS.part(mb, col, { spec: 0.3 }), hooks = hxs.map(function (hx) { return { pos: H0.pos, idx: H0.idx, col: col, pat: 0, spec: 0.3, hx: hx }; });
    return { body: body, hooks: hooks, W: W, D: Dt, H: Math.max(PH, ty === 'hook' || ty === 'rack' ? Hh : 0), tot: tot, zb: zb, gap: hxs.length === 1 ? 0 : 2 * hh, nh: hxs.length };
  }
  MZ.register({
    id: 'accessory', name: 'Pegboard add-on', pickName: 'Pegboard hooks & shelf',
    desc: 'A hook, a hook rack or a shelf for your pegboard. It uses your real meselle hooks.',
    defaults: { acc: 'hook', w: 16, d: 60, h: 30, peg: 1, col: 'white' },
    colors: 'basic', peg: true, askPrice: true,
    controls: [{ key: 'acc', type: 'seg', label: 'What do you need?', options: [['hook', 'Hook'], ['rack', 'Hook rack'], ['shelf', 'Shelf']], recam: true,
      onChange: function (m) { var d = DEF[m.acc]; m.w = d.w; m.d = d.d; m.h = d.h; } }],
    limits: function (m) { return LIM[m.acc || 'hook']; },
    labels: function (m) { return LAB[m.acc || 'hook']; },
    title: function (m) { return NAME[m.acc || 'hook']; },
    dims: function (m) {
      var g = geo(m, [0, 0, 0], MZ.core), a = m.acc === 'hook' ? 'arm width ' + m.w + ' mm, reach ' + m.d + ' mm, lip height ' + m.h + ' mm' : m.acc === 'rack' ? 'width ' + m.w + ' mm, a hook every 20 mm, reach ' + m.d + ' mm, hook tip height ' + m.h + ' mm' : 'width ' + m.w + ' mm, depth ' + m.d + ' mm, front lip ' + m.h + ' mm, two side ribs';
      return a + ', your real meselle hook' + (g.nh > 1 ? 's ' + g.gap + ' mm apart on the pegboard holes' : ' on the pegboard hole');
    },
    build: function (m, core) {
      var MS = core.MS, col = MS.COLS[m.col] || MS.COLS.white, G = geo(m, col, core), even = G.nh === 1 || (G.gap / 2) % 40 === 0;
      var lift = m.peg ? Math.max(0, Math.min(190, (even ? 205 : 225) - G.tot)) : 0, parts = [], exp = [];
      G.body.mat = MS.T(0, lift, 0); parts.push(G.body); exp.push(G.body);
      G.hooks.forEach(function (hk) { hk.mat = MS.T(hk.hx, lift + G.tot, G.zb); parts.push(hk); exp.push(hk); });
      if (m.peg) parts.push(MS.panelPart(core.MODELS.panel, G.D - 8, lift));
      return { parts: parts, W: G.W, D: G.D, H: G.H, lift: lift, cy: m.peg ? 120 : lift + G.H / 2, ex: m.peg ? 240 : 0,
        exp: { name: 'meselle ' + NAME[m.acc], file: 'meselle-' + m.acc + '-' + m.w + 'x' + m.d + 'x' + m.h, parts: exp } };
    },
    preview: function (core) {
      var G = geo({ acc: 'shelf', w: 120, d: 70, h: 15 }, core.MS.COLS.white, core), out = [G.body];
      G.body.mat = core.MS.T(0, 0, 0); G.hooks.forEach(function (hk) { hk.mat = core.MS.T(hk.hx, G.tot, G.zb); out.push(hk); });
      return out;
    }
  });
})();
