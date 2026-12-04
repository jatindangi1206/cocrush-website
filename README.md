# sendit website

The showcase site for [sendit](https://github.com/jatindangi1206/sendit), the iPhone app. No sign-in: it shows what the app does and links to the App Store. Hosted on GitHub Pages.

| File | What it is |
|---|---|
| `index.html` | The landing page, ported from the "Landing page — desktop" frame in the Claude Design project |
| `walkthrough.html` | The 33-second animated walkthrough, embedded in the landing page |
| `walkthrough.js` | `animations-v3.jsx` + `tweaks-panel.jsx` + `walkthrough.jsx` from the design, compiled with esbuild |

**At launch:** set `APP_STORE_URL` near the bottom of `index.html`. Until then the "Get" buttons scroll to the closing section.

**Preview locally:** `python3 -m http.server 4173`, then open http://localhost:4173.

**Rebuild the walkthrough** after a design change: concatenate the three `.jsx` files and run
`npx esbuild all.jsx --loader:.jsx=jsx --minify --target=es2019 --outfile=walkthrough.js`.

**Custom domain later:** add a `CNAME` file containing the domain, point the domain's DNS at GitHub Pages, and turn on "Enforce HTTPS" in the repo's Pages settings.
