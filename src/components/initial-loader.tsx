'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

const EXIT_DURATION_MS = 320;
const MINIMUM_DURATION_MS = 1550;
const MAXIMUM_DURATION_MS = 2800;
const MESSAGE_REVEAL_DELAY_MS = 350;
const MESSAGE_FADE_MS = 160;

const loadingMessages = [
	'Training the model to blame the dataset…',
	'The neural network is pretending to understand.',
	'Asking the data nicely to become insights.',
	'One more epoch. Famous last words.',
	'Cleaning data that swore it was already clean.',
	'Teaching machines to make confident guesses.',
	'Plot twist: it was data leakage.',
	'Racing the model toward a lower loss…'
] as const;

function waitForPageLoad(signal: AbortSignal) {
	if (document.readyState === 'complete') return Promise.resolve();

	return new Promise<void>((resolve) => {
		window.addEventListener('load', () => resolve(), { once: true, signal });
	});
}

export function InitialLoader() {
	const loaderRef = useRef<HTMLDivElement>(null);
	const messageRef = useRef<HTMLParagraphElement>(null);
	const raceRef = useRef<HTMLDivElement>(null);
	const userRacerRef = useRef<HTMLSpanElement>(null);
	const duckRacerRef = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		const loader = loaderRef.current;
		if (!loader) return;
		loader.hidden = false;
		loader.classList.remove('app-loader-leaving');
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
		let deadlineTimer = 0;
		let removeTimer = 0;
		let messageRevealTimer = 0;
		let messageSwapTimer = 0;
		let cancelled = false;
		let raceFinished = false;

		if (messageRef.current) {
			messageRef.current.textContent = 'Loading . . .';
		}
		messageRevealTimer = window.setTimeout(() => {
			messageRef.current?.classList.add('app-loader-message-changing');
			messageSwapTimer = window.setTimeout(() => {
				if (!messageRef.current || cancelled) return;
				messageRef.current.textContent =
					loadingMessages[Math.floor(Math.random() * loadingMessages.length)];
				messageRef.current.classList.add('app-loader-message-humor');
				messageRef.current.classList.remove('app-loader-message-changing');
			}, MESSAGE_FADE_MS);
		}, MESSAGE_REVEAL_DELAY_MS);
		document.documentElement.classList.add('app-is-loading');
		document.body.setAttribute('aria-busy', 'true');
		siteContent?.setAttribute('inert', '');

		const startLeaving = () => {
			if (hasStartedLeaving || cancelled) return;
			hasStartedLeaving = true;
			cancelAnimationFrame(animationFrame);
			window.clearTimeout(completeTimer);
			window.clearTimeout(deadlineTimer);
			loader.classList.add('app-loader-leaving');
			removeTimer = window.setTimeout(
				() => {
					if (cancelled) return;
					// Keep the server-rendered tree in place while other boundaries hydrate.
					loader.hidden = true;
					document.documentElement.classList.remove('app-is-loading');
					document.body.removeAttribute('aria-busy');
					siteContent?.removeAttribute('inert');
				},
				reducedMotion ? 100 : EXIT_DURATION_MS
			);
		};

		const updateRace = (value: number) => {
			const normalizedValue = Math.min(100, Math.max(0, value));
			const userPosition = 4 + normalizedValue * 0.88;
			const duckPosition = Math.min(
				89,
				Math.max(
					4,
					4 +
						normalizedValue * 0.86 +
						Math.sin(normalizedValue * 0.13) * 3 -
						Math.max(0, normalizedValue - 78) * 0.32
				)
			);

			if (userRacerRef.current) userRacerRef.current.style.left = `${userPosition}%`;
			if (duckRacerRef.current) duckRacerRef.current.style.left = `${duckPosition}%`;
			if (normalizedValue >= 99 && !raceFinished) {
				raceFinished = true;
				raceRef.current?.classList.add('app-loader-race-finished');
			}
		};

		const tick = (now: number) => {
			if (cancelled || hasStartedLeaving) return;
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

			updateRace(progress);
			if (progress >= 100) {
				completeTimer = window.setTimeout(startLeaving, reducedMotion ? 0 : 180);
				return;
			}
			animationFrame = requestAnimationFrame(tick);
		};

		// A throttled animation frame must not keep the rest of the site inert.
		deadlineTimer = window.setTimeout(
			() => {
				updateRace(100);
				startLeaving();
			},
			maximumDuration + (reducedMotion ? 0 : 500)
		);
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
			window.clearTimeout(deadlineTimer);
			window.clearTimeout(removeTimer);
			window.clearTimeout(messageRevealTimer);
			window.clearTimeout(messageSwapTimer);
			document.documentElement.classList.remove('app-is-loading');
			document.body.removeAttribute('aria-busy');
			siteContent?.removeAttribute('inert');
		};
	}, []);

	return (
		<div ref={loaderRef} className="app-loader" role="status" aria-live="polite">
			<div className="app-loader-content">
				<div ref={raceRef} className="app-loader-race" aria-hidden="true">
					<span className="app-loader-finish-line" />
					<div className="app-loader-race-lane">
						<span ref={userRacerRef} className="app-loader-racer app-loader-racer-user">
							<span className="app-loader-racer-face">
								<Image src="/documents/profile-2.avif" alt="" width={48} height={48} preload />
							</span>
						</span>
					</div>
					<div className="app-loader-race-lane">
						<span ref={duckRacerRef} className="app-loader-racer app-loader-racer-duck">
							<span className="app-loader-racer-face">
								<svg viewBox="0 0 64 48">
									<path d="M18 20c0-9 7-16 16-16 8 0 14 5 16 12l10 4-10 5c-1 10-9 18-20 18H18C10 43 4 37 4 29c0-5 3-9 7-12 1 2 4 3 7 3Z" />
									<circle cx="39" cy="14" r="2.2" />
									<path className="app-loader-duck-beak" d="m50 16 10 4-10 5Z" />
								</svg>
							</span>
						</span>
					</div>
				</div>

				<p ref={messageRef} className="app-loader-message">
					Loading . . .
				</p>
			</div>
		</div>
	);
}
