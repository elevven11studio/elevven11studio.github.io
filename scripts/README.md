# Asset generators

Scripts that rebuild the site's generated images. Nothing here is deployed — it
only writes files into `assets/`, `branding/` and `promo/`.

"Not deployed" is enforced, not just intended: the Pages workflow excludes
`scripts/` from the published artifact. See the Deployment section of the root
[README](../README.md).

## Setup

```bash
cd scripts
npm install
```

Dependencies are `sharp` (all image work) and `qrcode` (the codes baked into the
promos and the standalone ones in `assets/qr/`), plus `jsqr` as a dev dependency
for `verify-qr`. `generate-previews.js` also needs Chrome or Edge installed; it
finds them at the usual paths and falls over with a clear message if it can't.

## Commands

| Command | Rebuilds | When to run it |
|---|---|---|
| `npm run previews` | `assets/previews/` | After changing any template under `examples/` |
| `npm run previews-usd` | `assets/previews/*-us*.webp` | Same, for the version visitors outside Nigeria see |
| `npm run og-cards` | `branding/og/` | After changing page copy or prices |
| `npm run sitemap` | `sitemap.xml` | After adding a page or changing page images |
| `npm run covers` | `branding/cover-*.png` | After changing the tagline or headline stats |
| `npm run promos` | `promo/*.png` + `promo/demos/` | After changing templates, prices, or the offer |
| `npm run all` | everything | Before a big release |
| `npm run slides` | `assets/slides/` | After editing how-it-works, faq or contact copy |
| `npm run stories` | `promo/stories/` | Same triggers as `promos` |
| `npm run qr` | `assets/qr/` | Rarely — only if a target URL changes |
| `npm run carousels` | `promo/carousel/` | Same triggers as `promos` |
| `npm run facts` | `promo/facts/` | After editing `fact-posts-data.js` |
| `npm run reels` | `promo/reels/` | After editing `reel-carousels-data.js` |
| `npm run doodle-posts` | `promo/doodle/posts/` | After editing `doodle-posts-data.js` |
| `npm run doodle-reels` | `promo/doodle/reels/` | After editing `doodle-reels-data.js` (takes a few minutes) |
| `npm run bright` | `promo/bright/*.png` | After editing `bright-promos-data.js` |
| `npm run bright-carousels` | `promo/bright/carousel/` | Same triggers as `bright` |
| `npm run year` | `promo/2027/` | After editing `year-posts-data.js` (holiday dates, prices, captions) |
| `npm run tech` | `promo/tech/` | After editing `tech-posts-data.js` or `tech-reels-data.js` (`tech-doodle` and `tech-code` do one style) |
| `npm run enhance-demos` | `examples/<slug>/index.html` | After adding a demo template |
| `npm run verify-qr` | nothing (read-only check) | After any promo or QR change |
| `npm run tools` | `tools/**/index.html`, the homepage tools strip | After editing anything in `tools-src/` |
| `npm run blog` | `blog/**/index.html`, `blog/*.md`, `blog/feed.xml`, `sitemap.xml` | After adding or editing a post in `blog-src/posts/` |
| `npm run test-tools` | nothing (read-only check) | After touching `tools/assets/calc.js` or `qr.js` |

`npm run enhance-demos` edits HTML rather than images — it's the odd one out in
this folder. Check its diff carefully.

## What each one does

### `previews` — demo preview images

Screenshots every folder under `examples/` with headless Chrome and writes two
files per demo:

- `<slug>.webp` (800×420) — the card thumbnail on the examples page
- `<slug>-og.jpg` (1200×630) — that demo's `og:image`

It starts its own throwaway static server, so no dev server is required.

**Run this after editing a template.** Otherwise the preview keeps advertising a
design that no longer exists — this is the one that goes stale silently.

JPEG for the `og:image` is deliberate: Facebook's crawler handles WebP, LinkedIn
only commits to JPG/PNG/GIF.

### `blog` — the blog

