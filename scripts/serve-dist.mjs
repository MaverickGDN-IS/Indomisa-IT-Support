// Minimal static server for previewing the prerendered build like a static host would.
// Usage: npm run serve:dist  ->  http://localhost:4300
// Honours the build's <base href> (e.g. /Indomisa-IT-Support/ for GitHub Pages), so the
// preview runs under the same sub-folder as the live site.
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const ROOT = 'dist/indomisa-it-support/browser';
const PORT = Number(process.env.PORT ?? 4300);
const BASE = readFileSync(join(ROOT, 'index.html'), 'utf8').match(/<base href="([^"]*)"/)?.[1] ?? '/';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json', '.json': 'application/json', '.woff2': 'font/woff2' };

createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (BASE !== '/' && (urlPath === '/' || urlPath === BASE.slice(0, -1))) {
    res.writeHead(302, { Location: BASE }).end();
    return;
  }
  if (!urlPath.startsWith(BASE)) {
    res.writeHead(404).end(`Not under ${BASE}`);
    return;
  }
  let file = normalize(join(ROOT, urlPath.slice(BASE.length - 1)));
  if (!file.startsWith(normalize(ROOT))) { res.writeHead(403).end(); return; }
  // Same lookup as GitHub Pages: /page → page.html first, then page/index.html
  if (!extname(file) && existsSync(file + '.html')) file = file + '.html';
  else if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  let status = 200;
  if (!existsSync(file)) { file = join(ROOT, '404.html'); status = 404; }
  res.writeHead(status, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`Serving ${ROOT} at http://localhost:${PORT}${BASE}`));
