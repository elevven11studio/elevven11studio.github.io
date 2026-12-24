/**
 * SiteExtract's exporters, bundled from the extension source for the Pro page.
 * They run on a small sample site kept here, so nothing is fetched and every
 * file shown is what the extension would write.
 */
import { exportProject } from '@ext/export';
import { buildReadme } from '@ext/pipeline/readme';
import { zipProject } from '@ext/pipeline/zip';
import type { Report } from '@ext/pipeline/project';
import { FORMAT_LABELS, RUN_COMMANDS, TYPESCRIPT_FORMATS } from '@shared/constants';
import { formatBytes, plural } from '@shared/utilities';
import type { ExportFormat } from '@shared/types';

export { FORMAT_LABELS, formatBytes, plural, RUN_COMMANDS, TYPESCRIPT_FORMATS };

const encoder = new TextEncoder();

const CSS = `body {
  margin: 0;
  color: #2b2118;
  background: #fffaf2;
  font: 16px/1.6 Georgia, serif;
}
.top { display: flex; justify-content: space-between; align-items: center; padding: 16px 32px; background: #7a3b12; }
.top a { color: #fff; margin-left: 20px; text-decoration: none; }
.top strong { color: #fff; font-size: 20px; }
.hero { padding: 48px 32px; background: #f6dfc0; }
.hero h1 { margin: 0 0 8px; font-size: 36px; }
.button { display: inline-block; margin-top: 12px; padding: 10px 20px; border-radius: 6px; background: #7a3b12; color: #fff; text-decoration: none; }
.items { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; padding: 32px; }
.items h2 { grid-column: 1 / -1; margin: 0; }
.item { padding: 16px; border: 1px solid #ead3b2; border-radius: 8px; background: #fff; }
.item img { display: block; width: 48px; height: 48px; }
.foot { padding: 20px 32px; background: #2b2118; color: #fffaf2; }
`;

const LOAF = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M6 24c0-9 8-14 18-14s18 5 18 14v10H6z" fill="#c9803c"/><path d="M15 18l4 6M24 16l4 7M33 18l3 5" stroke="#7a3b12" stroke-width="2"/></svg>`;

const items = (root: string, heading: string, list: Array<[string, string]>) => `<section class="items">
  <h2>${heading}</h2>
${list.map(([name, text]) => `  <article class="item"><img src="${root}images/loaf.svg" alt=""><h3>${name}</h3><p>${text}</p></article>`).join('\n')}
</section>`;

