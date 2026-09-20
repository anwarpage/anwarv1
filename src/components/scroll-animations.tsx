'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// AOS owns window listeners and has no destroy API. Initialize once in the root layout.
let initialized = false;

export function ScrollAnimations() {
	const pathname = usePathname();

	useEffect(() => {
		const root = document.documentElement;
		const content = document.getElementById('site-content');
		const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
		let cancelled = false;
		let generation = 0;
		let firstFrame = 0;
		let secondFrame = 0;
		let readyObserver: MutationObserver | undefined;
		const isBlocked = () =>
			root.classList.contains('app-is-loading') || content?.hasAttribute('inert');

		const enable = async () => {
			if (motion.matches) return;
			const currentGeneration = generation;
			try {
				const { default: aos } = await import('aos');
				if (cancelled || motion.matches || currentGeneration !== generation) return;
				const start = () => {
					if (isBlocked()) return;
					readyObserver?.disconnect();
					root.classList.add('aos-ready');
					// Give the initial styles a paint before AOS reveals visible elements.
					firstFrame = requestAnimationFrame(() => {
						secondFrame = requestAnimationFrame(() => {
							if (cancelled || motion.matches) return;
							if (initialized) {
								aos.refreshHard();
							} else {
								aos.init({
									once: true,
									offset: 32,
									duration: 600,
									delay: 0,
									disableMutationObserver: true
								});
								initialized = true;
							}
						});
					});
				};
				if (isBlocked()) {
					readyObserver = new MutationObserver(start);
					readyObserver.observe(root, { attributes: true, attributeFilter: ['class'] });
					if (content)
						readyObserver.observe(content, { attributes: true, attributeFilter: ['inert'] });
				} else {
					start();
				}
			} catch {
				// Content remains visible if the optional animation chunk fails to load.
				root.classList.remove('aos-ready');
			}
		};
		const syncMotion = () => {
			generation += 1;
			cancelAnimationFrame(firstFrame);
			cancelAnimationFrame(secondFrame);
			readyObserver?.disconnect();
			if (motion.matches) root.classList.remove('aos-ready');
			else void enable();
		};
		syncMotion();
		motion.addEventListener('change', syncMotion);
		return () => {
			cancelled = true;
			readyObserver?.disconnect();
			cancelAnimationFrame(firstFrame);
			cancelAnimationFrame(secondFrame);
			motion.removeEventListener('change', syncMotion);
			root.classList.remove('aos-ready');
		};
	}, [pathname]);

	return null;
}
