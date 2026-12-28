/**
 * A year of posts: holiday greetings, get-ready promos and everyday posts.
 *
 *   promo/2027/holidays/<MM-DD>-<name>.png          1080x1080
 *   promo/2027/holidays/story/...                   1080x1920
 *   promo/2027/get-ready/ and get-ready/story/      promos with a QR code
 *   promo/2027/everyday/                            compare, list and ask posts
 *   promo/2027/everyday/story/                      the ask posts, for story polls
 *   promo/2027/captions.txt                         captions in posting order
 *   promo/2027/calendar.csv                         the same plan as a spreadsheet
 *
 * Copy lives in year-posts-data.js, pictures in year-art.js. Files are
 * overwritten, never cleared, and nothing outside promo/2027 is touched.
 *
 *   cd scripts && npm run year
 *   node generate-year-posts.js easter valentine   (just those images)
 */
const fs = require('fs');
const path = require('path');
const { esc, qrPng, render, SITE } = require('./promo-kit');
const { textW, wrap, rng } = require('./generate-bright-promos');
const { ART } = require('./year-art');
const { HOLIDAYS, READY, EVERYDAY, FIRST_WEDNESDAY } = require('./year-posts-data');

const OUT = process.env.YEAR_OUT || path.resolve(__dirname, '..', 'promo/2027');
const HOST = SITE.replace('https://', '');
const W = 1080;
const BLACK = 'font-family="Segoe UI Black, Segoe UI, Arial, sans-serif" font-weight="900"';
const SANS = 'font-family="Segoe UI, Arial, sans-serif"';

