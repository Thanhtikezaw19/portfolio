import { en } from './en.js';
import { ja } from './ja.js';
import { projects as bases } from './projects.js';
import type { Content, Lang, ProjectBase, ProjectText } from './types.js';

export type { Lang, SectionId } from './types.js';
export type Project = ProjectBase & ProjectText;

export const person = {
	name: 'Than Htike Zaw',
	email: 'thanhtikezaw9100@gmail.com',
	linkedin: 'https://www.linkedin.com/in/thanhtikezaw-mm/'
};

// For the timeline. start = months after February 2022, length = number of months, both ends included.
export const periods = [
	{ start: 31, length: 26 },
	{ start: 21, length: 10 },
	{ start: 0, length: 21 }
];

// Files in static/certificates. The photo, birth date, ID numbers, and QR code on the TOEIC one are covered.
export const certificateImages = [
	{ src: 'certificates/aws-cloud-practitioner.webp', width: 1600, height: 1236 },
	{ src: 'certificates/toeic.webp', width: 1670, height: 688 }
] as const;

const content: Record<Lang, Content> = { en, ja };

export const text = (lang: Lang) => content[lang];

export const projects = (lang: Lang): Project[] =>
	bases.map((base) => ({ ...base, ...en.projects[base.slug], ...content[lang].projects[base.slug] }));
