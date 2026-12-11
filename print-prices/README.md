# Fenita Print Prices

Print price lookup and order app for Fenita Photography Studio (fenita.co.uk).
Live: https://fenita.netlify.app/

- Pick Category → Product → Size/variant to see the price, or search by size (e.g. `12x8`) or word (e.g. `canvas`) across all categories.
- Add items to an order list with quantities and a running total (£50 minimum order check).
- Save orders with a client name/reference; view, edit and mark them done in the History tab.
- Settings: edit categories and products, add extra sizes/packages, change prices, export/import a backup, reset to the original price list.
- Prices and orders are saved on the same phone/computer (browser local storage).

## PWA / Netlify

Installable PWA (Chrome/Android): open the live site and tap "Install app" or
Chrome menu → Install app. Works offline after the first load (service worker
`sw.js`); the app checks for new versions on open, hourly and when the tab
becomes visible, and shows an update banner when one is available.

Netlify is configured by `netlify.toml` in the repo root: it runs
`node print-prices/generate-icons.js` (decodes the `.png.b64` icon files into
PNGs) and publishes the `print-prices` folder.

Current version: v1.5 (shown bottom-left in the app). Bump the version label
and `CACHE_VERSION` in `sw.js` with every release.
