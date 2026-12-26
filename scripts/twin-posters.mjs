// Renders the posters of the signature 3D scene from the live scene itself (same camera, same model).
// Usage: serve the build on :4321, then `node scripts/twin-posters.mjs`. Writes public/twin/<mode>-<w>.webp
// and prints the hotspot anchors to paste into EnergyTwin3D.astro.
import { chromium } from 'playwright';
import sharp from 'sharp';
const BASE = process.env.QA_BASE || 'http://localhost:4321';
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await (await b.newContext({ viewport: { width: 1800, height: 1400 }, deviceScaleFactor: 1 })).newPage();
await p.goto(BASE + '/en/', { waitUntil: 'load' });
await p.addStyleTag({ content: '.et__spots,.et__note{display:none!important} .et__stage{position:fixed!important;inset:0 auto auto 0!important;width:1600px!important;height:1200px!important;z-index:9999;aspect-ratio:auto!important} .site-header,.ces-banner,footer,main>*:not(.hero),.hero__text,.et__bar,.et__panels,.et__hint{display:none!important} .hero{isolation:auto!important;overflow:visible!important}' });
await p.waitForFunction(() => document.querySelector('[data-et]')?.classList.contains('is-live'), null, { timeout: 30000 });
await p.waitForTimeout(800);
for (const m of ['normal', 'heat', 'grid']) {
  await p.evaluate((m) => document.querySelector(`[data-et-mode="${m}"]`).click(), m);
  await p.waitForTimeout(2600);
  const png = await p.locator('.et__stage').screenshot();
  for (const w of [800, 1200, 1600]) await sharp(png).resize(w).webp({ quality: 82 }).toFile(`public/twin/${m}-${w}.webp`);
}
console.log(JSON.stringify(await p.evaluate(() => document.querySelector('[data-et]').__api.anchors())));
await b.close();
