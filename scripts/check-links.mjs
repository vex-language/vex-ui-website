#!/usr/bin/env node
// Checks the links in the built site in out/. Internal links must reach a
// page, file or redirect, and their #anchor must exist on the target page.
// External links are listed, not fetched. Run `npx next build` first.

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const out = join(root, 'out');
if (!existsSync(out)) {
  console.error('No out/ folder. Run `npx next build` first.');
  process.exit(2);
}

const redirects = new Set(
  (JSON.parse(readFileSync(join(root, 'firebase.json'), 'utf8')).hosting.redirects ?? []).map((r) => r.source),
);

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === '_next' ? [] : htmlFiles(path);
    return name.endsWith('.html') ? [path] : [];
  });
}

function routeOf(file) {
  const path = '/' + relative(out, file).replace(/\.html$/, '');
  if (path === '/index') return '/';
  return path.replace(/\/index$/, '');
}

function decode(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

const pages = new Map();
for (const file of htmlFiles(out)) {
  const html = readFileSync(file, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((m) => decode(m[1])));
  const links = [...html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)].map((m) => decode(m[1]));
  pages.set(routeOf(file), { file, ids, links });
}

function resolveTarget(path) {
  if (pages.has(path)) return pages.get(path);
  const trimmed = path.replace(/\/$/, '') || '/';
  if (pages.has(trimmed)) return pages.get(trimmed);
  return null;
}

const failures = new Set();
const external = new Map();
for (const [route, page] of pages) {
  if (route === '/404' || route === '/_not-found') continue;
  for (const href of page.links) {
    if (/^(mailto:|tel:|javascript:)/.test(href)) continue;
    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(href) || href.startsWith('//')) {
      if (!external.has(href)) external.set(href, route);
      continue;
    }
    const url = new URL(href, `https://site${route === '/' ? '/' : route}`);
    const path = decodeURIComponent(url.pathname);
    const anchor = decodeURIComponent(url.hash.slice(1));
    if (redirects.has(path)) continue;
    const target = resolveTarget(path);
    if (!target) {
      if (existsSync(join(out, path)) && statSync(join(out, path)).isFile()) continue;
      failures.add(`${route}: ${href} (no such page)`);
      continue;
    }
    if (anchor && !target.ids.has(anchor)) failures.add(`${route}: ${href} (no #${anchor} on the page)`);
  }
}

if (!process.argv.includes('--quiet')) {
  for (const [href, route] of [...external].sort()) console.log(`external ${href} (first on ${route})`);
}
for (const failure of failures) console.log(failure);
console.log(`${pages.size} pages checked, ${external.size} external links listed, ${failures.size} broken`);
process.exit(failures.size ? 1 : 0);
