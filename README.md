# Ecole Globale website: speed and SEO rebuild

A fast, SEO-optimised rebuild of the [Ecole Globale International Girls' School](https://www.ecoleglobale.com/) website, made as a redesign concept for a web development internship assignment. It is not the official website, and all content and photographs belong to the school.

**Live:** https://lostrunes.github.io/ecole-globale-redesign/
**Results:** [REPORT.md](REPORT.md). The home page went from Lighthouse mobile 39 / 87 / 75 / 75 to **95 / 100 / 100 / 100**, and from 20 MB to 156 KB.
**Audit of the original site:** [report/Ecole-Globale-Website-Audit.pdf](report/Ecole-Globale-Website-Audit.pdf)

## How it works

- **Static HTML, no framework.** `scripts/build.mjs` renders the pages in `src/pages.mjs` through the layout in `src/layout.mjs` into `dist/`. CSS and the 2 KB of JavaScript are inlined, so there are no render-blocking requests.
- **Images on Cloudinary.** `scripts/upload_to_cloudinary.py` copies the school's media into our Cloudinary account and writes `src/data/media.json`. The `img()` helper in `src/site.mjs` builds `srcset`s with `f_auto,q_auto,w_…`, so each browser gets a modern format at the size it displays.
- **SEO.** Each page has a unique title and description, an absolute canonical URL, Open Graph and Twitter tags, and School / WebSite / WebPage / BreadcrumbList / FAQPage JSON-LD. The build also writes `sitemap.xml`, `robots.txt` and a real `404.html`.
- **Same URLs as the live site,** e.g. `/admission/fees-structure`, so it can replace the original without redirects.

## Commands

```bash
npm run build          # build for GitHub Pages (base /ecole-globale-redesign/)
npm run build:local    # build for http://localhost:8080/
npm run preview        # serve dist/ with gzip and real 404s
npm run lighthouse -- rebuild=http://localhost:8080/   # needs `npm install` once
```

For production on the school's domain:

```bash
SITE_URL=https://www.ecoleglobale.com BASE_PATH=/ node scripts/build.mjs
```

To re-upload media, put `CLOUDINARY_URL=cloudinary://KEY:SECRET@CLOUD` in `.env` (git-ignored) and run `python scripts/upload_to_cloudinary.py`.

Every push to `main` deploys to GitHub Pages through `.github/workflows/pages.yml`.
