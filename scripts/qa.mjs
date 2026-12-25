// End-to-end QA on the built site.
// Usage: serve the static build on :4321 (see README), then `npm run test:e2e`.
// Env: QA_BASE (default http://localhost:4321), CHROME_PATH (optional), QA_WIDTHS, QA_SHOTS=1 to save screenshots.
import { chromium, firefox, webkit } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const BASE = process.env.QA_BASE || 'http://localhost:4321';
const WIDTHS = (process.env.QA_WIDTHS || '320,375,390,430,768,820,1024,1180,1440,1920').split(',').map(Number);
const SHOTS = process.env.QA_SHOTS === '1';
if (SHOTS) mkdirSync('qa/screenshots', { recursive: true });

const sitemap = await (await fetch(BASE + '/sitemap.xml')).text();
const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
const engine = process.env.QA_BROWSER || 'chromium';
const browser = engine === 'firefox' ? await firefox.launch() : engine === 'webkit' ? await webkit.launch() : await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
console.log(`QA engine: ${engine}`);
const results = [];
const linkSet = new Set();
let failures = 0;

for (const width of WIDTHS) {
  const ctx = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 900 } });
  for (const path of paths) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    page.on('requestfailed', (r) => errors.push('requestfailed: ' + r.url()));
    page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(BASE)) errors.push(`http ${r.status()}: ${r.url()}`); });
    try {
    await page.goto(BASE + path, { waitUntil: 'networkidle', timeout: 30000 });
    await page.evaluate(async () => {
      const h = document.body.scrollHeight;
      for (let y = 0; y < h; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); }
      window.scrollTo(0, document.body.scrollHeight); await new Promise((r) => setTimeout(r, 1500));
    });
    const info = await page.evaluate(() => {
      const overflow = document.documentElement.scrollWidth - window.innerWidth;
      const hidden = [...document.querySelectorAll('[data-reveal], [data-reveal-img], .split-line > span')]
        .filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.5 && el.getBoundingClientRect().height > 0)
        .map((el) => el.tagName + '.' + (el.className || '').toString().slice(0, 30));
      const brokenImgs = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.loading !== 'lazy').map((i) => i.currentSrc || i.src);
      const h1 = document.querySelectorAll('h1').length;
      const links = [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'));
      const alt = [...document.images].filter((i) => !i.hasAttribute('alt')).length;
      const switcher = document.querySelector('a.lang-switch')?.getAttribute('href') || null;
      return { overflow, hidden, brokenImgs, h1, links, alt, switcher, lang: document.documentElement.lang, title: document.title };
    });
    info.links.forEach((l) => linkSet.add(l));
    if (SHOTS && (width === 390 || width === 1440)) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `qa/screenshots/${path.replace(/\//g, '_')}${width}.png`, fullPage: true });
    }
    const problems = [];
    if (info.overflow > 0) problems.push(`overflow ${info.overflow}px`);
    if (info.hidden.length) problems.push(`hidden: ${info.hidden.slice(0, 4).join(', ')} (${info.hidden.length})`);
    if (info.brokenImgs.length) problems.push(`broken img: ${info.brokenImgs.join(', ')}`);
    if (info.h1 !== 1) problems.push(`h1 count ${info.h1}`);
    if (info.alt) problems.push(`${info.alt} img without alt`);
    if (!info.switcher || !paths.includes(info.switcher) || info.switcher === path) problems.push(`lang switch -> ${info.switcher}`);
    if (errors.length) problems.push(...errors);
    if (problems.length) failures++;
    results.push({ path, width, problems });
    if (problems.length) console.log(`FAIL ${width} ${path}\n  - ${problems.join('\n  - ')}`);
    } catch (e) {
      failures++; results.push({ path, width, problems: ['exception: ' + e.message.split('\n')[0]] });
      console.log(`FAIL ${width} ${path} exception: ${e.message.split('\n')[0]}`);
    }
    await page.close().catch(() => {});
  }
  // mobile menu check
  if (width < 1200) {
    for (const [url, id] of [['/fr/', 'mobile-menu'], ['/ces/', 'ces-menu']]) {
      const page = await ctx.newPage();
      await page.goto(BASE + url);
      await page.click(`[aria-controls="${id}"]`);
      await page.waitForTimeout(500);
      const open = await page.evaluate((i) => document.getElementById(i)?.checkVisibility?.() ?? false, id);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(400);
      const closed = await page.evaluate((i) => !(document.getElementById(i)?.checkVisibility?.() ?? false), id);
      if (!open || !closed) { failures++; console.log(`FAIL ${width} ${url} menu open=${open} closed=${closed}`); }
      await page.close();
    }
  }
  await ctx.close();
}

// internal links
const internal = [...linkSet].filter((l) => l.startsWith('/') && !l.startsWith('//')).map((l) => l.split('#')[0].split('?')[0]);
for (const l of new Set(internal)) {
  // /ces/demo/ is a Vercel rewrite to the Heat Check deployment: checked on the live preview, not on the static server
  if (!l || l.startsWith('/api/') || l.startsWith('/ces/demo')) continue;
  const r = await fetch(BASE + l);
  if (r.status >= 400) { failures++; console.log(`FAIL broken link ${l} -> ${r.status}`); }
}

// contact API (not configured locally → expect 503 or 404 on static server)
const summary = { base: BASE, pages: paths.length, widths: WIDTHS, checks: results.length, failures, date: new Date().toISOString() };
writeFileSync('qa/qa-results.json', JSON.stringify({ summary, results }, null, 2));
console.log(JSON.stringify(summary));
await browser.close();
process.exit(failures ? 1 : 0);
