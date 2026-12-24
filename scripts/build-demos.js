/**
 * Bundles the in-browser extension demos from the extension repos, which are
 * expected to sit beside this one:
 *   ../Project-ShopInspect   ../Project-SiteExtract   ../Project-WebGuard   ../Project-WebInspect
 * Output goes to /assets/demos/, which the site serves as plain scripts.
 * Name one or more to build only those: node build-demos.js siteextract-pro
 */
const path = require('path');
const esbuild = require('esbuild');

const ROOT = path.resolve(__dirname, '..');
const SIBLINGS = path.resolve(ROOT, '..');

const demos = [
  {
    name: 'shopinspect',
    repo: 'Project-ShopInspect',
    global: 'ShopInspectDemo',
    // Lets the extension's collectors read a sandboxed iframe.
    inject: [path.join(__dirname, 'demos', 'shop-frame-shim.ts')],
  },
  { name: 'siteextract', repo: 'Project-SiteExtract', global: 'SiteExtractDemo' },
  // The exporters, for the Pro page.
  { name: 'siteextract-pro', repo: 'Project-SiteExtract', global: 'SiteExtractPro' },
  { name: 'webguard', repo: 'Project-WebGuard', global: 'WebGuardDemo' },
  {
    name: 'webinspect',
    repo: 'Project-WebInspect',
    global: 'WebInspectDemo',
    // Lets the extension's DOM collectors read a sandboxed iframe.
    inject: [path.join(__dirname, 'demos', 'frame-shim.ts')],
  },
];

const only = process.argv.slice(2);

for (const demo of demos.filter((entry) => !only.length || only.includes(entry.name))) {
  const repo = path.join(SIBLINGS, demo.repo);
  esbuild.buildSync({
    entryPoints: [path.join(__dirname, 'demos', `${demo.name}.ts`)],
    outfile: path.join(ROOT, 'assets', 'demos', `${demo.name}.js`),
    bundle: true,
    minify: true,
    format: 'iife',
    globalName: demo.global,
    target: 'es2020',
    alias: {
      '@ext': path.join(repo, 'extension'),
      '@shared': path.join(repo, 'shared'),
    },
    inject: demo.inject,
    tsconfigRaw: {},
    legalComments: 'none',
  });
  console.log(`assets/demos/${demo.name}.js`);
}
