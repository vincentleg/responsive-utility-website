import type { APIRoute } from 'astro';
import { ROUTES } from '../i18n/routes';
import { SITE_URL } from '../config/site';

/** Bilingual sitemap with hreflang alternates for every page. */
export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = Object.values(ROUTES).flatMap((r) =>
    (['fr', 'en'] as const).map((lang) => `  <url>
    <loc>${SITE_URL}${r[lang]}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="fr" href="${SITE_URL}${r.fr}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${r.en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${r.en}"/>
  </url>`),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
