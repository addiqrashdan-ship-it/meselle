/* Cabinet raiser "in use" scene: a blue food box on top, folded kitchen towels underneath (used by the picker card). */
(function () {
  'use strict';
  window.MZ.raiserUse = function (core) {
    var MS = core.MS, GLV = core.GLV, W = 150, D = 80, H = 78;
    var R = MS.raiser({ w: W, d: D, h: H, cr: 10, col: 'black' }), parts = R.parts.slice();
    // food box: an oval tub with a lid and two ears, lathed around the up axis
    function lathe(prof, rx, rz, h, y0) {
      var ns = 48, pos = [], idx = [], i, k;
      for (k = 0; k < prof.length; k++) for (i = 0; i <= ns; i++) {
        var a = 2 * Math.PI * i / ns, r = prof[k][0], y = prof[k][1];
        var dr = (prof[Math.min(k + 1, prof.length - 1)][0] - prof[Math.max(k - 1, 0)][0]), dy = (prof[Math.min(k + 1, prof.length - 1)][1] - prof[Math.max(k - 1, 0)][1]);
        var nx = dy * h * Math.cos(a) / rx, nz = dy * h * Math.sin(a) / rz, ny = -dr, nl = Math.hypot(nx, ny, nz) || 1;
        pos.push(rx * r * Math.cos(a), y0 + h * y, rz * r * Math.sin(a), 0, 0, nx / nl, ny / nl, nz / nl);
      }
      for (k = 0; k < prof.length - 1; k++) for (i = 0; i < ns; i++) { var a0 = k * (ns + 1) + i, b0 = a0 + 1, c0 = a0 + ns + 1, d0 = c0 + 1; idx.push(a0, c0, b0, b0, c0, d0); }
      return { stride: 8, pos: new Float32Array(pos), idx: new Uint32Array(idx) };
    }
    var blue = [0.52, 0.74, 0.92], pr = [[0, 0], [0.8, 0], [0.86, 0.03], [0.97, 0.5], [1, 0.62], [1.0, 0.68], [0.95, 0.7], [0.9, 0.92], [0.55, 1.0], [0, 1.03]];
    var tub = lathe(pr, 62, 33, 42, H);
    tub.col = blue; tub.pat = 0; tub.spec = 0.55; tub.mat = MS.T(0, 0, 0); parts.push(tub);
    var ears = new GLV.MB(); ears.box(-74, H + 25, -9, -52, H + 31, 9); ears.box(52, H + 25, -9, 74, H + 31, 9);
    parts.push(MS.part(ears, blue, { spec: 0.55 }));
    // folded kitchen towels under the arch: cream, tan and pink layers with a little offset
    var tw = new GLV.MB(); tw.box(-52, 1, -33, 50, 15, 34);
    parts.push(MS.part(tw, [0.93, 0.9, 0.84], { spec: 0.05 }));
    var t2 = new GLV.MB(); t2.box(-49, 15, -31, 53, 27, 33);
    parts.push(MS.part(t2, [0.82, 0.68, 0.5], { spec: 0.05 }));
    var t3 = new GLV.MB(); t3.box(-47, 27, -30, 47, 38, 31);
    parts.push(MS.part(t3, [0.95, 0.72, 0.76], { spec: 0.05 }));
    return { parts: parts, W: W, D: D, H: H + 45 };
  };
})();
