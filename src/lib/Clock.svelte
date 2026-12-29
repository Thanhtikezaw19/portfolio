<script lang="ts">
	import { page } from '$app/state';
	import { text } from '#lib/content/index.js';
	import { langOf } from '#lib/lang.js';

	// The Cosmo Clock in Yokohama, reduced to lines: 60 spokes, one for each second.
	const format = new Intl.DateTimeFormat('en-GB', {
		timeZone: 'Asia/Tokyo',
		hour: '2-digit',
		minute: '2-digit'
	});
	const spokes = Array.from({ length: 60 }, (_, i) => i);

	// Empty until the page runs in the browser, because the HTML is built in advance
	let now = $state<Date>();
	const second = $derived(now ? now.getSeconds() : -1);

	$effect(() => {
		let timer: ReturnType<typeof setTimeout>;
		const tick = () => {
			now = new Date();
			timer = setTimeout(tick, 1000 - (Date.now() % 1000));
		};
		tick();
		return () => clearTimeout(timer);
	});
</script>

<div class="clock" role="img" aria-label={text(langOf(page.params)).ui.clock}>
	<svg viewBox="-170 -170 340 360">
		<path class="legs" d="M-46 68L-96 190M46 68L96 190" />
		<circle r="150" />
		<circle r="82" />
		{#each spokes as i (i)}
			<line class={{ on: i <= second, now: i === second }} y1="-90" y2="-142" transform="rotate({i * 6})" />
		{/each}
	</svg>
	<svg class="cabins" viewBox="-170 -170 340 360">
		{#each spokes as i (i)}
			<circle r={i % 5 ? 1.6 : 3.4} cy="-164" transform="rotate({i * 6})" />
		{/each}
	</svg>
	<p class={{ ready: now }}><b>{now ? format.format(now) : ''}</b><span lang="ja">横浜</span></p>
</div>

<style>
	.clock { position: relative; aspect-ratio: 340 / 360; }
	svg { position: absolute; inset: 0; width: 100%; height: 100%; fill: none; }
	svg > circle { stroke: var(--light); stroke-opacity: 0.6; stroke-width: 0.8; }
	.legs { stroke: var(--light); stroke-opacity: 0.55; stroke-width: 2; stroke-linecap: round; }
	line { stroke: var(--light); stroke-opacity: 0.32; stroke-width: 1; transition: stroke-opacity 0.5s; }
	line.on { stroke: var(--accent); stroke-opacity: 0.85; }
	line.now { stroke-opacity: 1; stroke-width: 2.4; }
	/* Only this layer turns, so the browser can move it without redrawing */
	.cabins { transform-origin: 50% 47.22%; will-change: transform; animation: turn 240s linear infinite; }
	.cabins circle { fill: color-mix(in oklch, var(--light) 80%, white); stroke: none; }
	p { position: absolute; inset: 0 0 5.56%; display: grid; place-content: center; justify-items: center; color: var(--soft); font-size: clamp(13px, 1.1vw, 16px); opacity: 0; transition: opacity 0.6s; }
	p.ready { opacity: 1; }
	span { letter-spacing: 0.3em; margin-right: -0.3em; }
	b { color: var(--text); font-size: clamp(38px, 4.4vw, 68px); font-weight: 500; line-height: 1.1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
	@keyframes turn { to { transform: rotate(1turn); } }
</style>
