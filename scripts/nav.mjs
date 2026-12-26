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
//  6. Regressions found in user testing: mobile menu panel under the header (never over the close button) at the top
//     of the page and after scrolling, scroll position kept when it closes, menu closed on resize to desktop;
//     dropdowns closed after a choice and after back navigation, touch tap on a top-level label navigates directly,
//     keyboard opening and Escape; rapid successive navigation through the menu; no horizontal overflow when menus open.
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
    return { hidden: !!hdr?.classList.contains('is-hidden'), headTop: Math.round(hr.top), headBottom: Math.round(hr.bottom), headerBottom: Math.round(headerBottom), vh: window.innerHeight, atBottom, text: h.textContent.replace(/\s+/g, ' ').trim(), focusable: document.activeElement === el };
  });
}
function checkLanding(L, where) {
  if (L.missing) return ok(false, `${where}: anchor target missing`);
  ok(L.headTop >= L.headerBottom, `${where}: heading hidden under header (top ${L.headTop}, header ${L.headerBottom})`);
  ok(L.headBottom <= L.vh, `${where}: heading below the fold (${L.headTop}–${L.headBottom}, viewport ${L.vh})`);
  ok(L.atBottom || L.headTop <= 200, `${where}: heading lands too low (${L.headTop}px from top)`);
  // Regression: the header used to hide itself during the scroll to an anchor, leaving an empty band above the heading.
  ok(!L.hidden, `${where}: header hid itself during the scroll to the anchor`);
  ok(L.atBottom || L.headTop - L.headerBottom <= 100, `${where}: gap of ${L.headTop - L.headerBottom}px between header and heading`);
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
  // A link to the current page reloads it: wait for that navigation to finish too, or the next goto collides with it (WebKit).
  const samePage = new URL(page.url()).pathname === expectPath.split('#')[0];
  const nav = samePage ? page.waitForEvent('load', { timeout: 15000 }).catch(() => {}) : Promise.resolve();
  await Promise.all([page.waitForURL((u) => u.pathname + u.search === expectPath.split('#')[0] && (!expectPath.includes('#') || u.hash === '#' + expectPath.split('#')[1]), { timeout: 15000 }).catch(() => {}), loc.click()]);
  if (samePage && !expectPath.includes('#')) await nav;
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
      ok(await page.evaluate(() => !document.documentElement.classList.contains('menu-open')), `${start} @${width} menu “${it.label}”: page scroll still locked after navigation`);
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

// ------------------------------------------------------------------ 6: regressions from user testing
const tapAt = async (page, sel) => { const r = await page.$eval(sel, (e) => { const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }); await page.touchscreen.tap(r[0], r[1]); };
const menuGeom = (page) => page.evaluate(() => {
  const t = document.querySelector('[data-menu-toggle]').getBoundingClientRect();
  const m = document.querySelector('[data-menu]'); const mr = m.getBoundingClientRect();
  const hd = document.querySelector('[data-header]').getBoundingClientRect();
  const hit = document.elementFromPoint(t.left + t.width / 2, t.top + t.height / 2);
  const first = m.querySelector('a')?.getBoundingClientRect();
  return { open: !m.hidden && mr.height > 100, menuTop: Math.round(mr.top), hdrTop: Math.round(hd.top), hdrBot: Math.round(hd.bottom), toggleReachable: !!hit?.closest('[data-menu-toggle]'), firstTop: Math.round(first?.top ?? -1), y: Math.round(scrollY), overflowX: document.documentElement.scrollWidth > innerWidth + 1 };
});
for (const [w, h] of [[320, 640], [390, 844], [820, 1180], [1024, 768], [1180, 820]]) {
  const mctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true });
  for (const start of ['/fr/', '/en/solutions/', '/fr/a-propos/', '/ces/', '/ces/fr/health/', '/ces/press/']) {
    const page = await mctx.newPage();
    await page.goto(BASE + start, { waitUntil: 'load' }); await page.waitForTimeout(500);
    for (const sy of [0, 1600]) {
      const where = `${start} @${w} scrolled ${sy}`;
      if (sy) { await page.evaluate((y) => scrollTo(0, y), sy); await page.waitForTimeout(300); await page.mouse.wheel(0, -80); await page.waitForTimeout(700); }
      const y0 = await page.evaluate(() => Math.round(scrollY));
      await tapAt(page, '[data-menu-toggle]'); await page.waitForTimeout(350);
      const g = await menuGeom(page);
      ok(g.open, `${where}: menu did not open`);
      ok(g.hdrTop >= 0, `${where}: header off screen while menu open (top ${g.hdrTop})`);
      ok(Math.abs(g.menuTop - g.hdrBot) <= 1, `${where}: menu panel top ${g.menuTop} ≠ header bottom ${g.hdrBot}`);
      ok(g.toggleReachable, `${where}: close button covered while menu open`);
      ok(g.firstTop >= g.hdrBot, `${where}: first menu link under the header`);
      ok(!g.overflowX, `${where}: horizontal overflow with menu open`);
      await tapAt(page, '[data-menu-toggle]'); await page.waitForTimeout(350);
      const st = await page.evaluate(() => ({ hidden: document.querySelector('[data-menu]').hidden, locked: document.documentElement.classList.contains('menu-open'), y: Math.round(scrollY) }));
      ok(st.hidden && !st.locked, `${where}: menu did not close or scroll stayed locked`);
      ok(Math.abs(st.y - y0) <= 2, `${where}: page moved from ${y0} to ${st.y} when the menu opened and closed`);
    }
    // Escape closes and returns focus to the button
    await tapAt(page, '[data-menu-toggle]'); await page.waitForTimeout(250);
    await page.keyboard.press('Escape'); await page.waitForTimeout(150);
    ok(await page.evaluate(() => document.querySelector('[data-menu]').hidden && document.activeElement?.matches('[data-menu-toggle]')), `${start} @${w}: Escape did not close the menu and refocus its button`);
    await page.close();
  }
  await mctx.close();
}
{ // Resize to desktop with the menu open
  const rctx = await browser.newContext({ viewport: { width: 1024, height: 800 } });
  const page = await rctx.newPage();
  await page.goto(BASE + '/fr/', { waitUntil: 'load' });
  await page.locator('[data-menu-toggle]').click(); await page.waitForTimeout(200);
  await page.setViewportSize({ width: 1400, height: 800 }); await page.waitForTimeout(300);
  ok(await page.evaluate(() => document.querySelector('[data-menu]').hidden && !document.documentElement.classList.contains('menu-open') && !document.querySelector('[data-header]').classList.contains('is-open')), 'resize to desktop: mobile menu stayed open or scroll stayed locked');
  await page.setViewportSize({ width: 800, height: 800 }); await page.waitForTimeout(200);
  await page.locator('[data-menu-toggle]').click(); await page.waitForTimeout(200);
  await page.setViewportSize({ width: 800, height: 500 }); await page.waitForTimeout(200);
  const g = await menuGeom(page);
  ok(Math.abs(g.menuTop - g.hdrBot) <= 1, `resize with menu open: panel top ${g.menuTop} ≠ header bottom ${g.hdrBot}`);
  await rctx.close();
}
{ // Desktop dropdowns
  const dctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await dctx.newPage();
  const panelOpen = () => page.evaluate(() => [...document.querySelectorAll('.site-nav .subnav')].filter((s) => getComputedStyle(s).visibility === 'visible').length);
  for (const start of ['/fr/', '/en/news/']) {
    await page.goto(BASE + start, { waitUntil: 'load' }); await page.waitForTimeout(400);
    const n = await page.locator('.site-nav .has-sub').count();
    for (let i = 0; i < n; i++) {
      const li = page.locator('.site-nav .has-sub').nth(i);
      await li.locator('.site-nav__link').hover(); await page.waitForTimeout(300);
      ok((await panelOpen()) === 1, `${start} dropdown ${i}: hover did not open exactly one panel`);
      const last = li.locator('.subnav a').last(); const box = await last.boundingBox();
      await page.mouse.move(box.x + 20, box.y + box.height / 2, { steps: 15 }); await page.waitForTimeout(200);
      ok((await panelOpen()) === 1, `${start} dropdown ${i}: panel closed while moving the pointer into it`);
      await page.mouse.move(700, 700, { steps: 5 }); await page.waitForTimeout(400);
      ok((await panelOpen()) === 0, `${start} dropdown ${i}: panel stayed open after the pointer left`);
    }
    // choose an item, then come back: no panel left open
    await page.locator('.site-nav .has-sub').first().locator('.site-nav__link').hover(); await page.waitForTimeout(300);
    const item = page.locator('.site-nav .has-sub').first().locator('.subnav a').first();
    const href = await item.getAttribute('href');
    await Promise.all([page.waitForURL((u) => u.pathname === href), item.click()]);
    await page.mouse.move(700, 700); await page.waitForTimeout(300);
    ok((await panelOpen()) === 0, `${start}: a dropdown panel is open after choosing ${href}`);
    await page.goBack({ waitUntil: 'load' }); await page.mouse.move(700, 700); await page.waitForTimeout(400);
    ok((await panelOpen()) === 0, `${start}: a dropdown panel is open after coming back from ${href}`);
    // keyboard: Tab into the first top-level link opens its panel, Escape closes it
    await page.goto(BASE + start, { waitUntil: 'load' }); await page.mouse.move(700, 700);
    await page.locator('.site-nav .has-sub .site-nav__link').first().focus();
    await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab'); await page.waitForTimeout(250);
    ok((await panelOpen()) === 1, `${start}: keyboard focus on a top-level item did not open its panel`);
    await page.keyboard.press('Escape'); await page.waitForTimeout(250);
    ok((await panelOpen()) === 0, `${start}: Escape did not close the panel`);
    // mouse click on a top-level label navigates, no panel stuck open on the new page
    const top = page.locator('.site-nav .has-sub .site-nav__link').nth(1); const thref = await top.getAttribute('href');
    await Promise.all([page.waitForURL((u) => u.pathname === thref), top.click()]);
    await page.mouse.move(700, 700); await page.waitForTimeout(300);
    ok((await panelOpen()) === 0, `${start}: panel open after clicking top-level ${thref}`);
  }
  // Rapid successive navigation through the header
  await page.goto(BASE + '/fr/', { waitUntil: 'load' });
  const seq = ['Solutions', 'Secteurs', 'Entreprise', 'Actualités', 'Recherche'];
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  for (const label of seq) {
    const l = page.locator('.site-nav .site-nav__link', { hasText: label }).first(); const hh = await l.getAttribute('href');
    await Promise.all([page.waitForURL((u) => u.pathname === hh, { waitUntil: 'commit' }), l.click()]);
  }
  await page.waitForLoadState('load'); await page.waitForTimeout(300);
  ok(page.url().endsWith('/fr/recherche-innovation/') && errs.length === 0, `rapid header navigation ended on ${page.url()} with ${errs.length} JS errors`);
  for (let i = 0; i < 4; i++) { await page.goBack({ waitUntil: 'commit' }).catch(() => {}); await page.waitForLoadState('load'); }
  await page.waitForLoadState('load');
  ok(new URL(page.url()).pathname === '/fr/solutions/', `rapid back navigation ended on ${page.url()}`);
  await dctx.close();
}
{ // Touch tablet in landscape with the desktop header: tapping a top-level label navigates at once
  const tctx = await browser.newContext({ viewport: { width: 1366, height: 1024 }, hasTouch: true, isMobile: engine !== 'firefox' });
  const page = await tctx.newPage();
  await page.goto(BASE + '/en/', { waitUntil: 'load' });
  if (await page.locator('.site-nav').isVisible()) {
    const top = page.locator('.site-nav .has-sub .site-nav__link').first(); const thref = await top.getAttribute('href');
    const r = await top.boundingBox();
    await page.touchscreen.tap(r.x + r.width / 2, r.y + r.height / 2);
    await page.waitForURL((u) => u.pathname === thref, { timeout: 5000 }).catch(() => {});
    ok(new URL(page.url()).pathname === thref, `touch 1366: tapping “${thref}” did not navigate (${page.url()})`);
    // chevron opens the panel on touch
    await tapAt(page, '.site-nav [data-subnav-toggle]'); await page.waitForTimeout(300);
    ok(await page.evaluate(() => document.querySelector('.site-nav [data-subnav-toggle]').getAttribute('aria-expanded') === 'true' && getComputedStyle(document.querySelector('.site-nav .subnav')).visibility === 'visible'), 'touch 1366: chevron did not open the panel');
    await page.touchscreen.tap(700, 900); await page.waitForTimeout(300);
    ok(await page.evaluate(() => getComputedStyle(document.querySelector('.site-nav .subnav')).visibility === 'hidden'), 'touch 1366: tapping elsewhere did not close the panel');
  }
  await tctx.close();
}
{ // Header after back/forward to a deep position: visible, nothing jumps afterwards
  const hctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await hctx.newPage();
  await page.goto(BASE + '/fr/', { waitUntil: 'load' });
  await page.mouse.wheel(0, 2400); await page.waitForFunction(() => scrollY > 2000, null, { timeout: 5000 }).catch(() => {}); await page.waitForTimeout(500);
  const yBefore = await page.evaluate(() => Math.round(scrollY));
  await page.goto(BASE + '/fr/a-propos/', { waitUntil: 'load' });
  await page.goBack({ waitUntil: 'load' }); await page.waitForTimeout(900);
  const s1 = await page.evaluate(() => ({ y: Math.round(scrollY), hidden: document.querySelector('[data-header]').classList.contains('is-hidden') }));
  ok(Math.abs(s1.y - yBefore) < 60, `back to /fr/: scroll ${s1.y}, expected about ${yBefore}`);
  ok(!s1.hidden, 'back to /fr/: header hidden after the browser restored the position');
  await hctx.close();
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
