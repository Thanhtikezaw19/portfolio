<script lang="ts">
	import { asset } from '$app/paths';
	import Clock from '#lib/Clock.svelte';
	import Contact from '#lib/Contact.svelte';
	import { art } from '#lib/art.js';
	import { certificateImages, periods, person, projects, text, type SectionId } from '#lib/content/index.js';
	import Harbour from '#lib/Harbour.svelte';
	import { lights } from '#lib/lights.js';
	import { langOf, workPath } from '#lib/lang.js';
	import { reveal, spy } from '#lib/scroll.svelte.js';
	import type { PageProps } from './$types';

	let { params }: PageProps = $props();
	const lang = $derived(langOf(params));
	const t = $derived(text(lang));
	const ui = $derived(t.ui);
	// "Than Htike" and "Zaw", so that the rule after the last word can run towards the clock
	const cut = person.name.lastIndexOf(' ');
	const nameLines = [person.name.slice(0, cut), person.name.slice(cut + 1)];
	const certificates = $derived(t.certifications.map((c, i) => ({ ...c, image: certificateImages[i] })));
	const months = Math.max(...periods.map((p) => p.start + p.length));
</script>

<svelte:head>
	<title>{person.name}</title>
	<meta name="description" content="{person.name}. {t.intro}" />
	<meta property="og:title" content="{person.name}, {t.role}" />
	<meta property="og:description" content={t.intro} />
	<meta property="og:type" content="website" />
</svelte:head>

{#snippet heading(id: SectionId)}
	{ui.sections[id].title} <small lang={lang === 'ja' ? 'en' : 'ja'}>{ui.sections[id].other}</small>
{/snippet}

<section class="hero" id="top" {@attach lights}>
	<Harbour />
	<div class="water"></div>
	<div class="intro">
		<h1 aria-label={person.name}>
			{#each nameLines as line (line)}<span><i>{line}</i></span>{/each}
		</h1>
		<p>{t.intro}</p>
		<div class="actions">
			<a class="btn" href="#work">{ui.seeWork}</a>
			<a class="btn quiet" href="#contact">{ui.contactMe}</a>
			<a class="btn quiet" href={asset('resume/Than-Htike-Zaw-Resume.pdf')} download>{ui.resume}</a>
		</div>
	</div>
	<div class="clock-wrap"><Clock /></div>
</section>

<section class="band" id="work" {@attach spy}>
	<h2 class="rise" {@attach reveal}>{@render heading('work')}</h2>
	<div class="projects">
		{#each projects(lang) as p (p.slug)}
			<article class="project rise" style:--h={p.hue} {@attach reveal}>
				<div class="art" style:view-transition-name="art-{p.slug}">
					<!-- eslint-disable-next-line svelte/no-at-html-tags -- our own SVG, no user input -->
					{@html art[p.art]()}
				</div>
				<div class="copy">
					{#if p.logo}
						<!-- The project name follows as text, so the logo needs no alt text -->
						<span class="logo"><img src={asset(p.logo.src)} alt="" width={p.logo.width} height={p.logo.height} /></span>
					{/if}
					<p class="kind">{p.kind}</p>
					<h3><a href={workPath(lang, p.slug)}>{p.name}</a></h3>
					<p>{p.summary}</p>
					<dl class="mini">
						{#each p.stack as [layer, tools] (layer)}
							<div><dt>{layer}</dt><dd>{tools}</dd></div>
						{/each}
					</dl>
					<span class="more" aria-hidden="true">{ui.viewProject}</span>
				</div>
			</article>
		{/each}
	</div>
</section>

<section class="band deep" id="experience" {@attach spy}>
	<h2 class="rise" {@attach reveal}>{@render heading('experience')}</h2>
	<p class="lead rise" {@attach reveal}>
		{t.lead}
	</p>
	<div class="jobs">
		{#each t.jobs as j, i (j.company)}
			<article class="job rise" {@attach reveal}>
				<div class="track" aria-hidden="true">
					<b style:--x="{(periods[i].start / months) * 100}%" style:--w="{(periods[i].length / months) * 100}%"></b>
				</div>
				<div>
					<h3>{j.company}</h3>
					<p>{j.role}</p>
					<p class="when">{j.when}</p>
				</div>
				<div>
					<ul class="dots">
						{#each j.did as item (item)}<li>{item}</li>{/each}
					</ul>
					<p class="tech">{j.tech}</p>
				</div>
			</article>
		{/each}
	</div>
</section>

<section class="band foam" id="skills" {@attach spy}>
	<h2 class="rise" {@attach reveal}>{@render heading('skills')}</h2>
	<dl class="skills">
		{#each t.skills as [group, items], i (i)}
			<div class="rise" {@attach reveal}><dt>{group}</dt><dd>{items}</dd></div>
		{/each}
	</dl>
	<div class="extra">
		<div class="rise wide" {@attach reveal}>
			<h3>{ui.certifications}</h3>
			<ul class="certs">
				{#each certificates as { image, ...c } (image.src)}
					<li style:--ratio={image.width / image.height}>
						<a href={asset(image.src)} target="_blank" rel="noopener" aria-label="{ui.viewCertificate}: {c.name}">
							<img src={asset(image.src)} alt="" width={image.width} height={image.height} loading="lazy" />
						</a>
						<b>{c.name}</b>{c.detail}<br />{c.when}
					</li>
				{/each}
			</ul>
		</div>
		<div class="rise" {@attach reveal}>
			<h3>{ui.languages}</h3>
			<ul>
				{#each t.languages as [language, level] (language)}<li><b>{language}</b> {level}</li>{/each}
			</ul>
		</div>
		<div class="rise" {@attach reveal}>
			<h3>{ui.education}</h3>
			<p><b>{t.education.degree}</b><br />{t.education.school}</p>
		</div>
	</div>
</section>

<section class="band contact" id="contact" {@attach spy}>
	<div class="rise" {@attach reveal}>
		<h2>{@render heading('contact')}</h2>
		<p class="lead">
			{ui.contactText[0]}<a href={person.linkedin} target="_blank" rel="noopener">LinkedIn</a>{ui.contactText[1]}
		</p>
	</div>
	<div class="rise" {@attach reveal}><Contact /></div>
	<div class="water"></div>
</section>
