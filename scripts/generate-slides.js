/**
 * Builds the picture-slider images used on the agents, how-it-works, faq and
 * contact pages.
 *
 *   assets/slides/agents/1..5.{png,webp}          how to become a referral agent
 *   assets/slides/how-it-works/1..N.{png,webp}    the delivery process
 *   assets/slides/faq/1..N.{png,webp}             common questions
 *   assets/slides/contact/1..N.{png,webp}         ways to reach us
 *
 * Each slide is written twice. The pages load the .webp, which is about half
 * the bytes; the .png is kept as the master the contact sheet and the flat
 * singles/ copies are built from, and as something that opens anywhere.
 *
 * Everything except the agents set is PARSED OUT OF THE LIVE PAGES. Edit the
 * page, re-run this, and the slider follows. The FAQ answers are the one
 * exception: they use the short versions in FAQ_SHORT. The agents set is authored here because the
 * signup journey is a narrative that is not written out step-by-step on the
 * page itself.
 *
 *   cd scripts && npm install && npm run slides
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const scenes = require('./slide-scenes');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'assets/slides');
const W = 1200, H = 675;

const GOLD = '#f0c866';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function decode(s) {
  return s.replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&middot;/g, '·')
    .replace(/&mdash;/g, '—').replace(/&rsquo;|&#39;/g, "'").replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ').trim();
}

/* Filename-safe slug from a slide title. */
function slugify(text) {
  return text.toLowerCase()
    .replace(/['"’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

// Windows sometimes holds a freshly written file for a moment (antivirus,
// indexing, Explorer thumbnails) and the next write fails with UNKNOWN or
// EBUSY. Retry a few times before giving up.
async function writeFile(file, data) {
  for (let attempt = 1; ; attempt++) {
    try { return fs.writeFileSync(file, data); } catch (e) {
      if (attempt >= 6) throw e;
      await new Promise((done) => setTimeout(done, 150 * attempt));
    }
  }
}

function fitSize(text, maxWidth, start, min = 28) {
  let size = start;
  while (size > min && text.length * size * 0.55 > maxWidth) size -= 2;
  return size;
}

/* Greedy wrap, capped at maxLines; the last line gets an ellipsis if cut. */
function wrap(text, maxChars, maxLines) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > maxChars) {
      lines.push(line.trim());
      line = w;
      if (lines.length === maxLines) break;
    } else {
      line = (line + ' ' + w).trim();
    }
  }
  if (lines.length < maxLines && line) lines.push(line.trim());
  if (lines.length === maxLines) {
    const used = lines.join(' ').length;
    if (used < text.length - 1) lines[maxLines - 1] = lines[maxLines - 1].replace(/[.,;:]$/, '') + '…';
  }
  return lines;
}

function defs(accent) {
  const grad = accent === 'gold'
    ? '<stop offset="0%" stop-color="#f0c866"/><stop offset="100%" stop-color="#c99a2e"/>'
    : '<stop offset="0%" stop-color="#86efac"/><stop offset="100%" stop-color="#22c55e"/>';
  const tint = accent === 'gold' ? '#f0c866' : '#86efac';
  return '<defs>'
    + '<linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">' + grad + '</linearGradient>'
    + '<linearGradient id="green" x1="0%" y1="0%" x2="100%" y2="100%">'
    + '<stop offset="0%" stop-color="#86efac"/><stop offset="100%" stop-color="#22c55e"/></linearGradient>'
    + '<radialGradient id="g1" cx="6%" cy="10%" r="62%">'
    + '<stop offset="0%" stop-color="' + tint + '" stop-opacity="0.15"/>'
    + '<stop offset="100%" stop-color="' + tint + '" stop-opacity="0"/></radialGradient>'
    + '<radialGradient id="g2" cx="96%" cy="94%" r="60%">'
    + '<stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.12"/>'
    + '<stop offset="100%" stop-color="#2dd4bf" stop-opacity="0"/></radialGradient>'
    + '<pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">'
    + '<circle cx="2" cy="2" r="2" fill="rgba(247,243,236,0.10)"/></pattern>'
    + '</defs>';
}

/**
 * One slide: the words on the left, a picture of them on the right. Type is
 * large because on a phone the whole slide is only about 330px wide.
 */
