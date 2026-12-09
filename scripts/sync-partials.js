/**
 * Shared page parts live once in partials/ and are copied into every page
 * between marker comments:
 *
 *   <!-- partial:footer -->
 *   ...filled from partials/footer.html...
 *   <!-- /partial:footer -->
 *
 * Edit the file in partials/, then run `npm run partials` (from scripts/).
 * Pages keep the full HTML, so crawlers and no-JS visitors see it as before.
 * The deploy runs this too, and check-site.js fails when a page is out of step.
 *
 *   node scripts/sync-partials.js            update every page
 *   node scripts/sync-partials.js --check    list pages out of step, exit 1 if any
 *   node scripts/sync-partials.js blog tools only pages under these folders
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIR = path.join(ROOT, 'partials');
// examples/ holds demo client sites with their own designs; promo/ and email/ are not site pages.
const SKIP = new Set(['.git', '.github', 'node_modules', 'scripts', 'promo', 'email', 'examples', 'partials', '_site']);
const MARKED = /^([ \t]*)<!-- partial:([a-z-]+) -->\r?\n[\s\S]*?^[ \t]*<!-- \/partial:\2 -->/gm;

const cache = {};
function load(name) {
  if (!cache[name]) {
    const file = path.join(DIR, name + '.html');
    if (!fs.existsSync(file)) throw new Error('No partial named ' + name + ' (expected partials/' + name + '.html)');
    cache[name] = fs.readFileSync(file, 'utf8').replace(/^﻿/, '').replace(/\r\n/g, '\n').replace(/\s+$/, '');
  }
  return cache[name];
}

/** The marked block for one partial, indented to match the marker line. */
function block(name, indent = '', eol = '\n') {
  const body = load(name).split('\n').map((l) => (l ? indent + l : l)).join(eol);
  return `${indent}<!-- partial:${name} -->${eol}${body}${eol}${indent}<!-- /partial:${name} -->`;
}

/** Empty markers for generators: fill() puts the partial in. */
const marker = (name) => `<!-- partial:${name} -->\n<!-- /partial:${name} -->`;

/** Refill every marked block in one page's HTML. */
function fill(html) {
  const eol = html.includes('\r\n') ? '\r\n' : '\n';
  return html.replace(MARKED, (m, indent, name) => block(name, indent, eol));
}

function pages(dirs) {
  const out = [];
  (function walk(dir) {
    for (const name of fs.readdirSync(dir)) {
      const full = path.join(dir, name);
      if (fs.statSync(full).isDirectory()) { if (!SKIP.has(name)) walk(full); }
      else if (name.endsWith('.html')) out.push(full);
    }
  })(ROOT);
  if (!dirs.length) return out;
  return out.filter((f) => dirs.some((d) => path.relative(path.join(ROOT, d), f).split(path.sep)[0] !== '..'));
}

/** Returns the pages that are (or were) out of step. */
function sync({ check = false, dirs = [] } = {}) {
  const stale = [];
  for (const file of pages(dirs)) {
    const html = fs.readFileSync(file, 'utf8');
    if (!html.includes('<!-- partial:')) continue;
    const next = fill(html);
    if (next !== html) {
      stale.push(path.relative(ROOT, file));
      if (!check) fs.writeFileSync(file, next);
    }
  }
  return stale;
}

module.exports = { block, marker, fill, sync };

if (require.main === module) {
  const args = process.argv.slice(2);
  const check = args.includes('--check');
  const stale = sync({ check, dirs: args.filter((a) => !a.startsWith('--')) });
  if (check && stale.length) {
    console.error('Out of step with partials/ (run: cd scripts && npm run partials):\n  ' + stale.join('\n  '));
    process.exit(1);
  }
  console.log(check ? 'partials: all pages in step' : `partials: ${stale.length} page(s) updated`);
}
