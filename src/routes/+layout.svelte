<script lang="ts">
	import '@fontsource/zen-kaku-gothic-new/latin-400.css';
	import '@fontsource/zen-kaku-gothic-new/latin-500.css';
	import '@fontsource/zen-kaku-gothic-new/latin-700.css';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { person, text, type SectionId } from '#lib/content/index.js';
	import { homePath, langOf, workPath } from '#lib/lang.js';
	import { current } from '#lib/scroll.svelte.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	let y = $state(0);
	const lang = $derived(langOf(page.params));
	const other = $derived(lang === 'ja' ? 'en' : 'ja');
	const ui = $derived(text(lang).ui);
	const home = $derived(homePath(lang));
	const sections: SectionId[] = ['work', 'experience', 'skills', 'contact'];

	// The same page in the other language
	const switchPath = $derived(
		'slug' in page.params && page.params.slug ? workPath(other, page.params.slug) : homePath(other)
	);

	$effect(() => {
		document.documentElement.lang = lang;
	});

	// Links within the page scroll smoothly. A new page starts at its top at once.
	function smoothWithinPage(event: MouseEvent) {
		const link = (event.target as Element).closest?.('a');
		if (!link?.hash || link.pathname !== location.pathname) return;
		const root = document.documentElement;
		root.classList.add('smooth');
		addEventListener('scrollend', () => root.classList.remove('smooth'), { once: true });
	}

	onNavigate((navigation) => {
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;

		// The project illustration moves between the card and the project page
		if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		return new Promise((done) => {
			document.startViewTransition(async () => {
				done();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:window bind:scrollY={y} onclickcapture={smoothWithinPage} />
<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a class="skip" href="#main">{ui.skip}</a>

<header class={["nav", { solid: y > 40 }]}>
	<a class="brand" href={home}>{person.name}</a>
	<nav aria-label={ui.menu}>
		{#each sections as id (id)}
			<a href="{home}#{id}" aria-current={current.section === id ? 'true' : undefined}>{ui.sections[id].menu}</a>
		{/each}
		<!-- reset="false" keeps the reader's place on the page -->
		<a
			class="lang"
			href={switchPath}
			hreflang={other}
			data-sveltekit-reset="false"
			aria-label={lang === 'ja' ? 'EN: View this page in English' : 'JP: このページを日本語で見る'}
		>
			<span class={{ on: lang === 'en' }}>EN</span><span class={{ on: lang === 'ja' }}>JP</span>
		</a>
	</nav>
</header>

<main id="main">
	{@render children()}
</main>

<footer>
	<span>{person.name}</span>
	<a href="#main">{ui.backToTop}</a>
</footer>
