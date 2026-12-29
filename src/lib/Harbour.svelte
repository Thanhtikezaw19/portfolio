<!-- Minato Mirai in outline: Bay Bridge, the sail-shaped hotel, three stepped towers, Landmark Tower -->
<svg viewBox="0 0 1440 300" aria-hidden="true">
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
	.bridge { stroke-opacity: 0.2; }
	.far { fill: oklch(0.285 0.04 215); stroke-opacity: 0.1; }
	.near { fill: oklch(0.255 0.037 215); stroke-opacity: 0.3; }
	.floors { stroke-opacity: 0.09; }
	.lamps { fill: oklch(0.68 0.19 28); stroke: none; animation: lamp 3s ease-in-out infinite; }
	@keyframes lamp { 50% { opacity: 0.25; } }
	@media (max-width: 760px) { svg { right: -16px; } }
</style>