const page = (root: string, title: string, main: string) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="stylesheet" href="${root}css/styles.css">
</head>
<body>
<header class="top"><strong>Corner Bakery</strong><nav><a href="${root}index.html">Home</a><a href="${root}menu/index.html">Menu</a><a href="${root}visit/index.html">Visit</a></nav></header>
<main>
${main}
</main>
<footer class="foot"><p>Corner Bakery is a made-up shop for this demo.</p></footer>
</body>
</html>
`;

const hero = (title: string, text: string, link = '') =>
  `<section class="hero">\n  <h1>${title}</h1>\n  <p>${text}</p>${link}\n</section>`;

const PAGES: Array<{ path: string; url: string; title: string; main(root: string): string }> = [
  {
    path: 'index.html',
    url: '/',
    title: 'Corner Bakery',
    main: (root) =>
      `${hero(
        'Bread worth waking up for',
        'We bake through the night, so the shelves are full and still warm when the doors open at seven.',
        `\n  <a class="button" href="${root}menu/index.html">See the menu</a>`,
      )}\n${items(root, 'Fresh today', [
        ['Sourdough', 'Two days in the making, with a dark crust and an open crumb.'],
        ['Milk loaf', 'Soft, slightly sweet, and gone by noon on most Saturdays.'],
        ['Rye', 'Dense and dark, made for butter and very little else.'],
      ])}`,
  },
  {
    path: 'menu/index.html',
    url: '/menu/',
    title: 'Menu',
    main: (root) =>
      `${hero('Menu', 'Baked in small batches every day. When something sells out, it is back the next morning.')}\n${items(root, 'Pastries', [
        ['Croissant', 'Laminated by hand, three folds, baked until properly brown.'],
        ['Cinnamon roll', 'A soft roll with plenty of cinnamon and a thin glaze.'],
        ['Meat pie', 'Short pastry with slow-cooked beef, potato and carrot.'],
      ])}`,
  },
  {
    path: 'visit/index.html',
    url: '/visit/',
    title: 'Visit',
    main: () =>
      hero('Visit', 'Open from seven until everything is sold, Tuesday to Sunday. The queue moves faster than it looks.'),
  },
];

export const PAGE_COUNT = PAGES.length;

/** The sample's homepage as one document, for a preview frame. */
export const preview = page('', PAGES[0]!.title, PAGES[0]!.main(''))
  .replace('<link rel="stylesheet" href="css/styles.css">', `<style>${CSS}</style>`)
  .replaceAll('images/loaf.svg', `data:image/svg+xml,${encodeURIComponent(LOAF)}`)
  // Its links lead nowhere here.
  .replace(/ href="[^"]*"/g, '');

export interface Sample {
  files: Record<string, Uint8Array>;
  name: string;
  blob: Blob;
}

/** The plain project with the README and report the extension's pipeline adds to it. */
function finishHtml(plain: Record<string, Uint8Array>, report: Report): Record<string, Uint8Array> {
  const files = { ...plain };
  files['README.md'] = encoder.encode(buildReadme(report, Object.keys(files)));
  const full = {
    ...report,
    files: Object.keys(files).length + 1,
    bytes: Object.values(files).reduce((sum, bytes) => sum + bytes.byteLength, 0),
  };
  files['report.json'] = encoder.encode(`${JSON.stringify(full, null, 2)}\n`);
  return files;
}

/** The sample site, one page or all of them, as a project in the given format. */
export function convert(format: ExportFormat, typescript: boolean, linked: boolean): Sample {
  const pages = linked ? PAGES : PAGES.slice(0, 1);
  const plain: Record<string, Uint8Array> = {
    'css/styles.css': encoder.encode(CSS),
    'images/loaf.svg': encoder.encode(LOAF),
  };
  for (const entry of pages) {
    const root = entry.path.includes('/') ? '../' : '';
    let html = page(root, entry.title, entry.main(root));
    // A link to a page that was not saved keeps its web address.
    if (!linked) html = html.replace(/href="(menu|visit)\/index\.html"/g, 'href="https://bakery.example/$1/"');
    plain[entry.path] = encoder.encode(html);
  }

  const site = 'https://bakery.example';
  const report: Report = {
    source: `${site}/`,
    title: 'Corner Bakery',
    extractedAt: new Date().toISOString(),
    mode: 'snapshot',
    files: Object.keys(plain).length,
    bytes: Object.values(plain).reduce((sum, bytes) => sum + bytes.byteLength, 0),
    assets: { ok: 1, failed: 0, skipped: 0 },
    failed: [],
    stylesheets: [],
    notes: { iframes: [], shadowRoots: 0, shadowRootsMissed: 0, canvasCaptured: 0, canvasFailed: 0 },
    tokens: null,
    ...(linked
      ? { pages: pages.map(({ path, url, title }) => ({ url: site + url, path, title, status: 'ok' as const, reason: null })), limit: null }
      : {}),
  };

  const typed = typescript && TYPESCRIPT_FORMATS.includes(format);
  const name = `corner-bakery${format === 'html' ? '' : `-${format}`}${typed ? '-ts' : ''}`;
  const files = format === 'html' ? finishHtml(plain, report) : exportProject(plain, report, format, name, false, typed).files;
  const zip = zipProject(files, name);
  return { files, name, blob: new Blob([zip as Uint8Array<ArrayBuffer>], { type: 'application/zip' }) };
}
