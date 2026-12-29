// Harbour lights: the hue moves on every 10 seconds, in step with the clock. CSS fades between them.
// Lightness and chroma stay equal, so no colour is brighter than the others. Hue 45 is left out:
// it is the accent, and the seconds on the clock would disappear in it.
const hues = [200, 250, 300, 350, 95, 150];

export function lights(node: HTMLElement) {
	// People who ask for less motion keep the first colour
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	let timer: ReturnType<typeof setTimeout>;
	const change = () => {
		const step = Math.floor(Date.now() / 10_000);
		node.style.setProperty('--light', `oklch(.8 .12 ${hues[step % hues.length]})`);
		timer = setTimeout(change, 10_000 - (Date.now() % 10_000));
	};

	// Nothing runs while the harbour is off the screen
	const observer = new IntersectionObserver(([entry]) => {
		clearTimeout(timer);
		node.classList.toggle('lit', entry.isIntersecting);
		if (entry.isIntersecting) change();
	});
	observer.observe(node);
	return () => {
		clearTimeout(timer);
		observer.disconnect();
	};
}
