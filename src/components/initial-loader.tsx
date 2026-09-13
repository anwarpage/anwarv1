'use client';

import { useEffect, useRef, useState } from 'react';

const EXIT_DURATION_MS = 680;
const MINIMUM_DURATION_MS = 1550;
const MAXIMUM_DURATION_MS = 2800;

const loadingMessages = [
	'Deploying downhill. What could go wrong?',
	'Taking the scenic route to production…',
	'The tests passed. Suspicious.',
	'It worked on my machine five minutes ago.',
	'Clearing cache. Emotionally, too.'
] as const;

type LoaderPhase = 'visible' | 'leaving' | 'hidden';

function waitForPageLoad(signal: AbortSignal) {
	if (document.readyState === 'complete') return Promise.resolve();

	return new Promise<void>((resolve) => {
		window.addEventListener('load', () => resolve(), { once: true, signal });
	});
}

export function InitialLoader() {
	const [phase, setPhase] = useState<LoaderPhase>('visible');
	const messageRef = useRef<HTMLParagraphElement>(null);

	useEffect(() => {
		const startedAt = performance.now();
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const siteContent = document.getElementById('site-content');
		const abortController = new AbortController();
		const minimumDuration = reducedMotion ? 0 : MINIMUM_DURATION_MS;
		const maximumDuration = reducedMotion ? 400 : MAXIMUM_DURATION_MS;
		let assetsReady = false;
		let hasStartedLeaving = false;
		let progress = 0;
		let previousFrame = startedAt;
		let animationFrame = 0;
		let completeTimer = 0;
		let removeTimer = 0;
		let cancelled = false;

		if (messageRef.current) {
			messageRef.current.textContent =
				loadingMessages[Math.floor(Math.random() * loadingMessages.length)];
		}
		document.documentElement.classList.add('app-is-loading');
		document.body.setAttribute('aria-busy', 'true');
		siteContent?.setAttribute('inert', '');

		const startLeaving = () => {
			if (hasStartedLeaving || cancelled) return;
			hasStartedLeaving = true;
			setPhase('leaving');
			removeTimer = window.setTimeout(
				() => setPhase('hidden'),
				reducedMotion ? 100 : EXIT_DURATION_MS
			);
		};

		const tick = (now: number) => {
			const elapsed = now - startedAt;
			const frameDuration = Math.min(40, now - previousFrame);
			const canComplete = (assetsReady && elapsed >= minimumDuration) || elapsed >= maximumDuration;
			previousFrame = now;

			if (canComplete) {
				progress = Math.min(100, progress + frameDuration * 0.018);
			} else {
				const waitingProgress = minimumDuration
					? Math.min(92, (elapsed / minimumDuration) * 92)
					: Math.min(92, (elapsed / maximumDuration) * 92);
				progress = Math.max(progress, waitingProgress);
			}

			if (progress >= 100) {
				completeTimer = window.setTimeout(startLeaving, reducedMotion ? 0 : 180);
				return;
			}
			animationFrame = requestAnimationFrame(tick);
		};

		const fontsReady = document.fonts?.ready ?? Promise.resolve();
		void Promise.all([waitForPageLoad(abortController.signal), fontsReady]).then(() => {
			if (!cancelled) assetsReady = true;
		});
		animationFrame = requestAnimationFrame(tick);

		return () => {
			cancelled = true;
			abortController.abort();
			cancelAnimationFrame(animationFrame);
			window.clearTimeout(completeTimer);
			window.clearTimeout(removeTimer);
			document.documentElement.classList.remove('app-is-loading');
			document.body.removeAttribute('aria-busy');
			siteContent?.removeAttribute('inert');
		};
	}, []);

	useEffect(() => {
		if (phase !== 'hidden') return;

		document.documentElement.classList.remove('app-is-loading');
		document.body.removeAttribute('aria-busy');
		document.getElementById('site-content')?.removeAttribute('inert');
	}, [phase]);

	if (phase === 'hidden') return null;

	return (
		<div
			className={`app-loader ${phase === 'leaving' ? 'app-loader-leaving' : ''}`}
			role="status"
			aria-live="polite"
			aria-label="Loading Anwar.dev"
		>
			<div className="app-loader-content">
				<div className="app-loader-scene" aria-hidden="true">
					<svg className="app-loader-slide" viewBox="0 0 240 104">
						<path
							className="app-loader-slide-rail"
							d="M44 31h22c26 0 33 12 47 32 14 19 30 26 55 26h36"
						/>
						<path
							className="app-loader-slide-ladder"
							d="M46 32v57M65 32v57M46 48h19M46 64h19M46 80h19"
						/>
						<ellipse
							className="app-loader-ripple app-loader-ripple-one"
							cx="198"
							cy="91"
							rx="18"
							ry="3.5"
						/>
						<ellipse
							className="app-loader-ripple app-loader-ripple-two"
							cx="198"
							cy="91"
							rx="11"
							ry="2"
						/>
					</svg>
					<span className="app-loader-duck">
						<svg viewBox="0 0 64 48">
							<path d="M18 20c0-9 7-16 16-16 8 0 14 5 16 12l10 4-10 5c-1 10-9 18-20 18H18C10 43 4 37 4 29c0-5 3-9 7-12 1 2 4 3 7 3Z" />
							<circle cx="39" cy="14" r="2.2" />
							<path className="app-loader-duck-beak" d="m50 16 10 4-10 5Z" />
						</svg>
					</span>
				</div>

				<p ref={messageRef} className="app-loader-message">
					{loadingMessages[0]}
				</p>
			</div>
		</div>
	);
}
