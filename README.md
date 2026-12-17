# Vitrina: website builder for small shops

Build a website for a shop in five minutes, with no code. Pick what you sell, type a name, choose a look, edit products. The live preview shows a real storefront with a working cart, on desktop or phone. When it looks right, download the whole site as **one HTML file** and put it online for free.

**Live demo:** https://un18716197159.github.io/vitrina/

![Vitrina editor](screenshot.jpg)

## What it does

- **Five business types** to start from: flower shop, coffee roastery, clothing boutique, bakery and ceramics studio. Each comes with real-looking products, prices and texts.
- **Design controls**: 7 colour palettes, 5 font pairings, 3 hero layouts and 3 corner styles, plus a "Surprise me" button.
- **Products editor**: edit names, prices and descriptions inline, upload your own photos (resized in the browser), drag to reorder.
- **Working cart on the generated site**: customers add products and send the order to the shop's **WhatsApp** or **email**, with items and total written out.
- **Site language**: English, Norwegian or Russian for buttons, cart and order messages.
- **Live preview** in desktop and phone frames, using CSS container queries, so the preview matches the real site exactly.
- **Undo and redo** (Ctrl+Z), autosave in the browser.
- **Export**: one self-contained `index.html`, about 20 KB without photos, with a tab icon, social sharing tags and schema.org data for search engines. Works on Netlify Drop, GitHub Pages or any host.

## How it is built

No framework and no build step: modern JavaScript modules, CSS container queries and Shadow DOM.

```
index.html       editor layout
css/app.css      editor styles
js/presets.js    business types, palettes, fonts, layouts
js/render.js     turns settings into a website: CSS, HTML, illustrations and the cart runtime
js/app.js        editor: state, undo/redo, panels, preview, export
```

The same `renderSite()` function draws the preview (inside a Shadow DOM, so styles never leak) and writes the exported file. The cart code is one function that runs in both places.

To run it locally, serve the folder with any static server, for example `python3 -m http.server`, and open http://localhost:8000.

---
Made by **Nazar Naumov**, [github.com/un18716197159](https://github.com/un18716197159). Want a custom version for your business or agency? Get in touch.
