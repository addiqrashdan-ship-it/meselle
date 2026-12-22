/* Fishing rod holster: five real designs from fishing_rod_holster.3mf (data/models-rods.js).
   Fixed designs: the customer picks the design and the colour. Also provides the pop-up ad (one holster standing up and spinning). */
(function () {
  // R = the turn your 3MF uses when it lays the part on the plate, so the owner export prints the way you set it up
  var D = {
    rh: { key: 'rodSpin', n: 'Rod holster, right hand', R: [[0, 1, 0], [0, 0, -1], [-1, 0, 0]] },
    lh: { key: 'rodLH', n: 'Rod holster, left hand', R: [[-0.99876, 0.04983, 0], [0, 0, -1], [-0.04983, -0.99876, 0]] },
    cast: { key: 'rodCast', n: 'Caster holster, right hand', R: [[0, -1, 0], [0, 0, -1], [1, 0, 0]] },
    clipR: { key: 'clipR', n: 'Clip, right', R: [[0, 0, -1], [-1, 0, 0], [0, 1, 0]] },
    clipL: { key: 'clipL', n: 'Clip, left', R: [[0.42262, 0.00001, 0.90631], [-0.90631, 0, 0.42262], [0, -1, 0.00001]] }
  };
  function size(g) { return { W: g.max[0] - g.min[0], H: g.max[1] - g.min[1], D: g.max[2] - g.min[2] }; }
  MZ.register({
    id: 'rod', name: 'Fishing rod holster', pickName: 'Fishing rod holster',
    desc: 'Holds your fishing rod upright. Right hand, left hand and caster holsters, plus clips.',
    defaults: { design: 'rh', col: 'white', peg: 0 },
    colors: 'basic', peg: false, askPrice: true, use: { w: false, d: false, h: false },
    controls: [{ key: 'design', type: 'seg', label: 'Which one?', recam: true,
      options: [['rh', 'Holster (right hand)'], ['lh', 'Holster (left hand)'], ['cast', 'Caster holster (right hand)'], ['clipR', 'Clip (right)'], ['clipL', 'Clip (left)']] }],
    limits: function () { return { w: [1, 1], d: [1, 1], h: [1, 1] }; },
    labels: function () { return { w: 'Width', d: 'Depth', h: 'Height' }; },
    title: function (m) { return (D[m.design] || D.rh).n.toLowerCase(); },
    dims: function (m) {
      var d = D[m.design] || D.rh, s = size(MZ.core.dec(d.key));
      return 'fixed meselle design, ' + Math.round(s.W) + ' x ' + Math.round(s.D) + ' x ' + Math.round(s.H) + ' mm (W x D x H)';
    },
    build: function (m, core) {
      var MS = core.MS, d = D[m.design] || D.rh, g = core.dec(d.key), s = size(g), col = MS.COLS[m.col] || MS.COLS.black;
      var cx = (g.min[0] + g.max[0]) / 2, cz = (g.min[2] + g.max[2]) / 2;
      var part = { pos: g.pos, idx: g.idx, col: col, pat: 0, spec: 0.4, mat: MS.T(-cx, -g.min[1], -cz) };
      return { parts: [part], W: s.W, D: s.D, H: s.H, lift: 0, cy: s.H / 2,
        exp: { name: 'meselle ' + d.n.toLowerCase(), file: 'meselle-rod-' + m.design, flat: true, dz: 0, parts: [],
          lazy: function () {
            var gg = core.dec(d.key), n = gg.pos.length / 5, out = new Float32Array(n * 5), R = d.R, mnz = 1e9, i, x, y, z, c;
            for (i = 0; i < n; i++) {
              x = gg.pos[i * 5]; y = -gg.pos[i * 5 + 2]; z = gg.pos[i * 5 + 1];        // back to the file's own Z-up coordinates
              out[i * 5] = x * R[0][0] + y * R[1][0] + z * R[2][0]; out[i * 5 + 1] = x * R[0][1] + y * R[1][1] + z * R[2][1];
              c = x * R[0][2] + y * R[1][2] + z * R[2][2]; out[i * 5 + 2] = c; if (c < mnz) mnz = c;
            }
            this.dz = -mnz; return [{ pos: out, idx: gg.idx }];
          } } };
    },
    preview: function (core) {
      var g = core.dec('rodSpin'), cx = (g.min[0] + g.max[0]) / 2, cz = (g.min[2] + g.max[2]) / 2;
      return [{ pos: g.pos, idx: g.idx, col: core.MS.COLS.white, pat: 0, spec: 0.4, mat: core.MS.T(-cx, -g.min[1], -cz) }];
    },
    // pop-up ad: one holster stands up like a stick and turns slowly
    ad: {
      title: 'Your rod, always in reach',
      text: 'A holster that keeps your fishing rod upright and your hands free. Right hand, left hand and caster designs.',
      go: 'See the holsters', tag: 'Fishing rod holster', dist: 570, t: [0, 104, 0],
      build: function (core) {
        var MS = core.MS, g = core.dec('rodSpin'), cx = (g.min[0] + g.max[0]) / 2, cz = (g.min[2] + g.max[2]) / 2, H = g.max[1] - g.min[1];
        var part = { pos: g.pos, idx: g.idx, col: MS.COLS.white, pat: 0, spec: 0.5, mat: MS.T(-cx, 0, -cz) };
        var flr = MS.floor(120); flr.nopick = true;
        return { parts: [flr, part], tick: function (v, t) {
          // the viewer keeps its own copy of each part, so the spin goes on v.parts[1]
          if (v.parts[1]) v.parts[1].mat = MS.mul(MS.RY(t * 0.85), MS.T(-cx, -g.min[1], -cz));
          v.cam.dist = 570 - 40 * Math.min(1, t / 5); v.cam.yaw = 0; v.cam.pitch = 0.1;
        } };
      }
    }
  });
})();
