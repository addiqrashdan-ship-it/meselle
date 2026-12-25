/* ===== meselle mini WebGL2 viewer: orbit / pan / zoom, flat shaded, procedural surface patterns ===== */
var GLV = (function () {
  var VS = '#version 300 es\nin vec3 aP; in vec2 aUV; in vec3 aN; uniform mat4 uVP; uniform mat4 uM; out vec3 vW; out vec2 vUV; out vec3 vN;\nvoid main(){ vec4 w = uM * vec4(aP,1.0); vW = w.xyz; vUV = aUV; vN = mat3(uM) * aN; gl_Position = uVP * w; }';
  var FS = '#version 300 es\nprecision highp float; in vec3 vW; in vec2 vUV; in vec3 vN; uniform int uSm; uniform vec3 uCol; uniform int uPat; uniform float uBump; uniform vec3 uEye; uniform float uSpec; uniform float uAlpha; uniform sampler2D uTex; uniform int uUseTex; uniform vec3 uTexCol; out vec4 o;\n' +
    'float hexd(vec2 p){ p = abs(p); return max(dot(p, normalize(vec2(1.0,1.7320508))), p.x); }\n' +
    'float pat(vec2 uv){\n' +
    '  if (uPat == 1) return 0.5 + 0.5*sin(uv.x*1.5707963);\n' +
    '  if (uPat == 2) return 0.5 + 0.5*sin((uv.x+uv.y)*1.2566371);\n' +
    '  if (uPat == 3) { vec2 r = vec2(1.0,1.7320508); vec2 h = r*0.5; vec2 a = mod(uv/5.0, r)-h; vec2 b = mod(uv/5.0-h, r)-h; vec2 g = dot(a,a) < dot(b,b) ? a : b; return smoothstep(0.0,0.18,0.5-hexd(g)); }\n' +
    '  if (uPat == 4) { float a = abs(sin((uv.x+uv.y)*0.9)); float b = abs(sin((uv.x-uv.y)*0.9)); return smoothstep(0.0,0.7,a*b+0.15); }\n' +
    '  if (uPat == 5) return 0.5 + 0.5*sin(uv.x*1.5707963 + sin(uv.y*0.45)*1.6);\n' +
    '  return 1.0;\n}\n' +
    'void main(){\n' +
    '  vec3 dx = dFdx(vW), dy = dFdy(vW); vec3 n = uSm == 1 ? normalize(vN) : normalize(cross(dx, dy));\n' +
    '  vec3 V = normalize(uEye - vW); if (dot(n, V) < 0.0) n = -n;\n' +
    '  float h = 1.0;\n' +
    '  float ta = 0.0;\n' +
    '  if (uUseTex == 1) { ta = texture(uTex, vUV).a; h = ta; } else if (uPat > 0) h = pat(vUV);\n' +
    '  if (uPat > 0 || uUseTex == 1) { float hx = dFdx(h), hy = dFdy(h); vec3 r1 = cross(dy, n), r2 = cross(n, dx); float det = dot(dx, r1); vec3 g = sign(det)*(hx*r1 + hy*r2); n = normalize(abs(det)*n - uBump*g); }\n' +
    '  vec3 L1 = normalize(vec3(-0.45, 0.85, 0.55)); vec3 L2 = normalize(vec3(0.7, 0.25, -0.5));\n' +
    '  float d1 = max(dot(n, L1), 0.0), d2 = max(dot(n, L2), 0.0);\n' +
    '  float hemi = 0.5 + 0.5*n.y;\n' +
    '  vec3 base = uCol * (uPat > 0 ? (0.78 + 0.22*h) : 1.0);\n' +
    '  if (uUseTex == 1) base = mix(uCol, uTexCol, smoothstep(0.4, 0.7, ta));\n' +
    '  vec3 c = base * (0.36 + 0.36*hemi + 0.62*d1 + 0.24*d2);\n' +
    '  vec3 H = normalize(L1 + V); c += uSpec * pow(max(dot(n,H),0.0), 38.0) * 0.5;\n' +
    '  o = vec4(c, uAlpha);\n}';
  var LVS = '#version 300 es\nin vec3 aP; uniform mat4 uVP; void main(){ gl_Position = uVP * vec4(aP,1.0); }';
  var LFS = '#version 300 es\nprecision mediump float; uniform vec4 uC; out vec4 o; void main(){ o = uC; }';

  function m4mul(a, b) { var o = new Float32Array(16); for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { var s = 0; for (var k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
  function persp(fov, asp, n, f) { var t = 1 / Math.tan(fov / 2), o = new Float32Array(16); o[0] = t / asp; o[5] = t; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = 2 * f * n / (n - f); return o; }
  function lookAt(e, c, u) {
    var z = [e[0] - c[0], e[1] - c[1], e[2] - c[2]], l = Math.hypot(z[0], z[1], z[2]); z = [z[0] / l, z[1] / l, z[2] / l];
    var x = [u[1] * z[2] - u[2] * z[1], u[2] * z[0] - u[0] * z[2], u[0] * z[1] - u[1] * z[0]]; l = Math.hypot(x[0], x[1], x[2]); x = [x[0] / l, x[1] / l, x[2] / l];
    var y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -(x[0] * e[0] + x[1] * e[1] + x[2] * e[2]), -(y[0] * e[0] + y[1] * e[1] + y[2] * e[2]), -(z[0] * e[0] + z[1] * e[1] + z[2] * e[2]), 1]);
  }
  var IDENT = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);

  function prog(gl, vs, fs) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (a) {
      var s = gl.createShader(a[0]); gl.shaderSource(s, a[1]); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  }

  function Viewer(canvas, o) {
    o = o || {};
    this.cv = canvas; this.ok = false; this.parts = []; this.lines = []; this.labels = [];
    this.cam = { yaw: o.yaw == null ? 0.6 : o.yaw, pitch: o.pitch == null ? 0.38 : o.pitch, dist: o.dist || 300, t: o.t || [0, 0, 0] };
    this.fov = o.fov || 0.62; this.auto = o.auto || 0; this.mode = 'rotate'; this.active = false; this.dirty = true;
    this.noPan = !!o.noPan; this.minD = o.minD || 20; this.maxD = o.maxD || 2000; this.bg = o.bg || [0, 0, 0, 0];
    this.focus = o.focus || null;
    var gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: false });
    if (!gl) return;
    this.gl = gl; this.ok = true;
    try { this.pr = prog(gl, VS, FS); this.pl = prog(gl, LVS, LFS); } catch (e) { this.ok = false; this.err = e; return; }
    var u = {}; ['uVP', 'uM', 'uCol', 'uPat', 'uBump', 'uEye', 'uSpec', 'uAlpha', 'uTex', 'uUseTex', 'uTexCol', 'uSm'].forEach(function (k) { u[k] = gl.getUniformLocation(this.pr, k); }, this);
    this.u = u; this.ul = { uVP: gl.getUniformLocation(this.pl, 'uVP'), uC: gl.getUniformLocation(this.pl, 'uC') };
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    var self = this, ptr = {}, pinch = 0;
    canvas.style.touchAction = 'none';
    canvas.addEventListener('pointerdown', function (e) { canvas.setPointerCapture(e.pointerId); ptr[e.pointerId] = { x: e.clientX, y: e.clientY }; self.down = { x: e.clientX, y: e.clientY, moved: false }; self.userT = performance.now();
      var r = canvas.getBoundingClientRect(); self.grab = (self.onGrab && Object.keys(ptr).length < 2) ? self.onGrab(e.clientX - r.left, e.clientY - r.top) : null; });
    canvas.addEventListener('pointermove', function (e) {
      var p = ptr[e.pointerId]; if (!p) { if (self.onHover && e.pointerType === 'mouse') { var rr = canvas.getBoundingClientRect(); self.onHover(e.clientX - rr.left, e.clientY - rr.top); } return; }
      var ids = Object.keys(ptr), dx = e.clientX - p.x, dy = e.clientY - p.y;
      if (self.down && Math.hypot(e.clientX - self.down.x, e.clientY - self.down.y) > 4) self.down.moved = true;
      if (self.grab && ids.length < 2) { self.onDrag(self.grab, dx, dy); p.x = e.clientX; p.y = e.clientY; self.dirty = true; return; }
      if (ids.length >= 2) {
        if (self.down) self.down.multi = true;
        var o2 = ptr[ids[0] == e.pointerId ? ids[1] : ids[0]];
        var d0 = Math.hypot(p.x - o2.x, p.y - o2.y), d1 = Math.hypot(e.clientX - o2.x, e.clientY - o2.y);
        if (d0 > 0) self.zoom(d0 / d1);
        if (!self.noPan) self.pan(dx / 2, dy / 2);
      } else if (self.mode === 'move' || e.shiftKey || e.buttons === 2) {
        if (!self.noPan) self.pan(dx, dy);
      } else {
        self.cam.yaw -= dx * 0.008; self.cam.pitch = Math.max(-1.45, Math.min(1.45, self.cam.pitch + dy * 0.008));
      }
      p.x = e.clientX; p.y = e.clientY; self.dirty = true; self.userT = performance.now();
    });
    function up(e) { delete ptr[e.pointerId]; var dn = self.down; if (self.grab && self.onDrop) self.onDrop(self.grab, dn && dn.moved);
      if (e.type === 'pointerup' && self.onTap && dn && !dn.moved && !dn.multi && Object.keys(ptr).length === 0) { var r2 = canvas.getBoundingClientRect(); self.onTap(e.clientX - r2.left, e.clientY - r2.top); }
      self.grab = null; }
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('touchstart', function (e) { if (self.grab) e.preventDefault(); }, { passive: false });
    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    canvas.addEventListener('wheel', function (e) { e.preventDefault(); self.zoom(Math.exp(e.deltaY * 0.0012)); self.userT = performance.now(); }, { passive: false });
  }
  Viewer.prototype.zoom = function (f) { this.cam.dist = Math.max(this.minD, Math.min(this.maxD, this.cam.dist * f)); this.dirty = true; };
  Viewer.prototype.pan = function (dx, dy) {
    var c = this.cam, k = c.dist * Math.tan(this.fov / 2) * 2 / Math.max(1, this.cv.clientHeight);
    var cy = Math.cos(c.yaw), sy = Math.sin(c.yaw), cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
    var rx = [cy, 0, -sy], ux = [-sy * sp, cp, -cy * sp];
    c.t[0] += (-dx * rx[0] + dy * ux[0]) * k; c.t[1] += (-dx * rx[1] + dy * ux[1]) * k; c.t[2] += (-dx * rx[2] + dy * ux[2]) * k; this.dirty = true;
  };
  Viewer.prototype.reset = function (cam) { this.cam.yaw = cam.yaw; this.cam.pitch = cam.pitch; this.cam.dist = cam.dist; this.cam.t = cam.t.slice(); this.dirty = true; };
  function mk(gl, arr, target) { var b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, arr, gl.STATIC_DRAW); return b; }
  // part: { pos: Float32Array (x,y,z,u,v per vertex), idx: Uint16Array|Uint32Array, col:[r,g,b], pat, bump, spec, mat, alpha }
  Viewer.prototype.setParts = function (parts) {
    if (!this.ok) return; var gl = this.gl;
    this.parts.forEach(function (p) { gl.deleteBuffer(p.vb); gl.deleteBuffer(p.ib); if (p.tx) gl.deleteTexture(p.tx); });
    this.parts = parts.map(function (p) {
      var q = { col: p.col, pat: p.pat || 0, bump: p.bump == null ? 0.8 : p.bump, spec: p.spec == null ? 0.25 : p.spec, mat: p.mat || IDENT, alpha: p.alpha == null ? 1 : p.alpha, n: p.idx.length, t32: p.idx instanceof Uint32Array, sx: p.stride === 8 ? 32 : 20 };
      q.tx = null; q.texCol = p.texCol || [1, 1, 1];
      q.cp = p.pos; q.ci = p.idx; q.cs = p.stride === 8 ? 8 : (p.stride || 5); q.nopick = !!(p.nohit || p.nopick);
      if (p.tex) {
        q.tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, q.tx); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, p.tex); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        var an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      }
      q.vb = mk(gl, p.pos, gl.ARRAY_BUFFER); q.ib = mk(gl, p.idx, gl.ELEMENT_ARRAY_BUFFER); return q;
    });
    this.occ = null; this.dirty = true;
  };
  Viewer.prototype.setLines = function (lines) {
    if (!this.ok) return; var gl = this.gl;
    this.lines.forEach(function (l) { gl.deleteBuffer(l.vb); });
    this.lines = lines.map(function (l) { return { vb: mk(gl, l.pos, gl.ARRAY_BUFFER), n: l.pos.length / 3, c: l.c, strip: !!l.strip }; });
    this.dirty = true;
  };
  Viewer.prototype.project = function (p) {
    var m = this.vp, w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15];
    if (w <= 0) return null;
    var x = (m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]) / w, y = (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) / w;
    return [(x * 0.5 + 0.5) * this.cv.clientWidth, (0.5 - y * 0.5) * this.cv.clientHeight];
  };
  // reference marks (labels, bank card) hide while they sit in front of the product
  Viewer.prototype.inFront = function (pt, any) {
    var b = this.refBox; if (!b) return false;
    var mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9, i, s;
    for (i = 0; i < 8; i++) { s = this.project([i & 1 ? b[3] : b[0], i & 2 ? b[4] : b[1], i & 4 ? b[5] : b[2]]); if (!s) return false; if (s[0] < mnx) mnx = s[0]; if (s[0] > mxx) mxx = s[0]; if (s[1] < mny) mny = s[1]; if (s[1] > mxy) mxy = s[1]; }
    var sp = this.project(pt); if (!sp) return false;
    var px = (mxx - mnx) * 0.08, py = (mxy - mny) * 0.08;
    if (sp[0] < mnx + px || sp[0] > mxx - px || sp[1] < mny + py || sp[1] > mxy - py) return false;
    var e = this.eye(), c = [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2];
    return any || Math.hypot(e[0] - pt[0], e[1] - pt[1], e[2] - pt[2]) < Math.hypot(e[0] - c[0], e[1] - c[1], e[2] - c[2]);
  };

  // real occlusion for the measurement labels: the product's surface is marked into a coarse grid once,
  // then a label hides whenever the line from the camera to it passes through the product (the label is "behind" it)
  Viewer.prototype.occSig = function () {
    var sig = 0, self = this; this.parts.forEach(function (p, i) { if (i < (self.occFrom || 1) || i === self.refIdx) return; for (var k = 0; k < 16; k++) sig += p.mat[k] * (k + 1) * (i + 1); sig += p.n * 1e-6; });
    return sig;
  };
  Viewer.prototype.buildOcc = function () {
    var self = this, from = this.occFrom || 1, P = [], mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], i, k;
    this.parts.forEach(function (p, pi) { if (pi < from || pi === self.refIdx || p.alpha < 0.5 || !p.cp) return; P.push(p); });
    this.occ = { sig: this.occSig(), g: null };
    if (!P.length) return;
    function tv(p, vi, o) { var m = p.mat, s = p.cs, x = p.cp[vi * s], y = p.cp[vi * s + 1], z = p.cp[vi * s + 2]; o[0] = m[0] * x + m[4] * y + m[8] * z + m[12]; o[1] = m[1] * x + m[5] * y + m[9] * z + m[13]; o[2] = m[2] * x + m[6] * y + m[10] * z + m[14]; }
    var a = [0, 0, 0];
    P.forEach(function (p) { var n = p.cp.length / p.cs; for (i = 0; i < n; i += 3) { tv(p, i, a); for (k = 0; k < 3; k++) { if (a[k] < mn[k]) mn[k] = a[k]; if (a[k] > mx[k]) mx[k] = a[k]; } } });
    var ext = Math.max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]); if (!(ext > 0)) return;
    var cell = ext / 64, nx = Math.ceil((mx[0] - mn[0]) / cell) + 3, ny = Math.ceil((mx[1] - mn[1]) / cell) + 3, nz = Math.ceil((mx[2] - mn[2]) / cell) + 3, g = new Uint8Array(nx * ny * nz);
    var A = [0, 0, 0], B = [0, 0, 0], C = [0, 0, 0], j, u, w, q, nn, x, y, z;
    P.forEach(function (p) {
      var ci = p.ci;
      for (i = 0; i < ci.length; i += 3) {
        tv(p, ci[i], A); tv(p, ci[i + 1], B); tv(p, ci[i + 2], C);
        var e = Math.max(Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), Math.hypot(C[0] - A[0], C[1] - A[1], C[2] - A[2]), Math.hypot(C[0] - B[0], C[1] - B[1], C[2] - B[2]));
        nn = Math.min(160, Math.max(1, Math.ceil(e / (cell * 0.5))));
        for (j = 0; j <= nn; j++) for (q = 0; q <= nn - j; q++) {
          u = j / nn; w = q / nn; x = A[0] + (B[0] - A[0]) * u + (C[0] - A[0]) * w; y = A[1] + (B[1] - A[1]) * u + (C[1] - A[1]) * w; z = A[2] + (B[2] - A[2]) * u + (C[2] - A[2]) * w;
          g[(Math.floor((z - mn[2]) / cell) + 1) * nx * ny + (Math.floor((y - mn[1]) / cell) + 1) * nx + Math.floor((x - mn[0]) / cell) + 1] = 1;
        }
      }
    });
    this.occ = { sig: this.occ.sig, g: g, mn: mn, mx: mx, cell: cell, nx: nx, ny: ny, nz: nz };
  };
  Viewer.prototype.occluded = function (pt) {
    if (this.tick) return false;
    if (!this.occ || this.occ.sig !== this.occSig()) this.buildOcc();
    var o = this.occ; if (!o || !o.g) return false;
    var e = this.eye(), dx = pt[0] - e[0], dy = pt[1] - e[1], dz = pt[2] - e[2], len = Math.hypot(dx, dy, dz), step = o.cell * 0.4, n = Math.floor((len - o.cell * 3) / step), i, x, y, z, ix, iy, iz;
    for (i = 0; i < n; i++) {
      x = e[0] + dx * (i * step / len); y = e[1] + dy * (i * step / len); z = e[2] + dz * (i * step / len);
      if (x < o.mn[0] - o.cell || y < o.mn[1] - o.cell || z < o.mn[2] - o.cell || x > o.mx[0] + o.cell || y > o.mx[1] + o.cell || z > o.mx[2] + o.cell) continue;
      ix = Math.floor((x - o.mn[0]) / o.cell) + 1; iy = Math.floor((y - o.mn[1]) / o.cell) + 1; iz = Math.floor((z - o.mn[2]) / o.cell) + 1;
      if (ix >= 0 && iy >= 0 && iz >= 0 && ix < o.nx && iy < o.ny && iz < o.nz && o.g[iz * o.nx * o.ny + iy * o.nx + ix]) return true;
    }
    return false;
  };
  Viewer.prototype.eye = function () {
    var c = this.cam, cp = Math.cos(c.pitch);
    return [c.t[0] + c.dist * cp * Math.sin(c.yaw), c.t[1] + c.dist * Math.sin(c.pitch), c.t[2] + c.dist * cp * Math.cos(c.yaw)];
  };
  Viewer.prototype.retex = function (i, cv) {
    var gl = this.gl, p = this.parts[i]; if (!p || !p.tx) return;
    gl.bindTexture(gl.TEXTURE_2D, p.tx); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D); this.dirty = true;
  };
  Viewer.prototype.frame = function (now) {
    if (this.tick) this.tick(now);
    if (!this.ok) return;
    var cv = this.cv, dpr = Math.min(2, window.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    if (this.auto && (!this.userT || now - this.userT > 2500) && !(this.down && 0)) { this.cam.yaw += this.auto * 0.016; this.dirty = true; }
    var W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (cv.width !== W || cv.height !== H) this.dirty = true; /* the box changed size (options hidden, window resized): redraw at once, or the old picture is stretched */
    if (!this.dirty) return;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    var gl = this.gl; gl.viewport(0, 0, W, H); gl.clearColor(this.bg[0], this.bg[1], this.bg[2], this.bg[3]); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    var e = this.eye(), view = lookAt(e, this.cam.t, [0, 1, 0]);
    var asp = w / h, vp = m4mul(persp(this.fov, asp, this.cam.dist * 0.05, this.cam.dist * 6 + 2000), view); this.vp = vp;
    var self = this, u = this.u, sx = this.stride = 20;
    gl.useProgram(this.pr); gl.uniformMatrix4fv(u.uVP, false, vp); gl.uniform3f(u.uEye, e[0], e[1], e[2]);
    var aP = gl.getAttribLocation(this.pr, 'aP'), aUV = gl.getAttribLocation(this.pr, 'aUV'), aN = gl.getAttribLocation(this.pr, 'aN');
    this.parts.forEach(function (p, pi) {
      if (self.refIdx === pi && self.refCard && self.inFront(self.refCard, self.refAny)) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, p.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.ib);
      sx = p.sx; gl.enableVertexAttribArray(aP); gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, sx, 0);
      gl.enableVertexAttribArray(aUV); gl.vertexAttribPointer(aUV, 2, gl.FLOAT, false, sx, 12);
      gl.uniform1i(u.uSm, sx === 32 ? 1 : 0); if (sx === 32) { gl.enableVertexAttribArray(aN); gl.vertexAttribPointer(aN, 3, gl.FLOAT, false, sx, 20); } else { gl.disableVertexAttribArray(aN); gl.vertexAttrib3f(aN, 0, 1, 0); }
      gl.uniformMatrix4fv(u.uM, false, p.mat); gl.uniform3f(u.uCol, p.col[0], p.col[1], p.col[2]);
      gl.uniform1i(u.uUseTex, p.tx ? 1 : 0); gl.uniform3f(u.uTexCol, p.texCol[0], p.texCol[1], p.texCol[2]);
      if (p.tx) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, p.tx); gl.uniform1i(u.uTex, 0); }
      gl.uniform1i(u.uPat, p.pat); gl.uniform1f(u.uBump, p.bump); gl.uniform1f(u.uSpec, p.spec); gl.uniform1f(u.uAlpha, p.alpha);
      gl.drawElements(gl.TRIANGLES, p.n, p.t32 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, 0);
    });
    gl.disableVertexAttribArray(aUV);
    if (this.lines.length) {
      gl.useProgram(this.pl); gl.uniformMatrix4fv(this.ul.uVP, false, vp);
      var lp = gl.getAttribLocation(this.pl, 'aP');
      this.lines.forEach(function (l) {
        gl.bindBuffer(gl.ARRAY_BUFFER, l.vb); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 3, gl.FLOAT, false, 0, 0);
        gl.uniform4f(self.ul.uC, l.c[0], l.c[1], l.c[2], l.c[3]); gl.drawArrays(l.strip ? gl.LINE_STRIP : gl.LINES, 0, l.n);
      });
    }
    this.labels.forEach(function (lb) {
      var s = self.project(lb.p);
      if (lb.ref && self.occluded(lb.p)) { lb.el.style.visibility = 'hidden'; return; }
      if (!s || s[0] < -40 || s[0] > w + 40 || s[1] < -20 || s[1] > h + 20) { lb.el.style.visibility = 'hidden'; return; }
      lb.el.style.visibility = 'visible'; lb.el.style.transform = 'translate(' + s[0].toFixed(1) + 'px,' + s[1].toFixed(1) + 'px) translate(-50%,-50%)';
    });
    if (this.overlay) this.overlay(this, w, h);
    this.dirty = false;
  };
  function minv(m) {
    var o = new Float32Array(16), a = m, b = [];
    b[0] = a[5]*a[10]*a[15]-a[5]*a[11]*a[14]-a[9]*a[6]*a[15]+a[9]*a[7]*a[14]+a[13]*a[6]*a[11]-a[13]*a[7]*a[10];
    b[4] = -a[4]*a[10]*a[15]+a[4]*a[11]*a[14]+a[8]*a[6]*a[15]-a[8]*a[7]*a[14]-a[12]*a[6]*a[11]+a[12]*a[7]*a[10];
    b[8] = a[4]*a[9]*a[15]-a[4]*a[11]*a[13]-a[8]*a[5]*a[15]+a[8]*a[7]*a[13]+a[12]*a[5]*a[11]-a[12]*a[7]*a[9];
    b[12] = -a[4]*a[9]*a[14]+a[4]*a[10]*a[13]+a[8]*a[5]*a[14]-a[8]*a[6]*a[13]-a[12]*a[5]*a[10]+a[12]*a[6]*a[9];
    b[1] = -a[1]*a[10]*a[15]+a[1]*a[11]*a[14]+a[9]*a[2]*a[15]-a[9]*a[3]*a[14]-a[13]*a[2]*a[11]+a[13]*a[3]*a[10];
    b[5] = a[0]*a[10]*a[15]-a[0]*a[11]*a[14]-a[8]*a[2]*a[15]+a[8]*a[3]*a[14]+a[12]*a[2]*a[11]-a[12]*a[3]*a[10];
    b[9] = -a[0]*a[9]*a[15]+a[0]*a[11]*a[13]+a[8]*a[1]*a[15]-a[8]*a[3]*a[13]-a[12]*a[1]*a[11]+a[12]*a[3]*a[9];
    b[13] = a[0]*a[9]*a[14]-a[0]*a[10]*a[13]-a[8]*a[1]*a[14]+a[8]*a[2]*a[13]+a[12]*a[1]*a[10]-a[12]*a[2]*a[9];
    b[2] = a[1]*a[6]*a[15]-a[1]*a[7]*a[14]-a[5]*a[2]*a[15]+a[5]*a[3]*a[14]+a[13]*a[2]*a[7]-a[13]*a[3]*a[6];
    b[6] = -a[0]*a[6]*a[15]+a[0]*a[7]*a[14]+a[4]*a[2]*a[15]-a[4]*a[3]*a[14]-a[12]*a[2]*a[7]+a[12]*a[3]*a[6];
    b[10] = a[0]*a[5]*a[15]-a[0]*a[7]*a[13]-a[4]*a[1]*a[15]+a[4]*a[3]*a[13]+a[12]*a[1]*a[7]-a[12]*a[3]*a[5];
    b[14] = -a[0]*a[5]*a[14]+a[0]*a[6]*a[13]+a[4]*a[1]*a[14]-a[4]*a[2]*a[13]-a[12]*a[1]*a[6]+a[12]*a[2]*a[5];
    b[3] = -a[1]*a[6]*a[11]+a[1]*a[7]*a[10]+a[5]*a[2]*a[11]-a[5]*a[3]*a[10]-a[9]*a[2]*a[7]+a[9]*a[3]*a[6];
    b[7] = a[0]*a[6]*a[11]-a[0]*a[7]*a[10]-a[4]*a[2]*a[11]+a[4]*a[3]*a[10]+a[8]*a[2]*a[7]-a[8]*a[3]*a[6];
    b[11] = -a[0]*a[5]*a[11]+a[0]*a[7]*a[9]+a[4]*a[1]*a[11]-a[4]*a[3]*a[9]-a[8]*a[1]*a[7]+a[8]*a[3]*a[5];
    b[15] = a[0]*a[5]*a[10]-a[0]*a[6]*a[9]-a[4]*a[1]*a[10]+a[4]*a[2]*a[9]+a[8]*a[1]*a[6]-a[8]*a[2]*a[5];
    var d = a[0]*b[0]+a[1]*b[4]+a[2]*b[8]+a[3]*b[12]; if (!d) return null; d = 1 / d;
    for (var i = 0; i < 16; i++) o[i] = b[i] * d; return o;
  }
  // camera ray through a canvas point (x, y in css px)
  Viewer.prototype.ray = function (sx, sy) {
    var e = this.eye(), t = this.cam.t, f = [t[0]-e[0], t[1]-e[1], t[2]-e[2]], fl = Math.hypot(f[0], f[1], f[2]); f = [f[0]/fl, f[1]/fl, f[2]/fl];
    var r = [-f[2], 0, f[0]], rl = Math.hypot(r[0], r[2]) || 1; r = [r[0]/rl, 0, r[2]/rl];
    var u = [r[1]*f[2]-r[2]*f[1], r[2]*f[0]-r[0]*f[2], r[0]*f[1]-r[1]*f[0]];
    var w = this.cv.clientWidth, h = this.cv.clientHeight, th = Math.tan(this.fov / 2), nx = (sx / w * 2 - 1) * th * (w / h), ny = (1 - sy / h * 2) * th;
    return { o: e, d: [f[0]+r[0]*nx+u[0]*ny, f[1]+r[1]*nx+u[1]*ny, f[2]+r[2]*nx+u[2]*ny] };
  };
  // nearest surface point under a canvas point, snapped to a nearby corner of the hit triangle when snapPx > 0
  Viewer.prototype.pick = function (sx, sy, snapPx, only) {
    var R = this.ray(sx, sy), best = 1e30, hit = null, self = this;
    this.parts.forEach(function (q, qi) {
      if (q.nopick || !q.cp) return;
      if (only && !only(qi)) return;
      var m = q.mat, id = m === IDENT, im = id ? null : minv(m); if (!id && !im) return;
      var o = R.o, d = R.d;
      if (!id) { o = [im[0]*R.o[0]+im[4]*R.o[1]+im[8]*R.o[2]+im[12], im[1]*R.o[0]+im[5]*R.o[1]+im[9]*R.o[2]+im[13], im[2]*R.o[0]+im[6]*R.o[1]+im[10]*R.o[2]+im[14]];
                 d = [im[0]*R.d[0]+im[4]*R.d[1]+im[8]*R.d[2], im[1]*R.d[0]+im[5]*R.d[1]+im[9]*R.d[2], im[2]*R.d[0]+im[6]*R.d[1]+im[10]*R.d[2]]; }
      var P = q.cp, I = q.ci, S = q.cs, n = I.length, k;
      if (!q.bb) { var mn = [1e30,1e30,1e30], mx = [-1e30,-1e30,-1e30]; for (k = 0; k < P.length; k += S) for (var c = 0; c < 3; c++) { if (P[k+c] < mn[c]) mn[c] = P[k+c]; if (P[k+c] > mx[c]) mx[c] = P[k+c]; } q.bb = [mn, mx]; }
      var t0 = -1e30, t1 = 1e30;
      for (var c2 = 0; c2 < 3; c2++) { if (Math.abs(d[c2]) < 1e-12) { if (o[c2] < q.bb[0][c2] || o[c2] > q.bb[1][c2]) return; continue; } var a1 = (q.bb[0][c2]-o[c2])/d[c2], a2 = (q.bb[1][c2]-o[c2])/d[c2]; if (a1 > a2) { var tt = a1; a1 = a2; a2 = tt; } if (a1 > t0) t0 = a1; if (a2 < t1) t1 = a2; if (t0 > t1) return; }
      if (t1 < 0 || t0 > best) return;
      for (var i = 0; i < n; i += 3) {
        var i0 = I[i]*S, i1 = I[i+1]*S, i2 = I[i+2]*S;
        var ax = P[i0], ay = P[i0+1], az = P[i0+2], e1x = P[i1]-ax, e1y = P[i1+1]-ay, e1z = P[i1+2]-az, e2x = P[i2]-ax, e2y = P[i2+1]-ay, e2z = P[i2+2]-az;
        var px = d[1]*e2z-d[2]*e2y, py = d[2]*e2x-d[0]*e2z, pz = d[0]*e2y-d[1]*e2x, det = e1x*px+e1y*py+e1z*pz;
        if (det > -1e-12 && det < 1e-12) continue; var inv = 1 / det, tx = o[0]-ax, ty = o[1]-ay, tz = o[2]-az, u = (tx*px+ty*py+tz*pz)*inv; if (u < 0 || u > 1) continue;
        var qx = ty*e1z-tz*e1y, qy = tz*e1x-tx*e1z, qz = tx*e1y-ty*e1x, v = (d[0]*qx+d[1]*qy+d[2]*qz)*inv; if (v < 0 || u + v > 1) continue;
        var tt2 = (e2x*qx+e2y*qy+e2z*qz)*inv; if (tt2 > 1e-6 && tt2 < best) { best = tt2; hit = { q: q, i: i, m: m, qi: qi }; }
      }
    });
    if (!hit) return null;
    var pt = [R.o[0]+R.d[0]*best, R.o[1]+R.d[1]*best, R.o[2]+R.d[2]*best], snapped = false;
    if (snapPx > 0) {
      var q2 = hit.q, m2 = hit.m, bd = snapPx, bp = null;
      for (var j = 0; j < 3; j++) {
        var ii = q2.ci[hit.i + j] * q2.cs, x = q2.cp[ii], y = q2.cp[ii+1], z = q2.cp[ii+2];
        var wp = [m2[0]*x+m2[4]*y+m2[8]*z+m2[12], m2[1]*x+m2[5]*y+m2[9]*z+m2[13], m2[2]*x+m2[6]*y+m2[10]*z+m2[14]], sp = self.project(wp);
        if (sp) { var dd = Math.hypot(sp[0]-sx, sp[1]-sy); if (dd < bd) { bd = dd; bp = wp; } }
      }
      if (bp) { pt = bp; snapped = true; }
    }
    return { p: pt, snapped: snapped, t: best, part: hit.qi };
  };

  // ----- mesh helpers -----
  function MB() { this.p = []; this.i = []; }
  MB.prototype.v = function (x, y, z, u, v) { this.p.push(x, y, z, u || 0, v || 0); return this.p.length / 5 - 1; };
  MB.prototype.tri = function (a, b, c) { this.i.push(a, b, c); };
  MB.prototype.quad = function (a, b, c, d) { this.i.push(a, b, c, a, c, d); };
  // planar-uv quad from 4 points
  MB.prototype.q = function (A, B, C, D, uvf) {
    var f = uvf || function (p) { return [0, 0]; };
    var a = this.v(A[0], A[1], A[2], f(A)[0], f(A)[1]), b = this.v(B[0], B[1], B[2], f(B)[0], f(B)[1]), c = this.v(C[0], C[1], C[2], f(C)[0], f(C)[1]), d = this.v(D[0], D[1], D[2], f(D)[0], f(D)[1]);
    this.quad(a, b, c, d);
  };
  MB.prototype.box = function (x0, y0, z0, x1, y1, z1) {
    var q = this.q.bind(this);
    var fx = function (p) { return [p[2], p[1]]; }, fz = function (p) { return [p[0], p[1]]; }, fy = function (p) { return [p[0], p[2]]; };
    q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], fz); q([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], fz);
    q([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], fx); q([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], fx);
    q([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], fy); q([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], fy);
    return this;
  };
  MB.prototype.out = function () { return { pos: new Float32Array(this.p), idx: this.p.length / 5 > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i) }; };
  function rrect(w, d, r, seg) {
    r = Math.max(0.01, Math.min(r, w / 2, d / 2)); var pts = [], cs = [[w / 2 - r, d / 2 - r, 0], [-w / 2 + r, d / 2 - r, 90], [-w / 2 + r, -d / 2 + r, 180], [w / 2 - r, -d / 2 + r, 270]];
    cs.forEach(function (c) { for (var k = 0; k <= seg; k++) { var a = (c[2] + 90 * k / seg) * Math.PI / 180; pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); } });
    return pts;
  }
  function b64(s, Ctor) { var bin = atob(s), n = bin.length, u = new Uint8Array(n); for (var i = 0; i < n; i++) u[i] = bin.charCodeAt(i); return new Ctor(u.buffer); }
  // decode an exported model (Z-up, mm) into a Y-up part with bounds
  function decode(m) {
    var v = b64(m.v, Int16Array), idx = b64(m.i, Uint16Array), n = v.length / 3, pos = new Float32Array(n * 5), mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    for (var k = 0; k < n; k++) {
      var x = v[k * 3] * m.s + m.c[0], y = v[k * 3 + 1] * m.s + m.c[1], z = v[k * 3 + 2] * m.s + m.c[2];
      var X = x, Y = z, Z = -y; pos[k * 5] = X; pos[k * 5 + 1] = Y; pos[k * 5 + 2] = Z; pos[k * 5 + 3] = 0; pos[k * 5 + 4] = 0;
      if (X < mn[0]) mn[0] = X; if (Y < mn[1]) mn[1] = Y; if (Z < mn[2]) mn[2] = Z; if (X > mx[0]) mx[0] = X; if (Y > mx[1]) mx[1] = Y; if (Z > mx[2]) mx[2] = Z;
    }
    return { pos: pos, idx: idx, min: mn, max: mx };
  }
  function trans(x, y, z, s) { s = s || 1; return new Float32Array([s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, x, y, z, 1]); }
  return { Viewer: Viewer, MB: MB, rrect: rrect, decode: decode, trans: trans, IDENT: IDENT };
})();

