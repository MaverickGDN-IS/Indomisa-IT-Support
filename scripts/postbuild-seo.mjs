// Post-build SEO step. Runs after `ng build` (see package.json "build").
//
// The prerendered HTML is the single source of truth: this script reads each
// page's <link rel="canonical">, hreflang alternates and robots meta, then
//   1. writes sitemap.xml (with hreflang alternates) and robots.txt
//   2. copies /404/index.html to /404.html for static hosts, and writes a flat
//      `page.html` next to every `page/index.html` so the no-slash URL is served
//      directly (GitHub Pages would otherwise 301 /page to /page/)
//   3. warns about placeholder values still present in the HTML
import { copyFileSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';

const OUT = 'dist/indomisa-it-support/browser';
if (!existsSync(OUT)) {
  console.error(`[seo] ${OUT} not found — run ng build first.`);
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : name === 'index.html' ? [p] : [];
  });
}

const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
const today = new Date().toISOString().slice(0, 10);
const pages = [];
const warnings = new Set();
let hidden = false; // site.config `hideFromSearch` → every page carries "noindex, nofollow"

const PLACEHOLDERS = [
  ['example.co.za', 'email still uses example.co.za'],
  ['000 0000', 'phone number is still a placeholder'],
  ['27000000000', 'WhatsApp number is still a placeholder'],
  ['YOUR LOGO', 'placeholder logo in use'],
];

for (const file of walk(OUT)) {
  const rel = relative(OUT, file).split('\\').join('/');
  const html = readFileSync(file, 'utf8');
  const canonicalTag = html.match(/<link[^>]+rel="canonical"[^>]*>/)?.[0];
  const robots = attr(html.match(/<meta[^>]+name="robots"[^>]*>/)?.[0] ?? '', 'content') ?? '';
  for (const [needle, msg] of PLACEHOLDERS) if (html.includes(needle)) warnings.add(msg);
  if (robots === 'noindex, nofollow') hidden = true;

  if (!canonicalTag) {
    console.warn(`[seo] no canonical in ${rel} — skipped`);
    continue;
  }
  // Page-level noindex (the 404 page). "noindex, nofollow" is the site-wide test switch, not a page opt-out.
  if (rel === '404/index.html' || robots === 'noindex, follow') continue;

  const loc = attr(canonicalTag, 'href');
  const alternates = [...html.matchAll(/<link[^>]+rel="alternate"[^>]+hreflang="[^"]+"[^>]*>/g)].map((m) => ({
    hreflang: attr(m[0], 'hreflang'),
    href: attr(m[0], 'href'),
  }));
  pages.push({ loc, alternates });
}

// Site root, including any sub-folder (GitHub Pages /repo-name) = the shortest canonical.
const siteRoot = pages.length
  ? pages.map((p) => p.loc).reduce((a, b) => (b.length < a.length ? b : a)).replace(/\/$/, '')
  : '';
for (const p of pages) {
  const depth = p.loc.slice(siteRoot.length).split('/').filter(Boolean).filter((s) => s !== 'zu').length;
  p.priority = depth === 0 ? '1.0' : depth === 1 ? '0.8' : '0.7';
}
pages.sort((a, b) => a.loc.localeCompare(b.loc));

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...pages.map((p) =>
    [
      '  <url>',
      `    <loc>${p.loc}</loc>`,
      ...p.alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`),
      `    <lastmod>${today}</lastmod>`,
      `    <priority>${p.priority}</priority>`,
      '  </url>',
    ].join('\n'),
  ),
  '</urlset>',
  '',
].join('\n');

writeFileSync(join(OUT, 'sitemap.xml'), xml);
// Crawlers only read robots.txt at a domain root, so on a sub-folder test site the
// per-page noindex meta is what actually keeps it out of search.
writeFileSync(
  join(OUT, 'robots.txt'),
  hidden ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nDisallow: /404\n\nSitemap: ${siteRoot}/sitemap.xml\n`,
);

const notFound = join(OUT, '404', 'index.html');
if (existsSync(notFound)) copyFileSync(notFound, join(OUT, '404.html'));

// Canonical URLs have no trailing slash (e.g. /areas/durban). Static hosts map /areas/durban to
// areas/durban.html without redirecting, so give every page a flat twin of its index.html.
let flat = 0;
for (const file of walk(OUT)) {
  const dir = dirname(file);
  if (dir === OUT || basename(dir) === '404') continue;
  copyFileSync(file, `${dir}.html`);
  flat++;
}

console.log(`[seo] sitemap.xml: ${pages.length} URLs · robots.txt · 404.html · ${flat} flat .html pages · site root ${siteRoot}`);
if (hidden) console.warn('[seo] ⚠ hideFromSearch is on: every page is noindex (test deployment). Turn it off on the real domain.');
if (warnings.size) {
  console.warn('\n[seo] ⚠ Placeholders still in the built site — update src/config/site.config.ts before launch:');
  for (const w of warnings) console.warn(`       - ${w}`);
  console.warn('');
}
