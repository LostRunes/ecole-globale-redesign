// Static build: renders every page to dist/ with inlined CSS/JS, plus robots.txt and sitemap.xml.
// Usage: node scripts/build.mjs   (env: SITE_URL, BASE_PATH)
import { mkdirSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, abs } from '../src/site.mjs';
import { render } from '../src/layout.mjs';
import { PAGES, NOT_FOUND } from '../src/pages.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
// Empty dist/ rather than deleting it, so a running preview server keeps working.
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) rmSync(join(out, f), { recursive: true, force: true });

const minify = (html) =>
  html
    .replace(/<style>([\s\S]*?)<\/style>/, (_, css) => `<style>${css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([{};,>])\s*/g, '$1').replace(/;}/g, '}')}</style>`)
    .replace(/<script>([\s\S]*?)<\/script>/, (_, js) => `<script>${js.replace(/^\s*\/\/.*$/gm, '').replace(/\n\s*/g, '\n')}</script>`)
    .replace(/>\s*\n\s*</g, '><')
    .replace(/\n{2,}/g, '\n');

const write = (file, content) => {
  const f = join(out, file);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, content);
};

let total = 0;
for (const page of PAGES) {
  const html = minify(render(page));
  write(page.path ? `${page.path}/index.html` : 'index.html', html);
  total += html.length;
  console.log(`${(html.length / 1024).toFixed(1).padStart(6)} KB  /${page.path}`);
}
write('404.html', minify(render(NOT_FOUND)));
write('.nojekyll', '');

const today = new Date().toISOString().slice(0, 10);
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`,
);
// robots.txt only counts at the domain root; it is written for the production deploy.
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('sitemap.xml').replace(/\/$/, '')}\n`);
console.log(`built ${PAGES.length} pages + 404 for ${SITE.url} (base ${SITE.base}), ${(total / 1024).toFixed(0)} KB HTML total`);
