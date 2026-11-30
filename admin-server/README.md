# Perfect Printers — local admin

A visual editor for this project's own files. It is a development tool, not
part of the website. The published site has no idea it exists.

```
node admin-server/server.js
```

Or, now that both the project root and `admin-server/` have a `package.json`:

```
npm run admin        # from the project root
npm start            # from inside admin-server/
```

Then open **http://localhost:4848**. The live site is served alongside it at
**http://localhost:4848/site/** so the "Open website" button shows you the real
pages with your edits already in them.

No `npm install`. No dependencies. No database. Node 18 or newer.

---

## What it edits

| Section in the panel | What it writes |
|---|---|
| Page text | The `data-edit` elements in the 12 HTML pages |
| Page text — button links | The `data-edit-href` elements in the HTML pages (a button's destination — see below) |
| Site actions | `siteActions` in `js/data.js` — the navbar and mobile-bar buttons, shared by every page |
| Services | `services` in `js/data.js` |
| Our Work | `portfolio` in `js/data.js` |
| Reviews | `reviews` in `js/data.js` |
| Team | `team` in `js/data.js` |
| Why choose us | `whyUs` in `js/data.js` |
| How we work | `process` in `js/data.js` |
| FAQ | `faqs` in `js/data.js` |
| Contact details | `business` in `js/data.js` |
| Media | Real image files, mostly in `images/` |
| Source files | Any HTML, CSS, JS, XML or text file, as raw text |

Every save is a real write. The toast that appears names the file that changed,
and it only appears after the server confirms the write. Then:

```
git status
git add .
git commit -m "Update website"
git push
```

---

## How the writing works

**`js/data.js`** is never regenerated. The server finds the exact character
range of one `const services = [...]` literal, replaces just that span, and
leaves the rest of the file — comments, the hand-written `icons` SVG set,
spacing — byte for byte as it was. Before writing, the new file is parsed and
the collection is read back; if it doesn't match what you meant to save, the
write is refused rather than risking a corrupt data file.

**HTML pages** are patched the same way. The server locates the element
carrying `data-edit="home.hero_title"`, replaces only its inner text, and
touches nothing else — not the `gtag` snippet, not the indentation, not the
decorative `<span class="reg-dot">` that sits inside several of those elements
(that span is detected and preserved).

**Buttons and links — their destination, not just their label — are
editable too.** A second, independent marker, `data-edit-href="key"`, exposes
an element's `href` the same surgical way: the panel shows it as its own
field under Page text, right next to the button's text field, tagged with an
**Action** badge. Type a page (`services.html`), a phone number
(`tel:+9779815111576`), an email (`mailto:you@example.com`) or a full link
(`https://…`) and only that attribute changes — the button's classes,
surrounding markup and everything else stay untouched. This is what makes a
button's *action*, not just its wording, customizable from the panel.

Two buttons — the "Contact Us" button in the navbar and the one pinned to
the bottom of the screen on phones — repeat on every one of the 12 pages.
Rather than 24 copies that could quietly drift out of sync, they're driven
from one place: the **Site actions** panel, which edits a small `siteActions`
object in `js/data.js`. `js/main.js` reads it once per page load and applies
the text and link to every matching button, so a single save updates the
whole site at once.

Two things are deliberately read-only:

- The `icons` object. It's a hand-tuned SVG set; the panel offers its names as
  a picker but won't rewrite the markup.
- Its own files. `admin-server/` can't be edited from inside the panel.

---

## Worth knowing

**Comments inside an edited array are lost.** The commented-out example entry
at the bottom of the `team` array, and the `//` notes inside it, sit *inside*
the literal, so the first time you save the team list they'll go. Comment
blocks *above* a `const` are outside the literal and are always kept. If you
want to keep those inline notes, move them above the `const`.

**Renaming an image repoints it.** Rename in Media and every HTML, CSS and JS
reference to the old filename is rewritten to the new one, so nothing breaks.

**Deleting an image warns first.** The panel counts how many files reference it
and won't delete a used image until you confirm.

**Uploads are sanitised.** `my photo (1).PNG` becomes `my-photo-1.png`, and a
name collision gets a `-1` suffix rather than silently overwriting.

**Reviews ship hidden.** The three entries in `reviews` are placeholders with
`visible: false`, and `renderReviews()` hides the whole homepage section while
nothing is visible — so the site never shows an invented review. Replace them
with real customer words, set visibility on, and the section appears.

**Bulk-import reviews from a spreadsheet.** The Reviews screen has **Import**
and **Export** buttons above the list:

- **Import** accepts a `.csv` or `.xlsx` file. The first row must be column
  headers — `Name` (required), `Rating`, `Text`/`Review`, `Date`, `Source`,
  `Photo`, `Visible` — in any order, with common alternate spellings
  recognized too (`Customer Name`, `Stars`, `Comment`, `Platform`, …). It
  shows a preview of every row before anything changes: rows missing a name
  are skipped, rows that already match an existing review (same name, date
  and text) are flagged as likely duplicates and unchecked by default, and
  you choose whether to add the checked rows to the existing list or replace
  it outright. Nothing is written until you click **Save** afterwards — an
  import only fills in the draft, exactly like adding a review by hand.
  A "Download a CSV template" link in the dialog gives you a starting file
  with the right headers.
- **Export** downloads the current list as a `.csv` file — handy as a backup,
  or to hand-edit a long list in Excel/Google Sheets and re-import it.
- `.xlsx` reading has no dependency to install: it unzips the file and parses
  the worksheet XML using the browser's own `DecompressionStream` API, which
  needs a reasonably current browser (Chrome, Edge, or Firefox/Safari from
  2023 or later). If a browser doesn't support it, the dialog explains that
  and suggests saving the file as `.csv` instead, which always works.

**Live Google Reviews — and its hard limit.** The Reviews section has a "Live
Google Reviews" panel for a Place ID and a Maps JavaScript API key. With both
set, the homepage fetches the business's real star rating and review count
live from Google every 12 hours. **The individual review text is capped at 5
by Google's API itself** — no tool, official or third-party, can show more
than 5 live Google reviews on a page. The rest of the carousel is filled from
your own `reviews` array, so you can still show as many reviews as you like —
just not more than 5 of them pulled live from Google at once.

To set it up:
1. In Google Cloud Console, create a project, enable the **Places API**, and
   turn on billing (Google's review data isn't free to query at scale, though
   normal traffic for a small business site stays within the free tier).
2. Create an API key, then **restrict it** to your real domain under
   "Application restrictions → HTTP referrers" — e.g. `https://ourperfectprintingsolution.com.np/*`.
   An unrestricted key is a blank cheque anyone can use against your billing.
3. Find your Place ID with Google's [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id) —
   search your business address.
4. Paste both into the Live Google Reviews panel and save.

While testing locally, the key's domain restriction will block requests from
`localhost` — temporarily add `http://localhost:4848/*` as an extra allowed
referrer, then remove it before you restrict the key to your live domain.

If the fetch fails for any reason — no key, wrong Place ID, quota exceeded,
offline — the site falls back to your saved `reviews` array automatically.
Nothing breaks; the section just shows what it would have shown before live
reviews existed.

**Backups** go to `admin-server/backups/<timestamp>/`. Add that folder to
`.gitignore` if you use it, or delete them once you've committed.

---

## Safety

The server binds to `127.0.0.1` only — it is not reachable from your network,
let alone the internet. Every path is resolved and checked to be inside the
project folder before anything is read or written; `../` is refused. Saving a
`.js` file through Source files runs a syntax check first, so a typo in
`js/data.js` can't take the site down.

There is no authentication, because there is nothing to authenticate against —
it only listens on the loopback interface. Don't port-forward it, don't deploy
`admin-server/` to your host, and there's nothing to worry about.