// Stops short of the right edge, where the slider's next arrow sits.
const PANEL = { x: 582, y: 60, w: 540, h: 535 };
function slide(o) {
  const gold = o.accent === 'gold';
  const tint = gold ? GOLD : '#86efac';
  // Questions are longer than step names, so they run smaller over more lines.
  const titleLines = o.question ? wrap(o.title, 19, 4) : wrap(o.title, 15, 2);
  const lead = o.question ? 58 : 72;
  const size = o.question ? 50 : titleLines.length > 1 ? 66 : fitSize(o.title, 500, 74, 54);
  const top = 336 - (titleLines.length * lead + o.body.length * 48) / 2;
  const bodyY = top + titleLines.length * lead + 36;
  const panel = o.panel || (gold ? ['#f7d88a', '#c99a2e'] : ['#4ade80', '#0f7a3a']);
  const seg = 480 / o.total;

  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H
    + '" viewBox="0 0 ' + W + ' ' + H + '">' + defs(o.accent)
    + '<linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">' + panel.map((c, i) => '<stop offset="' + i + '" stop-color="' + c + '"/>').join('') + '</linearGradient>'
    + '<rect width="' + W + '" height="' + H + '" fill="#0b0a10"/>'
    + '<rect width="' + W + '" height="' + H + '" fill="url(#g1)"/>'
    + '<g font-family="Segoe UI, Arial, sans-serif">'
    + '<text x="70" y="' + (top - 34) + '" fill="' + tint + '" font-size="28" font-weight="700" letter-spacing="4">' + esc(o.eyebrow) + '</text>'
    + titleLines.map((l, i) => '<text x="68" y="' + (top + 40 + i * lead) + '" fill="#f7f3ec" font-size="' + size + '" font-weight="700">' + esc(l) + '</text>').join('')
    + o.body.map((l, i) => '<text x="70" y="' + (bodyY + 26 + i * 48) + '" fill="' + (o.bodyFill || '#cbc4b9') + '" font-size="' + (o.bodySize || 36) + '"' + (o.bodyFill ? ' font-weight="700"' : '') + '>' + esc(l) + '</text>').join('')
    + Array.from({ length: o.total }, (_, i) => '<rect x="' + (70 + i * seg) + '" y="556" width="' + (seg - 8) + '" height="10" rx="5" fill="'
      + (i < o.index ? tint : 'rgba(247,243,236,0.16)') + '"/>').join('')
    + '<text x="70" y="604" fill="#9c948a" font-size="22">elevven11studio.github.io</text>'
    + '<rect x="' + PANEL.x + '" y="' + PANEL.y + '" width="' + PANEL.w + '" height="' + PANEL.h + '" rx="36" fill="url(#panel)"/>'
    + '<g transform="translate(' + PANEL.x + ' ' + PANEL.y + ')">' + o.scene + '</g>'
    + '</g></svg>';
}

/** The illustration for a step, or a clear failure if a renamed step lost it. */
function sceneFor(title) {
  const key = slugify(title);
  if (!scenes[key]) throw new Error('no picture for the slide "' + title + '": add \'' + key + '\' to slide-scenes.js');
  return scenes[key];
}

function shortAnswer(question) {
  const key = slugify(question);
  if (!FAQ_SHORT[key]) throw new Error('no short answer for "' + question + '": add \'' + key + '\' to FAQ_SHORT');
  return FAQ_SHORT[key];
}

/* ---------------- content ---------------- */

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

function parseSteps(file) {
  const html = read(file);
  const out = [];
  // h3 or h4. The heading level on the how-it-works page has moved between
  // the two, and while this said h4 only it silently matched nothing.
  const re = /<div class="step-number">(\d+)<\/div>\s*<h([34])>([\s\S]*?)<\/h\2>\s*<p>([\s\S]*?)<\/p>/g;
  let m;
  while ((m = re.exec(html))) out.push({ title: decode(m[3]), body: decode(m[4]) });
  return out;
}

function parseFaq(file) {
  const html = read(file);
  const out = [];
  const re = /<details class="faq-item">\s*<summary>([\s\S]*?)<\/summary>\s*([\s\S]*?)<\/details>/g;
  let m;
  while ((m = re.exec(html))) out.push({ title: decode(m[1]), body: decode(m[2]) });
  return out;
}

