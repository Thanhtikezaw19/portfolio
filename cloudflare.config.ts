import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'portfolio',
		compatibilityDate: '2026-12-17',
		// With a domain set, the workers.dev address turns off by default
		domains: ['thanhtikezaw.dev', 'www.thanhtikezaw.dev']
	}
});
