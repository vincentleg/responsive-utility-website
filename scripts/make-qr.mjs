// Generates print-ready QR codes for the CES short URL.
// Usage: npm run qr  (uses PUBLIC_SITE_URL or the production domain)
import QRCode from 'qrcode';
import { mkdirSync } from 'node:fs';
const base = (process.env.PUBLIC_SITE_URL || 'https://www.responsiveutility.com').replace(/\/$/, '');
const url = `${base}/ces`;
mkdirSync('public/qr', { recursive: true });
const opts = { errorCorrectionLevel: 'M', margin: 2, color: { dark: '#081c2c', light: '#ffffff' } };
await QRCode.toFile('public/qr/ces-2027.svg', url, { ...opts, type: 'svg' });
await QRCode.toFile('public/qr/ces-2027.png', url, { ...opts, type: 'png', width: 1200 });
console.log('QR codes written to public/qr/ for', url);
