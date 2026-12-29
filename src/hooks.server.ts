import type { Handle } from '@sveltejs/kit/hooks';
import { langOf } from '#lib/lang.js';

// Sets <html lang> in the prerendered pages. The layout keeps it right when the language changes.
export const handle: Handle = ({ event, resolve }) =>
	resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', langOf(event.params))
	});
