// Navigation and anchor regression tests on the built site.
// Usage: serve the static build on :4321 (see README), then `npm run test:nav`.
// Env: QA_BASE (default http://localhost:4321), CHROME_PATH (optional), QA_BROWSER (chromium | firefox | webkit).
// Redirects of old URLs and Heat Check links are checked only when QA_BASE is a deployed (https) site.
//
// What it checks, for real, in a browser:
//  1. No page scrolls by itself on load; no duplicate HTML ids; language switchers point to the hreflang equivalent page.
//  2. Every internal link on every page resolves (no 4xx), and every #anchor exists.
//  3. Every #anchor, loaded directly, lands with its section heading fully visible just under the sticky header,
//     and the heading matches the link label.
//  4. Clicking each header, dropdown, footer and CTA link (desktop), and each mobile and tablet menu link,
//     reaches the advertised page.
//  5. In-page anchor clicks, and browser back / forward between anchors and pages.
import { chromium, firefox, webkit } from 'playwright';
import { readFileSync } from 'node:fs';

const BASE = (process.env.QA_BASE || 'http://localhost:4321').replace(/\/$/, '');
const LIVE = BASE.startsWith('https://');
const engine = process.env.QA_BROWSER || 'chromium';
const browser = engine === 'firefox' ? await firefox.launch() : engine === 'webkit' ? await webkit.launch() : await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const sitemap = await (await fetch(BASE + '/sitemap.xml')).text();
const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);

const fails = [];
let checks = 0;
const ok = (cond, msg) => { checks++; if (!cond) { fails.push(msg); console.log('FAIL', msg); } };
const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[®’'`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const SETTLE = 1800;

/** Measures where the target of location.hash landed. */
async function landing(page) {
  return page.evaluate(() => {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!el) return { missing: true };
    const hdr = document.querySelector('[data-header]');
    const r = hdr?.getBoundingClientRect();
    const headerBottom = r && !hdr.classList.contains('is-hidden') ? Math.max(0, r.bottom) : 0;
    const h = el.matches('h1,h2,h3,h4') ? el : el.querySelector('h1,h2,h3') || el;
    const hr = h.getBoundingClientRect();
    const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
    return { headTop: Math.round(hr.top), headBottom: Math.round(hr.bottom), headerBottom: Math.round(headerBottom), vh: window.innerHeight, atBottom, text: h.textContent.replace(/\s+/g, ' ').trim(), focusable: document.activeElement === el };
  });
}
function checkLanding(L, where) {
  if (L.missing) return ok(false, `${where}: anchor target missing`);
  ok(L.headTop >= L.headerBottom, `${where}: heading hidden under header (top ${L.headTop}, header ${L.headerBottom})`);
  ok(L.headBottom <= L.vh, `${where}: heading below the fold (${L.headTop}–${L.headBottom}, viewport ${L.vh})`);
  ok(L.atBottom || L.headTop <= 200, `${where}: heading lands too low (${L.headTop}px from top)`);
}
// CTAs that open a form section are worded as an action; the form heading is worded differently on purpose.
const FORM_SECTIONS = { assessment: /assess|evalu|resilien/, team: /contact|team|equipe|flexib|investor|investisseur/ };
function labelMatches(label, heading, id = '') {
  const a = norm(label), b = norm(heading);
  if (!a || !b) return false;
  if (FORM_SECTIONS[id]) return FORM_SECTIONS[id].test(a);
  return a.includes(b) || b.includes(a) || a.includes(b.split(' ').slice(0, 3).join(' '));
}

