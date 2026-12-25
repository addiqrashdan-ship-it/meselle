/* Front-page room as pre-rendered (ray-traced) stills. Drag to swing between camera angles; pins open products.
   Needs data/room-pins.js (window.RSTILL) and the images in data/room/. */
(function () {
  var MZ = window.MZ = window.MZ || {};
  MZ.stillRoom = function (box, hooks) {
    var R = window.RSTILL; if (!R || !box) return null;
    var st = document.createElement('div'); st.className = 'rst'; st.id = 'roomStill';
    var imgs = [], i, n = R.n, pinsEl = document.createElement('div'), pinBtns = [];
    pinsEl.className = 'rpins'; pinsEl.id = 'roomPins';
    for (i = 0; i < n; i++) {
      (function (k) {
        var im = new Image(); im.alt = ''; im.draggable = false; im.decoding = 'async'; im.style.opacity = '0';
        im.onerror = function () { if (window.mzMiss) window.mzMiss('data/room/v' + k + '.webp'); };
        im.src = 'data/room/v' + k + '.webp'; st.appendChild(im); imgs.push(im);
      })(i);
    }
    R.prods.forEach(function (p) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'rpin'; b.innerHTML = '<i></i><span></span>';
      b.querySelector('span').textContent = p.name; b.setAttribute('aria-label', 'Open ' + p.name);
      b.addEventListener('click', function (e) { e.stopPropagation(); if (p.go === 'sphere') hooks.openSphere(); else if (p.go === 'stamp') hooks.openStamp(); else hooks.openHome(p.go); });
      pinsEl.appendChild(b); pinBtns.push(b);
    });
    var old = document.getElementById('roomStill'); if (old && old.parentNode) old.parentNode.removeChild(old);
    old = document.getElementById('roomPins'); if (old && old.parentNode) old.parentNode.removeChild(old);
    box.appendChild(st); box.appendChild(pinsEl);

    var BASE = 0.3, clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
    var av = { still: true, ok: true, dirty: true, cam: { yaw: BASE, pitch: 0.15, dist: 2250 }, userT: 0 };
    var lay = { l: 0, t: 0, w: 1, h: 1 }, last = 0, shown = null, lw = 0, lh = 0;
    function layout() {
      var bw = box.clientWidth, bh = box.clientHeight, as = R.w / R.h, w, h, l, t;
      if (bw >= 700) { h = bh * 0.97; w = h * as; if (w > bw * 0.72) { w = bw * 0.72; h = w / as; } l = bw - w - bw * 0.004; t = (bh - h) / 2 - bh * 0.015; }
      else { w = bw * 1.2; h = w / as; if (h > bh) { h = bh; w = h * as; } l = (bw - w) / 2; t = Math.max(0, (bh - h) / 2); }
      lay = { l: l, t: t, w: w, h: h }; lw = bw; lh = bh;
      imgs.forEach(function (im) { im.style.left = l + 'px'; im.style.top = t + 'px'; im.style.width = w + 'px'; im.style.height = h + 'px'; });
    }
    function render() {
      if (box.clientWidth !== lw || box.clientHeight !== lh) layout();
      var y = av.cam.yaw, u = clamp((y - R.y0) / (R.y1 - R.y0), 0, 1) * (n - 1), a = Math.min(n - 2, Math.floor(u)), f = Math.max(0, Math.min(1, (u - a - 0.35) / 0.3)), fr = u - a, k;
      for (k = 0; k < n; k++) imgs[k].style.opacity = k === a ? '1' : k === a + 1 ? String(f) : '0';
      imgs[a].style.opacity = '1';
      R.prods.forEach(function (p, j) {
        var pa = R.pins[a][j], pb = R.pins[a + 1][j], x = (pa[0] + (pb[0] - pa[0]) * fr) * lay.w + lay.l, yy = (pa[1] + (pb[1] - pa[1]) * fr) * lay.h + lay.t, el = pinBtns[j];
        el.style.visibility = 'visible';
        el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + yy.toFixed(1) + 'px) translate(' + (p.dir === 'right' ? '0,-50%' : p.dir === 'left' ? '-100%,-50%' : p.dir === 'down' ? '-50%,0' : '-50%,-100%') + ')';
      });
      shown = y; av.dirty = false;
    }
    av.frame = function (now) {
      var idle = !av.userT || now - av.userT > 3500;
      if (idle && !drag) { av.cam.yaw += 0.1 * (Math.sin(now / 4200) - Math.sin((last || now) / 4200)); }
      last = now; av.cam.yaw = clamp(av.cam.yaw, R.y0, R.y1);
      if (av.dirty || shown !== av.cam.yaw) render();
    };
    av.resetLayout = function () { av.cam.yaw = BASE; av.userT = 0; av.dirty = true; };
    var drag = null;
    st.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y0: av.cam.yaw, id: e.pointerId, moved: false }; av.userT = performance.now(); try { st.setPointerCapture(e.pointerId); } catch (x) {} st.style.cursor = 'grabbing'; });
    st.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x; if (Math.abs(dx) > 3) drag.moved = true; av.cam.yaw = clamp(drag.y0 - dx * 0.006, R.y0, R.y1); av.userT = performance.now(); av.dirty = true; });
    function up() { drag = null; st.style.cursor = ''; av.userT = performance.now(); }
    st.addEventListener('pointerup', up); st.addEventListener('pointercancel', up);
    layout(); av.dirty = true;
    return av;
  };
})();
