import type { ReactNode } from 'react';
import styles from './duck-sticker.module.css';

export type DuckMood = 'happy' | 'wink' | 'focused' | 'confused' | 'love';
type DuckMotion = 'idle' | 'quack';

const INK = '#10233e';
const BODY = '#3d8af7';
const BODY_SHADE = '#2c6bd1';
const BODY_LIGHT = '#6aa6ff';
const BEAK = '#ffb23f';
const BEAK_SHADE = '#f08a24';
const BLUSH = '#ffa3b8';
const HEART = '#ff4d6d';
const OUTLINE = '#fff';

const BODY_SHAPE = { cx: 58, cy: 86, rx: 36, ry: 22 } as const;
const HEAD_SHAPE = { cx: 64, cy: 48, r: 28 } as const;

const TAIL = 'M30 82C20 80 13 70 14 58c7 5 15 8 24 9Z';
const TUFT_BACK = 'M66 21c1-6 6-9 11-8-3 2-4 5-4 9Z';
const TUFT_FRONT = 'M58 22c-3-8 1-16 9-17-2 4-1 9 3 13Z';
const BEAK_UPPER = 'M86 45c8-5 19-4 23 2-4 5-14 7-23 5Z';
const BEAK_LOWER = 'M87 52c7 1 15 1 19 3-3 6-12 8-19 4Z';
const WING = 'M74 82c-5-10-24-12-36-3 6 0 9 3 12 6 8 6 20 4 24-3Z';
const QUESTION = 'M96 16c0-6 10-7 10-1 0 4-5 4-5 8';

/** Builds a heart path centred on (x, y); `s` scales it (1 ≈ 9 units wide). */
function heart(x: number, y: number, s: number) {
	const at = (offset: number) => Number((offset * s).toFixed(2));
	const tip = y + at(3.2);
	return `M${x} ${tip}C${x - at(6)} ${y - at(0.5)} ${x - at(3.6)} ${y - at(4.5)} ${x} ${y - at(1.8)}C${x + at(3.6)} ${y - at(4.5)} ${x + at(6)} ${y - at(0.5)} ${x} ${tip}Z`;
}

const openEyes = (
	<>
		<ellipse cx="60" cy="44" rx="4.2" ry="5.6" />
		<ellipse cx="78" cy="44" rx="4.2" ry="5.6" />
		<circle cx="61.6" cy="41.6" r="1.6" fill={OUTLINE} />
		<circle cx="79.6" cy="41.6" r="1.6" fill={OUTLINE} />
	</>
);

const strokeProps = {
	fill: 'none',
	stroke: INK,
	strokeWidth: 2.6,
	strokeLinecap: 'round'
} as const;

const EYES: Record<DuckMood, ReactNode> = {
	happy: openEyes,
	wink: (
		<>
			<ellipse cx="60" cy="44" rx="4.2" ry="5.6" />
			<circle cx="61.6" cy="41.6" r="1.6" fill={OUTLINE} />
			<path d="M73 46q5-6 10 0" {...strokeProps} />
		</>
	),
	focused: (
		<>
			<path d="M55.5 42a4.5 4.5 0 0 0 9 0Z" />
			<path d="M73.5 42a4.5 4.5 0 0 0 9 0Z" />
			<path d="M55 35.5l9 3M83 35.5l-9 3" {...strokeProps} />
		</>
	),
	confused: (
		<>
			<ellipse cx="60" cy="45" rx="3" ry="3.6" />
			<ellipse cx="78" cy="44" rx="5" ry="6.4" />
			<circle cx="80" cy="41.2" r="1.8" fill={OUTLINE} />
			<path d="M55 38.5l9 1M72 34q6-4 12 0" {...strokeProps} />
		</>
	),
	love: (
		<g fill={HEART}>
			<path d={heart(60, 44, 1.35)} />
			<path d={heart(78, 44, 1.6)} />
		</g>
	)
};

/** Floating props drawn outside the silhouette, each with its own die-cut outline. */
const EXTRAS: Partial<Record<DuckMood, ReactNode>> = {
	confused: (
		<g className={styles.extra} strokeLinecap="round" fill="none">
			<path d={QUESTION} stroke={OUTLINE} strokeWidth="9" />
			<path d={QUESTION} stroke={INK} strokeWidth="3.4" />
			<circle
				cx="101"
				cy="29"
				r="2.2"
				fill={INK}
				stroke={OUTLINE}
				strokeWidth="3"
				paintOrder="stroke"
			/>
		</g>
	),
	love: (
		<path
			className={styles.extra}
			d={heart(102, 20, 1.6)}
			fill={HEART}
			stroke={OUTLINE}
			strokeWidth="5"
			strokeLinejoin="round"
			paintOrder="stroke"
		/>
	)
};

const BLINKING_MOODS: ReadonlySet<DuckMood> = new Set(['happy', 'focused', 'confused']);

/**
 * Decorative rubber-duck mascot drawn as a die-cut sticker: a white outline pass
 * sits beneath the coloured artwork so it reads on any background.
 */
export function DuckSticker({ mood = 'happy', motion }: { mood?: DuckMood; motion?: DuckMotion }) {
	return (
		<svg
			className={styles.sticker}
			viewBox="0 0 120 120"
			data-motion={motion}
			aria-hidden="true"
			focusable="false"
		>
			<g fill={OUTLINE} stroke={OUTLINE} strokeWidth="8" strokeLinejoin="round">
				<path d={TAIL} />
				<ellipse {...BODY_SHAPE} />
				<circle {...HEAD_SHAPE} />
				<path d={TUFT_BACK} />
				<path d={TUFT_FRONT} />
				<path d={BEAK_UPPER} />
				<path className={styles.beakLower} d={BEAK_LOWER} />
			</g>

			<path d={TAIL} fill={BODY} />
			<ellipse {...BODY_SHAPE} fill={BODY} />
			<ellipse cx="62" cy="95" rx="20" ry="9" fill={BODY_LIGHT} />
			<path d={WING} fill={BODY_SHADE} />
			<path d={TUFT_BACK} fill={BODY_SHADE} />
			<path d={TUFT_FRONT} fill={BODY} />
			<circle {...HEAD_SHAPE} fill={BODY} />
			<ellipse
				cx="49"
				cy="33"
				rx="7"
				ry="3.6"
				transform="rotate(-38 49 33)"
				fill={OUTLINE}
				fillOpacity="0.4"
			/>
			<g fill={BLUSH} fillOpacity="0.9">
				<ellipse cx="54" cy="60" rx="4" ry="2.6" />
				<ellipse cx="80" cy="60" rx="5" ry="3" />
			</g>
			<path className={styles.beakLower} d={BEAK_LOWER} fill={BEAK_SHADE} />
			<path d={BEAK_UPPER} fill={BEAK} />

			<g className={BLINKING_MOODS.has(mood) ? styles.eyes : undefined} fill={INK}>
				{EYES[mood]}
			</g>
			{EXTRAS[mood]}
		</svg>
	);
}
