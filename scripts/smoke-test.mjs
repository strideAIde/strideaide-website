#!/usr/bin/env node
// Static-site smoke test: catches the class of bugs we've been finding by hand
// (broken images, dead internal links/anchors, duplicate ids, console errors,
// unrendered Jekyll/Liquid template code).
// Tests the *built* site, so run the Jekyll build first, then from the repo root:
//   node scripts/smoke-test.mjs [site-dir]      (site-dir defaults to _site)

import { chromium } from 'playwright';
import { createServer } from 'http';
import { readFile, readdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const domCache = new Map(); // filename -> Set of ids present in the live (post-JS) DOM

const REPO = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ROOT = path.resolve(REPO, process.argv[2] || '_site');
if (!existsSync(ROOT)) {
  console.error(`Built site not found at ${ROOT}.\nBuild it first: docker compose run --rm site bundle exec jekyll build  (or: bundle exec jekyll build)`);
  process.exit(1);
}
const PORT = 8971;
const BASE = `http://localhost:${PORT}`;

const MIME = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.eot': 'application/vnd.ms-fontobject',
  '.pdf': 'application/pdf', '.gif': 'image/gif',
};

function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent(req.url.split('?')[0]);
      const filePath = path.join(ROOT, urlPath);
      if (!filePath.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
      const data = await readFile(filePath);
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  });
  return new Promise((resolve) => server.listen(PORT, () => resolve(server)));
}

// Every .html page in the built site, including subfolders (e.g. news/ posts), as
// "/"-separated paths relative to the site root.
async function findHtmlPages() {
  const entries = await readdir(ROOT, { withFileTypes: true, recursive: true });
  return entries
    .filter(e => e.isFile() && e.name.endsWith('.html'))
    .map(e => path.relative(ROOT, path.join(e.parentPath ?? e.path, e.name)).split(path.sep).join('/'));
}

// Resolve a link's file part to a site-root-relative path: "/x.html" is from the site
// root, "x.html" is relative to the page's own folder.
function resolveLink(pageName, filePart) {
  if (filePart === '') return pageName;
  const fromRoot = filePart.startsWith('/') ? filePart : path.posix.join(path.posix.dirname(pageName), filePart);
  return path.posix.normalize(fromRoot).replace(/^\/+/, '');
}

async function main() {
  const pages = await findHtmlPages();
  if (pages.length === 0) {
    console.error('No .html pages found — nothing to test.');
    process.exit(1);
  }

  const server = await startServer();
  const browser = await chromium.launch();
  const failures = [];

  try {
    for (const pageName of pages) {
      const page = await browser.newPage();
      const consoleErrors = [];
      page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e}`));
      page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(`console: ${msg.text()}`); });

      await page.goto(`${BASE}/${pageName}`, { waitUntil: 'networkidle' });

      // Cache this page's live (post-JS) ids so anchor checks — including ones
      // from other pages linking here — see ids injected at runtime by main.js
      // (e.g. #navPanel), not just what's in the static source.
      const liveIds = await page.$$eval('[id]', els => els.map(e => e.id));
      domCache.set(pageName, new Set(liveIds));

      // Unrendered template code (e.g. a typo'd Liquid tag shipped verbatim)
      const html = await readFile(path.join(ROOT, pageName), 'utf8');
      const leaked = html.match(/\{\{|\{%|%\}|\}\}/g);
      if (leaked) {
        failures.push(`[${pageName}] unrendered Liquid/template code in output (${[...new Set(leaked)].join(' ')})`);
      }

      if (consoleErrors.length) {
        failures.push(`[${pageName}] console/page errors:\n  ${consoleErrors.join('\n  ')}`);
      }

      // Broken images
      const brokenImgs = await page.$$eval('img', imgs =>
        imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src')));
      if (brokenImgs.length) {
        failures.push(`[${pageName}] broken <img> src: ${brokenImgs.join(', ')}`);
      }

      // Duplicate ids
      const dupeIds = await page.$$eval('[id]', els => {
        const seen = new Map();
        for (const el of els) seen.set(el.id, (seen.get(el.id) || 0) + 1);
        return [...seen.entries()].filter(([, n]) => n > 1).map(([id]) => id);
      });
      if (dupeIds.length) {
        failures.push(`[${pageName}] duplicate id attribute(s): ${dupeIds.join(', ')}`);
      }

      // Internal links: relative file links must exist on disk; same-page/cross-page
      // anchors must resolve to a real id.
      const hrefs = await page.$$eval('a[href]', as => as.map(a => a.getAttribute('href')));
      for (const href of hrefs) {
        if (!href || href.startsWith('http://') || href.startsWith('https://') ||
            href.startsWith('mailto:') || href.startsWith('tel:')) continue;

        const [fileAndQuery, anchor] = href.split('#');
        const filePart = fileAndQuery.split('?')[0]; // e.g. partner-with-us.html?interest=d-poc

        const targetFile = resolveLink(pageName, filePart);
        const targetPath = path.join(ROOT, decodeURIComponent(targetFile));

        if (!existsSync(targetPath)) {
          failures.push(`[${pageName}] dead link href="${href}" — file not found: ${targetFile}`);
          continue;
        }

        if (anchor && targetFile.endsWith('.html')) {
          if (!domCache.has(targetFile)) {
            const scratch = await browser.newPage();
            await scratch.goto(`${BASE}/${targetFile}`, { waitUntil: 'networkidle' });
            const ids = await scratch.$$eval('[id]', els => els.map(e => e.id));
            domCache.set(targetFile, new Set(ids));
            await scratch.close();
          }
          if (!domCache.get(targetFile).has(anchor)) {
            failures.push(`[${pageName}] href="${href}" — no element with id="${anchor}" in ${targetFile} (checked live DOM)`);
          }
        }
      }

      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }

  if (failures.length) {
    console.error(`\nSmoke test FAILED (${failures.length} issue(s)):\n`);
    for (const f of failures) console.error(`- ${f}\n`);
    process.exit(1);
  }

  console.log(`Smoke test passed: ${pages.length} page(s) checked (${pages.join(', ')}), no broken images, dead internal links, duplicate ids, or console errors.`);
}

main();
