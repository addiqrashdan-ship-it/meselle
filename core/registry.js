/* meselle product registry
   Every made-to-order product that lives in its own file (products/*.js) calls MZ.register({...}) here.
   The shop (core/app.js) reads this list to build the buttons, the picker card, the 3D preview,
   the 3MF export and the WhatsApp message. See products/README.md for the full contract. */
window.MZ = (function () {
  var list = [], byId = {};
  return {
    products: list,
    core: null,          // filled in by core/app.js: { dec, MS, GLV, MODELS, balloonGeo, refresh }
    register: function (p) {
      if (!p || !p.id || byId[p.id]) { if (window.console) console.warn('MZ.register: skipped', p && p.id); return; }
      list.push(p); byId[p.id] = p;
    },
    get: function (id) { return byId[id] || null; }
  };
})();