Builds `/blog/`, one page per post, a Markdown copy of each post
(`/blog/<slug>.md`, plus `/blog/index.md`) and an RSS feed from the Markdown files in
`blog-src/posts/`, then rebuilds the sitemap. Header, footer and analytics are
copied from `pricing/index.html`, like the tool pages.

To add a post, create `blog-src/posts/<slug>.md` with front matter (`title`,
`description`, `date`, `product`) and run `npm run blog`. `product` is a key in
`blog-src/products.js` and picks the card image, topic and call to action. A
post dated in the future stays unpublished until a build on or after that date.
The build fails on em dashes, long titles, missing fields and broken internal
links. Deleting a post file removes its page on the next build.

### `tools` — Elevven11 Tools pages

Builds `tools/index.html` and one page per tool from `tools-src/`. The output is
committed like any other page, so crawlers get full HTML. Header, footer and
analytics are copied from `pricing/index.html`, so a shell change reaches the
tool pages on the next run. It also rewrites the block between the
`tools:start` and `tools:end` markers in `index.html`.

To add a tool:

1. Copy a file in `tools-src/` (`profit-calculator.js` for a calculator,
   `word-counter.js` for a custom tool) and fill in the copy, FAQ and `body()`.
2. Add its script at `tools/assets/t/<id>.js`. Calculators only need a call to
   `E11T.calculator`; any new formula belongs in `tools/assets/calc.js` with a
   test in `test-tools.js`.
3. Add the id to `IDS` in `tools-src/registry.js`, then run `npm run tools`
   and `npm run sitemap`.

The browser code in `tools/assets/` is plain JavaScript with no dependencies.
`test-tools.js` checks the maths and decodes the QR output with `jsqr`.

### `sitemap` — sitemap.xml

Regenerates `sitemap.xml` from the `PAGES` list at the top of the script.
Edit it there rather than editing the XML by hand.

Two rules the generated file follows, both learned the hard way:

1. **The `xmlns` values must stay `http://`.** An XML namespace is an opaque
   identifier compared as an exact string, never fetched. Rewriting them to
   `https://` to match the site leaves valid XML in which every element sits in
   a namespace no parser recognises, and Search Console reports “Sitemap could
   not be read”. The generator fails its self-check if this regresses.
2. **Nothing goes before the root element.** Explanation belongs here in the
   README, not in comments inside a file a parser has to read.

`<image:image>` is emitted immediately after `<loc>`, matching Google's
documented example. To drop image entries entirely, empty the `WITH_IMAGES`
array; the pages themselves are unaffected.

### `og-cards` — per-page social cards

Builds a 1200×630 card in `branding/og/` for every indexable page, plus a
1080×1080 square variant of each, from the brand tokens in `assets/style.css`.
The set is whatever the `PAGES` map holds, so it stays in step with the site
rather than with a number written down here. Page copy lives in that map at the
bottom of the script — edit it there, not in the SVG.

Prices are baked into the card pills, so **re-run this whenever prices change**
or the cards will quote the old figures.

The `<meta>` tags already point at these filenames, so re-running is enough. Only
edit HTML if you add a new page.

### `promos` — square social graphics

Builds 46 promo images at 1080x1080, matching the existing hand-drawn
`promo/*.svg` set:

- `main.png` — the general offer
- `agents.png` — referral programme, gold accent
- `examples.png` — template library, with a real 6-up grid of demo screenshots
- `follow-share.png` — follow & share card, light theme
- `demos/<slug>.png` — one per demo, each showing that template in a browser
  mockup with its business name, industry and style variant

Business names and industries are read from each demo page's `<title>` and
`<meta name="description">`, so they stay correct automatically. Long names
shrink to fit rather than overflowing.

The demo screenshots come from `assets/previews/`, so **run `npm run previews`
first** if any template changed. The studio ribbon is cropped off the top of each
screenshot (`RIBBON` in the script) so the mockup shows only the template.

Prices are baked in — re-run when they change.

