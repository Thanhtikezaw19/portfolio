<script lang="ts">
	// Lit windows: [left, right, top] of each building. Split into groups that switch at different times.
	const buildings = [
		[694, 726, 214], [1133, 1168, 196], [1185, 1224, 164], [1241, 1284, 128], [1324, 1373, 72],
		[596, 622, 274], [776, 802, 268], [886, 918, 260], [1015, 1042, 258], [1089, 1116, 248]
	];
	const windows = ['', '', '', ''];
	buildings.forEach(([left, right, top], b) => {
		for (let y = top; y < 292; y += 11) {
			for (let x = left; x <= right - 3; x += 8) {
				// A fixed pattern, so that the built page and the browser draw the same windows
				const n = (x * 73 + y * 151 + b * 37) % 101;
				if (n < 38) windows[n % 4] += `M${x} ${y}h3.4v2.6h-3.4z`;
			}
		}
	});
</script>

<!-- Minato Mirai in outline: Bay Bridge, the sail-shaped hotel, three stepped towers, Landmark Tower -->
<svg viewBox="0 0 1440 300" aria-hidden="true">
	<!-- Floodlights: each building is brightest at its foot and fades into the night -->
	<defs>
		<linearGradient id="near-light" gradientUnits="userSpaceOnUse" x1="0" y1="300" x2="0" y2="40">
			<stop class="foot" /><stop class="top" offset="1" />
		</linearGradient>
		<linearGradient id="far-light" gradientUnits="userSpaceOnUse" x1="0" y1="300" x2="0" y2="230">
			<stop class="foot dim" /><stop class="top" offset="1" />
		</linearGradient>
	</defs>
	<g class="bridge">
		<path d="M0 278H560" />
		<path d="M118 300V214M130 300V214M118 236H130M410 300V214M422 300V214M410 236H422" />
		<path d="M124 214L0 262M124 214L42 278M124 214L84 278M124 214L164 278M124 214L206 278M124 214L250 278M416 214L290 278M416 214L334 278M416 214L376 278M416 214L456 278M416 214L498 278M416 214L540 278" />
	</g>
	<g class="far">
		<path d="M590 300V268H626V256H664V300M770 300V262H806V246H838V272H880V252H922V300M1010 300V250H1046V266H1084V240H1120V300" />
	</g>
	<g class="near">
		<path d="M690 300V176C738 192 760 240 762 300Z" />
		<path d="M1128 300V190Q1150 178 1172 184V300Z" />
		<path d="M1180 300V156Q1204 142 1228 149V300Z" />
		<path d="M1236 300V120Q1262 104 1288 112V300Z" />
		<path d="M1312 300L1318 60L1324 60V44H1372V60L1378 60L1384 300Z" />
	</g>
	<g class="floors">
		<path d="M690 206H728M690 236H748M690 266H757M1128 220H1172M1128 250H1172M1180 190H1228M1180 225H1228M1180 260H1228M1236 155H1288M1236 195H1288M1236 235H1288M1236 270H1288M1317 100H1379M1316 150H1380M1314 200H1382M1313 250H1383" />
	</g>
	<g class="windows">
		{#each windows as d, i (i)}<path {d} />{/each}
	</g>
	<!-- Red aircraft warning lights, as on every tall building in Japan -->
	<g class="lamps">
		<circle cx="1326" cy="42" r="2.6" /><circle cx="1370" cy="42" r="2.6" />
		<circle cx="1262" cy="106" r="2.2" /><circle cx="124" cy="211" r="2.2" /><circle cx="416" cy="211" r="2.2" />
	</g>
</svg>

<style>
	svg { position: absolute; right: 0; bottom: var(--water); width: max(100%, 900px); fill: none; stroke-linejoin: round; }
	g { stroke: var(--mist); stroke-width: 1; }
	path { vector-effect: non-scaling-stroke; }
	.bridge { stroke: var(--light); stroke-opacity: 0.45; }
	.foot { stop-color: color-mix(in oklab, var(--light) 42%, oklch(0.255 0.037 215)); }
	.foot.dim { stop-color: color-mix(in oklab, var(--light) 26%, oklch(0.255 0.037 215)); }
	.top { stop-color: color-mix(in oklab, var(--light) 9%, oklch(0.255 0.037 215)); }
	.far { fill: url(#far-light); stroke: var(--light); stroke-opacity: 0.25; }
	.near { fill: url(#near-light); stroke: var(--light); stroke-opacity: 0.7; }
	.floors { stroke: var(--light); stroke-opacity: 0.28; }
	.windows { fill: oklch(0.86 0.08 80); stroke: none; }
	.windows path { opacity: 0.85; }
	:global(.lit) .windows path { animation: window 26s infinite; }
	/* Half of the windows take the harbour colour, half stay warm like a real office at night */
	.windows path:nth-child(even) { fill: color-mix(in oklab, var(--light) 70%, white); }
	.windows path:nth-child(2) { animation-delay: -7s; }
	.windows path:nth-child(3) { animation-delay: -13s; }
	.windows path:nth-child(4) { animation-delay: -20s; }
	@keyframes window { 0%, 62% { opacity: 0.85; } 65%, 94% { opacity: 0.15; } 97% { opacity: 0.85; } }
	.lamps { fill: oklch(0.68 0.19 28); stroke: none; animation: lamp 3s ease-in-out infinite; }
	@keyframes lamp { 50% { opacity: 0.25; } }
	@media (max-width: 760px) { svg { right: -16px; } }
</style>
