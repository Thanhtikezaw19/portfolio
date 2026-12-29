import type { Content } from './types.js';

// English text. Keep ja.ts in step with it.
export const en: Content = {
	intro:
		'Full-stack engineer in Yokohama, Japan. I build web applications with Ruby on Rails, Laravel, SvelteKit, and Vue.js.',
	role: 'full-stack engineer',
	lead: 'I have 5 years of experience developing web applications, on teams that design APIs, ship new features, and modernize legacy code.',
	projects: {
		fastdtr: {
			kind: 'Timekeeping system',
			summary:
				'Web application for a timekeeping system used by remote contractors around the world.',
			facts: [
				['Company', 'Bruntwork'],
				['Role', 'Full-stack developer'],
				['Used by', 'Remote contractors around the world']
			],
			stack: [
				['Backend', 'Ruby on Rails'],
				['Frontend', 'SvelteKit'],
				['Database', 'MySQL']
			],
			contributions: [
				'Designed, developed, and launched new timekeeping features with cross-functional teams.',
				'Integrated third-party APIs into the timesheet management system.',
				'Designed APIs with the development team.',
				'Built backend services that keep running smoothly at peak times.',
				'Refactored legacy code to modernize the architecture and make it easier to maintain.',
				'Improved the UI and UX.'
			]
		},
		datora: {
			kind: 'SaaS platform',
			summary: 'SaaS platform with a Rails backend and a Vue.js frontend.',
			facts: [
				['Type', 'Software as a service'],
				['Runs in', 'Docker containers'],
				['Ships through', 'AWS CI/CD']
			],
			stack: [
				['Backend', 'Ruby on Rails, Trailblazer'],
				['Frontend', 'Vue.js'],
				['Database', 'MySQL'],
				['Delivery', 'AWS CI/CD, Docker']
			]
		},
		tikkat: {
			kind: 'Event management',
			summary: 'Event management system with integrated SMS services and payment gateways.',
			facts: [
				['Type', 'Event management system'],
				['Messaging', 'SMS services'],
				['Payments', 'Payment gateways']
			],
			stack: [
				['Backend', 'Laravel'],
				['Frontend', 'Vue.js'],
				['Database', 'MySQL'],
				['Integrations', 'SMS services, payment gateways']
			]
		},
		'mds-myanmar': {
			kind: 'Membership app',
			summary: 'Progressive web app for customer registration and membership management.',
			facts: [
				['Type', 'Progressive web app'],
				['Covers', 'Customer registration and membership management']
			],
			stack: [
				['Backend', 'Laravel'],
				['Frontend', 'Vue.js'],
				['Database', 'MySQL']
			]
		},
		'yoma-connect': {
			kind: 'HR management',
			summary: 'Web app for an HR management system.',
			facts: [
				['Type', 'Web application'],
				['Covers', 'HR operations']
			],
			stack: [
				['Backend', 'Laravel'],
				['Frontend', 'Vue.js'],
				['Database', 'MySQL']
			]
		}
	},
	jobs: [
		{
			company: 'Bruntwork',
			role: 'Full-stack developer',
			when: 'Sep 2024 – Oct 2026',
			did: [
				'Built new features for the timekeeping system with cross-functional teams.',
				'Integrated third-party APIs into the timesheet management system.',
				'Designed APIs with the development team and built backend services that hold up at peak times.',
				'Refactored legacy code to make it easier to maintain, and improved the UI and UX.'
			],
			tech: 'Ruby on Rails, SvelteKit, TypeScript, MySQL, REST APIs, Tailwind, Bootstrap'
		},
		{
			company: 'Onenex',
			role: 'Full-stack developer',
			when: 'Nov 2023 – Aug 2024',
			did: [
				'Launched new web application features with cross-functional teams.',
				'Designed APIs with backend developers and integrated third-party services.',
				'Developed backend systems for high-traffic websites and applications.',
				'Refactored legacy code and wrote unit tests.'
			],
			tech: 'Laravel, Ruby on Rails, Vue.js, Nuxt.js, jQuery, TypeScript, MySQL, REST APIs, PWA, Tailwind, Bootstrap'
		},
		{
			company: 'Metateam Myanmar',
			role: 'Full-stack software engineer',
			when: 'Feb 2022 – Oct 2023',
			did: [
				'Developed custom web applications for client needs.',
				'Built responsive interfaces and improved website performance.',
				'Optimized web applications for speed, scalability, and security.',
				'Resolved technical issues with minimal disruption to users.'
			],
			tech: 'Ruby on Rails, Trailblazer, Vue.js, jQuery, MySQL, REST APIs, Docker, CircleCI, Bootstrap'
		}
	],
	skills: [
		['Languages', 'Ruby, PHP, JavaScript, TypeScript'],
		[
			'Frontend',
			'SvelteKit, Vue.js, Nuxt.js, jQuery, HTML, CSS, SCSS, Bootstrap, Tailwind, Vuetify, PrimeVue, PrimeFlex'
		],
		['Backend', 'Ruby on Rails, Trailblazer, Laravel, Node.js, Express.js'],
		['Databases', 'MySQL, PostgreSQL, MongoDB'],
		['APIs and auth', 'REST, JSON, XML, OAuth 2.0'],
		['Delivery', 'Git, GitHub Actions, GitLab pipelines, CircleCI, Docker, Linux'],
		['Ways of working', 'MVC, Lucid architecture, Agile, Scrum']
	],
	languages: [
		['Burmese', 'Native'],
		['English', 'TOEIC 830'],
		['Japanese', 'Basic, N5']
	],
	certifications: [
		{
			name: 'AWS Certified Cloud Practitioner',
			detail: 'Amazon Web Services',
			when: 'March 2026, valid until March 2029'
		},
		{
			name: 'TOEIC Listening & Reading: 830',
			detail: 'Listening 425, Reading 405',
			when: 'April 2026. Personal details are covered.'
		}
	],
	education: {
		degree: 'Bachelor of Computer Science',
		school: 'University of Computer Studies, Yangon'
	},
	ui: {
		skip: 'Skip to content',
		menu: 'Main',
		sections: {
			work: { menu: 'Work', title: 'Projects', other: '制作実績' },
			experience: { menu: 'Experience', title: 'Experience', other: '職務経歴' },
			skills: { menu: 'Skills', title: 'Skills', other: 'スキル' },
			contact: { menu: 'Contact', title: 'Let’s talk', other: 'お問い合わせ' }
		},
		seeWork: 'See my work',
		contactMe: 'Contact me',
		resume: 'Download resume',
		clock: 'Clock showing the current time in Yokohama',
		viewProject: 'View project',
		languages: 'Languages',
		certifications: 'Certifications',
		viewCertificate: 'View certificate',
		education: 'Education',
		backToTop: 'Back to top',
		allProjects: 'All projects',
		problem: 'The problem',
		features: 'Features',
		contributions: 'What I did',
		challenge: 'The hard part',
		results: 'Results',
		stack: 'Built with',
		nextProject: 'Next project',
		contactText: ['Write your message and send it from your own email. You can also find me on ', '.'],
		subject: 'Subject',
		message: 'Message',
		emailApp: 'Open in email app',
		gmail: 'Open in Gmail',
		copyEmail: 'Copy email address',
		status: {
			gmail: 'Gmail opens in a new tab. Check the message there, then send it.',
			app: 'Your email app opens with the message. If nothing happens, use Gmail instead.',
			copied: 'Email address copied',
			blocked: 'Copying is blocked. The address is '
		},
		notFound: 'Page not found',
		error: 'Something went wrong',
		goHome: 'Go to the home page'
	}
};