**QR codes.** `main.png` and `agents.png` carry a QR bottom-right, pointing at
the homepage and the agents page respectively. Both are tagged
`utm_medium=qr`, so scans show up separately in GA4 under Acquisition →
Traffic acquisition instead of blending into direct traffic.

They are drawn dark-on-white with a wide quiet zone — an inverted code on the
dark brand background scans far less reliably. They decode down to a 360px
render; below that the UTM string makes the code too dense. That is well past
any realistic use, but if you ever need them scannable smaller, drop the UTM
parameters and the code gets much sparser.

Run `npm run verify-qr` after moving anything on those promos — it decodes the
QR back out of the finished PNG and fails loudly if it broke.

### `flyers` — promotion flyers

Sixteen flyers in `promo/flyers/`: four subjects across two editions and two
shapes.

| | Nigeria-facing | International |
| --- | --- | --- |
| The website offer | `main.png` | `main-intl.png` |
| Referral programme | `agents.png` | `agents-intl.png` |
| Template library | `examples.png` | `examples-intl.png` |
| Support page | `support.png` | `support-intl.png` |

Each also gets a `-square` file, so `main-intl-square.png` is the international
edition of the main flyer at 1080x1080.

**Why these exist next to `promo/*.png`,** which cover the same four subjects: a
promo is a single message, a flyer answers the questions that come after it.
Prices, what is actually included, and a number to message. The promo earns the
glance; the flyer is what gets forwarded afterwards.

**Two shapes.** 1080x1350 by default - 4:5 is the tallest a feed will show
without cropping, and the most readable shape for this much text on an upright
phone. `-square` is 1080x1080, for the places that want a square: an Instagram
grid that has to stay uniform, a WhatsApp display picture, a LinkedIn post.

The square is **a different layout, not a crop**. It carries three of the five
included lines rather than all five, a tighter type scale, and less air between
blocks, and the rate footnote moves above the price cells because there is no
room under them. Cropping the tall one would have cut off the contact bar, which
is the part that matters. Each subject picks its own three lines in `short` - on
the agents flyer, taking the first three would have dropped the line about when
the commission is actually paid.

All of it is driven by the `FORMATS` table at the top of the script, so a third
shape is a block of numbers rather than a second layout function.

**The two editions.** The plain file is Naira, a local mobile number, and
"in Nigeria" in the eyebrow. The `-intl` file is Dollars, the number in
international form, and the Nigeria framing dropped. This is the same split the
site makes at runtime through `detectCountryCode()` - a PNG cannot ask where you
are, so there are two and you pick which to post.

**Dollar figures are converted at build time** from the live rate, using the
same providers and the same rounding as `getNgnPerUsd()` in `assets/main.js`, so
a flyer and the page it links to never quote different numbers. The rate and the
date are printed on the flyer itself, along with the fact that NGN is what is
actually charged. A flyer gets forwarded for months, so being honest about when
it was priced is the best it can do. If no rate provider is reachable the script
warns loudly and falls back to a constant - do not ship that run.

Prices are duplicated in the `AMOUNTS` map at the bottom of the script and are
not read from anywhere, so **re-run this when prices change** or the flyers keep
quoting the old figures.

**QR codes** point at the matching page, tagged `utm_source=flyer`, so flyer
scans separate from the square promos in GA4.

All sixteen decode down to a **540px render**, and thirteen of them down to
360px - the three that do not are the ones with the longest URLs, where the
symbol needs a denser version. 540px is comfortably past any real use: a flyer
on a phone screen rasterises well above that. This is also why the tracking
parameters are as short as they are, and why the contact bar is sized around the
QR rather than the other way round. At the 138px the bar first used, nothing
resolved below 540px at all.

Run `npm run verify-qr` after moving anything in the contact bar - it decodes
the code back out of the finished PNG at five sizes and prints where each one
stops.

### `slides` — picture sliders

Builds the 30 slider images used on the agents, how-it-works, faq and contact
pages, at 1200x675.

