import type { asset } from '$app/paths';
import type { ArtName } from '../art.js';
import type { Slug } from './projects.js';

export type Lang = 'en' | 'ja';
type Asset = Parameters<typeof asset>[0];
type Pairs = [label: string, value: string][];

export interface ProjectBase {
	/** Used in the address: /work/<slug> */
	slug: string;
	name: string;
	art: ArtName;
	/** Colour as a hue angle. Stay near 215 (175 to 255) to match the palette. */
	hue: number;
	/** Put the file in static/logos. Width and height are the size of the file. */
	logo?: { src: Asset; width: number; height: number };
}

export interface ProjectText {
	/** Two or three words that say what it is */
	kind: string;
	summary: string;
	/** Short label and value pairs, shown in a row at the top of the page */
	facts: Pairs;
	stack: Pairs;

	// Optional: a section appears on the project page only when it has content.
	// If ja.ts leaves one out, the Japanese page shows the English text.
	/** The situation or need behind the project */
	problem?: string;
	features?: string[];
	/** What you built or decided yourself */
	contributions?: string[];
	/** Something hard, and how you solved it */
	challenge?: string;
	/** Measured results only */
	results?: string[];
	links?: { label: string; url: string }[];
	/** Put image files in static/work and write the path as 'work/name.webp' */
	screenshots?: { src: Asset; alt: string; width: number; height: number }[];
}

export type SectionId = 'work' | 'experience' | 'skills' | 'contact';

export interface Content {
	intro: string;
	role: string;
	lead: string;
	projects: Record<Slug, ProjectText>;
	/** Same order as `periods` in index.ts */
	jobs: { company: string; role: string; when: string; did: string[]; tech: string }[];
	skills: Pairs;
	languages: Pairs;
	/** Same order as `certificateImages` in index.ts */
	certifications: { name: string; detail: string; when: string }[];
	education: { degree: string; school: string };
	ui: {
		skip: string;
		menu: string;
		/** `other` is the small heading in the other language */
		sections: Record<SectionId, { menu: string; title: string; other: string }>;
		seeWork: string;
		contactMe: string;
		resume: string;
		clock: string;
		viewProject: string;
		languages: string;
		certifications: string;
		viewCertificate: string;
		education: string;
		backToTop: string;
		allProjects: string;
		problem: string;
		features: string;
		contributions: string;
		challenge: string;
		results: string;
		stack: string;
		nextProject: string;
		/** The text before and after the LinkedIn link */
		contactText: [before: string, after: string];
		subject: string;
		message: string;
		emailApp: string;
		gmail: string;
		copyEmail: string;
		status: Record<'gmail' | 'app' | 'copied' | 'blocked', string>;
		notFound: string;
		error: string;
		goHome: string;
	};
}
