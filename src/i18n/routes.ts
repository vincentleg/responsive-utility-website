export const LOCALES = ['fr', 'en'] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = 'fr';

/**
 * Single source of truth for every localized URL.
 * The language switcher, hreflang tags, sitemap and internal links all read from here.
 */
export const ROUTES = {
  home: { fr: '/fr/', en: '/en/' },
  solutions: { fr: '/fr/solutions/', en: '/en/solutions/' },
  sectors: { fr: '/fr/secteurs/', en: '/en/sectors/' },
  health: {
    fr: '/fr/secteurs/sante-infrastructures-critiques/',
    en: '/en/sectors/healthcare-critical-infrastructure/',
  },
  research: { fr: '/fr/recherche-innovation/', en: '/en/research-innovation/' },
  pe4a: { fr: '/fr/recherche-innovation/pe4a/', en: '/en/research-innovation/pe4a/' },
  energyBank: {
    fr: '/fr/recherche-innovation/banque-de-l-energie/',
    en: '/en/research-innovation/energy-bank/',
  },
  about: { fr: '/fr/a-propos/', en: '/en/about/' },
  news: { fr: '/fr/actualites/', en: '/en/news/' },
  ces: { fr: '/fr/ces-2027/', en: '/en/ces-2027/' },
  contact: { fr: '/fr/contact/', en: '/en/contact/' },
  legal: { fr: '/fr/mentions-legales/', en: '/en/legal-notice/' },
  privacy: { fr: '/fr/confidentialite/', en: '/en/privacy/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof ROUTES;

export function url(key: RouteKey, lang: Lang, hash?: string): string {
  return ROUTES[key][lang] + (hash ? `#${hash}` : '');
}

export function otherLang(lang: Lang): Lang {
  return lang === 'fr' ? 'en' : 'fr';
}
