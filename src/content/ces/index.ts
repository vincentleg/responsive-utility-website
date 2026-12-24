import { cesEn, type CesContent } from './en';
import { cesFr } from './fr';
import type { Lang } from '../../i18n/routes';

export const getCes = (lang: Lang): CesContent => (lang === 'fr' ? cesFr : cesEn);
export type { CesContent };
