'use client';

import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';

const EXIT_DURATION_MS = 760;
const MINIMUM_DURATION_MS = 1650;
const MAXIMUM_DURATION_MS = 3000;

const loadingMessages = [
	'Finding the signal in the noise.',
	'Teaching data to tell its story.',
	'Connecting dots. Literally.',
	'Turning raw data into something useful.',
	'One more byte, then we are ready.'
] as const;

const glyphs: Record<string, readonly string[]> = {
	a: ['01110', '10001', '00001', '01111', '10001', '10011', '01101'],
	n: ['00000', '00000', '10110', '11001', '10001', '10001', '10001'],
	w: ['00000', '00000', '10001', '10001', '10101', '10101', '01010'],
	r: ['00000', '00000', '10110', '11001', '10000', '10000', '10000'],
	'.': ['0', '0', '0', '0', '0', '0', '1']
};

type PointStyle = CSSProperties & {
	'--point-delay': string;
	'--point-from-x': string;
	'--point-from-y': string;
	'--point-to-x': string;
	'--point-to-y': string;
};

function createDataPoints() {
	const points: Array<{ id: string; style: PointStyle }> = [];
	const word = ['a', 'n', 'w', 'a', 'r', '.'];
	const columnGap = 5.8;
	let cursor = 0;

	word.forEach((character, characterIndex) => {
		const glyph = glyphs[character];
		const width = glyph[0].length;

		glyph.forEach((row, rowIndex) => {
			[...row].forEach((cell, columnIndex) => {
				if (cell !== '1') return;
				const index = points.length;
				const angle = index * 2.39996;
				const radius = 95 + ((index * 41) % 155);
				points.push({
					id: `${characterIndex}-${rowIndex}-${columnIndex}`,
					style: {
						'--point-delay': `${(index % 13) * 9}ms`,
						'--point-from-x': `${(Math.cos(angle) * radius).toFixed(2)}px`,
						'--point-from-y': `${(Math.sin(angle) * radius * 0.68).toFixed(2)}px`,
						'--point-to-x': `${((cursor + columnIndex) * columnGap).toFixed(2)}px`,
						'--point-to-y': `${((rowIndex - 3) * columnGap).toFixed(2)}px`
					}
				});
			});
		});

		cursor += width + (character === '.' ? 0 : 1.45);
	});

	const wordOffset = (((cursor - 1) * columnGap) / 2).toFixed(2);
	return points.map((point) => ({
		...point,
		style: {
			...point.style,
			'--point-to-x': `calc(${point.style['--point-to-x']} - ${wordOffset}px)`
		}
	}));
}

const dataPoints = createDataPoints();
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
	const progressLabelRef = useRef<HTMLSpanElement>(null);
	const progressBarRef = useRef<HTMLSpanElement>(null);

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
				reducedMotion ? 120 : EXIT_DURATION_MS
			);
		};

		const updateProgress = (value: number) => {
			const roundedValue = Math.min(100, Math.round(value));
			if (progressLabelRef.current) {
				progressLabelRef.current.textContent = `${String(roundedValue).padStart(2, '0')}%`;
			}
			if (progressBarRef.current) {
				progressBarRef.current.style.transform = `scaleX(${roundedValue / 100})`;
			}
		};

		const tick = (now: number) => {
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

			updateProgress(progress);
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
			<div className="app-loader-meta" aria-hidden="true">
				<span>Raw data</span>
				<span>Intelligence in progress</span>
			</div>

			<div className="app-loader-convergence" aria-hidden="true">
				<div className="app-loader-points">
					{dataPoints.map((point) => (
						<i key={point.id} style={point.style} />
					))}
				</div>
				<div className="app-loader-wordmark">anwar.</div>
			</div>

			<div className="app-loader-footer">
				<p ref={messageRef} className="app-loader-message">
					{loadingMessages[0]}
				</p>
				<div className="app-loader-progress-meta" aria-hidden="true">
					<span>Loading experience</span>
					<span ref={progressLabelRef}>00%</span>
				</div>
				<div className="app-loader-progress" aria-hidden="true">
					<span ref={progressBarRef} />
				</div>
			</div>
		</div>
	);
}