function parseContact(file) {
  const html = read(file);
  const out = [];
  const re = /<h3>([^<]+)<\/h3>\s*<p><a href="([^"]*)"[^>]*>([^<]+)<\/a><\/p>/g;
  let m;
  while ((m = re.exec(html))) out.push({ title: decode(m[1]), href: m[2], value: decode(m[3]) });
  // The WhatsApp link says "Chat now"; on a picture the number is more use.
  const digits = (c) => c.href.replace(/\D/g, '');
  const tel = out.find((c) => c.href.startsWith('tel:'));
  return out.map((c) => (tel && c.href.includes('wa.me/') && digits(c) === digits(tel) ? { ...c, value: tel.value } : c));
}

const AGENTS = [
  { title: 'Apply to join', body: 'Message us on WhatsApp or fill in the Google Form. Takes about two minutes.' },
  { title: 'Get your code', body: 'We send you a referral code that identifies every customer you bring.' },
  { title: 'Share your link', body: 'Send your link to anyone who needs a website. Post it anywhere.' },
  { title: 'We build it', body: 'Requirements, design, development, deployment and support. All handled.' },
  { title: 'You get paid', body: 'Your commission is paid once the customer completes payment.' },
];

// The page answers are too long to read on a slide, so each has a short version.
// Keep these true to faq/index.html when an answer there changes.
const FAQ_SHORT = {
  'do-i-really-pay-no-hosting-fee': 'Yes, for eligible static sites. Sites that need a backend are quoted separately.',
  'is-a-custom-domain-included': 'You get a free GitHub address. Your own domain and its setup cost extra.',
  'what-counts-as-a-free-update': 'New text, images, contact details, links and small content fixes.',
  'what-doesnt-count-as-a-free-update': 'Bigger changes like these. We quote them separately.',
  'how-long-does-delivery-take': 'It depends on how soon you send your content. Starter and Plus are fast.',
  'what-do-i-need-to-provide': 'Your details, services, contacts, colors, and any logo or photos you have.',
  'can-i-refer-people-and-earn-money': 'Yes. Commission rates are on the Referral Agents page.',
  'what-if-my-website-needs-are-more-complex-than-t': 'Get the Custom package, priced per project.',
};

// Panel colours, so each channel is recognisable at a glance.
const CHANNEL_PANEL = {
  email: ['#8fb8ff', '#2453c4'], phone: ['#4ade80', '#0f7a3a'], whatsapp: ['#7ee8a2', '#128c4a'], linkedin: ['#5fb0f0', '#0a4f98'],
  facebook: ['#7db2ff', '#1457c0'], instagram: ['#ffb347', '#c2267f'], tiktok: ['#5ff3ee', '#fe2c55'],
};

/* ---------------- run ---------------- */

