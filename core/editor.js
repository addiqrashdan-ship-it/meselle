/* Room layout editor (opened through edit.html). Drag objects, nudge, rotate, then copy the layout text back to Claude. */
(function () {
  var MZ = window.MZ = window.MZ || {};
  function m4(a, b) { var o = new Float32Array(16), c, r, k, s; for (c = 0; c < 4; c++) for (r = 0; r < 4; r++) { s = 0; for (k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; }
  function T(x, y, z) { return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]); }
  function R(ax, deg) { var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return ax === 'x' ? new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]) : ax === 'y' ? new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]) : new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); }
  MZ.roomEditor = function (av) {
    var prods = av.rm.prods, parts = av.parts, sel = null, plane = 'x', step = 10, ctr = 0;
    prods.forEach(function (p) {
      var mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], i, k, q, m, S, x, y, z, w;
      p.base = {}; p.off = [0, 0, 0]; p.rot = [];
      for (i = p.r[0]; i < p.r[1]; i++) {
        q = parts[i]; if (!q) continue; p.base[i] = Float32Array.from(q.mat); if (q.nopick || !q.cp) continue;
        m = q.mat; S = q.cs;
        for (k = 0; k < q.cp.length; k += S * 7) { x = q.cp[k]; y = q.cp[k + 1]; z = q.cp[k + 2]; w = [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
          for (var c = 0; c < 3; c++) { if (w[c] < mn[c]) mn[c] = w[c]; if (w[c] > mx[c]) mx[c] = w[c]; } }
      }
      p.c = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2];
    });
    function changed(p) { return p.off[0] || p.off[1] || p.off[2] || p.rot.length; }
    function apply(p) {
      var Rm = T(0, 0, 0), i; p.rot.forEach(function (o) { Rm = m4(R(o[0], o[1]), Rm); });
      var M = m4(T(p.off[0], p.off[1], p.off[2]), m4(T(p.c[0], p.c[1], p.c[2]), m4(Rm, T(-p.c[0], -p.c[1], -p.c[2]))));
      for (i = p.r[0]; i < p.r[1]; i++) if (p.base[i] && parts[i]) parts[i].mat = m4(M, p.base[i]);
      av.dirty = true;
    }
    var tick0 = av.tick; av.tick = function (now) { tick0(now); prods.forEach(function (p) { if (changed(p)) apply(p); }); };
    function tint(p, on) { var i; for (i = p.r[0]; i < p.r[1]; i++) { var q = parts[i]; if (!q || q.nopick) continue; if (on) { q.col0 = q.col0 || q.col; q.col = [Math.min(1, q.col0[0] * 0.6 + 0.45), Math.min(1, q.col0[1] * 0.6 + 0.32), Math.min(1, q.col0[2] * 0.6 + 0.1)]; } else if (q.col0) q.col = q.col0; } av.dirty = true; }
    function guessPlane(p) { var c = [p.c[0] + p.off[0], p.c[1] + p.off[1], p.c[2] + p.off[2]]; return c[0] < -480 ? 'x' : c[2] < -20 ? 'z' : 'y'; }
    // ----- panel -----
    var box = document.getElementById('adBox'), root = document.createElement('div'); root.id = 'edRoot';
    root.innerHTML = '<div class="edp"><h3>Room editor</h3><p class="edh">Drag an object to move it. Drag empty space to turn the room, scroll to zoom. Move on: choose the wall or floor below.</p>' +
      '<div class="edl" id="edList"></div><div id="edSel" class="edsel">Nothing selected</div>' +
      '<div class="edrow"><b>Drag moves along</b><span id="edPl"></span></div>' +
      '<div class="edrow"><b>Step</b><span id="edSt"></span></div>' +
      '<div class="edpad"><span></span><button data-n="up">▲</button><span></span><button data-n="left">◀</button><button data-n="in">in</button><button data-n="right">▶</button><span></span><button data-n="down">▼</button><button data-n="out">out</button></div>' +
      '<div class="edrow"><b>Rotate</b><span id="edRot"></span></div>' +
      '<div class="edrow"><b>View</b><span id="edView"></span></div>' +
      '<div class="edrow"><button id="edReset">Reset this</button><button id="edResetAll">Reset all</button></div>' +
      '<button id="edCopy" class="edgo">Copy my layout</button><textarea id="edOut" readonly placeholder="Your layout text shows here. Paste it in the chat."></textarea></div>';
    document.body.appendChild(root); document.body.classList.add('edmode'); root.insertBefore(box, root.firstChild);
    var $ = function (id) { return document.getElementById(id); };
    function mk(el, items, fn) { items.forEach(function (it) { var b = document.createElement('button'); b.textContent = it[0]; b.onclick = function () { fn(it[1], b); }; el.appendChild(b); }); }
    mk($('edPl'), [['Left wall', 'x'], ['Back wall', 'z'], ['Floor / desk', 'y']], function (v) { plane = v; show(); });
    mk($('edSt'), [['1', 1], ['5', 5], ['10', 10], ['50', 50]], function (v) { step = v; show(); });
    mk($('edRot'), [['X −90', ['x', -90]], ['X +90', ['x', 90]], ['Y −90', ['y', -90]], ['Y +90', ['y', 90]], ['Z −90', ['z', -90]], ['Z +90', ['z', 90]], ['−15', ['r', -15]], ['+15', ['r', 15]]], function (v) {
      if (!sel) return; var ax = v[0] === 'r' ? (plane === 'x' ? 'x' : plane === 'z' ? 'z' : 'y') : v[0]; sel.rot.push([ax, v[1]]); apply(sel); show(); });
    mk($('edView'), [['Front', [0.0, 0.15]], ['Left wall', [1.25, 0.1]], ['Back-right', [0.7, 0.2]], ['Top', [0.3, 1.35]]], function (v) { av.cam.yaw = v[0]; av.cam.pitch = v[1]; av.userT = performance.now(); av.dirty = true; });
    prods.forEach(function (p) { var b = document.createElement('button'); b.textContent = p.name; b.onclick = function () { select(p); }; p.lb = b; $('edList').appendChild(b); });
    function show() {
      $('edSel').textContent = sel ? sel.name + ' · moved ' + sel.off.map(function (v) { return Math.round(v); }).join(', ') + ' mm' + (sel.rot.length ? ' · turned ' + sel.rot.length + '×' : '') : 'Nothing selected';
      Array.prototype.forEach.call($('edPl').children, function (b, i) { b.className = ['x', 'z', 'y'][i] === plane ? 'on' : ''; });
      Array.prototype.forEach.call($('edSt').children, function (b, i) { b.className = [1, 5, 10, 50][i] === step ? 'on' : ''; });
      prods.forEach(function (p) { p.lb.className = (p === sel ? 'on ' : '') + (changed(p) ? 'mod' : ''); });
    }
    function select(p) { if (sel) tint(sel, false); sel = p; if (p) { tint(p, true); plane = guessPlane(p); } show(); }
    function nudge(d) {
      if (!sel) return; var s = step, v = [0, 0, 0], r0 = av.ray(av.cv.clientWidth / 2, av.cv.clientHeight / 2).d, fl = Math.hypot(r0[0], r0[1], r0[2]), f = [r0[0] / fl, r0[1] / fl, r0[2] / fl];
      var rt = [-f[2], 0, f[0]], rl = Math.hypot(rt[0], rt[2]) || 1; rt = [rt[0] / rl, 0, rt[2] / rl];   // screen-right and screen-forward (away) on the floor
      var sg = function (x) { return x < 0 ? -1 : 1; }, h, vv, dd;
      if (plane === 'x') { h = 2; vv = 1; dd = 0; } else if (plane === 'z') { h = 0; vv = 1; dd = 2; } else { h = Math.abs(rt[0]) >= Math.abs(rt[2]) ? 0 : 2; vv = h === 0 ? 2 : 0; dd = 1; }
      if (d === 'right') v[h] = s * sg(rt[h]); if (d === 'left') v[h] = -s * sg(rt[h]);
      if (plane === 'y') { if (d === 'up') v[vv] = s * sg(f[vv]); if (d === 'down') v[vv] = -s * sg(f[vv]); if (d === 'in') v[1] = -s; if (d === 'out') v[1] = s; }
      else { if (d === 'up') v[1] = s; if (d === 'down') v[1] = -s; if (d === 'in') v[dd] = s * sg(f[dd]); if (d === 'out') v[dd] = -s * sg(f[dd]); }
      sel.off = [sel.off[0] + v[0], sel.off[1] + v[1], sel.off[2] + v[2]]; apply(sel); show();
    }
    Array.prototype.forEach.call(root.querySelectorAll('.edpad button'), function (b) { b.onclick = function () { nudge(b.getAttribute('data-n')); }; });
    $('edReset').onclick = function () { if (!sel) return; sel.off = [0, 0, 0]; sel.rot = []; var i; for (i = sel.r[0]; i < sel.r[1]; i++) if (sel.base[i] && parts[i]) parts[i].mat = sel.base[i]; av.dirty = true; show(); };
    $('edResetAll').onclick = function () { prods.forEach(function (p) { p.off = [0, 0, 0]; p.rot = []; var i; for (i = p.r[0]; i < p.r[1]; i++) if (p.base[i] && parts[i]) parts[i].mat = p.base[i]; }); av.dirty = true; show(); };
    $('edCopy').onclick = function () {
      var o = {}; prods.forEach(function (p) { if (changed(p)) o[p.id] = { move: p.off.map(function (v) { return Math.round(v * 10) / 10; }), turn: p.rot }; });
      var t = 'ROOM LAYOUT ' + JSON.stringify(o); $('edOut').value = t; $('edOut').select();
      try { navigator.clipboard.writeText(t); } catch (e) { try { document.execCommand('copy'); } catch (e2) {} }
    };
    // drag objects
    av.onTap = function () {};
    av.onHover = function (x, y) { var p = av.rm.hit(x, y); av.cv.style.cursor = p ? 'move' : 'grab'; };
    av.onGrab = function (x, y) {
      var p = av.rm.hit(x, y); if (!p) return null; if (p !== sel) select(p);
      var ax = plane === 'x' ? 0 : plane === 'z' ? 2 : 1, c = [p.c[0] + p.off[0], p.c[1] + p.off[1], p.c[2] + p.off[2]], g = { p: p, ax: ax, c: c, sx: x, sy: y, o0: p.off.slice(), h0: null };
      g.h0 = hitPlane(x, y, ax, c[ax]); return g.h0 ? g : null;
    };
    function hitPlane(x, y, ax, val) { var r = av.ray(x, y); if (Math.abs(r.d[ax]) < 1e-6) return null; var t = (val - r.o[ax]) / r.d[ax]; if (t < 0) return null; return [r.o[0] + r.d[0] * t, r.o[1] + r.d[1] * t, r.o[2] + r.d[2] * t]; }
    av.onDrag = function (g, dx, dy) {
      g.sx += dx; g.sy += dy; var h = hitPlane(g.sx, g.sy, g.ax, g.c[g.ax]); if (!h) return;
      var p = g.p, i; for (i = 0; i < 3; i++) p.off[i] = i === g.ax ? g.o0[i] : g.o0[i] + (h[i] - g.h0[i]);
      apply(p); show();
    };
    av.onDrop = function () {};
    select(prods.filter(function (p) { return p.id === 'rod'; })[0] || null);
    av.cam.yaw = 1.0; av.cam.pitch = 0.12;
  };
})();
