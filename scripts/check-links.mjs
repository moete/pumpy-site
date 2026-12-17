// Checks every internal link and asset in the built site (dist/) points at a file that exists.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const pages = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (name.endsWith('.html')) pages.push(path);
  }
};
walk(dist);

// With build.format "file", /support is served from support.html and /fr from fr.html.
const exists = (url) => {
  const path = decodeURIComponent(url.split(/[?#]/)[0]);
  if (path === '/') return existsSync(join(dist, 'index.html'));
  const file = join(dist, path);
  return existsSync(file) || existsSync(`${file}.html`) || existsSync(join(file, 'index.html'));
};

const broken = [];
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, attr, url] of html.matchAll(/\s(href|src|srcset)="([^"]+)"/g)) {
    const urls = attr === 'srcset' ? url.split(',').map((part) => part.trim().split(/\s+/)[0]) : [url];
    for (const u of urls) {
      if (!u.startsWith('/') || u.startsWith('//')) continue;
      if (!exists(u)) broken.push(`${page}: ${u}`);
    }
  }
}

if (broken.length) {
  console.error(`Broken links:\n${broken.join('\n')}`);
  process.exit(1);
}
console.log(`Links OK in ${pages.length} pages.`);