// ------------------------------------------------------------------ 1–2: per-page inventory
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const links = new Map(); // href -> { label, from }
for (const path of paths) {
  const page = await ctx.newPage();
  await page.goto(BASE + path, { waitUntil: 'load' });
  await page.waitForTimeout(1200);
  const y = await page.evaluate(() => window.scrollY);
  ok(y === 0, `${path}: page scrolled by itself to y=${y} on load (no anchor in the URL)`);
  const info = await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id);
    const dup = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
    const alts = Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => [l.hreflang, new URL(l.href).pathname]));
    const switches = [...document.querySelectorAll('a.lang-switch, a.mobile-menu__lang, a[hreflang]:not(link)')].map((a) => ({ href: new URL(a.href).pathname, lang: a.getAttribute('hreflang') }));
    const as = [...document.querySelectorAll('a[href]')].map((a) => ({ href: a.getAttribute('href'), abs: a.href, label: (a.getAttribute('aria-label') || a.textContent).replace(/\s+/g, ' ').trim() }));
    return { dup, alts, switches, as, lang: document.documentElement.lang };
  });
  ok(info.dup.length === 0, `${path}: duplicate ids ${info.dup.join(', ')}`);
  for (const s of info.switches) {
    if (!s.lang || !info.alts[s.lang]) continue;
    ok(s.href === info.alts[s.lang], `${path}: language switch to ${s.lang} goes to ${s.href}, equivalent is ${info.alts[s.lang]}`);
  }
  for (const a of info.as) {
    const u = new URL(a.abs);
    if (u.origin !== new URL(BASE).origin || u.pathname.startsWith('/api/')) continue;
    ok(!/^https?:\/\/(www\.)?responsiveutility\.com/.test(a.href), `${path}: absolute link to the old domain ${a.href}`);
    const key = u.pathname + u.search + u.hash;
    if (!links.has(key)) links.set(key, { label: a.label, from: path });
  }
  await page.close();
}
console.log(`inventory: ${paths.length} pages, ${links.size} distinct internal links`);

// ------------------------------------------------------------------ 2–3: every link, loaded directly
for (const [href, { label, from }] of links) {
  const page = await ctx.newPage();
  const res = await page.goto(BASE + href, { waitUntil: 'load' }).catch(() => null);
  const status = res?.status() ?? 0;
  ok(status > 0 && status < 400, `${from} → ${href} (“${label}”): HTTP ${status}`);
  if (href.includes('#') && !href.endsWith('#') && !href.startsWith('/ces/demo') && !/#(main|top)$/.test(href)) {
    await page.waitForTimeout(SETTLE);
    const L = await landing(page);
    checkLanding(L, `${href} (direct load)`);
    if (!L.missing && !/^(main|top)$/.test(href.split('#')[1])) ok(labelMatches(label, L.text, href.split('#')[1]), `${from} → ${href}: label “${label.slice(0, 60)}” but section is “${L.text.slice(0, 60)}”`);
  }
  await page.close();
}

// ------------------------------------------------------------------ 4: real clicks in menus
async function clickAndCheck(page, loc, expectPath, where) {
  await Promise.all([page.waitForURL((u) => u.pathname + u.search === expectPath.split('#')[0] || u.href.includes(expectPath), { timeout: 15000 }).catch(() => {}), loc.click()]);
  await page.waitForLoadState('load');
  const u = new URL(page.url());
  ok(u.pathname + u.search === expectPath.split('#')[0], `${where}: click led to ${u.pathname}, expected ${expectPath}`);
  const t = await page.title();
  ok(!/404|introuvable|not found/i.test(t), `${where}: landed on an error page`);
  if (expectPath.includes('#')) { await page.waitForTimeout(SETTLE); checkLanding(await landing(page), `${where} (click)`); }
}

const START = ['/fr/', '/en/solutions/', '/ces/', '/ces/fr/health/'];
// Desktop: header (dropdown items opened through their toggle), footer, then every CTA in main.
for (const start of START) {
  const page = await ctx.newPage();
  await page.goto(BASE + start, { waitUntil: 'load' });
  const targets = await page.evaluate(() => {
    const pick = (sel, zone) => [...document.querySelectorAll(sel)].map((a, i) => ({ zone, i, sel, href: a.getAttribute('href'), label: a.textContent.replace(/\s+/g, ' ').trim() }));
    return [
      ...pick('[data-header] nav a[href]:not([data-menu] a)', 'header'),
      ...pick('[data-header] > * > a[href]:not(nav a):not([data-menu] a), [data-header] .site-header__inner > a[href]', 'header-bar'),
      ...pick('footer.site-footer a[href^="/"], .ces-footer a[href^="/"], footer a[href^="/"]', 'footer'),
      ...pick('main a.btn[href^="/"], main a.btn[href^="#"], main a[class*="cta"][href^="/"]', 'cta'),
    ];
  });
  const seen = new Set();
  for (const t of targets) {
    if (seen.has(t.zone + t.href)) continue;
    seen.add(t.zone + t.href);
    await page.goto(BASE + start, { waitUntil: 'load' });
    const loc = page.locator(t.sel).nth(t.i);
    if (!(await loc.isVisible())) {
      const toggle = loc.locator('xpath=ancestor::li[contains(@class,"has-sub")]//button[@data-subnav-toggle]');
      if (await toggle.count()) await toggle.first().click();
    }
    if (!(await loc.isVisible())) { await loc.scrollIntoViewIfNeeded().catch(() => {}); }
    if (!(await loc.isVisible())) { ok(false, `${start} ${t.zone} “${t.label}”: link not reachable`); continue; }
    const expect = new URL(t.href, BASE + start);
    const expectPath = expect.pathname + expect.search + expect.hash;
    await clickAndCheck(page, loc, expectPath.startsWith('/#') ? start + expect.hash : expectPath, `${start} ${t.zone} “${t.label.slice(0, 40)}”`);
  }
  await page.close();
}

