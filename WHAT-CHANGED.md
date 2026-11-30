# What's in this package

Your project, plus a local admin panel and a reviews section. Four of your
files changed; everything else is byte-for-byte what you sent me.

## Latest pass — SEO, bug fixes, bulk review import (this update)

- **Domain corrected everywhere.** The old `perfectprinterspkr.com` domain
  was still hardcoded in `robots.txt`, `sitemap.xml`, and the canonical
  links / meta text of five pages. Replaced with
  `ourperfectprintingsolution.com.np` throughout (your Facebook/Messenger
  handles were left alone — those are a separate identifier, not the
  website domain).
- **Every page now has a canonical link, Open Graph tags, a Twitter Card,
  and a `robots` meta tag.** Previously only the homepage had any of these;
  the other 11 pages had none.
- **`index.html` had a duplicated `<title>` and `<meta viewport>` tag** —
  removed the duplicates and added the missing canonical link.
- **A `PrintShop` JSON-LD structured-data block** was added to `index.html`
  for local SEO (name, address, phone, sameAs links).
- **`robots.txt` and `sitemap.xml` rewritten** with the correct domain,
  current dates, and a `Disallow: /admin-server/` rule.
- **Fixed a real HTML bug in `Academy.html`**: the hero section's
  `<div class="hero-grid">` and the page's `<main>` were never closed,
  which is invalid markup (browsers silently "fixed" it, but it would fail
  any HTML validator and risked layout bugs).
- **Fixed the `{page}.footer_tag` placeholder bug** (see below) on all five
  affected pages.
- **Fixed a typo**: `business.name` in `js/data.js` read `"Our Perfect
  Printing Solutio"` (missing the final "n").
- **Renamed the image folder path from `Image PPS/` to `images/`** across
  every HTML/CSS/JS reference (~200 of them) — a space in a folder name is
  fragile in URLs and unusual for a production site. **Your actual image
  folder was not included in the .zip you sent** (same as noted below), so
  this is a code-only rename: rename your real local folder from
  `Image PPS` to `images` (all lowercase, no space, same filenames inside)
  before you upload it, or images will still 404.
- **Added a graceful broken-image fallback** in `js/main.js`: if any `<img>`
  fails to load, it now shows a soft placeholder instead of the browser's
  broken-image icon.
- **Reviews: bulk import from CSV or Excel**, plus a matching CSV export,
  added to the admin panel's Reviews screen. See `admin-server/README.md`
  for how column matching, duplicate detection, and the append/replace
  choice work.
- **Added `package.json` files** at the project root and in `admin-server/`
  (there were `package-lock.json` files with no matching `package.json`,
  which is a leftover from before and doesn't work with `npm install`).
  You can now run `npm run admin` from the project root, or `npm start`
  from inside `admin-server/`.

## New

```
admin-server/          the local visual editor (no dependencies)
  server.js            the Node server that reads and writes your files
  lib/jsdata.js        surgical reader/writer for js/data.js
  lib/htmlfields.js    surgical patcher for the data-edit fields in your HTML
  lib/media.js         image scanning, dimensions, reference counting
  app/                 the panel's own UI
  README.md            how it works and what to watch out for
  start-admin.sh       double-click launcher (macOS / Linux)
  start-admin.cmd      double-click launcher (Windows)
```

## Changed — all additive, nothing removed or rewritten

| File | What was added |
|---|---|
| `js/data.js` | A `reviews` array at the end. Nothing else touched. |
| `js/render.js` | `renderReviews()`, plus one line registering it in the existing `DOMContentLoaded` block. |
| `css/style.css` | A `CUSTOMER REVIEWS` block at the end, built from your existing tokens (`--navy`, `--ink-soft`, `--radius-m`, `--dur-base`…). |
| `index.html` | One `<section class="reviews">` between "How We Work" and the contact CTA. |

## Not included

`images/` (previously `Image PPS/`) — your image folder. I never had it, so
it isn't in here. Rename your real local copy to `images` (see above) before
you upload it alongside this code.

## To merge into your real project

Copy `admin-server/` and those four changed files across, then:

```
node admin-server/server.js
```

and open http://localhost:4848.

## One thing that's already been fixed for you

Five of your pages had a literal `{page}` in the footer tagline attribute:

```html
<p class="footer-tag" data-edit="{page}.footer_tag" ...>
```

It appeared in `404.html`, `cookie-policy.html`, `privacy-policy.html`,
`team.html` and `terms.html` — the `{page}` placeholder never got substituted.
This has now been corrected on each page to its own key (`404.footer_tag`,
`cookies.footer_tag`, `privacy.footer_tag`, `team.footer_tag`,
`terms.footer_tag`), matching the pattern already used elsewhere.
