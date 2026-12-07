# Ecole Globale: page speed and SEO, before and after

**Live rebuild:** https://lostrunes.github.io/ecole-globale-redesign/
**Original site:** https://www.ecoleglobale.com/
**Full audit of the original (PDF):** [report/Ecole-Globale-Website-Audit.pdf](report/Ecole-Globale-Website-Audit.pdf)

Both sites were tested with Lighthouse 12.8 on the same machine on 7 December 2026: home page, mobile (simulated slow 4G, 4x CPU slowdown) and desktop presets.

## Home page scores

| | Original mobile | **Rebuild mobile** | Original desktop | **Rebuild desktop** |
|---|---|---|---|---|
| Performance | 39 | **95** | 82 | **100** |
| Accessibility | 87 | **100** | 87 | **100** |
| Best practices | 75 | **100** | 78 | **100** |
| SEO | 75 | **100** | 75 | **100** |
| First Contentful Paint | 2.9 s | **1.6 s** | 1.2 s | **0.4 s** |
| Largest Contentful Paint | 5.1 s | **2.4 s** | 1.4 s | **0.7 s** |
| Total Blocking Time | 2,410 ms | **150 ms** | 120 ms | **0 ms** |
| Speed Index | 15.0 s | **3.1 s** | 7.7 s | **0.7 s** |
| Cumulative Layout Shift | 0.015 | **0** | 0.001 | **0** |
| Page weight | 20.0 MB | **156 KB** | 20.0 MB | **289 KB** |
| Requests | 161 | **5** | 255 | **11** |

Inner pages of the rebuild score the same or higher. For example, Fee Structure scores 99 on mobile and 100 on desktop, and the Cambridge curriculum page scores 97 and 100. Both score 100 for accessibility, best practices and SEO.

## What was fixed (mapped to the audit)

| Audit finding | Fix in the rebuild |
|---|---|
| Malformed canonical tags (missing `https://www.`) | Absolute canonical URL on every page, generated from one `SITE_URL` setting |
| Sitemap and robots.txt URLs without protocol | `sitemap.xml` with absolute URLs and real `lastmod`; `robots.txt` with an absolute `Sitemap:` line |
| `og:image` / `twitter:image` pointing to `localhost:3000` | Absolute 1200x628 JPG from Cloudinary, plus `og:url`, `og:image:alt` and a Twitter card |
| Full-size PNG/JPG originals (12.8 MB of images) | Every image goes through Cloudinary `f_auto,q_auto,w_…` with `srcset`/`sizes`; the browser gets AVIF/WebP/JPEG XL at display size |
| 48 images preloaded | Only the hero is preloaded, with `fetchpriority="high"` and separate mobile and desktop crops |
| No lazy loading, no width/height | All images below the fold use `loading="lazy"`; every image has `width`/`height`, giving zero layout shift |
| 38.5 MB autoplaying hero video | Click-to-play campus film: a poster image only, and the video (`q_auto,vc_auto`) downloads only when played |
| HTML never cached, slow server rendering | Static HTML served from a CDN; CSS and JS are inlined (about 17 KB gzipped for the home page, 0 render-blocking requests) |
| 0.83 MB of third-party tracking | No third-party scripts. If analytics is needed, load one tag after page load |
| 363 KB of inline framework data in HTML | None; the site needs about 2 KB of plain JavaScript in total |
| No H1, headings used for styling | One keyword-focused H1 per page ("girls' boarding school in Dehradun"), proper H2/H3 outline |
| Thin, duplicated titles and descriptions | Unique, keyword-led title and a 140 to 160 character description on every page |
| Admission year inconsistent (2027-28 vs 2026-27) | One `admissionsYear` value used everywhere (2027-28) |
| No structured data | `School` + `EducationalOrganization` (address, phone, email, `sameAs`), `WebSite`, `WebPage`, `BreadcrumbList` and `FAQPage` JSON-LD |
| Empty alt text, icon links without names | Descriptive alt text on every content image; every control has an accessible name; skip link; visible focus states |
| Soft 404 (redirect to home) | Real 404 status with a helpful not-found page |
| Phone number in three formats, no social links | One format (`tel:+919557291888`); Facebook, Instagram and X in the footer and in `sameAs` |
| Thin home page content | Key facts strip, crawlable FAQ answering parent questions (grades, curriculum, fees, location, admission, boarding, safety, sports) |

Mobile-first extras: a sticky Call / WhatsApp / Enquire bar on phones, scroll-snap testimonials with no slider script, and a fee page rebuilt as accessible tables.

## What a rebuild cannot fix on its own

- **The live CMS settings.** The canonical, sitemap and OG fixes come from one setting in the current Next.js / Payload site (`metadataBase` / `serverURL` = `https://www.ecoleglobale.com`). The rebuild shows the correct output.
- **Google-side actions.** Resubmitting the sitemap in Search Console, keeping the Google Business Profile name, address and phone identical to the footer, and watching real-user Core Web Vitals (CrUX) after launch.
- **Analytics and ads.** Tracking was left out on purpose. The school needs to decide which tags it needs, then load them after the page is interactive.
- **The enquiry form.** It is a front-end demo that sends nothing. In production it would post to the school's CRM or CMS.
- **Scope.** The rebuild covers the home page and ten key pages (about, vision, admissions, fees, CBSE, Cambridge, sports, clubs, safety, pastoral care). It keeps the original URL structure, so the remaining pages can follow the same template without redirects.
- **Lab vs field data.** These are lab numbers from one machine; Google PageSpeed Insights may differ by a few points between runs.

## How to reproduce

```bash
npm install                      # only needed for Lighthouse
npm run build:local && npm run preview
node scripts/lighthouse.mjs original=https://www.ecoleglobale.com/ rebuild=https://lostrunes.github.io/ecole-globale-redesign/
```
