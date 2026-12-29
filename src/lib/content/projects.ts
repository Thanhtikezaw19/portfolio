import type { ProjectBase } from './types.js';

// What is the same in both languages. The text is in en.ts and ja.ts, under the same slug.
export const projects = [
	{
		slug: 'fastdtr',
		name: 'FASTDTR',
		art: 'time',
		hue: 215
	},
	{
		slug: 'datora',
		name: 'Datora (Toroo)',
		art: 'layers',
		hue: 190
	},
	{
		slug: 'tikkat',
		name: 'TIKKAT',
		art: 'ticket',
		logo: { src: 'logos/tikkat.webp', width: 139, height: 42 },
		hue: 240
	},
	{
		slug: 'mds-myanmar',
		name: 'MDS Myanmar',
		art: 'card',
		logo: { src: 'logos/mds-myanmar.webp', width: 187, height: 72 },
		hue: 255
	},
	{
		slug: 'yoma-connect',
		name: 'Yoma Connect',
		art: 'people',
		hue: 175
	}
] as const satisfies ProjectBase[];

export type Slug = (typeof projects)[number]['slug'];
