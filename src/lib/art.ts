// Project line drawings as SVG strings. Colours come from app.css:
// lines use the project's own tint, "hot" parts use the accent, "face" parts are lightly filled.
// Classes such as "move up" drive the hover motion.

const svg = (body: string) => `<svg viewBox="0 0 480 270" aria-hidden="true">${body}</svg>`;
const plane = (y: number) => `M240 ${y - 50}L396 ${y}L240 ${y + 50}L84 ${y}Z`;

export const art = {
	// Working days in different time zones, crossed by one "now" line
	time: () =>
		svg(
			[[96, 150], [196, 140], [66, 116], [232, 158], [130, 172]]
				.map(([x, w], i) => {
					const y = 55 + i * 40;
					return `<path class="faint" d="M50 ${y}H430"/><g class="move ${i % 2 ? 'right' : 'left'}"><path class="thick" d="M${x} ${y}h${w}"/></g>`;
				})
				.join('') + `<path class="hot" d="M268 28V242"/><circle class="hot dot" cx="268" cy="28" r="4"/>`
		),
	layers: () =>
		svg(
			`<g class="move down"><path class="face" d="${plane(190)}"/></g>
			<path class="face" d="${plane(135)}"/>
			<g class="move up"><path class="face hot" d="${plane(80)}"/></g>`
		),
	ticket: () =>
		svg(
			`<g class="move tilt"><path class="face" d="M92 72h216a14 14 0 0 0 28 0h52a10 10 0 0 1 10 10v106a10 10 0 0 1-10 10h-52a14 14 0 0 0-28 0H92a10 10 0 0 1-10-10V82a10 10 0 0 1 10-10z"/>
			<path class="faint" d="M322 96v78" stroke-dasharray="4 6"/>
			<path d="M112 112h120M112 135h84M112 158h102"/>
			<path class="hot" d="M346 102v66M353 102v66M362 102v66M367 102v66M376 102v66"/></g>`
		),
	card: () =>
		svg(
			`<g class="move down"><rect x="158" y="46" width="236" height="146" rx="12"/></g>
			<g class="move up"><rect class="face solid" x="92" y="78" width="236" height="146" rx="12"/>
			<circle class="hot" cx="130" cy="118" r="17"/>
			<path d="M166 110h112M166 127h72"/><path class="faint" d="M113 192h194" stroke-dasharray="26 12"/></g>`
		),
	people: () =>
		svg(
			`<path class="faint" d="M240 84v96M240 132H118v48M240 132h122v48"/>
			<g class="move up"><circle class="face solid hot" cx="240" cy="64" r="26"/></g>
			${[118, 240, 362].map((x) => `<g class="move down"><circle class="face solid" cx="${x}" cy="200" r="20"/></g>`).join('')}`
		)
};

export type ArtName = keyof typeof art;
