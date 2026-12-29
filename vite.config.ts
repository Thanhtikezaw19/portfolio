import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Folder for scripts, styles, and fonts. _headers has a rule for it, so change both together.
			appDir: 'files',
			// SvelteKit adds a hash for each of its own inline scripts, so no other inline script can run.
			// Styles need 'unsafe-inline' because project colours are set in style attributes.
			csp: {
				mode: 'hash',
				directives: {
					'default-src': ['self'],
					'script-src': ['self'],
					'style-src': ['self', 'unsafe-inline'],
					'img-src': ['self', 'data:'],
					'font-src': ['self', 'data:'],
					'object-src': ['none'],
					'base-uri': ['self'],
					'form-action': ['self', 'mailto:']
				}
			},
			// Every page is prerendered, so only static assets are deployed
			adapter: adapter({ worker: false })
		})
	]
});
