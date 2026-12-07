// Site-wide settings and small HTML helpers shared by every page.
import { readFileSync } from 'node:fs';

const media = JSON.parse(readFileSync(new URL('./data/media.json', import.meta.url), 'utf8'));

// SITE_URL decides canonical URLs, og:url and the sitemap. Production would set
// SITE_URL=https://www.ecoleglobale.com and BASE_PATH=/ ; the demo deploy uses GitHub Pages.
// `--local` builds for http://localhost:8080/ (npm run build:local).
// On Vercel the site is served from the domain root; canonicals use the production domain.
const local = process.argv.includes('--local');
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const defaults = local
  ? { base: '/', url: 'http://localhost:8080' }
  : vercelHost
    ? { base: '/', url: `https://${vercelHost}` }
    : { base: '/ecole-globale-redesign/', url: 'https://lostrunes.github.io/ecole-globale-redesign' };
const base = process.env.BASE_PATH ?? defaults.base;
const url = (process.env.SITE_URL ?? defaults.url).replace(/\/$/, '');

export const SITE = {
  name: "Ecole Globale International Girls' School",
  short: 'Ecole Globale',
  url,
  base,
  cloud: 'b73geo3g',
  officialUrl: 'https://www.ecoleglobale.com/',
  admissionsYear: '2027-28',
  phoneDisplay: '+91 95572 91888',
  tel: '+919557291888',
  whatsapp: 'https://wa.me/919557291888',
  email: 'ecoleglobale@gmail.com',
  address: {
    street: 'Village Horawalla, Chakrata Road, Near Sahaspur',
    locality: 'Dehradun',
    region: 'Uttarakhand',
    postalCode: '248197',
    country: 'IN',
  },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ecole+Globale+International+Girls+School+Dehradun',
  social: {
    Facebook: 'https://www.facebook.com/ecoleglobaleinternationalgirlsschool',
    Instagram: 'https://www.instagram.com/ecole_girls_school',
    X: 'https://x.com/ecoleglobale',
  },
};

/** Internal link: "admission/fees-structure" -> "/ecole-globale-redesign/admission/fees-structure/" */
export const href = (path = '') => {
  if (!path) return base;
  const [p, hash] = path.split('#');
  const clean = p.replace(/^\/|\/$/g, '');
  return (clean ? `${base}${clean}/` : base) + (hash ? `#${hash}` : '');
};
export const abs = (path = '') => `${url}${href(path).slice(base.length - 1)}`;

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ratio = (ar) => {
  if (!ar) return null;
  const [a, b] = String(ar).split(':').map(Number);
  return a / b;
};

/** Cloudinary delivery URL: auto format (AVIF/WebP), auto quality, resized on the CDN. */
export function cld(name, w, ar, q = 'auto') {
  const m = media[name];
  if (!m) throw new Error(`Unknown media: ${name}`);
  const crop = ar ? `c_fill,g_auto,ar_${ar},` : 'c_limit,';
  return `https://res.cloudinary.com/${SITE.cloud}/${m.type}/upload/f_auto,q_${q},${crop}w_${Math.round(w)}/v${m.v}/${m.id}`;
}

export const mediaInfo = (name) => media[name];

function widthsFor(name, w, ar) {
  const m = media[name];
  // Never ask the CDN to upscale past the original (c_fill would, c_limit would not).
  const maxW = ar ? Math.min(m.w, Math.floor(m.h * ratio(ar))) : m.w;
  const set = [0.5, 0.75, 1, 1.25, 1.5, 2].map((k) => Math.min(Math.round(w * k), maxW));
  return [...new Set(set)].filter((x) => x >= 80);
}

export function srcset(name, w, ar, q) {
  return widthsFor(name, w, ar).map((x) => `${cld(name, x, ar, q)} ${x}w`).join(', ');
}

/**
 * Responsive, CLS-safe image.
 * w: largest CSS width it is shown at; ar: optional crop ratio "4:3"; eager: above the fold.
 */
export function img(name, { alt, w = 600, ar, sizes, eager = false, cls = '' }) {
  if (alt === undefined) throw new Error(`alt text required for ${name}`);
  const m = media[name];
  const r = ratio(ar) ?? m.w / m.h;
  const ws = widthsFor(name, w, ar);
  const dw = ws.includes(Math.round(w)) ? Math.round(w) : ws[ws.length - 1];
  const attrs = [
    `src="${cld(name, dw, ar)}"`,
    `srcset="${srcset(name, w, ar)}"`,
    `sizes="${sizes ?? `(max-width: ${Math.round(w)}px) 100vw, ${Math.round(w)}px`}"`,
    `width="${dw}" height="${Math.round(dw / r)}"`,
    `alt="${esc(alt)}"`,
    eager ? 'fetchpriority="high"' : 'loading="lazy"',
    'decoding="async"',
    cls && `class="${cls}"`,
  ];
  return `<img ${attrs.filter(Boolean).join(' ')}>`;
}

export const icon = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7a11.4 11.4 0 0 1-4.4-3.9 5 5 0 0 1-1-2.7 2.9 2.9 0 0 1 .9-2.2 1 1 0 0 1 .7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.1.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6a8 8 0 0 0 1.5 1.8 7.3 7.3 0 0 0 2.1 1.3c.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3a2.4 2.4 0 0 1-.1 1.3z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path fill="currentColor" d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.4L4.2 7H4v.6l8 5.6 8-5.6V7h-.2z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16"><path fill="currentColor" d="M13.2 5.3 19.9 12l-6.7 6.7-1.4-1.4 4.3-4.3H4v-2h12.1l-4.3-4.3z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true" width="34" height="34"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>',
};
