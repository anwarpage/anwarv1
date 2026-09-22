'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Lightweight scroll-reveal replacing the former AOS dependency: one
// IntersectionObserver reveals elements with [data-reveal] once, on each
// route change. The `reveal-ready` class on <html> gates the hiding CSS,
// so content stays visible without JavaScript or under reduced motion.
export function RevealProvider() {
	const pathname = usePathname();

	useEffect(() => {
		const root = document.documentElement;
		const content = document.getElementById('site-content');
		const loader = document.querySelector('.app-loader');
		const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
		let cancelled = false;
		let generation = 0;
		let firstFrame = 0;
		let secondFrame = 0;
		let readyObserver: MutationObserver | undefined;
		let revealObserver: IntersectionObserver | undefined;
		const isBlocked = () =>
			root.classList.contains('app-is-loading') || content?.hasAttribute('inert');
		// The loader releases the page only after its fade-out finishes; start
		// revealing as soon as the fade begins so the hidden phase happens
		// behind the loader instead of flashing after it disappears.
		const isLoaderLeaving = () => loader?.classList.contains('app-loader-leaving') ?? false;

		const enable = () => {
			if (motion.matches) return;
			const currentGeneration = generation;
			const start = () => {
				if (cancelled || motion.matches || currentGeneration !== generation) return;
				if (isBlocked() && !isLoaderLeaving()) return;
				readyObserver?.disconnect();
				root.classList.add('reveal-ready');
				// Give the initial hidden styles a paint before revealing.
				firstFrame = requestAnimationFrame(() => {
					secondFrame = requestAnimationFrame(() => {
						if (cancelled || motion.matches) return;
						revealObserver?.disconnect();
						revealObserver = new IntersectionObserver(
							(entries) => {
								for (const entry of entries) {
									if (entry.isIntersecting) {
										entry.target.classList.add('is-revealed');
										revealObserver?.unobserve(entry.target);
									}
								}
							},
							// Offset parity with the previous AOS offset: 32.
							{ rootMargin: '0px 0px -32px 0px', threshold: 0.01 }
						);
						document
							.querySelectorAll('[data-reveal]:not(.is-revealed)')
							.forEach((element) => revealObserver?.observe(element));
					});
				});
			};
			if (isBlocked() && !isLoaderLeaving()) {
				readyObserver = new MutationObserver(start);
				readyObserver.observe(root, { attributes: true, attributeFilter: ['class'] });
				if (content)
					readyObserver.observe(content, { attributes: true, attributeFilter: ['inert'] });
				if (loader) readyObserver.observe(loader, { attributes: true, attributeFilter: ['class'] });
			} else {
				start();
			}
		};
		const syncMotion = () => {
			generation += 1;
			cancelAnimationFrame(firstFrame);
			cancelAnimationFrame(secondFrame);
			readyObserver?.disconnect();
			revealObserver?.disconnect();
			if (motion.matches) root.classList.remove('reveal-ready');
			else void enable();
		};
		syncMotion();
		motion.addEventListener('change', syncMotion);
		return () => {
			cancelled = true;
			readyObserver?.disconnect();
			revealObserver?.disconnect();
			cancelAnimationFrame(firstFrame);
			cancelAnimationFrame(secondFrame);
			motion.removeEventListener('change', syncMotion);
			root.classList.remove('reveal-ready');
		};
	}, [pathname]);

	return null;
}
