// Run Lighthouse (mobile + desktop) on one or more URLs and print a score table.
// Usage: node scripts/lighthouse.mjs <label>=<url> [<label>=<url> ...]
// Full JSON reports are written to .lighthouse/<label>-<formfactor>.json
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const targets = process.argv.slice(2).map((a) => a.split(/=(.+)/));
if (!targets.length) {
  console.error('usage: node scripts/lighthouse.mjs original=https://www.ecoleglobale.com/ rebuild=http://localhost:8080/');
  process.exit(1);
}
mkdirSync('.lighthouse', { recursive: true });

const rows = [];
for (const [label, url] of targets) {
  for (const ff of ['mobile', 'desktop']) {
    const out = `.lighthouse/${label}-${ff}.json`;
    const args = [
      'lighthouse', url, '--quiet', '--output=json', `--output-path=${out}`,
      '--chrome-flags=--headless=new --no-first-run',
      '--only-categories=performance,accessibility,best-practices,seo',
      ...(ff === 'desktop' ? ['--preset=desktop'] : []),
    ];
    try {
      execFileSync('npx', args, { stdio: 'ignore', shell: true, timeout: 240000 });
    } catch {
      // Lighthouse exits non-zero when Chrome cannot clean up its temp folder on Windows; the report is still written.
    }
    const r = JSON.parse(readFileSync(out, 'utf8'));
    const s = (k) => Math.round(r.categories[k].score * 100);
    const a = (k) => r.audits[k]?.displayValue ?? '';
    rows.push({
      label, ff,
      perf: s('performance'), a11y: s('accessibility'), bp: s('best-practices'), seo: s('seo'),
      fcp: a('first-contentful-paint'), lcp: a('largest-contentful-paint'), tbt: a('total-blocking-time'),
      cls: a('cumulative-layout-shift'), si: a('speed-index'),
      weight: Math.round((r.audits['total-byte-weight']?.numericValue ?? 0) / 1024),
      requests: r.audits['network-requests']?.details?.items?.length ?? 0,
    });
    const last = rows[rows.length - 1];
    console.log(`${label.padEnd(10)} ${ff.padEnd(8)} perf ${last.perf} | a11y ${last.a11y} | bp ${last.bp} | seo ${last.seo} | LCP ${last.lcp} | TBT ${last.tbt} | CLS ${last.cls} | ${last.weight} KB / ${last.requests} req`);
  }
}

const md = [
  '| Page | Device | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS | Speed Index | Page weight | Requests |',
  '|---|---|---|---|---|---|---|---|---|---|---|---|---|',
  ...rows.map((r) => `| ${r.label} | ${r.ff} | ${r.perf} | ${r.a11y} | ${r.bp} | ${r.seo} | ${r.fcp} | ${r.lcp} | ${r.tbt} | ${r.cls} | ${r.si} | ${r.weight} KB | ${r.requests} |`),
].join('\n');
writeFileSync('.lighthouse/summary.md', md + '\n');
console.log('\n' + md);
