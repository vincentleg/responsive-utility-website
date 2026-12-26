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
  /* Expert resources, under News */
  resTwin: { fr: '/fr/actualites/ressources/jumeau-numerique-energetique/', en: '/en/news/resources/energy-digital-twin/' },
  resHospital: { fr: '/fr/actualites/ressources/risques-thermiques-hopitaux/', en: '/en/news/resources/hospital-thermal-risk/' },
  resFlex: { fr: '/fr/actualites/ressources/flexibilite-energetique/', en: '/en/news/resources/energy-flexibility/' },
  resRegulation: { fr: '/fr/actualites/ressources/decret-tertiaire-bacs/', en: '/en/news/resources/tertiary-bacs-decrees/' },
  pe4aHealthcare: { fr: '/fr/solutions/pe4a-healthcare/', en: '/en/solutions/pe4a-healthcare/' },
  flexingrid: { fr: '/fr/solutions/flexingrid/', en: '/en/solutions/flexingrid/' },
  /* CES 2027 microsite: own layout and menu, same URLs as the team's original microsite */
  ces: { fr: '/ces/fr/', en: '/ces/' },
  cesHealth: { fr: '/ces/fr/health/', en: '/ces/health/' },
  cesCity: { fr: '/ces/fr/city/', en: '/ces/city/' },
  cesIndustry: { fr: '/ces/fr/industry/', en: '/ces/industry/' },
  cesScience: { fr: '/ces/fr/science-team/', en: '/ces/science-team/' },
  cesPress: { fr: '/ces/fr/press/', en: '/ces/press/' },
  cesContact: { fr: '/ces/fr/contact/', en: '/ces/contact/' },
  cesPrivacy: { fr: '/ces/fr/privacy/', en: '/ces/privacy/' },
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
