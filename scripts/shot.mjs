// Usage: node scripts/shot.mjs <path> <width> <out> [fullPage=1] [reduced=0]
import { chromium } from 'playwright';
const [path = '/fr/', width = '1440', out = 'qa/screenshots/shot.png', full = '1', reduced = '0'] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const ctx = await browser.newContext({ viewport: { width: Number(width), height: Number(width) < 600 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: reduced === '1' ? 'reduce' : 'no-preference' });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('requestfailed', (r) => errors.push('failed: ' + r.url()));
await page.goto('http://localhost:4321' + path, { waitUntil: 'networkidle' });
// scroll through to trigger reveals
await page.evaluate(async () => {
  const h = document.body.scrollHeight;
  for (let y = 0; y < h; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
  window.scrollTo(0, 0); await new Promise((r) => setTimeout(r, 800));
});
await page.waitForTimeout(800);
await page.screenshot({ path: out, fullPage: full === '1' });
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
console.log(JSON.stringify({ path, width, overflow, errors }));
await browser.close();
