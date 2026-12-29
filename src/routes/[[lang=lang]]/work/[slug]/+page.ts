import { error } from '@sveltejs/kit';
import { projects } from '#lib/content/index.js';
import { langOf } from '#lib/lang.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () =>
	projects('en').flatMap(({ slug }) => [{ slug }, { lang: 'ja' as const, slug }]);

export const load: PageLoad = ({ params }) => {
	const all = projects(langOf(params));
	const i = all.findIndex((p) => p.slug === params.slug);
	if (i < 0) error(404, 'Project not found');
	return { project: all[i], next: all[(i + 1) % all.length] };
};
