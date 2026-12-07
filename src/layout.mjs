// Page shell: <head> (SEO + social + structured data), header, footer.
import { readFileSync } from 'node:fs';
import { SITE, href, abs, esc, img, cld, srcset, icon, mediaInfo } from './site.mjs';

const css = readFileSync(new URL('./styles.css', import.meta.url), 'utf8');
const js = readFileSync(new URL('./app.js', import.meta.url), 'utf8');

export const NAV = [
  { label: 'About', items: [['About the School', 'about-us/about-school'], ['Vision & Mission', 'about-us/vision-mission']] },
  { label: 'Admissions', items: [['Admission Procedure', 'admission/admission-procedure'], ['Fee Structure 2027-28', 'admission/fees-structure']] },
  { label: 'Academics', items: [['CBSE Programme', 'academic/about-cbse-programme'], ['Cambridge International (IGCSE, A Level)', 'academic/about-cie-programme']] },
  {
    label: 'Student Life',
    items: [
      ['Sports & Athletics', 'student-life/athletic-excellence'],
      ['Activities & Clubs', 'activities-clubs'],
      ['Safety & Well-Being', 'student-life/safety-well-being'],
      ['Pastoral Care & Boarding', 'pastoral-care/overview'],
    ],
  },
];

const ORG_ID = `${SITE.url}/#school`;

export function orgSchema() {
  const a = SITE.address;
  return {
    '@type': ['School', 'EducationalOrganization'],
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: 'Ecole Globale',
    url: abs(''),
    logo: cld('logo-1', 250),
    image: cld('ecole-globale-international-girls-school', 1200, '16:9'),
    description:
      "An all-girls residential (boarding) school in Dehradun, Uttarakhand, offering CBSE and Cambridge International curricula from Grade IV to XII.",
    telephone: SITE.tel,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    areaServed: 'India',
    sameAs: [SITE.officialUrl, ...Object.values(SITE.social)],
  };
}

function breadcrumbSchema(page) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: abs('') },
      ...(page.section ? [{ '@type': 'ListItem', position: 2, name: page.section[0], item: abs(page.section[1]) }] : []),
      { '@type': 'ListItem', position: page.section ? 3 : 2, name: page.crumb ?? page.h1, item: abs(page.path) },
    ],
  };
}

function faqSchema(faq) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') },
    })),
  };
}

function head(page) {
  const canonical = abs(page.path);
  const ogImg = page.ogImage ?? 'ecole-globale-international-girls-school';
  const graph = [
    orgSchema(),
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: abs(''),
      name: SITE.name,
      publisher: { '@id': ORG_ID },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: { '@id': ORG_ID },
      primaryImageOfPage: cld(ogImg, 1200, '1.91:1'),
      inLanguage: 'en-IN',
    },
  ];
  if (page.path && !page.noindex) graph.push(breadcrumbSchema(page));
  if (page.faq) graph.push(faqSchema(page.faq));

  const fav = mediaInfo('favicon');
  const preload = page.hero
    ? `<link rel="preload" as="image" media="(max-width: 700px)" imagesrcset="${srcset(page.hero.name, 728, page.hero.mobileAr ?? '4:5', 'auto:eco')}" imagesizes="100vw" fetchpriority="high">
<link rel="preload" as="image" media="(min-width: 701px)" imagesrcset="${srcset(page.hero.name, 1440, page.hero.ar ?? '16:9', 'auto:eco')}" imagesizes="100vw" fetchpriority="high">`
    : '';

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">
<meta name="robots" content="index, follow, max-image-preview:large">`}
<meta name="theme-color" content="#7b1830">
<link rel="preconnect" href="https://res.cloudinary.com" crossorigin>
${preload}
<link rel="icon" type="image/png" sizes="32x32" href="https://res.cloudinary.com/${SITE.cloud}/image/upload/f_png,w_32/v${fav.v}/${fav.id}">
<link rel="apple-touch-icon" href="https://res.cloudinary.com/${SITE.cloud}/image/upload/f_png,w_180/v${fav.v}/${fav.id}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${cld(ogImg, 1200, '1.91:1').replace('f_auto', 'f_jpg')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="628">
<meta property="og:image:alt" content="${esc(page.ogAlt ?? 'Ecole Globale International Girls\' School campus in Dehradun')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@ecoleglobale">
<style>${css}</style>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>`;
}