// Mobile (390) and tablet (820): every link of the slide-out menu.
for (const width of [390, 820]) {
  const mctx = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 1180 }, hasTouch: true });
  for (const start of ['/fr/', '/en/', '/ces/', '/ces/fr/']) {
    const page = await mctx.newPage();
    await page.goto(BASE + start, { waitUntil: 'load' });
    const toggle = page.locator('[data-menu-toggle]');
    if (!(await toggle.isVisible())) { ok(false, `${start} @${width}: menu button not visible`); await page.close(); continue; }
    await toggle.click();
    const items = await page.locator('[data-menu] a[href]').evaluateAll((as) => as.map((a) => ({ href: a.getAttribute('href'), label: a.textContent.replace(/\s+/g, ' ').trim() })));
    ok(items.length >= 6, `${start} @${width}: mobile menu has only ${items.length} links`);
    for (const [i, it] of items.entries()) {
      if (!it.href.startsWith('/')) continue;
      await page.goto(BASE + start, { waitUntil: 'load' });
      await page.locator('[data-menu-toggle]').click();
      const loc = page.locator('[data-menu] a[href]').nth(i);
      await loc.scrollIntoViewIfNeeded();
      await clickAndCheck(page, loc, it.href, `${start} @${width} menu “${it.label.slice(0, 40)}”`);
      ok(await page.evaluate(() => document.documentElement.style.overflow !== 'hidden'), `${start} @${width} menu “${it.label}”: page scroll still locked after navigation`);
    }
    await page.close();
  }
  await mctx.close();
}

// ------------------------------------------------------------------ 5: in-page anchors and history
{
  const page = await ctx.newPage();
  // Same-page anchor clicks wherever they exist.
  for (const start of ['/fr/solutions/', '/en/solutions/', '/ces/', '/ces/fr/', '/ces/contact/', '/ces/fr/contact/', '/ces/city/']) {
    await page.goto(BASE + start, { waitUntil: 'load' });
    const hrefs = await page.locator('main a[href^="#"]').evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
    for (const h of hrefs) {
      await page.goto(BASE + start, { waitUntil: 'load' });
      const loc = page.locator(`main a[href="${h}"]`).first();
      await loc.scrollIntoViewIfNeeded();
      const label = (await loc.textContent()).replace(/\s+/g, ' ').trim();
      await loc.click();
      await page.waitForTimeout(SETTLE);
      ok(new URL(page.url()).hash === h, `${start} click ${h}: URL hash not updated`);
      const L = await landing(page);
      checkLanding(L, `${start} click ${h}`);
      if (!L.missing && h !== '#main') ok(labelMatches(label, L.text, h.slice(1)), `${start} click ${h}: label “${label}” but section “${L.text}”`);
      ok(L.focusable, `${start} click ${h}: focus not moved to the target`);
    }
  }
  // Back / forward between in-page anchors.
  await page.goto(BASE + '/fr/solutions/', { waitUntil: 'load' });
  for (const h of ['#reglementaire', '#ia-predictive']) { const l = page.locator(`main a[href="${h}"]`).first(); await l.scrollIntoViewIfNeeded(); await l.click(); await page.waitForTimeout(SETTLE); }
  await page.goBack(); await page.waitForTimeout(SETTLE);
  ok(new URL(page.url()).hash === '#reglementaire', `history: back did not return to #reglementaire (${page.url()})`);
  checkLanding(await landing(page), 'history back to #reglementaire');
  await page.goForward(); await page.waitForTimeout(SETTLE);
  ok(new URL(page.url()).hash === '#ia-predictive', 'history: forward did not return to #ia-predictive');
  checkLanding(await landing(page), 'history forward to #ia-predictive');
  // Across pages: home card → solutions anchor, back to home at the same place, forward again.
  await page.goto(BASE + '/fr/', { waitUntil: 'load' });
  const card = page.locator('main a[href="/fr/solutions/#flexibilite"]').first();
  await card.scrollIntoViewIfNeeded();
  const yBefore = await page.evaluate(() => window.scrollY);
  await card.click(); await page.waitForURL('**/fr/solutions/#flexibilite'); await page.waitForTimeout(SETTLE);
  checkLanding(await landing(page), 'home card → /fr/solutions/#flexibilite');
  await page.goBack(); await page.waitForURL('**/fr/'); await page.waitForTimeout(SETTLE);
  const yBack = await page.evaluate(() => window.scrollY);
  ok(Math.abs(yBack - yBefore) < 120, `history: back to home restored y=${yBack}, expected about ${yBefore}`);
  await page.goForward(); await page.waitForURL('**/fr/solutions/#flexibilite'); await page.waitForTimeout(SETTLE);
  checkLanding(await landing(page), 'history forward to /fr/solutions/#flexibilite');
  await page.close();
}

