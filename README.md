# Eshan Tax Services — Website

A multi-page site (dashboard, services, about, how-it-works, contact, and
one detail page per service) built as a single `index.html` with
client-side hash routing — each nav link is a real route
(`#/services`, `#/about`, `#/how-it-works`, `#/contact`,
`#/service/<slug>`), so clicking it swaps the whole page content, not
just scrolls. No server or build step needed.

## Files
```
index.html         All page markup — dashboard + 4 pages + the service-detail shell
css/style.css       All styling, design tokens, dark/light theme
js/data.js           Your 8 services: title, price, docs, included items
js/icons.js          Inline SVG icon set
js/main.js           Theme toggle, routing, rendering, portrait reveal, scroll animation
images/waseem-portrait.jpg   Waseem's photo — square crop, blurred backdrop
images/favicon.svg   Browser tab icon
```

## Who's who on the site
- **Eshan Tax Services** — the business / brand name (shown in the logo,
  header, footer).
- **Waseem Abbas** — the owner and tax service provider, a Senior
  Aircraft Engineer at PIA with 5+ years of experience. His name and
  bio appear on the homepage portrait and the dedicated About page.

## To edit
- **WhatsApp number / prices / service text** → open `js/data.js`.
  The `WHATSAPP_NUMBER` constant at the top and each service's
  `price`, `included`, `documents` fields are plain text — change
  freely, every page rebuilds itself from this file automatically.
- **Waseem's bio / photo** → the About section markup is in
  `index.html` under `id="aboutView"`; swap
  `images/waseem-portrait.jpg` for a new photo (same filename, or
  update the path in both the hero and About sections).
- **Colors / fonts** → the top of `css/style.css` under `:root` and
  `html[data-theme="dark"]` — every color used on the site is a
  variable there.
- **Add a new service** → copy one block in `js/data.js`, give it a
  new unique `slug` and `code` (e.g. `TX-09`), and it appears on the
  Services page and gets its own detail page automatically.

## The portrait reveal
On the homepage, the portrait loads still; after 4 seconds it scales
up slightly and a name/title caption fades in over it
(`js/main.js` -> `initPortraitReveal`, timing set with
`setTimeout(..., 4000)`). The About page uses a static (always-visible)
version of the same card.

## To publish
This is a static site — no build step, no backend. Upload the whole
folder to any static host (Netlify, Vercel, GitHub Pages, or your own
hosting via FTP) and point your domain at `index.html`. Opening
`index.html` directly in a browser also works for a quick preview.

## Notes
- Theme choice (dark/light) is remembered per visitor via the browser's
  local storage.
- The WhatsApp button on every service pre-fills a message naming that
  exact service, so you know which service someone is asking about the
  moment they message.
- Location is shown simply as "Pakistan" throughout — no specific city
  is mentioned.