function header(page) {
  const navItems = NAV.map((g, i) => {
    const active = g.items.some(([, p]) => p === page.path);
    return `<li class="has-sub${active ? ' is-active' : ''}">
<button type="button" class="nav-top" aria-expanded="false" aria-controls="sub-${i}">${g.label}</button>
<ul class="sub" id="sub-${i}">${g.items
      .map(([t, p]) => `<li><a href="${href(p)}"${p === page.path ? ' aria-current="page"' : ''}>${esc(t)}</a></li>`)
      .join('')}</ul></li>`;
  }).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<div class="demo-bar" role="note">Redesign concept for review, not the official website. Official site: <a href="${SITE.officialUrl}" rel="noopener">ecoleglobale.com</a></div>
<header class="site-header">
<div class="wrap header-in">
<a class="brand" href="${href('')}" aria-label="${esc(SITE.name)}, home">${img('logo-1', {
    alt: '',
    w: 143,
    sizes: '143px',
    eager: true,
  }).replace(' fetchpriority="high"', '')}</a>
<button type="button" class="menu-btn" aria-expanded="false" aria-controls="site-nav"><span class="bars" aria-hidden="true"></span><span class="menu-label">Menu</span></button>
<nav id="site-nav" class="site-nav" aria-label="Main">
<ul class="nav-list">${navItems}<li><a class="nav-link" href="#contact">Contact</a></li></ul>
<div class="nav-cta">
<a class="btn btn-ghost" href="tel:${SITE.tel}">${icon.phone}<span>${SITE.phoneDisplay}</span></a>
<a class="btn btn-primary" href="#enquire">Enquire for ${SITE.admissionsYear}</a>
</div>
</nav>
</div>
</header>`;
}

export function enquiryForm(idSuffix = '') {
  const id = (s) => `${s}${idSuffix}`;
  return `<form class="enquiry" data-demo-form novalidate>
<div class="field"><label for="${id('name')}">Parent's name</label><input id="${id('name')}" name="name" autocomplete="name" required></div>
<div class="field"><label for="${id('phone')}">Phone</label><input id="${id('phone')}" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
<div class="field"><label for="${id('grade')}">Grade applying for</label><select id="${id('grade')}" name="grade" required>
<option value="">Select a grade</option>${['IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'].map((g) => `<option>Grade ${g}</option>`).join('')}
</select></div>
<div class="field"><label for="${id('board')}">Curriculum</label><select id="${id('board')}" name="board">
<option>CBSE</option><option>Cambridge (IGCSE / A Level)</option><option>Not sure yet</option></select></div>
<button class="btn btn-primary btn-block" type="submit">Request a call back</button>
<p class="form-note" role="status" aria-live="polite">Demo form: nothing is sent. To enquire today call <a href="tel:${SITE.tel}">${SITE.phoneDisplay}</a>.</p>
</form>`;
}

function footer() {
  const a = SITE.address;
  return `<footer class="site-footer" id="contact">
<div class="wrap footer-grid">
<div class="footer-about">
<p class="footer-name">${esc(SITE.name)}</p>
<p>An all-girls boarding school in Dehradun's Doon Valley, offering CBSE and Cambridge International curricula from Grade IV to XII.</p>
<ul class="social">${Object.entries(SITE.social)
    .map(([n, u]) => `<li><a href="${u}" rel="noopener">${n}</a></li>`)
    .join('')}</ul>
</div>
<div>
<h2 class="footer-h">Visit and contact</h2>
<address>
<p>${icon.pin}<span>${a.street},<br>${a.locality}, ${a.region} ${a.postalCode}, India</span></p>
<p>${icon.phone}<a href="tel:${SITE.tel}">${SITE.phoneDisplay}</a></p>
<p>${icon.mail}<a href="mailto:${SITE.email}">${SITE.email}</a></p>
<p>${icon.whatsapp}<a href="${SITE.whatsapp}" rel="noopener">WhatsApp the admissions office</a></p>
</address>
<a class="text-link" href="${SITE.mapUrl}" rel="noopener">Get directions on Google Maps ${icon.arrow}</a>
</div>
<div>
<h2 class="footer-h">Explore</h2>
<ul class="footer-links">${NAV.flatMap((g) => g.items)
    .map(([t, p]) => `<li><a href="${href(p)}">${esc(t)}</a></li>`)
    .join('')}</ul>
</div>
</div>
<div class="wrap footer-base"><p>&copy; ${SITE.name}, Dehradun. Redesign concept: content and photographs belong to the school.</p></div>
</footer>
<div class="mobile-cta" aria-label="Quick contact">
<a href="tel:${SITE.tel}">${icon.phone}<span>Call</span></a>
<a href="${SITE.whatsapp}" rel="noopener">${icon.whatsapp}<span>WhatsApp</span></a>
<a href="#enquire" class="is-primary"><span>Enquire</span></a>
</div>`;
}

export function render(page) {
  return `${head(page)}
<body>
${header(page)}
<main id="main">
${page.body}
</main>
${footer()}
<script>${js}</script>
</body>
</html>`;
}