const fail = (msg) => { console.error(msg); process.exitCode = 1; };
const text = (x, y, t, size, fill, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(t)}</text>`;
// Wraps to the fewest lines, then narrows them so no word is left on its own.
function bal(t, size, width) {
  const n = wrap(t, size, width).length;
  let w = width;
  while (n > 1 && w > 120 && wrap(t, size, w - 10).length === n) w -= 10;
  return wrap(t, size, w);
}
const headW = (t, size) => textW(t, size, 1.14);
// Largest size, up to `max`, at which every line fits `width`.
function fit(lines, width, max) {
  let s = max;
  while (s > 40 && Math.max(...lines.map((l) => headW(l, s))) > width) s -= 2;
  return s;
}

function ground(c, H, slug) {
  const r = rng(slug + H);
  let specks = '';
  for (let i = 0; i < H / 40; i++) specks += `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * H).toFixed(0)}" r="${(1.5 + r() * 3).toFixed(1)}" fill="${c.text}" opacity="${(0.1 + r() * 0.22).toFixed(2)}"/>`;
  return `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.bg}"/><stop offset="1" stop-color="${c.bg2}"/></linearGradient></defs>`
    + `<rect width="${W}" height="${H}" fill="url(#sky)"/>` + specks;
}
const svg = (H, inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${inner}</svg>`;
function tag(label, c, x, y, anchor = 'start') {
  const w = Math.round(textW(label, 26, 1.06) + 52);
  const left = anchor === 'middle' ? x - w / 2 : x;
  return `<rect x="${left}" y="${y}" width="${w}" height="50" rx="25" fill="${c.text}"/>` + text(left + w / 2, y + 34, label, 26, c.bg, `text-anchor="middle" font-weight="700" ${SANS}`);
}

/* ---------------- holiday greetings ---------------- */

function holiday(p, story) {
  const H = story ? 1920 : 1080, c = p.c;
  const artY = story ? 800 : 430, s = story ? 1.06 : 0.92;
  const size = fit(p.head, 930, story ? 112 : 96);
  let y = (story ? 1205 : 748) + size * 0.8;
  if (p.head.length > 1 && !story) y -= size * 0.36;
  let o = ground(c, H, p.slug) + tag(p.tag, c, W / 2, story ? 290 : 60, 'middle');
  // Scenes with a horizon need the ground to carry on under the headline.
  const horizon = { 'good-friday': c.deep, christmas: '#ffffff', 'eid-al-adha': c.d }[p.slug];
  if (horizon) o += `<rect x="0" y="${artY + 296 * s}" width="${W}" height="${H}" fill="${horizon}"/>`;
  o += `<g transform="translate(540 ${artY}) scale(${s})">${ART[p.slug](c)}</g>`;
  const ink = p.tone === 'snow' ? c.deep : c.text;
  for (const l of p.head) { o += text(540, y.toFixed(0), l, size, ink, `text-anchor="middle" letter-spacing="-1.5" ${BLACK}`); y += size * 1.04; }
  y += (story ? 80 : 64) - size * 1.04;
  for (const l of bal(p.text, story ? 42 : 34, 880)) { o += text(540, y.toFixed(0), l, story ? 42 : 34, ink, `text-anchor="middle" ${SANS}`); y += story ? 56 : 44; }
  if (y > (story ? 1640 : 1036)) fail(p.slug + (story ? ' story' : '') + ': copy too long, ends at ' + y.toFixed(0));
  o += text(540, story ? 1662 : 1040, 'ELEVVEN11 STUDIO', story ? 30 : 24, ink, `text-anchor="middle" font-weight="800" letter-spacing="5" ${SANS}`);
  return { svg: svg(H, o), layers: [] };
}

/* ---------------- get-ready promos ---------------- */

async function ready(p, story) {
  const H = story ? 1920 : 1080, c = p.c, M = 72;
  const size = fit(p.head, 936, story ? 96 : 84);
  let y = story ? 380 : 172;
  let o = ground(c, H, 'r' + p.slug) + tag(p.tag, c, M, story ? 270 : 66);
  y += size * 0.86;
  for (const l of p.head) { o += text(M - 3, y.toFixed(0), l, size, c.text, `letter-spacing="-1.5" ${BLACK}`); y += size * 1.05; }

  if (story) {
    for (const l of bal(p.text, 42, 900)) { o += text(M, y.toFixed(0), l, 42, c.text, SANS); y += 56; }
    o += `<g transform="translate(540 1062) scale(1.06)">${ART['p-' + p.slug](c)}</g>`;
  } else {
    for (const l of bal(p.text, 34, 400)) { o += text(M, y + 14, l, 34, c.text, SANS); y += 46; }
    if (y > 790) fail(p.slug + ': text runs into the QR card');
    o += `<g transform="translate(752 708) scale(1.06)">${ART['p-' + p.slug](c)}</g>`;
  }

  const qr = story ? 210 : 180, cardY = story ? 1410 : 800, cardW = story ? 936 : 500, cardH = qr + 40;
  // Square: the card sits beside the phone. Story: below it, full width.
  const tx = M + qr + 48, tw = cardW - qr - 72;
  o += `<rect x="${M}" y="${cardY}" width="${cardW}" height="${cardH}" rx="28" fill="#fff"/>`;
  const t = wrap(p.qr, story ? 50 : 36, tw / 1.12), n = bal(p.note, story ? 34 : 25, tw);
  const th = story ? 58 : 42, nh = story ? 42 : 32;
  let ty = cardY + cardH / 2 - (t.length * th + n.length * nh) / 2 + th * 0.74;
  for (const l of t) { o += text(tx, ty.toFixed(0), l, story ? 50 : 36, '#17141f', `font-weight="800" ${SANS}`); ty += th; }
  for (const l of n) { o += text(tx, ty.toFixed(0), l, story ? 34 : 25, '#5d564b', SANS); ty += nh; }
  o += story ? '' : text(M, 1052, 'ELEVVEN11 STUDIO', 20, c.text, `font-weight="800" letter-spacing="4" ${SANS}`);
  const url = SITE + p.path + '?utm_source=promo&utm_medium=qr&utm_campaign=2027-' + p.slug;
  return { svg: svg(H, o), layers: [{ input: await qrPng(url, qr), left: M + 20, top: cardY + 20 }] };
}

/* ---------------- everyday posts ---------------- */

const LOOKS = [
  { bg: '#fff4dc', text: '#1d1526', card: '#ffffff', main: '#1f8a4c', on: '#ffffff', soft: '#efe2c4', dim: '#6d6257' },
  { bg: '#14121f', text: '#f7f3ec', card: '#221e33', main: '#86efac', on: '#0d1a12', soft: '#2f2a45', dim: '#b9b0c8' },
  { bg: '#dff3ea', text: '#0f2c22', card: '#ffffff', main: '#0f7a5a', on: '#ffffff', soft: '#c3e4d5', dim: '#48685c' },
  { bg: '#2b3fbf', text: '#ffffff', card: '#3d52d6', main: '#ffd54a', on: '#1b2150', soft: '#2234a0', dim: '#d5dbff' },
  { bg: '#ffe1d6', text: '#3a1420', card: '#ffffff', main: '#c23a55', on: '#ffffff', soft: '#f8c7b8', dim: '#7a4f55' },
];
const GOLD = { bg: '#17130a', text: '#fff6e0', card: '#2a2312', main: '#f0c866', on: '#1d1604', soft: '#3a3018', dim: '#d6c69c' };

const foot = (c, H = 1080) => text(72, H - 40, 'ELEVVEN11 STUDIO', 22, c.text, `font-weight="800" letter-spacing="4" ${SANS}`)
  + text(1008, H - 40, HOST, 22, c.text, `text-anchor="end" opacity=".8" ${SANS}`);
function title(p, c, size, width, y) {
  const lines = bal(p.head, size, width / 1.14);
  return { h: lines.length * size * 1.08, n: lines.length, svg: lines.map((l, i) => text(70, (y + size * 0.86 + i * size * 1.08).toFixed(0), l, size, c.text, `letter-spacing="-1.5" ${BLACK}`)).join('') };
}

function compare(p, c) {
  const H = 1080, t = title(p, c, 88, 936, 84);
  const top = 84 + t.h + 40, h = 960 - top;
  const col = (x, [name, rows], good) => {
    const bg = good ? c.main : c.card, ink = good ? c.on : c.text;
    let o = `<rect x="${x}" y="${top}" width="456" height="${h}" rx="34" fill="${bg}"/>` + text(x + 40, top + 82, name, fit([name], 376, 44), ink, `letter-spacing="-.5" ${BLACK}`);
    if (headW(name, 40) > 376) fail(p.slug + ': column title too long: ' + name);
    const step = (h - 150) / rows.length;
    rows.forEach((r, i) => {
      const cy = top + 130 + step * (i + 0.5);
      o += `<circle cx="${x + 64}" cy="${cy}" r="25" fill="${good ? c.on : c.soft}"/>`
        + (good ? `<path d="M${x + 53} ${cy + 1} l8 9 l15 -18" stroke="${c.main}"` : `<path d="M${x + 55} ${cy - 9} l18 18 M${x + 73} ${cy - 9} l-18 18" stroke="${c.dim}"`) + ' stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      const ls = bal(r, 33, 318);
      if (ls.length > 2) fail(p.slug + ': row too long: ' + r);
      ls.forEach((l, k) => { o += text(x + 108, cy + 11 + (k - (ls.length - 1) / 2) * 40, l, 33, ink, `font-weight="600" ${SANS}`); });
    });
    return o;
  };
  return svg(H, `<rect width="${W}" height="${H}" fill="${c.bg}"/>` + t.svg + col(72, p.left, false) + col(552, p.right, true) + foot(c));
}

function list(p, c) {
  const H = 1080, t = title(p, c, 82, 900, 78), top = 78 + t.h + 34, step = (962 - top) / p.items.length;
  let o = `<rect width="${W}" height="${H}" fill="${c.bg}"/>` + t.svg;
  p.items.forEach((it, i) => {
    const y = top + i * step, h = step - 16, last = p.gold && i === p.items.length - 1;
    o += `<rect x="72" y="${y}" width="936" height="${h}" rx="26" fill="${last ? c.main : c.card}"/><rect x="72" y="${y}" width="108" height="${h}" rx="26" fill="${c.main}"/>`
      + text(126, y + h / 2 + 19, i + 1, 54, c.on, `text-anchor="middle" ${BLACK}`) + text(214, y + h / 2 + 15, it, 42, last ? c.on : c.text, `font-weight="700" ${SANS}`);
    if (textW(it, 42, 1.08) > 780) fail(p.slug + ': item too long: ' + it);
  });
  return svg(H, o + foot(c));
}

function ask(p, c, story) {
  const H = story ? 1920 : 1080, y0 = story ? 330 : 90, size = story ? 104 : 88;
  const t = title(p, c, size, 940, y0);
  let o = `<rect width="${W}" height="${H}" fill="${c.bg}"/><text x="1040" y="${story ? 1500 : 880}" text-anchor="end" font-size="${story ? 1100 : 860}" fill="${c.soft}" ${BLACK}>?</text>` + t.svg;
  const h = story ? 190 : 150, top = story ? Math.max(y0 + t.h + 90, 1010) : 612;
  if (!story && y0 + t.h > 590) fail(p.slug + ': question too long');
  p.opts.forEach((op, i) => {
    const y = top + i * (h + 26), x = 72;
    o += `<rect x="${x}" y="${y}" width="936" height="${h}" rx="${h / 2}" fill="${i ? c.card : c.main}" ${i ? `stroke="${c.main}" stroke-width="6"` : ''}/>`
      + `<circle cx="${x + h / 2}" cy="${y + h / 2}" r="${h * 0.33}" fill="${i ? c.main : c.on}"/>` + text(x + h / 2, y + h / 2 + h * 0.13, 'AB'[i], h * 0.38, i ? c.on : c.main, `text-anchor="middle" ${BLACK}`)
      + text(x + h + 14, y + h / 2 + 20, op, 58, i ? c.text : c.on, `font-weight="800" ${SANS}`);
  });
  return svg(H, o + (story ? text(540, 1640, 'ELEVVEN11 STUDIO', 30, c.text, `text-anchor="middle" font-weight="800" letter-spacing="5" ${SANS}`) : foot(c)));
}

/* ---------------- run ---------------- */

const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const nice = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const stem = (iso, slug) => (iso.startsWith('2026') ? iso : iso.slice(5)) + '-' + slug;

async function main() {
  const only = process.argv.slice(2);
  const posts = [
    ...HOLIDAYS.map((p) => ({ p, type: 'Holiday', dir: 'holidays', date: p.date, make: (st) => holiday(p, st), story: true })),
    ...READY.map((p) => ({ p, type: 'Promo', dir: 'get-ready', date: p.date, make: (st) => ready(p, st), story: true })),
    ...EVERYDAY.map((p, i) => {
      const c = p.gold ? GOLD : LOOKS[i % LOOKS.length];
      return { p, type: 'Everyday', dir: 'everyday', date: addDays(FIRST_WEDNESDAY, i * 7), story: p.kind === 'ask', make: (st) => ({ svg: { compare, list, ask }[p.kind](p, c, st), layers: [] }) };
    }),
  ].sort((a, b) => a.date.localeCompare(b.date));

  for (const d of ['holidays', 'get-ready', 'everyday']) fs.mkdirSync(path.join(OUT, d, 'story'), { recursive: true });
  const jobs = [];
  for (const x of posts) {
    if (only.length && !only.includes(x.p.slug)) continue;
    const f = stem(x.date, x.p.slug) + '.png';
    jobs.push([x, false, path.join(OUT, x.dir, f)]);
    if (x.story) jobs.push([x, true, path.join(OUT, x.dir, 'story', f)]);
  }
  const total = jobs.length;
  // A few at a time: quick, without filling memory.
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let j; (j = jobs.shift());) await render(await j[0].make(j[1]), j[2]);
  }));

  const head = (x) => [].concat(x.p.head).join(' ');
  const caption = (x) => x.p.caption + '\n\n' + (x.type === 'Holiday' ? '' : HOST + (x.p.path || '') + '\n') + '#Elevven11Studio ' + x.p.tags;
  fs.writeFileSync(path.join(OUT, 'captions.txt'), posts.map((x) => nice(x.date) + (x.p.expected ? ' (expected, check the moon sighting)' : '')
    + '\n' + x.dir + '/' + stem(x.date, x.p.slug) + '.png\n\n' + caption(x)).join('\n\n----------\n\n') + '\n');
  const q = (s) => '"' + String(s).replace(/"/g, '""') + '"';
  const rows = [['Date', 'Day', 'Type', 'Post', 'Square image', 'Story image', 'Note', 'Caption'], ...posts.map((x) => {
    const f = stem(x.date, x.p.slug) + '.png';
    return [x.date, nice(x.date).split(/,? /)[0], x.type, head(x), x.dir + '/' + f, x.story ? x.dir + '/story/' + f : '', x.p.expected ? 'Expected date. Can be a day later in Nigeria.' : '', caption(x)];
  })];
  fs.writeFileSync(path.join(OUT, 'calendar.csv'), '\ufeff' + rows.map((r) => r.map(q).join(',')).join('\r\n') + '\r\n');
  console.log(total + ' images for ' + posts.length + ' posts, plus captions.txt and calendar.csv, in ' + OUT);
}

main().catch((e) => { console.error(e); process.exit(1); });
