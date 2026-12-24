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
  /** Short path used for the QR code (redirect defined in vercel.json). */
  shortPath: '/ces',
  /** Paste the real booking link (Calendly, Microsoft Bookings…) here when Flavie confirms it. */
  bookingUrl: null as string | null,
};
