/** The home page section in the middle of the screen, used by the menu */
export const current = $state({ section: '' });

/** Fades an element in the first time it scrolls into view */
export function reveal(node: HTMLElement) {
	const io = new IntersectionObserver(
		(entries) => {
			if (entries.some((e) => e.isIntersecting)) {
				node.classList.add('in');
				io.disconnect();
			}
		},
		{ rootMargin: '0px 0px -8% 0px' }
	);
	io.observe(node);
	return () => io.disconnect();
}

/** Reports the section to the menu while it crosses the middle of the screen */
export function spy(node: HTMLElement) {
	const leave = () => {
		if (current.section === node.id) current.section = '';
	};
	const io = new IntersectionObserver(
		(entries) => {
			if (entries[entries.length - 1].isIntersecting) current.section = node.id;
			else leave();
		},
		{ rootMargin: '-45% 0px -55% 0px' }
	);
	io.observe(node);
	return () => {
		io.disconnect();
		leave();
	};
}