(async () => {
  const sets = {};

  sets.agents = AGENTS.map((s, i) => ({
    accent: 'gold', eyebrow: 'STEP ' + (i + 1) + ' OF ' + AGENTS.length,
    title: s.title, body: wrap(s.body, 26, 4), scene: sceneFor(s.title),
    index: i + 1, total: AGENTS.length,
  }));

  const steps = parseSteps('how-it-works/index.html');
  sets['how-it-works'] = steps.map((s, i) => ({
    eyebrow: 'STEP ' + (i + 1) + ' OF ' + steps.length,
    title: s.title, body: wrap(s.body, 26, 4), scene: sceneFor(s.title),
    index: i + 1, total: steps.length,
  }));

  const faq = parseFaq('faq/index.html');
  sets.faq = faq.map((q, i) => ({
    eyebrow: 'QUESTION ' + (i + 1) + ' OF ' + faq.length,
    question: true, title: q.title, body: wrap(shortAnswer(q.title), 26, 4), scene: sceneFor(q.title),
    index: i + 1, total: faq.length,
  }));

  const contact = parseContact('contact/index.html');
  sets.contact = contact.map((c, i) => ({
    eyebrow: 'GET IN TOUCH',
    title: c.title, body: [c.value], bodyFill: '#f7f3ec', bodySize: fitSize(c.value, 480, 42, 32),
    scene: sceneFor(c.title), panel: CHANNEL_PANEL[slugify(c.title)],
    index: i + 1, total: contact.length,
  }));

  // `node generate-slides.js agents faq` rebuilds only those sets.
  const only = process.argv.slice(2);
  if (only.length) for (const name of Object.keys(sets)) if (!only.includes(name)) delete sets[name];

  let total = 0, bytes = 0, singles = 0;
  const sheets = [];
  const singlesDir = path.join(OUT, 'singles');
  fs.mkdirSync(singlesDir, { recursive: true });
  // Check every set before writing anything. An empty set used to be reported
  // at the end of its own iteration - by which point the manifest had already
  // been overwritten with [] and the contact sheet had thrown on a zero-width
  // canvas, so the warning never printed and the manifest was simply gone.
  const empty = Object.entries(sets).filter(([, slides]) => !slides.length).map(([name]) => name);
  if (empty.length) {
    console.error('parsed 0 items for: ' + empty.join(', ')
      + '\n  The page markup no longer matches the selectors in this file.'
      + '\n  Nothing was written - fix the parser rather than ship empty sets.');
    process.exitCode = 1;
    return;
  }

  for (const [name, slides] of Object.entries(sets)) {
    const dir = path.join(OUT, name);
    fs.mkdirSync(dir, { recursive: true });
    for (const s of slides) {
      const file = path.join(dir, s.index + '.png');
      // Rendered once and written from memory: re-reading a file just written
      // fails intermittently on Windows while something else still holds it.
      const png = await sharp(Buffer.from(slide(s))).png({ compressionLevel: 9 }).toBuffer();
      await writeFile(file, png);
      bytes += fs.statSync(file).size;
      total++;

      // What the page actually loads. Roughly half the PNG at a quality the
      // slide type survives - these are crisp text on flat colour, which is
      // where lossy encoders normally ring, so 95 rather than the usual 80.
      // The PNG stays: the contact sheet composites from it, and the singles
      // below are copies of it.
      await writeFile(path.join(dir, s.index + '.webp'),
        await sharp(png).webp({ quality: 95, effort: 6 }).toBuffer());

      // Flat, self-describing copy for sharing one step at a time. The
      // numbered files above stay exactly as they are because the page markup
      // points at them; these exist because "1.png" tells you nothing once it
      // is sitting in a downloads folder next to three other "1.png"s.
      const singleName = name + '-' + String(s.index).padStart(2, '0')
        + '-' + slugify(s.title) + '.png';
      await writeFile(path.join(singlesDir, singleName), png);
      singles++;
    }
    fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(slides.map((s) => ({
      index: s.index,
      src: '/assets/slides/' + name + '/' + s.index + '.webp',
      alt: s.eyebrow + ': ' + s.title + (/[.?!]$/.test(s.title) ? ' ' : '. ') + s.body.join(' ').replace(/…$/, ''),
    })), null, 2) + '\n', 'utf8');
    // One combined PNG per set, so the whole sequence can be shared as a single
    // image (WhatsApp, print) rather than N separate files. Single column for
    // short sets, two columns once that would get absurdly tall.
    const cols = slides.length <= 5 ? 1 : 2;
    const rows = Math.ceil(slides.length / cols);
    const gap = 24;
    const sheetW = cols * W + (cols - 1) * gap;
    const sheetH = rows * H + (rows - 1) * gap;
    const tiles = slides.map((sl, i) => ({
      input: path.join(dir, sl.index + '.png'),
      left: (i % cols) * (W + gap),
      top: Math.floor(i / cols) * (H + gap),
    }));
    // Compose at full size first: sharp applies resize before composite within
    // a single pipeline, so doing both at once would misplace every tile.
    const composed = await sharp({
      create: { width: sheetW, height: sheetH, channels: 3, background: '#0b0a10' },
    }).composite(tiles).png().toBuffer();

    const sheetFile = path.join(OUT, name + '-all.png');
    await writeFile(sheetFile, await sharp(composed)
      .resize({ width: Math.min(sheetW, 1600) })
      .png({ compressionLevel: 9, palette: true, quality: 100 })
      .toBuffer());
    sheets.push(name + '-all.png (' + Math.round(fs.statSync(sheetFile).size / 1024) + 'K)');

    console.log(name.padEnd(14) + slides.length + ' slides');
  }
  console.log('\n' + total + ' slides at ' + W + 'x' + H + ', ' + (bytes / 1024 / 1024).toFixed(2) + ' MB');
  console.log('combined sheets: ' + sheets.join(', '));
  const singlesBytes = fs.readdirSync(singlesDir)
    .reduce((a, f) => a + fs.statSync(path.join(singlesDir, f)).size, 0);
  console.log('named singles:   ' + singles + ' in assets/slides/singles/ ('
    + (singlesBytes / 1024 / 1024).toFixed(2) + ' MB)');
})().catch((e) => { console.error(e.message); process.exitCode = 1; });
