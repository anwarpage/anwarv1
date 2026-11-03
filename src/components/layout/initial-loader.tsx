'use client';

import Image from 'next/image';
import { DuckSticker } from '@/components/ui/duck-sticker';
import { useEffect, useRef } from 'react';
import { initialLoadingLabel, loadingMessages } from '@/content/loader';
import { profile } from '@/content/site';

const EXIT_DURATION_MS = 240;
const MINIMUM_DURATION_MS = 450;
const MAXIMUM_DURATION_MS = 950;
const MESSAGE_REVEAL_DELAY_MS = 180;
const MESSAGE_FADE_MS = 120;
const SESSION_KEY = 'anwar_loader_seen';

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

		const siteContent = document.getElementById('site-content');
		let alreadySeen = false;
		try {
			alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === '1';
		} catch {
			// Ignore sessionStorage restrictions
		}

		if (alreadySeen) {
			loader.hidden = true;
			document.documentElement.classList.remove('app-is-loading');
			document.body.removeAttribute('aria-busy');
			siteContent?.removeAttribute('inert');
			return;
		}

		loader.hidden = false;
		loader.classList.remove('app-loader-leaving');
		const startedAt = performance.now();
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const abortController = new AbortController();
		const minimumDuration = reducedMotion ? 0 : MINIMUM_DURATION_MS;
		const maximumDuration = reducedMotion ? 200 : MAXIMUM_DURATION_MS;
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
			messageRef.current.textContent = initialLoadingLabel;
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
			try {
				window.sessionStorage.setItem(SESSION_KEY, '1');
			} catch {
				// Ignore sessionStorage restrictions
			}
			cancelAnimationFrame(animationFrame);
			window.clearTimeout(completeTimer);
			window.clearTimeout(deadlineTimer);
			loader.classList.add('app-loader-leaving');
			removeTimer = window.setTimeout(
				() => {
					if (cancelled) return;
					loader.hidden = true;
					document.documentElement.classList.remove('app-is-loading');
					document.body.removeAttribute('aria-busy');
					siteContent?.removeAttribute('inert');
				},
				reducedMotion ? 80 : EXIT_DURATION_MS
			);
		};

		const updateRace = (value: number) => {
			const normalizedValue = Math.min(100, Math.max(0, value));
			const userProgress = normalizedValue * 0.95;
			const duckProgress = Math.min(
				92,
				Math.max(
					0,
					normalizedValue * 0.93 +
						Math.sin(normalizedValue * 0.13) * 3 -
						Math.max(0, normalizedValue - 78) * 0.34
				)
			);

			userRacerRef.current?.style.setProperty('--racer-progress', userProgress.toFixed(2));
			duckRacerRef.current?.style.setProperty('--racer-progress', duckProgress.toFixed(2));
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
				progress = Math.min(100, progress + frameDuration * 0.045);
			} else {
				const waitingProgress = minimumDuration
					? Math.min(92, (elapsed / minimumDuration) * 92)
					: Math.min(92, (elapsed / maximumDuration) * 92);
				progress = Math.max(progress, waitingProgress);
			}

			updateRace(progress);
			if (progress >= 100) {
				completeTimer = window.setTimeout(startLeaving, reducedMotion ? 0 : 90);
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
			maximumDuration + (reducedMotion ? 0 : 250)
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
								<Image
									src={profile.photoSecondary}
									alt=""
									width={48}
									height={48}
									sizes="48px"
									preload
								/>
							</span>
						</span>
					</div>
					<div className="app-loader-race-lane">
						<span ref={duckRacerRef} className="app-loader-racer app-loader-racer-duck">
							<span className="app-loader-racer-face">
								<DuckSticker variant="minimal" />
							</span>
						</span>
					</div>
				</div>

				<p ref={messageRef} className="app-loader-message">
					{initialLoadingLabel}
				</p>
			</div>
		</div>
	);
}
