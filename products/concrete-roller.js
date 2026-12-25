/* Concrete texture roller: a printed sleeve that slides onto the thin rod of an ordinary paint roller (you keep the handle and the rod).
   Rolled over wet concrete it presses a pattern in. The raised part of the sleeve makes the groove in the concrete.
   Prints standing up, no supports needed. */
(function () {
  var TEX = {
    brick: 'Brick', cobble: 'Cobblestone', wood: 'Wood planks', basket: 'Basket weave', hex: 'Hex tiles', wave: 'Waves', diamond: 'Diamonds', rock: 'Natural rock'
  };
  var SCALE = { s: ['Fine', 14], m: ['Medium', 22], l: ['Large', 34] };
  var BORE = { '5': '5 mm rod', '6': '6 mm rod' };

  function sm(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function mod(a, n) { return ((a % n) + n) % n; }
  function hash(i, j, k) { var h = Math.sin(i * 127.1 + j * 311.7 + (k || 0) * 74.7) * 43758.5453; return h - Math.floor(h); }
  // value noise that repeats every `per` cells along x
  function vnoise(x, y, per, k) {
    var ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    var a = hash(mod(ix, per), iy, k), b = hash(mod(ix + 1, per), iy, k), c = hash(mod(ix, per), iy + 1, k), d = hash(mod(ix + 1, per), iy + 1, k);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }
  var SX = new Float64Array(9), SY = new Float64Array(9);
  // exact distance from (px,py) to the nearest border between the 9 sites in SX/SY
  function border(px, py, n) {
    var b = 0, bd = 1e18, i, d, best = 1e18, dx, dy, l;
    for (i = 0; i < n; i++) { d = (px - SX[i]) * (px - SX[i]) + (py - SY[i]) * (py - SY[i]); if (d < bd) { bd = d; b = i; } }
    for (i = 0; i < n; i++) {
      if (i === b) continue; dx = SX[i] - SX[b]; dy = SY[i] - SY[b]; l = Math.hypot(dx, dy) || 1;
      d = ((px - SX[i]) * (px - SX[i]) + (py - SY[i]) * (py - SY[i]) - bd) / (2 * l); if (d < best) best = d;
    }
    return best;
  }
  // groove strength: 1 on the ridge, 0 away from it; the sides slope so it prints cleanly
  function ridge(dist, c) { return 1 - sm(c.hw, c.hw + c.edge, dist); }

  var F = {
    brick: function (u, v, c) {
      var rh = c.cw / 2.4, row = Math.floor(v / rh), x = mod(u + (mod(row, 2)) * c.cw / 2, c.cw), y = mod(v, rh);
      return ridge(Math.min(x, c.cw - x, y, rh - y), c);
    },
    cobble: function (u, v, c) {
      var ch = c.cw * 0.8, ci = Math.floor(u / c.cw), cj = Math.floor(v / ch), n = 0, di, dj, i, j;
      for (di = -1; di <= 1; di++) for (dj = -1; dj <= 1; dj++) {
        i = ci + di; j = cj + dj;
        SX[n] = (i + 0.2 + 0.6 * hash(mod(i, c.N), j, 1)) * c.cw; SY[n] = (j + 0.2 + 0.6 * hash(mod(i, c.N), j, 2)) * ch; n++;
      }
      return ridge(border(u, v, n), c);
    },
    wood: function (u, v, c) {
      var pw = c.cw * 0.45, row = Math.floor(v / pw), Np = Math.max(2, Math.round(c.C / (c.cw * 2.2))), lp = c.C / Np;
      var xj = mod(u + hash(row, 0, 5) * lp, lp), y = mod(v, pw), d = Math.min(xj, lp - xj, y, pw - y);
      var a = u / c.C, grain = 0.3 * Math.pow(0.5 + 0.5 * Math.sin(6.2832 * (v / 1.5 + 0.4 * Math.sin(6.2832 * Math.round(c.C / 11) * a + row * 1.7))), 3);
      return Math.max(ridge(d, { hw: c.hw * 0.9, edge: c.edge }), grain * (1 - ridge(d, { hw: c.hw * 0.9, edge: c.edge })));
    },
    basket: function (u, v, c) {
      var i = Math.floor(u / c.cw), j = Math.floor(v / c.cw), x = u - i * c.cw, y = v - j * c.cw, t = c.cw / 3, d;
      if (mod(i + j, 2) === 0) d = Math.min(Math.min(x, c.cw - x), Math.min(mod(y, t), t - mod(y, t)));
      else d = Math.min(Math.min(y, c.cw - y), Math.min(mod(x, t), t - mod(x, t)));
      return ridge(d, { hw: c.hw * 0.85, edge: c.edge });
    },
    hex: function (u, v, c) {
      var rowh = c.cw * 0.866, r0 = Math.round(v / rowh), n = 0, dr, dk, row, off, k0;
      for (dr = -1; dr <= 1; dr++) {
        row = r0 + dr; off = mod(row, 2) * c.cw / 2; k0 = Math.round((u - off) / c.cw);
        for (dk = -1; dk <= 1; dk++) { SX[n] = (k0 + dk) * c.cw + off; SY[n] = row * rowh; n++; }
      }
      return ridge(border(u, v, n), c);
    },
    wave: function (u, v, c) {
      var pw = c.cw * 0.5, s = v / pw + 0.9 * Math.sin(6.2832 * u / c.cw), f = s - Math.floor(s);
      return ridge(Math.min(f, 1 - f) * pw, { hw: Math.max(c.hw, pw * 0.16), edge: c.edge });
    },
    diamond: function (u, v, c) {
      var k = c.cw * 0.8, s1 = u / k + v / k, s2 = u / k - v / k, f1 = s1 - Math.floor(s1), f2 = s2 - Math.floor(s2);
      return ridge(Math.min(f1, 1 - f1, f2, 1 - f2) * k * 0.7, c);
    },
    rock: function (u, v, c) {
      var a = u / c.C, per = Math.max(3, Math.round(c.C / (c.cw * 0.9))), p2 = per * 2, s = c.cw * 0.9;
      var n = 0.6 * vnoise(a * per, v / s, per, 1) + 0.3 * vnoise(a * p2, v / s * 2, p2, 2) + 0.1 * vnoise(a * per * 4, v / s * 4, per * 4, 3);
      return sm(0.3, 0.72, n);
    }
  };

  function texCtx(m) {
    var Ro = m.d / 2, depth = m.h, C = 2 * Math.PI * Ro, cell = (SCALE[m.scale] || SCALE.m)[1], N = Math.max(4, Math.round(C / cell)); N += N % 2;
    var cw = C / N, edge = Math.max(0.5, depth * 0.5), hw = Math.max(0.7, Math.min(1.4, cw * 0.04));
    return { fn: F[m.tex] || F.brick, ctx: { C: C, cw: cw, N: N, hw: hw, edge: edge } };
  }

  function geo(m, quick) {
    var Ro = m.d / 2, depth = m.h, Rb = Ro - depth, L = m.w, C = 2 * Math.PI * Ro;
    var tc = texCtx(m), ctx = tc.ctx, N = ctx.N, fn = tc.fn;
    var step = Math.max(0.5, Math.min(0.9, Math.sqrt(C * L / 170000))) * (quick ? 1.6 : 1), nt = Math.max(120, Math.ceil(C / step)), nz = Math.max(8, Math.ceil(L / step));
    var nO = nt * (nz + 1), i, j, k, th, v, u, g, r, cs = new Float64Array(nt), sn = new Float64Array(nt);
    for (i = 0; i < nt; i++) { th = 2 * Math.PI * i / nt; cs[i] = Math.cos(th); sn[i] = Math.sin(th); }
    var P = new Float32Array(nO * 3);
    for (j = 0; j <= nz; j++) {
      v = j * L / nz; var rim = 1 - sm(1.5, 2.6, Math.min(v, L - v));
      for (i = 0; i < nt; i++) {
        u = i * C / nt; g = Math.max(fn(u, v, ctx), rim); r = Rb + depth * g;
        k = (j * nt + i) * 3; P[k] = r * cs[i]; P[k + 1] = v; P[k + 2] = r * sn[i];
      }
    }
    // hollow drum: a 3 mm shell, and at each end a 45 degree wedge plate that centres the sleeve on the rod.
    // The wedges grow outward as they go up, so the print needs no supports.
    var bR = (+m.bore + 0.4) / 2, tp = 3, Rin = Rb - 3, Rh = Math.max(bR + 4.5, 9), zfh = Math.max(tp + 2, Math.min(tp + (Rin - Rh), L / 2 - 4));
    var nV = nO + 4 * nt + 7 * 2 * nt, pos = new Float32Array(nV * 8), idx = new Uint32Array((nz * nt * 2 + 4 * nt + 7 * 2 * nt) * 3);
    var vi = 0, ti = 0, rin = new Float64Array(nt);
    for (i = 0; i < nt; i++) rin[i] = bR;
    function put(x, y, z, nx, ny, nz2) { var o = vi * 8; pos[o] = x; pos[o + 1] = y; pos[o + 2] = z; pos[o + 5] = nx; pos[o + 6] = ny; pos[o + 7] = nz2; return vi++; }
    function tri(a, b, c) { idx[ti++] = a; idx[ti++] = b; idx[ti++] = c; }
    // outer surface with smooth normals from the neighbouring points
    for (j = 0; j <= nz; j++) for (i = 0; i < nt; i++) {
      var ia = (j * nt + mod(i - 1, nt)) * 3, ib = (j * nt + (i + 1) % nt) * 3, ja = (Math.max(0, j - 1) * nt + i) * 3, jb = (Math.min(nz, j + 1) * nt + i) * 3;
      var e1x = P[ib] - P[ia], e1y = P[ib + 1] - P[ia + 1], e1z = P[ib + 2] - P[ia + 2], e2x = P[jb] - P[ja], e2y = P[jb + 1] - P[ja + 1], e2z = P[jb + 2] - P[ja + 2];
      var nx = e2y * e1z - e2z * e1y, ny = e2z * e1x - e2x * e1z, nz2 = e2x * e1y - e2y * e1x, nl = Math.hypot(nx, ny, nz2) || 1;
      nx /= nl; ny /= nl; nz2 /= nl; if (nx * cs[i] + nz2 * sn[i] < 0) { nx = -nx; ny = -ny; nz2 = -nz2; }
      k = (j * nt + i) * 3; put(P[k], P[k + 1], P[k + 2], nx, ny, nz2);
    }
    for (j = 0; j < nz; j++) for (i = 0; i < nt; i++) {
      var a = j * nt + i, b = j * nt + (i + 1) % nt, c2 = (j + 1) * nt + i, d = (j + 1) * nt + (i + 1) % nt;
      tri(a, c2, b); tri(b, c2, d);
    }
    // the two flat ends: from the textured rim in to the rod hole
    function ring(yv, outerRow, ny) {
      var o0 = vi, i0 = vi + nt;
      for (var q = 0; q < nt; q++) { var kk = (outerRow * nt + q) * 3; put(P[kk], yv, P[kk + 2], 0, ny, 0); }
      for (q = 0; q < nt; q++) put(rin[q] * cs[q], yv, rin[q] * sn[q], 0, ny, 0);
      return [o0, i0];
    }
    var top = ring(L, nz, 1), bot = ring(0, 0, -1), q2;
    for (q2 = 0; q2 < nt; q2++) {
      var n2 = (q2 + 1) % nt;
      tri(top[0] + q2, top[1] + q2, top[0] + n2); tri(top[0] + n2, top[1] + q2, top[1] + n2);
      tri(bot[0] + q2, bot[0] + n2, bot[1] + q2); tri(bot[0] + n2, bot[1] + n2, bot[1] + q2);
    }
    // a strip of the inside, turned around the axis, from (r0,z0) to (r1,z1); normal (nr,nz) points into the empty space
    function strip(r0, z0, r1, z1, nr, nzv) {
      var A = vi, B, q, l = Math.hypot(nr, nzv);
      for (q = 0; q < nt; q++) put(r0 * cs[q], z0, r0 * sn[q], nr / l * cs[q], nzv / l, nr / l * sn[q]);
      B = vi; for (q = 0; q < nt; q++) put(r1 * cs[q], z1, r1 * sn[q], nr / l * cs[q], nzv / l, nr / l * sn[q]);
      // which way round puts the face towards the wanted normal
      var ax = r0 * cs[1] - r0 * cs[0], ay = 0, az = r0 * sn[1] - r0 * sn[0], bx = r1 * cs[0] - r0 * cs[0], by = z1 - z0, bz = r1 * sn[0] - r0 * sn[0];
      var fx = ay * bz - az * by, fy = az * bx - ax * bz, fz = ax * by - ay * bx, flip = (fx * nr * cs[0] + fy * nzv + fz * nr * sn[0]) < 0;
      for (q = 0; q < nt; q++) { var q1 = (q + 1) % nt; if (!flip) { tri(A + q, A + q1, B + q); tri(A + q1, B + q1, B + q); } else { tri(A + q, B + q, A + q1); tri(A + q1, B + q, B + q1); } }
    }
    var slope = (zfh - tp) / Math.max(0.01, Rin - Rh);
    strip(bR, 0, bR, zfh, -1, 0);                  // hole through the bottom plate
    strip(bR, zfh, Rh, zfh, 0, 1);                 // top of the bottom plate (flat, small)
    strip(Rh, zfh, Rin, tp, slope, 1);             // the 45 degree wedge
    strip(Rin, tp, Rin, L - tp, -1, 0);            // inside of the shell
    strip(Rin, L - tp, Rh, L - zfh, slope, -1);    // wedge of the top plate
    strip(Rh, L - zfh, bR, L - zfh, 0, -1);        // underside of the top plate (flat, small)
    strip(bR, L - zfh, bR, L, -1, 0);              // hole through the top plate
    return { pos: pos.subarray(0, vi * 8), idx: idx.subarray(0, ti), N: N };
  }

  // ---------- the complete tool for the preview: paint roller frame, grip, and the sleeve rolling over wet concrete ----------
  function Gb() { return { p: [], i: [] }; }
  function gv8(g, x, y, z, nx, ny, nz) { g.p.push(x, y, z, 0, 0, nx, ny, nz); return g.p.length / 8 - 1; }
  function gOut(g) { return { stride: 8, pos: new Float32Array(g.p), idx: new Uint32Array(g.i) }; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function unit(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function tube(g, p0, p1, r0, r1, seg) {
    var d = unit(sub(p1, p0)), t = Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], e1 = unit(cross(d, t)), e2 = cross(d, e1), k, a, c, s, n, base = g.p.length / 8;
    for (k = 0; k < seg; k++) {
      a = 6.2832 * k / seg; c = Math.cos(a); s = Math.sin(a); n = [c * e1[0] + s * e2[0], c * e1[1] + s * e2[1], c * e1[2] + s * e2[2]];
      gv8(g, p0[0] + n[0] * r0, p0[1] + n[1] * r0, p0[2] + n[2] * r0, n[0], n[1], n[2]);
      gv8(g, p1[0] + n[0] * r1, p1[1] + n[1] * r1, p1[2] + n[2] * r1, n[0], n[1], n[2]);
    }
    for (k = 0; k < seg; k++) { var A = base + k * 2, B = base + ((k + 1) % seg) * 2; g.i.push(A, A + 1, B, B, A + 1, B + 1); }
  }
  function ball(g, c, r) {
    var la = 10, lo = 18, i, j, base = g.p.length / 8, ph, th, n;
    for (i = 0; i <= la; i++) for (j = 0; j < lo; j++) {
      ph = Math.PI * i / la; th = 6.2832 * j / lo; n = [Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)];
      gv8(g, c[0] + n[0] * r, c[1] + n[1] * r, c[2] + n[2] * r, n[0], n[1], n[2]);
    }
    for (i = 0; i < la; i++) for (j = 0; j < lo; j++) { var A = base + i * lo + j, B = base + i * lo + (j + 1) % lo; g.i.push(A, A + lo, B, B, A + lo, B + lo); }
  }
  function Mrx(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); }
  function Msz(z) { return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]); }

  // everything that sits at the roller: dims, parts and the frame geometry
  function toolDims(m) {
    var Ro = m.d / 2, C = 2 * Math.PI * Ro, travel = C * 1.4;
    return { Ro: Ro, C: C, travel: travel, Lz: travel + 90, W2: m.w / 2 + 26, yc: Ro - m.h, z0: -(travel + 90) / 2 + 45, off: m.h + 10 };
  }
  // the concrete: flat slab with the pattern pressed into the strip the roller has covered
  function slabGeo(m, T, quick) {
    var tc = texCtx(m), ctx = tc.ctx, step = (quick ? 1.3 : Math.max(0.8, Math.sqrt(T.W2 * 2 * T.Lz / 90000))), nx = Math.max(6, Math.ceil(T.W2 * 2 / step)), nzz = Math.max(6, Math.ceil(T.Lz / step));
    var g = Gb(), H = new Float32Array((nx + 1) * (nzz + 1)), i, j, x, z, u, v, s, h, k;
    for (j = 0; j <= nzz; j++) for (i = 0; i <= nx; i++) {
      x = -T.W2 + i * 2 * T.W2 / nx; z = -T.Lz / 2 + j * T.Lz / nzz; s = z - T.z0; h = 0;
      if (s > 0 && s < T.travel && Math.abs(x) <= m.w / 2) {
        u = mod(s + 0.75 * T.C, T.C); v = x + m.w / 2;
        var rim = 1 - sm(1.5, 2.6, Math.min(v, m.w - v)); h = -m.h * Math.max(tc.fn(u, v, ctx), rim);
      }
      H[j * (nx + 1) + i] = h;
    }
    for (j = 0; j <= nzz; j++) for (i = 0; i <= nx; i++) {
      var hx = H[j * (nx + 1) + Math.min(nx, i + 1)] - H[j * (nx + 1) + Math.max(0, i - 1)], hz = H[Math.min(nzz, j + 1) * (nx + 1) + i] - H[Math.max(0, j - 1) * (nx + 1) + i];
      var dx = (Math.min(nx, i + 1) - Math.max(0, i - 1)) * 2 * T.W2 / nx, dz = (Math.min(nzz, j + 1) - Math.max(0, j - 1)) * T.Lz / nzz, nl = Math.hypot(hx / dx, 1, hz / dz);
      gv8(g, -T.W2 + i * 2 * T.W2 / nx, H[j * (nx + 1) + i], -T.Lz / 2 + j * T.Lz / nzz, hx / dx / nl, 1 / nl, hz / dz / nl);
    }
    for (j = 0; j < nzz; j++) for (i = 0; i < nx; i++) { var a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; g.i.push(a, c, b, b, c, d); }
    // four plain side walls so it reads as a slab
    var depthY = -T.off, W = T.W2, Z = T.Lz / 2, base = g.p.length / 8;
    [[[-W, 0, -Z], [W, 0, -Z], [0, 0, -1]], [[W, 0, -Z], [W, 0, Z], [1, 0, 0]], [[W, 0, Z], [-W, 0, Z], [0, 0, 1]], [[-W, 0, Z], [-W, 0, -Z], [-1, 0, 0]]].forEach(function (e) {
      var q = g.p.length / 8; gv8(g, e[0][0], 0, e[0][2], e[2][0], 0, e[2][2]); gv8(g, e[1][0], 0, e[1][2], e[2][0], 0, e[2][2]); gv8(g, e[1][0], depthY, e[1][2], e[2][0], 0, e[2][2]); gv8(g, e[0][0], depthY, e[0][2], e[2][0], 0, e[2][2]);
      g.i.push(q, q + 1, q + 2, q, q + 2, q + 3);
    });
    return gOut(g);
  }
  function coverGeo(T) {
    var g = Gb(), W = T.W2, q = gv8(g, -W, 0.5, 0, 0, 1, 0); gv8(g, W, 0.5, 0, 0, 1, 0); gv8(g, W, 0.5, 1, 0, 1, 0); gv8(g, -W, 0.5, 1, 0, 1, 0); g.i.push(q, q + 3, q + 1, q + 1, q + 3, q + 2);
    return gOut(g);
  }
  // the thin rod of the paint roller frame, running through the sleeve's hole, with a washer at each end (sleeve coordinates, axis = y)
  function cageGeo(m) {
    var g = Gb(), h = Gb(), L = m.w, rr = (+m.bore || 5) / 2 - 0.2, e = 8, wr = rr + 4.5;
    tube(g, [0, -e, 0], [0, L + e, 0], rr, rr, 16);
    [[-5, -2], [L + 2, L + 5]].forEach(function (z) {
      tube(h, [0, z[0], 0], [0, z[1], 0], wr, wr, 28);
      [[z[0], -1], [z[1], 1]].forEach(function (e2) {
        var c0 = gv8(h, 0, e2[0], 0, 0, e2[1], 0), q0 = h.p.length / 8, kk;
        for (kk = 0; kk < 28; kk++) { var aa = 6.2832 * kk / 28; gv8(h, wr * Math.cos(aa), e2[0], wr * Math.sin(aa), 0, e2[1], 0); }
        for (kk = 0; kk < 28; kk++) h.i.push(c0, q0 + kk, q0 + (kk + 1) % 28);
      });
    });
    return { bars: gOut(g), ends: gOut(h) };
  }
  // axle, the bent arm and the grip, relative to the middle of the roller (axis along x, roller rolls toward +z)
  function frameGeo(m) {
    var g = Gb(), grip = Gb(), band = Gb(), x1 = m.w / 2 + 18, up = [0, 0.78, -0.63], P2 = [x1, 58, -42], P3, P4, P5;
    var ar = (+m.bore || 5) / 2 - 0.2; tube(g, [-m.w / 2 - 10, 0, 0], [x1, 0, 0], ar, ar, 12); ball(g, [x1, 0, 0], ar);
    tube(g, [x1, 0, 0], P2, 2.4, 2.4, 12); ball(g, P2, 2.4);
    P3 = [P2[0] + up[0] * 18, P2[1] + up[1] * 18, P2[2] + up[2] * 18]; tube(g, P2, P3, 2.4, 2.4, 12);
    P4 = [P3[0] + up[0] * 105, P3[1] + up[1] * 105, P3[2] + up[2] * 105];
    tube(grip, P3, P4, 12.5, 14.5, 28); ball(grip, P4, 14.5); ball(grip, P3, 12.5);
    P5 = [P3[0] + up[0] * 12, P3[1] + up[1] * 12, P3[2] + up[2] * 12]; tube(band, P3, P5, 13.3, 13.3, 28);
    // grip rings
    var r; for (r = 0; r < 3; r++) { var A = [P3[0] + up[0] * (42 + r * 16), P3[1] + up[1] * (42 + r * 16), P3[2] + up[2] * (42 + r * 16)]; tube(band, A, [A[0] + up[0] * 4, A[1] + up[1] * 4, A[2] + up[2] * 4], 14.1, 14.1, 28); }
    return { arm: gOut(g), grip: gOut(grip), band: gOut(band), top: P4 };
  }
  var ROLLSPEED = 55, ROLLHOLD = 1.6;
  // one frame of the animation: the roller moves forward and turns, the cover over the concrete shrinks behind it
  function rollStep(tl, v, t, off) {
    var travel = tl.T.travel, per = travel / ROLLSPEED + ROLLHOLD, ph = t % per, x = Math.min(1, ph / (travel / ROLLSPEED)), e = x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    tl.place(v, off, travel * (0.15 * x + 0.85 * e)); v.dirty = true;
  }
  function tool(m, core, quick) {
    var MS = core.MS, T = toolDims(m), sg = geo(m, true === quick ? true : false), cg = cageGeo(m), fg = frameGeo(m), sl = slabGeo(m, T, quick);
    var col = MS.COLS[m.col] || MS.COLS.white, B = new Float32Array([0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, -m.w / 2, 0, 0, 1]);
    function P(o, c, spec, extra) { var q = { stride: 8, pos: o.pos, idx: o.idx, col: c, pat: 0, spec: spec, bump: 0, mat: MS.T(0, 0, 0) }; q.nopick = true; return q; }
    var parts = [P(sl, [0.66, 0.66, 0.64], 0.08), P(coverGeo(T), [0.42, 0.42, 0.42], 0.45), P(sg, col, 0.3), P(cg.bars, [0.78, 0.8, 0.84], 0.6), P(cg.ends, [0.78, 0.8, 0.84], 0.6),
      P(fg.arm, [0.78, 0.8, 0.84], 0.6), P(fg.grip, [0.14, 0.14, 0.15], 0.25), P(fg.band, [0.9, 0.5, 0.16], 0.3)];
    function place(v, off, s, hold) {
      var zc = T.z0 + s, al = s / T.Ro, spin = MS.mul(MS.T(0, T.off + T.yc, zc), MS.mul(Mrx(al), B)), st = MS.T(0, T.off + T.yc, zc), set = function (i, mat) { var q = (v && v.parts) ? v.parts[off + i] : parts[i]; if (q) q.mat = mat; };
      set(1, MS.mul(MS.T(0, T.off, zc), Msz(Math.max(0.001, T.Lz / 2 - zc)))); set(2, spin); set(3, spin); set(4, spin); set(5, st); set(6, st); set(7, st);
    }
    parts[0].mat = MS.T(0, T.off, 0);
    return { parts: parts, T: T, place: place, top: fg.top, sleeve: sg };
  }

  MZ.register({
    id: 'croller', name: 'Concrete texture roller', pickName: 'Concrete texture roller',
    desc: 'You choose: texture, pattern size, roller length, diameter and rod size (5 or 6 mm). Printed in PETG basic black.',
    defaults: { tex: 'brick', scale: 'm', bore: '5', w: 180, d: 60, h: 2.5, col: 'black', peg: 0 },
    fixedCol: 'black', matText: 'PETG basic black',
    colors: 'basic', peg: false, askPrice: true, use: { col: false },
    controls: [
      { key: 'tex', type: 'seg', label: 'Texture', options: Object.keys(TEX).map(function (k) { return [k, TEX[k]]; }) },
      { key: 'scale', type: 'seg', label: 'Pattern size', options: Object.keys(SCALE).map(function (k) { return [k, SCALE[k][0]]; }) },
      { key: 'bore', type: 'seg', label: 'Rod size (the thin rod of your paint roller)', options: Object.keys(BORE).map(function (k) { return [k, BORE[k]]; }) }
    ],
    limits: function (m) { return { w: [60, 240], d: [Math.max(44, Math.ceil((+m.bore || 5) + 2 * (+m.h || 2.5) + 30)), 90], h: [1, 5] }; },
    labels: function () { return { w: 'Roller length (mm)', d: 'Roller diameter (mm)', h: 'Texture depth (mm)' }; },
    title: function (m) { return 'concrete texture roller, ' + (TEX[m.tex] || TEX.brick).toLowerCase(); },
    dims: function (m) {
      return (TEX[m.tex] || TEX.brick).toLowerCase() + ' texture, ' + (SCALE[m.scale] || SCALE.m)[0].toLowerCase() + ' pattern, length ' + m.w + ' mm, diameter ' + m.d + ' mm, depth ' + m.h + ' mm, hole ' + m.bore + ' mm';
    },
    build: function (m, core) {
      var MS = core.MS, tl = tool(m, core, false), T = tl.T, sg = tl.sleeve;
      tl.place(null, 0, 0);
      var travel = T.travel, per = travel / ROLLSPEED + ROLLHOLD;
      var W = m.w + 60, D = T.Lz + 40;
      return { parts: tl.parts, W: W, D: D, H: 200, lift: 0, cy: 70, noCard: true, noDims: true, fitH: 330, ex: 260, cam: { yaw: 0.75, pitch: 0.28, dist: Math.max(480, D * 1.25 + 140), t: [0, 70, -20] },
        anim: function (v, t, off) { rollStep(tl, v, t, off); },
        labs: [{ k: 'k', txt: 'your roller: ' + m.w + ' mm long, ' + m.d + ' mm wide', p: [0, 4, T.Lz / 2 + 18] }],
        exp: { name: 'meselle concrete roller ' + m.tex, file: 'meselle-concrete-roller-' + m.tex + '-' + m.scale + '-' + m.w + 'x' + m.d, parts: [{ stride: 8, pos: sg.pos, idx: sg.idx }] } };
    },
    // the picker card shows the same rolling scene
    pickAnim: function (core) {
      var tl = tool({ tex: 'brick', scale: 'm', bore: '5', w: 110, d: 60, h: 2.5, col: 'black' }, core, true);
      tl.place(null, 0, 0);
      return { parts: tl.parts, cam: { yaw: 0.75, pitch: 0.28, dist: 580, t: [0, 55, -10] }, tick: function (v, secs, off) { rollStep(tl, v, secs, off); } };
    },
    preview: function (core) {
      var tl = tool({ tex: 'brick', scale: 'm', bore: '5', w: 110, d: 60, h: 2.5, col: 'black' }, core, true);
      tl.place(null, 0, tl.T.travel * 0.55);
      return tl.parts;
    }
  });
})();
