<script lang="ts">
	import { page } from '$app/state';
	import { text } from '#lib/content/index.js';
	import { homePath, langOf } from '#lib/lang.js';

	const lang = $derived(langOf(page.params));
	const ui = $derived(text(lang).ui);
</script>

<svelte:head><title>{ui.notFound}</title></svelte:head>

<section class="band lost">
	<h1>{page.status === 404 ? ui.notFound : ui.error}</h1>
	<div class="actions"><a class="btn" href={homePath(lang)}>{ui.goHome}</a></div>
</section>