/* ===== meselle 3D scene builders (mm, Y-up, floor at y=0) ===== */
var MS = (function () {
  var COLS = {
    black: [0.25, 0.25, 0.27], white: [0.93, 0.92, 0.9], grey: [0.52, 0.53, 0.55], tan: [0.8, 0.64, 0.44],
    skin: [0.91, 0.82, 0.73], blue: [0.6, 0.72, 0.86],
    gold: [0.9, 0.7, 0.28], rose: [0.93, 0.6, 0.58], silver: [0.8, 0.82, 0.86], purple: [0.56, 0.4, 0.8], red: [0.8, 0.16, 0.2], green: [0.2, 0.64, 0.42], pink: [0.96, 0.62, 0.78]
  };
  var PATS = { solid: 0, reed: 1, diag: 2, hex: 3, diamond: 4, wave: 5 };
  var TILE = 0.8; // uv units per mm for surface patterns
  function part(mb, col, o) { var r = mb.out(); o = o || {}; return { stride: o.stride, pos: r.pos, idx: r.idx, col: col, pat: o.pat || 0, bump: o.bump, spec: o.spec, mat: o.mat, alpha: o.alpha }; }
  function T(x, y, z) { return GLV.trans(x || 0, y || 0, z || 0); }
  var fx = function (p) { return [p[2] * TILE, p[1] * TILE]; }, fz = function (p) { return [p[0] * TILE, p[1] * TILE]; };

  // ----- ground: soft disc + millimetre grid -----
  function floor(R) {
    var mb = new GLV.MB(), c = mb.v(0, -0.4, 0), pts = [], k;
    for (k = 0; k < 48; k++) { var a = k / 48 * Math.PI * 2; pts.push(mb.v(Math.cos(a) * R, -0.4, Math.sin(a) * R)); }
    for (k = 0; k < 48; k++) mb.tri(c, pts[k], pts[(k + 1) % 48]);
    return part(mb, [0.30, 0.285, 0.26], { alpha: 0.5, spec: 0 });
  }
  function grid(half, step) {
    var p = [], g;
    for (g = -half; g <= half; g += step) { p.push(g, 0.1, -half, g, 0.1, half, -half, 0.1, g, half, 0.1, g); }
    return { pos: new Float32Array(p), c: [0.96, 0.94, 0.9, 0.11] };
  }
  function cardPart(x, z) {
    var mb = new GLV.MB(); mb.box(-27, 0, -43, 27, 0.9, 43);
    return part(mb, [0.22, 0.34, 0.55], { spec: 0.4, mat: T(x, 0, z) });
  }

  // ----- rounded container (tray / cup / divided) -----
  function ring(pts, y0, y1, mb, uvf) {
    for (var k = 0; k < pts.length; k++) {
      var a = pts[k], b = pts[(k + 1) % pts.length];
      mb.q([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], uvf);
    }
  }
  function fan(pts, y, mb) {
    var c = mb.v(0, y, 0), ids = pts.map(function (p) { return mb.v(p[0], y, p[1]); });
    for (var k = 0; k < ids.length; k++) mb.tri(c, ids[k], ids[(k + 1) % ids.length]);
  }
  function container(m, col) {
    var cup = m.shape === 'cup', w = m.w, d = cup ? m.w : m.d, h = m.h, t = Math.min(m.t, w / 2 - 1, d / 2 - 1), rr = cup ? w / 2 : Math.min(10, w / 4, d / 4);
    var seg = cup ? 10 : 5, mb = new GLV.MB();
    var po = GLV.rrect(w, d, rr, seg), pi = GLV.rrect(w - 2 * t, d - 2 * t, Math.max(0.6, rr - t), seg);
    ring(po, 0, h, mb); ring(pi, t, h, mb);
    var n = po.length, k;
    for (k = 0; k < n; k++) { var a = po[k], b = po[(k + 1) % n], c = pi[k], e = pi[(k + 1) % n]; mb.q([a[0], h, a[1]], [b[0], h, b[1]], [e[0], h, e[1]], [c[0], h, c[1]]); }
    fan(po, 0, mb); fan(pi, t, mb);
    if (m.shape === 'divided') {
      var iw = w - 2 * t - 0.2, id = d - 2 * t, cnt = m.div;
      for (k = 1; k <= cnt; k++) { var z = -id / 2 + k * id / (cnt + 1); mb.box(-iw / 2, t, z - t / 2, iw / 2, h, z + t / 2); }
    }
    return { mb: mb, d: d };
  }
  // two flat Skadis-style hook tabs on the back
  function tabs(m, d, y0, col) {
    var mb = new GLV.MB(), w = m.w, h = m.h, sp = Math.max(20, Math.round(w * 0.5 / 20) * 20), tw = 8, k;
    if (sp > w - 14) sp = Math.max(0, Math.floor((w - 14) / 20) * 20);
    var xs = sp > 0 ? [-sp / 2, sp / 2] : [0];
    xs.forEach(function (x) {
      mb.box(x - tw / 2, 6, -d / 2 - 3.2, x + tw / 2, h + 16, -d / 2 + 0.4);
      mb.box(x - tw / 2, h + 12, -d / 2 - 9.6, x + tw / 2, h + 16, -d / 2 - 3.2); // little hook that goes into the slot
    });
    return mb;
  }
  function panelPart(model, d, lift) {
    var dp = GLV.decode(model), mn = dp.min, mx = dp.max;
    // stand the panel up with a proper rotation (no mirroring): thin axis -> depth, big face toward the viewer
    var cx = (mn[0] + mx[0]) / 2, cy = (mn[1] + mx[1]) / 2, cz = (mn[2] + mx[2]) / 2;
    var zc = -d / 2 - 10 - 6.5, yc = 120;
    // x' = -x, y' = -z, z' = -y  (rotation, det +1)
    var mat = new Float32Array([-1, 0, 0, 0, 0, 0, -1, 0, 0, -1, 0, 0, cx + 0, yc + cz, zc + cy, 1]);
    return { pos: dp.pos, idx: dp.idx, col: [0.2, 0.2, 0.22], pat: 0, spec: 0.4, mat: mat };
  }

  function lineSet(list, act) {
    // list: [key, a, b] -> main line + two end ticks
    return list.map(function (L) {
      var a = L[1], b = L[2], dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], tk = L[3] || [0, 4, 0];
      var p = [a[0], a[1], a[2], b[0], b[1], b[2], a[0] - tk[0], a[1] - tk[1], a[2] - tk[2], a[0] + tk[0], a[1] + tk[1], a[2] + tk[2], b[0] - tk[0], b[1] - tk[1], b[2] - tk[2], b[0] + tk[0], b[1] + tk[1], b[2] + tk[2]];
      return { pos: new Float32Array(p), c: act === L[0] ? [0.85, 0.71, 0.55, 1] : [0.96, 0.95, 0.92, 0.6] };
    });
  }

  // ----- the stand: a hill in side view (wide base lofting up to the top size), one slot carved from the top down to a floor,
  //       full flat bottom, rounded top edges, extruded across the width -----
  function filletPoly(pts, idx, r, n) {
    // replace corners listed in idx by arcs (pts is a closed polygon list of [z,y])
    var out = [];
    pts.forEach(function (P, k) {
      if (idx.indexOf(k) < 0) { out.push(P); return; }
      var A = pts[(k + pts.length - 1) % pts.length], B = pts[(k + 1) % pts.length];
      var u1 = [A[0] - P[0], A[1] - P[1]], u2 = [B[0] - P[0], B[1] - P[1]], l1 = Math.hypot(u1[0], u1[1]), l2 = Math.hypot(u2[0], u2[1]);
      u1 = [u1[0] / l1, u1[1] / l1]; u2 = [u2[0] / l2, u2[1] / l2];
      var th = Math.acos(Math.max(-1, Math.min(1, u1[0] * u2[0] + u1[1] * u2[1])));
      var d = Math.min(r / Math.tan(th / 2), l1 * 0.45, l2 * 0.45), rr = d * Math.tan(th / 2);
      var T1 = [P[0] + u1[0] * d, P[1] + u1[1] * d], T2 = [P[0] + u2[0] * d, P[1] + u2[1] * d];
      var bis = [u1[0] + u2[0], u1[1] + u2[1]], bl = Math.hypot(bis[0], bis[1]); bis = [bis[0] / bl, bis[1] / bl];
      var C = [P[0] + bis[0] * rr / Math.sin(th / 2), P[1] + bis[1] * rr / Math.sin(th / 2)];
      var a1 = Math.atan2(T1[1] - C[1], T1[0] - C[0]), a2 = Math.atan2(T2[1] - C[1], T2[0] - C[0]), da = a2 - a1;
      while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      for (var q = 0; q <= n; q++) { var a = a1 + da * q / n; out.push([C[0] + rr * Math.cos(a), C[1] + rr * Math.sin(a)]); }
    });
    return out;
  }
  // ===== the stand as a signed-distance shape, meshed with surface nets (smooth normals, real geometry) =====
  function tri(f) { return 1 - Math.abs(2 * f - 1); }
  function fr(x) { return x - Math.floor(x); }
  function sm(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function txDepth(tex, P) { return tex === 'reed' ? Math.min(6, 0.26 * P) : tex === 'diamond' ? Math.min(5, 0.24 * P) : tex === 'wave' ? Math.min(5, 0.2 * P) : tex === 'diag' ? Math.min(4, 0.16 * P) : tex === 'hex' ? Math.min(3.2, 0.14 * P) : 0; }
  function txh(tex, P, u, v) {
    if (tex === 'reed') { var x = 2 * fr(u / P + 0.5) - 1; return Math.sqrt(Math.max(0, 1 - x * x)); }
    if (tex === 'diag') { var f = fr((u + v) / P); return f < 0.5 ? 1 : f < 0.6 ? 1 - (f - 0.5) / 0.1 : f < 0.9 ? 0 : (f - 0.9) / 0.1; }
    if (tex === 'diamond') { var t = Math.min(tri(fr((u + v) / P)), tri(fr((u - v) / P))) * 1.35; return t > 1 ? 1 : t; }
    if (tex === 'wave') return 0.5 + 0.5 * Math.sin(2 * Math.PI * (u / P + 0.9 * Math.sin(2 * Math.PI * v / (4 * P))));
    if (tex === 'hex') {
      var R = P / 2, q = (Math.sqrt(3) / 3 * u - v / 3) / R, r = (2 / 3 * v) / R, x3 = q, z3 = r, y3 = -x3 - z3;
      var rx = Math.round(x3), ry = Math.round(y3), rz = Math.round(z3), dx = Math.abs(rx - x3), dy = Math.abs(ry - y3), dz = Math.abs(rz - z3);
      if (dx > dy && dx > dz) rx = -ry - rz; else if (dy > dz) ry = -rx - rz; else rz = -rx - ry;
      var cu = R * Math.sqrt(3) * (rx + rz / 2), cv = R * 1.5 * rz, d = Math.hypot(u - cu, v - cv) / R;
      return sm(0.7, 0.8, d);
    }
    return 1;
  }
  // one-way position around the outline (no mirroring): front face left to right, round the right side, back, left side
  function perimS(x, z, cx, cz, R) {
    var HP = Math.PI / 2, qx = Math.abs(x) - cx, qz = Math.abs(z) - cz, cl = function (v, a) { return v < -a ? -a : v > a ? a : v; }, th;
    if (qx > 0 && qz > 0) {
      th = Math.atan2(qz, qx);
      if (x > 0 && z > 0) return 2 * cx + R * (HP - th);
      if (x > 0) return 2 * cx + R * HP + 2 * cz + R * th;
      if (z <= 0) return 4 * cx + 2 * R * HP + 2 * cz + R * (HP - th);
      return 4 * cx + 3 * R * HP + 4 * cz + R * th;
    }
    if (qz > qx) return z > 0 ? cl(x, cx) + cx : 2 * cx + 2 * R * HP + 2 * cz + (cx - cl(x, cx));
    var zc = cl(z, cz);
    return x > 0 ? 2 * cx + R * HP + (cz - zc) : 4 * cx + 3 * R * HP + 2 * cz + (zc + cz);
  }
  function standSDF(m) {
    var W = m.w, B = m.d, H = m.h, T = Math.max(14, Math.min(m.tp || B, B)), S = Math.max(8, Math.min(m.s || 20, T - 6)), F = Math.max(4, Math.min(m.f || 10, H - 14));
    var a = W / 2, P = m.ps || 22, tex = m.tex && txDepth(m.tex, P) ? m.tex : 'solid', dep = txDepth(tex, P);
    var R = Math.max(0.01, Math.min(m.cr == null ? 8 : m.cr, a - 1, T / 2 - 1)), rt = Math.min(3, H / 4), rl = Math.min(2, (T - S) / 6), hS = S / 2, HP = Math.PI / 2;
    var f = function (x, y, z) {
      var ax = Math.abs(x), az = Math.abs(z), yc = y < 0 ? 0 : y > H ? H : y, zw = B / 2 + (T / 2 - B / 2) * yc / H;
      var cx = a - R, cz = zw - R, qx = ax - cx, qz = az - cz;
      var d2 = Math.hypot(qx > 0 ? qx : 0, qz > 0 ? qz : 0) + Math.min(Math.max(qx, qz), 0) - R;
      var wx = d2 + rt, wy = y - H + rt;
      var dT = Math.hypot(wx > 0 ? wx : 0, wy > 0 ? wy : 0) + Math.min(Math.max(wx, wy), 0) - rt;
      if (dep && dT > -dep - 1.5 && dT < dep + 1.5 && -d2 < dep + 4) {
        var s;
        if (qx > 0 && qz > 0) s = cx + R * (HP - Math.atan2(qz, qx)); else if (qz > qx) s = ax < cx ? ax : cx; else s = cx + R * HP + (cz - Math.min(az, cz));
        var h;
        if (tex === 'diag' || tex === 'wave') { var Lp = 4 * cx + 4 * cz + 4 * R * HP, Pn = Lp / Math.max(2, Math.round(Lp / P)); h = txh(tex, Pn, perimS(x, z, cx, cz, R), y); }
        else h = txh(tex, P, s, y);
        var mask = 1 - sm(dep + 1, dep + 4, -d2);
        dT += dep * (1 - h) * mask;
      }
      var Dd = dT > -y ? dT : -y, ux = Dd + rl, uy = Math.min(hS - az, y - F) + rl;
      return Math.hypot(ux > 0 ? ux : 0, uy > 0 ? uy : 0) + Math.min(Math.max(ux, uy), 0) - rl;
    };
    f.W = W; f.B = B; f.T = T; f.H = H; f.S = S; f.F = F; f.R = R;
    return f;
  }
  function surfaceNets(f, x0, x1, y0, y1, z0, z1, h) {
    var nx = Math.ceil((x1 - x0) / h) + 1, ny = Math.ceil((y1 - y0) / h) + 1, nz = Math.ceil((z1 - z0) / h) + 1, i, j, k;
    var val = new Float32Array(nx * ny * nz), id = function (i2, j2, k2) { return (k2 * ny + j2) * nx + i2; };
    for (k = 0; k < nz; k++) for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) val[id(i, j, k)] = f(x0 + i * h, y0 + j * h, z0 + k * h);
    var cell = new Int32Array(nx * ny * nz).fill(-1), vp = [], cnt = 0;
    var cs = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
    var ed = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    for (k = 0; k < nz - 1; k++) for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) {
      var v8 = [], mask = 0, c;
      for (c = 0; c < 8; c++) { var vv = val[id(i + cs[c][0], j + cs[c][1], k + cs[c][2])]; v8.push(vv); if (vv < 0) mask |= 1 << c; }
      if (mask === 0 || mask === 255) continue;
      var sx = 0, sy = 0, sz = 0, n = 0;
      for (c = 0; c < 12; c++) {
        var a = v8[ed[c][0]], b = v8[ed[c][1]]; if ((a < 0) === (b < 0)) continue;
        var t = a / (a - b), pa = cs[ed[c][0]], pb = cs[ed[c][1]];
        sx += pa[0] + (pb[0] - pa[0]) * t; sy += pa[1] + (pb[1] - pa[1]) * t; sz += pa[2] + (pb[2] - pa[2]) * t; n++;
      }
      cell[id(i, j, k)] = cnt++; vp.push(x0 + (i + sx / n) * h, y0 + (j + sy / n) * h, z0 + (k + sz / n) * h);
    }
    var tris = [];
    function quad(a, b, c, d, flip) { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) { tris.push(a, d, c, a, c, b); } else { tris.push(a, b, c, a, c, d); } }
    for (k = 1; k < nz - 1; k++) for (j = 1; j < ny - 1; j++) for (i = 1; i < nx - 1; i++) {
      var v0 = val[id(i, j, k)], in0 = v0 < 0;
      if (i < nx - 1 && (val[id(i + 1, j, k)] < 0) !== in0) quad(cell[id(i, j - 1, k - 1)], cell[id(i, j, k - 1)], cell[id(i, j, k)], cell[id(i, j - 1, k)], !in0);
      if (j < ny - 1 && (val[id(i, j + 1, k)] < 0) !== in0) quad(cell[id(i - 1, j, k - 1)], cell[id(i - 1, j, k)], cell[id(i, j, k)], cell[id(i, j, k - 1)], !in0);
      if (k < nz - 1 && (val[id(i, j, k + 1)] < 0) !== in0) quad(cell[id(i - 1, j - 1, k)], cell[id(i, j - 1, k)], cell[id(i, j, k)], cell[id(i - 1, j, k)], !in0);
    }
    var nv = cnt, pos = new Float32Array(nv * 8), e = h * 0.45;
    for (i = 0; i < nv; i++) {
      var x = vp[i * 3], y = vp[i * 3 + 1], z = vp[i * 3 + 2];
      var gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e), gl2 = Math.hypot(gx, gy, gz) || 1;
      pos[i * 8] = x; pos[i * 8 + 1] = y; pos[i * 8 + 2] = z; pos[i * 8 + 5] = gx / gl2; pos[i * 8 + 6] = gy / gl2; pos[i * 8 + 7] = gz / gl2;
    }
    return { pos: pos, idx: new Uint32Array(tris) };
  }
  function stand(m) {
    var f = standSDF(m), col = COLS[m.col] || COLS.black, h = m.res || 0.6, zm = Math.max(f.B, f.T) / 2 + 2, xm = f.W / 2 + 2;
    var r = surfaceNets(f, -xm, xm, -1.5, f.H + 1.5, -zm, zm, h);
    var pt = { stride: 8, pos: r.pos, idx: r.idx, col: col, pat: 0, spec: 0.25 };
    return { parts: [pt], W: f.W, D: f.B, H: f.H, S: f.S, T: f.T, F: f.F, cy: f.H / 2 };
  }


  // ----- cabinet raiser: stands on its two wide feet (fixed 35 mm), rounded arch on top, 3.5 mm wall, open front and back -----
  function raiser(m) {
    var W = m.w, D = m.d, H = m.h, t = 3.5, F = 35, a = W / 2, hz = D / 2, col = COLS[m.col] || COLS.black;
    var R = Math.max(2, Math.min(m.cr == null ? 10 : m.cr, a - 2, H - t - 2)), N = 14, k, pts = [], segs = [];
    function P(o, i, n) { pts.push({ o: o, i: i, n: n || null }); return pts.length - 1; }
    P([-(a - F), 0], [-(a - F), t]); P([-a, 0], [-a + t, t]);
    var L0 = pts.length;
    for (k = 0; k <= N; k++) { var th = Math.PI - (Math.PI / 2) * k / N, c = Math.cos(th), sn = Math.sin(th); P([-a + R + R * c, H - R + R * sn], [-a + t + R + R * c, H - R - t + R * sn], [c, sn]); }
    var L1 = pts.length;
    for (k = 0; k <= N; k++) { var t2 = Math.PI / 2 - (Math.PI / 2) * k / N, c2 = Math.cos(t2), s2 = Math.sin(t2); P([a - R + R * c2, H - R + R * s2], [a - t - R + R * c2, H - R - t + R * s2], [c2, s2]); }
    var L2 = pts.length;
    P([a, 0], [a - t, t]); P([a - F, 0], [a - F, t]);
    var n = pts.length, pos = [], idx = [];
    function vtx(x, y, z, nx, ny, nz) { pos.push(x, y, z, 0, 0, nx, ny, nz); return pos.length / 8 - 1; }
    function quad(A, B, C, Dd) {
      var a0 = A * 8, b0 = B * 8, c0 = C * 8, ux = pos[b0] - pos[a0], uy = pos[b0 + 1] - pos[a0 + 1], uz = pos[b0 + 2] - pos[a0 + 2], vx = pos[c0] - pos[a0], vy = pos[c0 + 1] - pos[a0 + 1], vz = pos[c0 + 2] - pos[a0 + 2];
      var gx = uy * vz - uz * vy, gy = uz * vx - ux * vz, gz = ux * vy - uy * vx, d = gx * pos[a0 + 5] + gy * pos[a0 + 6] + gz * pos[a0 + 7];
      if (d >= 0) idx.push(A, B, C, A, C, Dd); else idx.push(A, C, B, A, Dd, C);
    }
    for (k = 0; k < n - 1; k++) {
      var p0 = pts[k], p1 = pts[k + 1], arc = p0.n && p1.n && k !== L1 - 1;
      var dx = p1.o[0] - p0.o[0], dy = p1.o[1] - p0.o[1], dl = Math.hypot(dx, dy) || 1, fn = [-dy / dl, dx / dl];
      var n0 = arc ? p0.n : fn, n1 = arc ? p1.n : fn;
      var a1 = vtx(p0.o[0], p0.o[1], -hz, n0[0], n0[1], 0), a2 = vtx(p1.o[0], p1.o[1], -hz, n1[0], n1[1], 0), a3 = vtx(p1.o[0], p1.o[1], hz, n1[0], n1[1], 0), a4 = vtx(p0.o[0], p0.o[1], hz, n0[0], n0[1], 0);
      quad(a1, a2, a3, a4);
      var b1 = vtx(p0.i[0], p0.i[1], -hz, -n0[0], -n0[1], 0), b2 = vtx(p1.i[0], p1.i[1], -hz, -n1[0], -n1[1], 0), b3 = vtx(p1.i[0], p1.i[1], hz, -n1[0], -n1[1], 0), b4 = vtx(p0.i[0], p0.i[1], hz, -n0[0], -n0[1], 0);
      quad(b1, b2, b3, b4);
      [-hz, hz].forEach(function (z, q) {
        var f0 = vtx(p0.o[0], p0.o[1], z, 0, 0, q ? 1 : -1), f1 = vtx(p1.o[0], p1.o[1], z, 0, 0, q ? 1 : -1), f2 = vtx(p1.i[0], p1.i[1], z, 0, 0, q ? 1 : -1), f3 = vtx(p0.i[0], p0.i[1], z, 0, 0, q ? 1 : -1);
        quad(f0, f1, f2, f3);
      });
    }
    [[0, 1], [n - 1, -1]].forEach(function (e) {
      var Q = pts[e[0]], nx = e[1], g0 = vtx(Q.o[0], Q.o[1], -hz, nx, 0, 0), g1 = vtx(Q.i[0], Q.i[1], -hz, nx, 0, 0), g2 = vtx(Q.i[0], Q.i[1], hz, nx, 0, 0), g3 = vtx(Q.o[0], Q.o[1], hz, nx, 0, 0);
      quad(g0, g1, g2, g3);
    });
    var vol = 0, j; for (j = 0; j < idx.length; j += 3) { var A = idx[j] * 8, B = idx[j + 1] * 8, C = idx[j + 2] * 8; vol += pos[A] * (pos[B + 1] * pos[C + 2] - pos[B + 2] * pos[C + 1]) - pos[A + 1] * (pos[B] * pos[C + 2] - pos[B + 2] * pos[C]) + pos[A + 2] * (pos[B] * pos[C + 1] - pos[B + 1] * pos[C]); }
    var pt = { stride: 8, pos: new Float32Array(pos), idx: new Uint32Array(idx), col: col, pat: 0, spec: 0.25 };
    return { parts: [pt], W: W, D: D, H: H, R: R, cy: H / 2, vol: vol };
  }

  // ----- real meshes stretched to a custom size: hooks stay put at their real peg spacing, walls keep their real thickness -----
  function pw(v, kin, kout) {
    var n = kin.length, i; if (v <= kin[0]) return kout[0] + (v - kin[0]); if (v >= kin[n - 1]) return kout[n - 1] + (v - kin[n - 1]);
    for (i = 0; i < n - 1; i++) if (v <= kin[i + 1]) { var t = (v - kin[i]) / ((kin[i + 1] - kin[i]) || 1); return kout[i] + t * (kout[i + 1] - kout[i]); }
    return v;
  }
  function stretchMesh(d, c, W, D, H, col) {
    var p = d.pos, n = p.length / 5, i, top = -1e9, y0 = d.min[1], a = d.max[0], z0 = d.min[2], z1 = d.max[2];
    for (i = 0; i < n; i++) { var x = p[i * 5], y = p[i * 5 + 1]; if (Math.abs(x) > c.hx + 1 && y > top) top = y; }
    // hooks sit on the pegboard's hole columns (20 mm apart, centred on 0): wider trays use wider holes
    var hh = Math.max(c.h0, 20 * Math.floor((W / 2 - 14) / 20)); W = Math.max(W, 2 * (hh + 14)); D = Math.max(D, c.mb + c.mf + 4); H = Math.max(H, c.fl + c.Lh + 2);
    var hc2 = hh - (c.h0 - c.hc), lkA = c.lk, lk = c.nolock ? null : c.lk;
    if (lk) H = Math.max(H, c.fl + (top - lk.lo) + 1);
    var mm = Math.min(c.m, a - (c.hc + c.w) - 0.3);
    var kx = [-a, -(a - mm), -(c.hc + c.w), -(c.hc - c.w), c.hc - c.w, c.hc + c.w, a - mm, a], ox = [-W / 2, -(W / 2 - mm), -(hc2 + c.w), -(hc2 - c.w), hc2 - c.w, hc2 + c.w, W / 2 - mm, W / 2];
    var ky = [y0, y0 + c.fl, top], oy = [0, c.fl, H];
    // the hook's lower leg keeps its real length: inside the hook zone the top Lh mm is moved rigidly
    var ky2 = [y0, y0 + c.fl, top - c.Lh, top], oy2 = [0, c.fl, H - c.Lh, H];
    var kz = [z0, z0 + c.mb, z1 - c.mf, z1], oz = [-D / 2, -D / 2 + c.mb, D / 2 - c.mf, D / 2];
    var kyL = lk ? [y0, y0 + c.fl, lk.lo, top] : null, oyL = lk ? [0, c.fl, H - (top - lk.lo), H] : null;
    var o = new Float32Array(p.length);
    for (i = 0; i < n; i++) { var j = i * 5; o[j] = pw(p[j], kx, ox);
      var lkz = lk && p[j + 2] < z0 + c.mb && Math.abs(Math.abs(p[j]) - lk.x) <= lk.hw;
      var lkf = c.nolock && lkA && p[j + 2] < -27.49 && Math.abs(Math.abs(p[j]) - lkA.x) <= lkA.hw && Math.abs(p[j + 1] - lkA.c) <= 4.3;
      if (lkz) { var sg = p[j] < 0 ? -1 : 1; if (lk.x === 0) sg = 0; o[j] = sg * pw(lk.x, kx, ox) + (p[j] - sg * lk.x); } var axx = Math.abs(p[j]), inz = axx >= c.hc - c.w - 0.2 && axx <= c.hc + c.w + 0.2 && p[j + 2] < z0 + c.mb; o[j + 1] = (lkz || (lk && lk.x > 0 && inz)) ? pw(p[j + 1], kyL, oyL) : inz ? pw(p[j + 1], ky2, oy2) : pw(p[j + 1], ky, oy); o[j + 2] = pw(lkf ? -27.48 : p[j + 2], kz, oz); o[j + 3] = p[j + 3]; o[j + 4] = p[j + 4]; }
    return { part: { pos: o, idx: d.idx, col: col, spec: 0.3, pat: 0 }, zbIn: pw(z0 + 9.8, kz, oz), W: W, D: D, H: H, tot: H + (d.max[1] - top), gap: 2 * hh };
  }

  // ----- sleeve (meselle wrap around) -----
  function sleeve(model, col, ty) { var d = GLV.decode(model); return { pos: d.pos, idx: d.idx, col: col, spec: 0.22, mat: T(0, ty == null ? 12.2 : ty, 0) }; }

  // dimension labels for the designer; returns label specs and lines
  function stdDims(m) {
    var o = { labels: [], lines: [], W: 0, D: 0, H: 0 };
    return o;
  }


  // ----- plate-number keychain boards (outlines measured from the 3MF) -----
  var PLATE = { slim: { n: 'Slim', w: 50, h: 15 }, wide: { n: 'Wide', w: 50, h: 35 }, shield: { n: 'Shield', w: 49.3, h: 39.9 } };
  // upright board facing +z, centred on (ox, oy); T = thickness (mm); tex = canvas with the lettering
  function plate(key, T, col, tex, texCol, ox, oy) {
    var o = OUTL[key], S = PLATE[key], mb = new GLV.MB(), mf = new GLV.MB(), n = o.length, k, z0 = -T / 2, z1 = T / 2;
    for (k = 0; k < n; k++) { var a = o[k], b = o[(k + 1) % n]; mb.q([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]); }
    var c0 = mb.v(0, 0, z0), ids = o.map(function (p) { return mb.v(p[0], p[1], z0); });
    for (k = 0; k < n; k++) mb.tri(c0, ids[(k + 1) % n], ids[k]);
    var uv = function (x, y) { return [(x + S.w / 2) / S.w, (S.h / 2 - y) / S.h]; }, u0 = uv(0, 0);
    var cf = mf.v(0, 0, z1, u0[0], u0[1]), fi = o.map(function (p) { var u = uv(p[0], p[1]); return mf.v(p[0], p[1], z1, u[0], u[1]); });
    for (k = 0; k < n; k++) mf.tri(cf, fi[k], fi[(k + 1) % n]);
    var m = GLV.trans(ox || 0, oy || 0, 0);
    var p1 = part(mb, col, { spec: 0.3, mat: m }), p2 = part(mf, col, { spec: 0.3, mat: m, bump: 2.2 });
    p2.tex = tex; p2.texCol = texCol;
    return [p1, p2];
  }

  function mul(a, b) { var o = new Float32Array(16), i, j, k; for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) { var s = 0; for (k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; }
  function RY(a) { var c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); }
  function SC(s) { return new Float32Array([s, 0, 0, 0, 0, s, 0, 0, 0, 0, s, 0, 0, 0, 0, 1]); }
  return { mul: mul, RY: RY, SC: SC, PLATE: PLATE, plate: plate, COLS: COLS, PATS: PATS, TILE: TILE, part: part, T: T, floor: floor, grid: grid, cardPart: cardPart, container: container, tabs: tabs, panelPart: panelPart, lineSet: lineSet, stand: stand, raiser: raiser, stretch: stretchMesh, sleeve: sleeve };
})();
