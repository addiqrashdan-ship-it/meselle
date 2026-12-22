# meselle website: where everything is

```
index.html            the page itself (small). Only the list of script files at the bottom changes.
css/                  how things look (site.css, extra.css)
core/
  viewer.js           the 3D viewer and the basic shapes
  registry.js         the "door" that new products plug into (do not edit)
  app.js              the shop: pages, the designer panel, the picker, the WhatsApp messages
data/
  models-*.js         YOUR real 3MF meshes (trays and cups, pegboard panel, wrap arounds), in small pieces
  sphere-*.js         the sphere pictures, one file per sphere
  outlines.js         the keychain board outlines
products/
  pegboard-addons.js  hook / hook rack / shelf  (uses your real hooks)
  cake-topper.js      flat cute-font cake topper
  README.md           how to add the next product
roller-stamp.html     (separate page, unchanged)
```

## Upload to GitHub
Upload everything in this folder (keep the folder names). Files with the same name are replaced.

## Add a new product
1. Make a new file in `products/` (copy `pegboard-addons.js` and change it).
2. Add ONE line to `index.html`, next to the other product lines:
   `<script src="products/your-product.js"></script>`
3. Upload the new file and `index.html`. Nothing else changes.
