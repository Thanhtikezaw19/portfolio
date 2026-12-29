<script lang="ts">
	import { asset } from '$app/paths';
	import { art } from '#lib/art.js';
	import { person, text } from '#lib/content/index.js';
	import { homePath, langOf, workPath } from '#lib/lang.js';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();
	const lang = $derived(langOf(params));
	const ui = $derived(text(lang).ui);
	const p = $derived(data.project);
</script>

<svelte:head>
	<title>{p.name} | {person.name}</title>
	<meta name="description" content={p.summary} />
	<meta property="og:title" content="{p.name} | {person.name}" />
	<meta property="og:description" content={p.summary} />
	<meta property="og:type" content="article" />
</svelte:head>

<article>
	<header class="case" style:--h={p.hue}>
		<div class="copy">
			<a class="back" href="{homePath(lang)}#work">{ui.allProjects}</a>
			{#if p.logo}
				<!-- The project name follows as text, so the logo needs no alt text -->
				<span class="logo"><img src={asset(p.logo.src)} alt="" width={p.logo.width} height={p.logo.height} /></span>
			{/if}
			<p class="kind">{p.kind}</p>
			<h1>{p.name}</h1>
			<p class="sum">{p.summary}</p>
			{#if p.links?.length}
				<div class="actions">
					{#each p.links as link (link.url)}
						<a class="btn" href={link.url} target="_blank" rel="noopener">{link.label}</a>
					{/each}
				</div>
			{/if}
		</div>
		<div class="art" style:view-transition-name="art-{p.slug}">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own SVG, no user input -->
			{@html art[p.art]()}
		</div>
	</header>

	<div class="case-body">
		<dl class="facts">
			{#each p.facts as [label, value] (label)}
				<div><dt>{label}</dt><dd>{value}</dd></div>
			{/each}
		</dl>

		{#if p.problem}
			<section><h2>{ui.problem}</h2><p>{p.problem}</p></section>
		{/if}
		{#if p.features?.length}
			<section>
				<h2>{ui.features}</h2>
				<ul class="dots">{#each p.features as item (item)}<li>{item}</li>{/each}</ul>
			</section>
		{/if}
		{#if p.contributions?.length}
			<section>
				<h2>{ui.contributions}</h2>
				<ul class="dots">{#each p.contributions as item (item)}<li>{item}</li>{/each}</ul>
			</section>
		{/if}
		{#if p.challenge}
			<section><h2>{ui.challenge}</h2><p>{p.challenge}</p></section>
		{/if}
		{#if p.results?.length}
			<section>
				<h2>{ui.results}</h2>
				<ul class="dots">{#each p.results as item (item)}<li>{item}</li>{/each}</ul>
			</section>
		{/if}
		<section>
			<h2>{ui.stack}</h2>
			<dl class="layers">
				{#each p.stack as [layer, tools] (layer)}
					<div><dt>{layer}</dt><dd>{tools}</dd></div>
				{/each}
			</dl>
		</section>
		{#each p.screenshots ?? [] as shot (shot.src)}
			<img src={asset(shot.src)} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" />
		{/each}
	</div>
</article>

<a class="next" style:--h={data.next.hue} href={workPath(lang, data.next.slug)}>
	<span>{ui.nextProject}</span>
	<b>{data.next.name}</b>
</a>
