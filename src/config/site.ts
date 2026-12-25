/**
 * Global site configuration.
 * Everything that may change without touching page code lives here.
 */
export const SITE_URL = (import.meta.env.PUBLIC_SITE_URL || 'https://www.responsiveutility.com').replace(/\/$/, '');

/**
 * Indexing is OFF by default so previews (Vercel, local) are never indexed.
 * Set SITE_INDEXABLE=true only on the production deployment attached to the official domain.
 */
export const INDEXABLE = import.meta.env.SITE_INDEXABLE === 'true';

export const COMPANY = {
  name: 'Responsive Utility',
  legalName: 'Responsive Utility SAS',
  siren: '908027345',
  /** Public contact address published on responsiveutility.com/contact. */
  email: 'flavielorre@responsiveutility.com',
  linkedin: 'https://www.linkedin.com/company/responsive-utility/',
  founderLinkedin: 'https://www.linkedin.com/in/flavielorre/',
  /** Generic address used on the CES microsite. To be confirmed (VALIDATION.md). */
  genericEmail: 'info@responsiveutility.com',
} as const;

/**
 * CES 2027 highlight.
 *  - 'upcoming' : banner + home block + dedicated page in "meet us" mode
 *  - 'past'     : banner hidden, page and home block switch to a recap tone
 *  - 'off'      : every CES mention outside the news archive disappears (page kept, not linked)
 */
export const CES = {
  mode: 'upcoming' as 'upcoming' | 'past' | 'off',
  startDate: '2027-01-06',
  endDate: '2027-01-09',
  venue: 'Venetian Expo',
  area: 'Eureka Park',
  hall: 'Hall G, Level 1',
  pavilion: 'French Pavilion',
  booth: '60400',
  floorplanUrl: 'https://exhibitors.ces.tech/8_0/floorplan/index.cfm?hallID=D&level=1&st=exhibitor',
  officialUrl: 'https://www.ces.tech/',
  businessFranceUrl: 'https://event.businessfrance.fr/ces-en/',
  /** Short path used for the QR code: /ces/ is the microsite itself. */
  shortPath: '/ces',
  /** Booking link used on the CES microsite. To be confirmed by Flavie (VALIDATION.md). Set to null to fall back to the contact form. */
  bookingUrl: 'https://calendly.com/flavielorre/rendez-vous-avec-flavie' as string | null,
  /** Heat Check demo. /ces/demo/ (EN) and /ces/demo/fr/ (FR) are our navigation wrappers (src/pages/ces/demo);
   *  the app itself is served under heatCheckAppPath through a Vercel rewrite to the team's Netlify deployment (vercel.json). */
  heatCheckPath: '/ces/demo/',
  heatCheckPathFr: '/ces/demo/fr/',
  heatCheckAppPath: '/ces/demo/app/',
  heatCheckOrigin: 'https://ru-heat-check.netlify.app/',
};

/** Heat Check wrapper in the visitor's language. */
export const heatCheckHref = (lang: 'fr' | 'en') => (lang === 'fr' ? CES.heatCheckPathFr : CES.heatCheckPath);
