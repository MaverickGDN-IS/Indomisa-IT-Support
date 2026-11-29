// Post-build SEO step. Runs after `ng build` (see package.json "build").
//
// The prerendered HTML is the single source of truth: this script reads each
// page's <link rel="canonical">, hreflang alternates and robots meta, then
//   1. writes sitemap.xml (with hreflang alternates) and robots.txt
//   2. copies /404/index.html to /404.html for static hosts
//   3. warns about placeholder values still present in the HTML
import { copyFileSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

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

const PLACEHOLDERS = [
  ['example.co.za', 'siteUrl / email still use example.co.za'],
  ['000 0000', 'phone number is still a placeholder'],
  ['27000000000', 'WhatsApp number is still a placeholder'],
  ['YOUR LOGO', 'placeholder logo in use'],
];

for (const file of walk(OUT)) {
  const html = readFileSync(file, 'utf8');
  const canonicalTag = html.match(/<link[^>]+rel="canonical"[^>]*>/)?.[0];
  const robots = attr(html.match(/<meta[^>]+name="robots"[^>]*>/)?.[0] ?? '', 'content') ?? '';
  for (const [needle, msg] of PLACEHOLDERS) if (html.includes(needle)) warnings.add(msg);

  if (!canonicalTag) {
    console.warn(`[seo] no canonical in ${relative(OUT, file)} — skipped`);
    continue;
  }
  if (robots.includes('noindex')) continue;

  const loc = attr(canonicalTag, 'href');
  const alternates = [...html.matchAll(/<link[^>]+rel="alternate"[^>]+hreflang="[^"]+"[^>]*>/g)].map((m) => ({
    hreflang: attr(m[0], 'hreflang'),
    href: attr(m[0], 'href'),
  }));
  const depth = new URL(loc).pathname.split('/').filter(Boolean).filter((s) => s !== 'zu').length;
  pages.push({ loc, alternates, priority: depth === 0 ? '1.0' : depth === 1 ? '0.8' : '0.7' });
}

pages.sort((a, b) => a.loc.localeCompare(b.loc));
const origin = pages.length ? new URL(pages[0].loc).origin : '';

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
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /404\n\nSitemap: ${origin}/sitemap.xml\n`);

const notFound = join(OUT, '404', 'index.html');
if (existsSync(notFound)) copyFileSync(notFound, join(OUT, '404.html'));

console.log(`[seo] sitemap.xml: ${pages.length} URLs · robots.txt · 404.html`);
if (warnings.size) {
  console.warn('\n[seo] ⚠ Placeholders still in the built site — update src/config/site.config.ts before launch:');
  for (const w of warnings) console.warn(`       - ${w}`);
  console.warn('');
}
