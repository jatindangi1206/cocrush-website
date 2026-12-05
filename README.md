# cocrush website

The marketing site for [cocrush](https://github.com/jatindangi1206/cocrush), the iPhone app. No sign-in: it tells the story and links to the App Store. Plain HTML, CSS and a little JS, hosted on GitHub Pages.

| File | What it is |
|---|---|
| `index.html` | Home: the scroll story (NOT A DATING APP → the party → the library → Wait. → it's mutual) |
| `about.html` | Who we are, ending in Work with us (`about.html#work`) |
| `privacy.html`, `terms.html` | Privacy Policy and Terms of Service: drafts; have a lawyer review before launch |
| `contact.html` | Contact, safety reporting, grievance officer |
| `site.css` | Shared: colours, top bar, footer, scroll-scene machinery, document pages |
| `site.js` | Shared: **site settings**, and the scroll script |

## Before launch

Fill in `SITE` at the top of `site.js`: the App Store link, the contact email, who operates cocrush, and the city for jurisdiction. Until then, pages show `[contact email]`-style placeholders and the "Get the app" buttons point home.

## How the scroll animation works

Each `[data-scene]` section is tall, with a sticky, screen-high `.stage` inside. `site.js` writes the section's scroll progress into `--p` (−1 → 0 while it scrolls into view, 0 → 1 while pinned). The CSS turns that into motion: an element sets `--a: clamp(0, (var(--p) - .2) / .3, 1)` to get its own 0 → 1 between 20% and 50% of the scene, then uses `var(--a)` for opacity and transforms. With "reduce motion" turned on, scenes become ordinary sections in their finished state.

## Preview locally

```bash
python3 -m http.server 4173
```

## Custom domain later

Add a `CNAME` file containing the domain, point the domain's DNS at GitHub Pages, and turn on "Enforce HTTPS" in the repo's Pages settings.