// ------------------------------------------------------------------ deployed site only: redirects and Heat Check
if (LIVE) {
  const cfg = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)));
  for (const r of cfg.redirects || []) {
    if (/[:(*]/.test(r.source)) continue;
    const res = await fetch(BASE + r.source, { redirect: 'manual' });
    ok([301, 302, 307, 308].includes(res.status), `redirect ${r.source}: HTTP ${res.status}`);
    const final = await fetch(BASE + r.source);
    ok(final.ok, `redirect ${r.source} → ${final.url}: final HTTP ${final.status}`);
  }
}

// ------------------------------------------------------------------ Heat Check wrapper
{
  const page = await ctx.newPage();
  // Locally the app (proxied from Netlify on Vercel) is absent: answer with an empty page so only our navigation is tested.
  if (!LIVE) await page.route('**/ces/demo/app/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>app</title><body></body>' }));
  for (const [from, demo, ces, site] of [['/ces/', '/ces/demo/', '/ces/', '/en/'], ['/ces/fr/', '/ces/demo/fr/', '/ces/fr/', '/fr/'], ['/fr/', '/ces/demo/fr/', '/ces/fr/', '/fr/'], ['/en/', '/ces/demo/', '/ces/', '/en/']]) {
    await page.goto(BASE + from, { waitUntil: 'load' });
    const href = await page.locator(`a[href^="/ces/demo/"]`).first().getAttribute('href').catch(() => null);
    ok(href === demo, `${from}: Heat Check link is ${href}, expected ${demo} (visitor's language)`);
    await page.goto(BASE + demo, { waitUntil: 'load' });
    const bar = await page.evaluate(() => ({
      back: document.querySelector('[data-back]')?.getAttribute('href'),
      links: [...document.querySelectorAll('.hc-bar a')].map((a) => a.getAttribute('href')),
      name: document.querySelector('.hc-bar__name strong')?.textContent,
      logo: !!document.querySelector('.hc-bar__logo svg'),
      frame: document.querySelector('[data-frame]')?.getAttribute('src'),
    }));
    ok(bar.back === ces, `${demo}: back button goes to ${bar.back}, expected ${ces}`);
    ok(bar.links.includes(site), `${demo}: no main website link to ${site}`);
    ok(bar.name === 'Heat Check' && bar.logo, `${demo}: bar is missing the logo or the demo name`);
    ok(bar.frame === '/ces/demo/app/', `${demo}: app frame src is ${bar.frame}`);
    await clickAndCheck(page, page.locator('[data-back]'), ces, `${demo} back button`);
  }
  // A visitor coming from a French page who opens the English demo URL stays in French.
  await page.goto(BASE + '/ces/fr/health/', { waitUntil: 'load' });
  await page.evaluate(() => { const a = document.createElement('a'); a.href = '/ces/demo/'; a.id = 'x-demo'; a.textContent = 'x'; document.body.append(a); });
  await page.locator('#x-demo').click();
  await page.waitForURL('**/ces/demo/fr/', { timeout: 10000 }).catch(() => {});
  ok(new URL(page.url()).pathname === '/ces/demo/fr/', `English demo opened from a French page: ended on ${new URL(page.url()).pathname}`);
  if (LIVE) {
    await page.goto(BASE + '/ces/demo/', { waitUntil: 'load' });
    await page.waitForTimeout(3000);
    const appTitle = await page.frameLocator('[data-frame]').locator('title').textContent().catch(() => '');
    ok(/Heat Check/.test(appTitle), `Heat Check app did not load in the wrapper (${appTitle})`);
  }
  await page.close();
}

console.log(JSON.stringify({ base: BASE, engine, pages: paths.length, links: links.size, checks, failures: fails.length }));
await browser.close();
process.exit(fails.length ? 1 : 0);
