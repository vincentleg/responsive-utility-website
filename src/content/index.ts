import type { Lang } from '../i18n/routes';
import { fr, type Content } from './fr';
import { en } from './en';

const CONTENT: Record<Lang, Content> = { fr, en };
export const getContent = (lang: Lang): Content => CONTENT[lang];
