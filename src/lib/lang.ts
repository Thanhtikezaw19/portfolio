import { resolve } from '$app/paths';
import type { Lang } from './content/index.js';

// English pages have no prefix. Japanese pages start with /ja.
export const langOf = (params: object): Lang => ('lang' in params && params.lang === 'ja' ? 'ja' : 'en');

const prefix = (lang: Lang) => (lang === 'ja' ? { lang } : {});

export const homePath = (lang: Lang) => resolve('/[[lang=lang]]', prefix(lang));
export const workPath = (lang: Lang, slug: string) =>
	resolve('/[[lang=lang]]/work/[slug]', { ...prefix(lang), slug });