**Three of the four sets are parsed from the live pages** — the
how-it-works steps, the FAQ questions and answers, and the contact channels.
Edit the page copy, re-run this, and the slides follow. FAQ answers are the
exception: they use short versions kept in `FAQ_SHORT`, so update both.
The agents set is authored inside the script, because
the signup journey is a narrative that is not written out step-by-step anywhere
on the page.

Every slide has its own illustration in `slide-scenes.js`, looked up by step,
question or channel title. Rename or add one and the script
stops and names the missing picture. To rebuild some sets only, name them:
`node generate-slides.js agents how-it-works`.

Each set also writes a `manifest.json` holding the alt text, which is what the
page markup was generated from. If you add or remove a step, re-run this and
then re-inject the markup, or the slide count and the markup will disagree.

The sliders complement the text sections rather than replacing them — the
original copy stays on the page, so nothing crawlable is lost.

Every slide is written twice: a `.webp` at quality 95, which is what the pages
load and runs about half the bytes of the PNG, and the `.png` itself, which
stays as the master the combined sheet and the flat `singles/` copies are built
from. Quality 95 rather than the usual 80 because these are crisp type on flat
colour, which is exactly where a lossy encoder rings.

Each set also gets a **combined sheet** at `assets/slides/<set>-all.png` — every
slide in that set laid out in one image, for sharing the whole sequence on
WhatsApp or printing it, rather than sending N separate files. One column for
short sets, two once that would get absurdly tall, capped at 1600px wide.

### `stories` — vertical promos for social

46 story-format promos at 1080x1920 in `promo/stories/` — the vertical
counterpart to the 1080x1080 squares, for WhatsApp Status and Instagram or
Facebook Stories.

Content is kept inside the middle band. Platforms overlay their own UI over
roughly the top and bottom 250px, and WhatsApp Status puts the caption and
reply box down there, so anything placed in those strips gets covered.

`main`, `agents` and `examples` carry a QR tagged `utm_campaign=story-*`, so
story scans are separable from square-promo scans in GA4.

### `facts` — fact and comedy posts

One 1080x1080 sticker-style post per line of `fact-posts-data.js`, written to
`promo/facts/`, plus `captions.txt` with a ready-to-paste caption for each.
Each post has a starburst picture (a drawing or a huge number), a headline, one
supporting fact and a joke in a speech bubble.

The posts carry no prices, so they work for a worldwide audience. The data file
keeps three kinds apart: `WEB HISTORY` and `TECH TRIVIA` are documented facts,
`HOT TAKE` is opinion, and `ELEVVEN11 FACT` describes what the studio offers.
Check any new fact before adding it, and hedge figures that come from studies.

To add a post, add a line to the data file. A new drawing goes in `MOTIFS` in
`fact-art.js`, which this generator shares with `reels`.

### `reels` — carousel and reel slides by topic

Twelve topics, each a 12-slide set: a cover, ten facts or jokes, and a closing
call to action. Ten topics are facts (weird web, phones, food, fashion, shopping,
body, travel, photography, space, animals) and two are comedy (what sellers hear,
what clients say). Copy lives in `reel-carousels-data.js`.

Every slide is written twice in `promo/reels/<topic>/`: 1080x1920 for reels and
stories, and 1080x1350 in `feed/` for 4:5 carousel posts. They are the same art:
the design sits in a 1080x1350 band and the reel version centres it on a taller
canvas, leaving the top and bottom clear for the platform's own buttons. Each
topic also gets `script.txt`, a read-aloud script and a caption to paste.

The comedy topics are jokes, not facts. In the fact topics, keep claims that come
from a legend, a study or a theory hedged ("said to be", "scientists think").
Pictures come from `fact-art.js`. The existing square posts in `promo/facts/`
are a separate generator and are not touched by this one.

### `doodle-posts` and `doodle-reels` — hand-drawn style

