/**
 * Generates favicons and the default Open Graph image from vector sources.
 * Run: node scripts/make-brand-assets.mjs
 */
import sharp from 'sharp';
import fs from 'node:fs';

const mark = (core = '#0b3f5c') => `
  <defs>
    <mask id="a" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/><circle cx="52.6" cy="52.6" r="43" fill="#000"/></mask>
    <mask id="b" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/><circle cx="54.4" cy="63.4" r="33" fill="#000"/></mask>
    <mask id="c" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/><circle cx="62.5" cy="51" r="22.5" fill="#000"/></mask>
  </defs>
  <circle cx="50" cy="50" r="50" fill="#8fd0c1" mask="url(#a)"/>
  <circle cx="52.6" cy="52.6" r="41" fill="#5f9fd3" mask="url(#b)"/>
  <circle cx="54.4" cy="63.4" r="31" fill="${core}" mask="url(#c)"/>`;

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${mark()}</svg>`;
fs.writeFileSync('public/favicon.svg', favicon);
const tile = (size, pad) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${-pad} ${-pad} ${100 + pad * 2} ${100 + pad * 2}"><rect x="${-pad}" y="${-pad}" width="${100 + pad * 2}" height="${100 + pad * 2}" fill="#081c2c"/>${mark('#e9f2f4')}</svg>`;
await sharp(Buffer.from(favicon)).resize(32, 32).png().toFile('public/favicon-32.png');
await sharp(Buffer.from(tile(180, 18))).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(tile(192, 18))).png().toFile('public/icon-192.png');
await sharp(Buffer.from(tile(512, 18))).png().toFile('public/icon-512.png');

// Contour lines for the OG background (same generator as the site, simplified)
const iso = [];
for (let i = 0; i < 14; i++) {
  const y = 80 + i * 40;
  iso.push(`<path d="M0 ${y} C 300 ${y - 60 + i * 4}, 600 ${y + 70 - i * 3}, 1200 ${y - 30}" fill="none" stroke="#6bddce" stroke-opacity="${0.08 + i * 0.012}" stroke-width="1.4"/>`);
}
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><radialGradient id="g" cx="85%" cy="10%" r="80%"><stop offset="0" stop-color="#008f88" stop-opacity="0.45"/><stop offset="1" stop-color="#04111b" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="630" fill="#04111b"/><rect width="1200" height="630" fill="url(#g)"/>
  ${iso.join('')}
  <g transform="translate(80 84) scale(0.9)">${mark('#e9f2f4')}</g>
  <text x="190" y="118" font-family="Manrope, Inter, Helvetica, Arial, sans-serif" font-weight="800" font-size="30" letter-spacing="5" fill="#8fd0c1">RESPONSIVE</text>
  <text x="190" y="156" font-family="Manrope, Inter, Helvetica, Arial, sans-serif" font-weight="800" font-size="30" letter-spacing="9" fill="#f3f6f5">UTILITY</text>
  <text x="80" y="390" font-family="Manrope, Inter, Helvetica, Arial, sans-serif" font-weight="800" font-size="64" letter-spacing="-2" fill="#ffffff">Energy intelligence.</text>
  <text x="80" y="466" font-family="Manrope, Inter, Helvetica, Arial, sans-serif" font-weight="800" font-size="64" letter-spacing="-2" fill="#6bddce">Infrastructure resilience.</text>
  <text x="80" y="548" font-family="IBM Plex Mono, Menlo, monospace" font-size="22" letter-spacing="3" fill="#a3b4c0">PREDICT · OPTIMIZE · PROTECT</text>
</svg>`;
await sharp(Buffer.from(og)).jpeg({ quality: 88 }).toFile('src/assets/og/og-default.jpg');
console.log('brand assets generated');
