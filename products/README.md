# How a product file works

A product is one file that calls `MZ.register({...})`. The shop does everything else:
the button in "Design your own", the picker card, the 3D preview, the sliders, the colour list,
the 3MF export (owner only) and the WhatsApp message.

```js
MZ.register({
  id: 'topper',                    // short name, no spaces
  name: 'Cake topper',             // button in the designer
  pickName: 'Cake topper',         // card in the product picker
  desc: 'One line shown on the card.',
  defaults: { w: 100, d: 70, h: 28, col: 'pink', peg: 0 },   // starting values (w=width, d=depth, h=height, mm)
  colors: 'silk',                  // 'basic' or 'silk' colour list
  peg: false,                      // true = show the "pegboard panel" switch
  askPrice: true,                  // true = button says "Ask the price on WhatsApp"
  use: { w: false },               // hide a slider you do not need (w, d or h)

  controls: [                      // extra choices shown above the sliders
    { key: 'txt',  type: 'text', label: 'Your text', max: 14, allow: "A-Za-z0-9 " },
    { key: 'font', type: 'seg',  label: 'Font', options: [['bubble','Bubble'], ['script','Script']] }
  ],

  limits(m) { return { w: [40, 600], d: [30, 150], h: [20, 100] }; },       // slider min/max
  labels(m) { return { w: 'Width', d: 'Stick length (mm)', h: 'Letter height (mm)' }; },
  title(m)  { return 'cake topper'; },                                      // name in messages
  dims(m)   { return 'text "' + m.txt + '", height ' + m.h + ' mm'; },      // size text in messages

  build(m, core) {                 // draw it. core.MS = shape helpers, core.dec('cupB') = your real meshes
    return { parts: [ ... ], W: 100, D: 3.2, H: 28, lift: 0,
             exp: { name: 'meselle ...', file: 'meselle-...', parts: [ ... ] } };   // exp = what the 3MF contains
  },
  preview(core) { return [ ...parts shown on the picker card... ]; }
});
```

Look at `cake-topper.js` (text to flat letters) as working examples.
Your real meshes are in `data/models-*.js`: `cupB`, `trayC`, `trayD`, `panel` ...


## Products already here
- `cake-topper.js`, `fishing-rod-holster.js`, `concrete-roller.js` (paint-roller sleeve that presses textures into concrete; also shows how to animate the preview with `anim` and `pickAnim`)
- `roller-stamp-preview.js` is not a product: it draws the complete roller stamp for the picker card.

## Custom or ready-made?
Only products the buyer can really change (size, text, texture...) belong under **Custom product**. For a fixed design, add `custom: false` and `banner: { tag: 'READY-MADE', text: '...' }` to `MZ.register`. It is then left out of the Custom product list and gets its own button on the front page.