The same kinds of post, redrawn as doodles on notebook paper: wobbly marker
outlines, handwriting lettering, a sticky note for the joke, tape, and scribbled
stars and spirals. All topics are new and none repeat the sticker posts.

- `doodle-posts` writes 60 square posts to `promo/doodle/posts/` (ancient history,
  Africa, transport, web tips, business origins, dinosaurs) plus `captions.txt`.
  Copy lives in `doodle-posts-data.js`. `WEB TIP` posts are advice, not facts.
- `doodle-reels` writes ten 12-slide sets to `promo/doodle/reels/` (music, sports,
  ocean, brain and sleep, accidental inventions, design, weather, languages, and
  two comedy sets), each in 1080x1920 and a 1080x1350 `feed/` crop, plus a
  `script.txt`. Copy lives in `doodle-reels-data.js`. Rendering takes a few
  minutes because of the wobble filter.

`doodle-art.js` is the shared engine. It needs a handwriting font: Ink Free and
Segoe Print come with Windows, and the stacks fall back to Comic Sans or any
cursive face. The pictures are the `MOTIFS` in `fact-art.js`, and the wobble
filter turns any of them into a doodle, so a new motif needs no extra styling.

### `tech` — tech and programming posts and reels, in two styles

One set of copy, rendered twice: in the doodle style and in a new code-editor
style. Each style gets 40 square posts and six 12-slide reel sets, in the same
sizes as the other generators (1080x1080, 1080x1920, and a 1080x1350 `feed/`
crop), plus `captions.txt` and a `script.txt` per reel.

- Posts: tech trivia, web basics explained for non-developers, coder jokes and
  coding tips (`tech-posts-data.js`). Coding tips are advice, not facts.
- Reels: coding history, web dev, dev life (comedy), AI and data, hardware, and
  cyber security (`tech-reels-data.js`).
- Output goes to `promo/tech/doodle/` and `promo/tech/code/`. Use
  `node generate-tech.js code posts` to render just one style or one part.

The code design (`code-art.js`) is deliberately plain: a solid dark background,
one accent colour per topic, a flat icon (or the big number in the accent
colour), a `// tag` label, the headline in heavy sans with its last line in the
accent, a readable supporting line, and the joke after an accent bar. No
gradients, glows or decoration. The icon size flexes to the text so every slide
is balanced. It needs Cascadia Code (Consolas is the fallback) and Segoe UI
Black, which come with Windows, and it measures the big numbers when it renders
so they centre exactly.

### `qr` — QR codes used on the site

Three standalone 512x512 codes in `assets/qr/`, each written as both `.png` and
`.webp`. The contact page shows the site code; the agents page shows the agents
one. Both **display** the WebP — lossless, so every module stays exactly square
and the code still scans, at roughly a sixth of the bytes — and both **offer the
PNG as the download**, since a saved PNG opens and prints anywhere.

These are separate from the codes baked into the promo graphics. Because they
are standalone rather than a small element inside a larger image, they stay
scannable far smaller — down to a 120px render, against 360px for the promos.

All are tagged `utm_source=site&utm_medium=qr`, so site QR scans are separable
from promo QR scans (`utm_source=promo`) in GA4.

Note the agents code carries **no referral code**, so it does not attribute a
signup to any agent. That is called out in the page copy — agents sending
customers should use their own `?ref=CODE` link instead.

### `covers` — Facebook and LinkedIn covers

Builds `cover-facebook.png` (1640×624) and `cover-linkedin.png` (1128×376), both
rendering the site inside a browser mockup.

Two layout constraints are baked in and worth preserving if you edit them:

- **Facebook centre-crops on mobile.** Text sits inside the band that survives
  the crop.
- **LinkedIn overlays the company logo bottom-left.** That corner is empty on
  purpose.

Each also writes a matching `.svg` next to the PNG if you want to hand-edit.

## After running

Check the diff before committing — these overwrite files in place. The demo
count on the covers (`54 live demos`, `18 industries`) is hardcoded in
`generate-covers.js`; update it there if you add templates.
