import { offersEn, type OffersContent } from './en';
import { offersFr } from './fr';
import type { Lang } from '../../i18n/routes';
export const getOffers = (lang: Lang): OffersContent => (lang === 'fr' ? offersFr : offersEn);
