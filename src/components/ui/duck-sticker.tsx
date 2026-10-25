import type { ReactNode } from 'react';
import styles from './duck-sticker.module.css';

export type DuckMood = 'happy' | 'wink' | 'focused' | 'confused' | 'love';
type DuckMotion = 'idle' | 'quack';
type StickerVariant = 'sticker' | 'minimal';

const INK = '#10233e';
const BODY = '#3d8af7';
const FLAME_OUTER = '#ff5733';
const FLAME_INNER = '#ffb703';
const ACCENT_GOLD = '#ffb703';
const OUTLINE = '#fff';

// Base coordinates for dino inside 128x120 viewBox
const SILHOUETTE_STAND_CLASSIC =
	'M56 14H90A6 6 0 0 1 96 20V33A4 4 0 0 1 92 37H73V41H86A2.5 2.5 0 0 1 88.5 43.5V44A2.5 2.5 0 0 1 86 46.5H70V55H79A2.5 2.5 0 0 1 81.5 57.5V62.5A2.2 2.2 0 0 1 77 62.5V59.5H70V70C70 77.5 65.5 83.5 59.5 87C58.5 91 58.5 95 58.5 100H63.5A2.5 2.5 0 0 1 66 102.5V103.5A2.5 2.5 0 0 1 63.5 106H54.5A2.5 2.5 0 0 1 52 103.5V90C52 88 50.5 87 48.5 87C46.5 87 45.5 88.5 44.5 91.5C43.5 94.5 43.5 97 43.5 100H48.5A2.5 2.5 0 0 1 51 102.5V103.5A2.5 2.5 0 0 1 48.5 106H39.5A2.5 2.5 0 0 1 37 103.5V88C37 85 35 83 31.5 81C21.5 75.5 15 66 15 54V45A2.5 2.5 0 0 1 20 44.5C21.5 53 26 58 31.5 58C38 58 45.5 49.5 51 40.5V19A5 5 0 0 1 56 14Z';

const SILHOUETTE_STEP_WAVE =
	'M56 14H90A6 6 0 0 1 96 20V33A4 4 0 0 1 92 37H73V41H86A2.5 2.5 0 0 1 88.5 43.5V44A2.5 2.5 0 0 1 86 46.5H70V56H77.5V52.5A2.2 2.2 0 0 1 82 52.5V58A2.5 2.5 0 0 1 79.5 60.5H70V70C70 77.5 65.5 83.5 59.5 87C58.8 90 58.5 92.5 58.5 95H63.5A2.5 2.5 0 0 1 66 97.5V98.5A2.5 2.5 0 0 1 63.5 101H54.5A2.5 2.5 0 0 1 52 98.5V90C52 88 50.5 87 48.5 87C46.5 87 45.5 88.5 44.5 91.5C43.5 94.5 43.5 97 43.5 100H48.5A2.5 2.5 0 0 1 51 102.5V103.5A2.5 2.5 0 0 1 48.5 106H39.5A2.5 2.5 0 0 1 37 103.5V88C37 85 35 83 31.5 81C21.5 75.5 15 66 15 54V45A2.5 2.5 0 0 1 20 44.5C21.5 53 26 58 31.5 58C38 58 45.5 49.5 51 40.5V19A5 5 0 0 1 56 14Z';

const SILHOUETTE_ROAR_RUN =
	'M56 14H90A6 6 0 0 1 96 20V31A4 4 0 0 1 92 35H73V42L86.5 44A2.5 2.5 0 0 1 88.5 46.8V47.3A2.5 2.5 0 0 1 85.8 49.5L70 47.5V55.5H79A2.5 2.5 0 0 1 81.5 58V63A2.2 2.2 0 0 1 77 63V60H70V70C70 77.5 65.5 83.5 59.5 87C58.5 91 58.5 95 58.5 100H63.5A2.5 2.5 0 0 1 66 102.5V103.5A2.5 2.5 0 0 1 63.5 106H54.5A2.5 2.5 0 0 1 52 103.5V90C52 88 50.5 87 48.5 87C46.5 87 45.5 88.5 44.5 91C43.8 92.5 43.5 93.8 43.5 95H48.5A2.5 2.5 0 0 1 51 97.5V98.5A2.5 2.5 0 0 1 48.5 101H39.5A2.5 2.5 0 0 1 37 98.5V88C37 85 35 83 31.5 81C21.5 75.5 15 66 15 54V45A2.5 2.5 0 0 1 20 44.5C21.5 53 26 58 31.5 58C38 58 45.5 49.5 51 40.5V19A5 5 0 0 1 56 14Z';

const FLAME_OUTER_PATH =
	'M95 36C102 30 113 29 121 35C118 37.5 116 39.5 118.5 41.5C124 44 125 49.5 119.5 53C113 57.5 102.5 56.5 95 50.5C97.5 48 97.5 46 95 44C92.5 42 92.5 39 95 36Z';
const FLAME_INNER_PATH =
	'M96 39C101 35.5 108 35.5 112.5 39C110 40.8 110 42.5 112.5 44.2C116 46 115 49.4 110.7 51.2C106.2 53 100.2 52 96 47.7C97.8 45.2 97.8 41.7 96 39Z';

const PAPER_PLANE = 'M98 22L122 13L116 35L108 29L104 34V27L115 18L102 24Z';
const QUESTION = 'M102 15C102 9 112 8 112 14C112 18 107 18 107 22';

type MoodPose = {
	body: string;
	eye: ReactNode;
	extra?: ReactNode;
};

const POSES: Record<DuckMood, MoodPose> = {
	focused: {
		body: SILHOUETTE_ROAR_RUN,
		eye: <path d="M60 19.5L68 21.5V26.5H60Z" fill={OUTLINE} />,
		extra: (
			<g className={styles.flame}>
				<path
					d={FLAME_OUTER_PATH}
					fill={FLAME_OUTER}
					stroke={OUTLINE}
					strokeWidth="6"
					strokeLinejoin="round"
					paintOrder="stroke"
				/>
				<path d={FLAME_INNER_PATH} fill={FLAME_INNER} />
			</g>
		)
	},
	happy: {
		body: SILHOUETTE_STEP_WAVE,
		eye: <rect x="61" y="20" width="6.5" height="6.5" rx="1.6" fill={OUTLINE} />,
		extra: (
			<path
				className={styles.extra}
				d="M106 13L108.2 18.8L114 21L108.2 23.2L106 29L103.8 23.2L98 21L103.8 18.8Z"
				fill={ACCENT_GOLD}
				stroke={OUTLINE}
				strokeWidth="5"
				strokeLinejoin="round"
				paintOrder="stroke"
			/>
		)
	},
	love: {
		body: SILHOUETTE_STEP_WAVE,
		eye: <rect x="61" y="20" width="6.5" height="6.5" rx="1.6" fill={OUTLINE} />,
		extra: (
			<g className={styles.extra}>
				<path
					d={PAPER_PLANE}
					fill={ACCENT_GOLD}
					stroke={OUTLINE}
					strokeWidth="5.5"
					strokeLinejoin="round"
					paintOrder="stroke"
				/>
				<path
					d={PAPER_PLANE}
					fill={ACCENT_GOLD}
					stroke={INK}
					strokeWidth="1.8"
					strokeLinejoin="round"
				/>
			</g>
		)
	},
	wink: {
		body: SILHOUETTE_STAND_CLASSIC,
		eye: (
			<path
				d="M61 20.5L67.5 23.5L61 26.5"
				fill="none"
				stroke={OUTLINE}
				strokeWidth="2.8"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		),
		extra: (
			<g className={styles.extra} fill="none" strokeLinecap="round">
				<path d="M103 16A9 9 0 0 1 110 23" stroke={OUTLINE} strokeWidth="6" />
				<path d="M103 16A9 9 0 0 1 110 23" stroke={ACCENT_GOLD} strokeWidth="2.8" />
				<circle
					cx="103"
					cy="23"
					r="2"
					fill={ACCENT_GOLD}
					stroke={OUTLINE}
					strokeWidth="3"
					paintOrder="stroke"
				/>
			</g>
		)
	},
	confused: {
		body: SILHOUETTE_STAND_CLASSIC,
		eye: (
			<>
				<circle cx="64.5" cy="23.5" r="3.5" fill={OUTLINE} />
				<circle cx="64.5" cy="23.5" r="1.5" fill={INK} />
			</>
		),
		extra: (
			<g className={styles.extra} strokeLinecap="round" fill="none">
				<path d={QUESTION} stroke={OUTLINE} strokeWidth="8" />
				<path d={QUESTION} stroke={INK} strokeWidth="3" />
				<circle
					cx="107"
					cy="28"
					r="2"
					fill={INK}
					stroke={OUTLINE}
					strokeWidth="3"
					paintOrder="stroke"
				/>
			</g>
		)
	}
};

/**
 * Integrated Speech Bubble path for the sticker.
 * Positioned cleanly above the Dino at y: 5..36 with an organic tail pointing to the Dino snout.
 */
function getIntegratedBubblePath(x: number, y: number, w: number, h: number, r: number) {
	return `M ${x + r} ${y} H ${x + w - r} A ${r} ${r} 0 0 1 ${x + w} ${y + r} V ${y + h - r} A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} H 118 L 112 ${y + h + 9} L 105 ${y + h} H ${x + r} A ${r} ${r} 0 0 1 ${x} ${y + h - r} V ${y + r} A ${r} ${r} 0 0 1 ${x + r} ${y} Z`;
}

/**
 * Clean, unified smooth-vector T-Rex mascot.
 * Supports:
 * - `speech`: Renders a designer speech bubble directly integrated into the sticker SVG
 *   with a unified die-cut white outline for hero/page sections.
 * - `speechInverted`: Inverts speech bubble colors for dark/blue surfaces.
 * - `variant="minimal"`: Rendered as a flat, streamlined icon for the loading screen circular badge.
 */
export function DuckSticker({
	mood = 'happy',
	motion,
	variant = 'sticker',
	speech,
	speechInverted = false
}: {
	mood?: DuckMood;
	motion?: DuckMotion;
	variant?: StickerVariant;
	speech?: string;
	speechInverted?: boolean;
}) {
	if (variant === 'minimal') {
		return (
			<svg className={styles.minimal} viewBox="0 0 112 120" aria-hidden="true" focusable="false">
				<path d={SILHOUETTE_STAND_CLASSIC} fill={BODY} />
				<rect x="61" y="20" width="6.5" height="6.5" rx="1.6" fill={OUTLINE} />
			</svg>
		);
	}

	const pose = POSES[mood];

	// Integrated mode: both speech bubble and dino inside a single die-cut SVG
	if (speech) {
		const bubbleX = 6;
		const bubbleY = 5;
		const bubbleW = 188;
		const bubbleH = 31;
		const bubbleR = 9;
		const bubblePath = getIntegratedBubblePath(bubbleX, bubbleY, bubbleW, bubbleH, bubbleR);
		const bubbleBg = speechInverted ? '#ffffff' : INK;
		const bubbleTextColor = speechInverted ? INK : '#ffffff';
		const bubbleBorder = speechInverted ? 'rgba(16, 35, 62, 0.12)' : 'rgba(255, 255, 255, 0.16)';

		return (
			<svg
				className={styles.stickerIntegrated}
				viewBox="0 0 200 156"
				data-motion={motion}
				aria-hidden="true"
				focusable="false"
			>
				{/* Unified die-cut outline enclosing bubble and dino together */}
				<g
					fill={OUTLINE}
					stroke={OUTLINE}
					strokeWidth="9"
					strokeLinejoin="round"
					strokeLinecap="round"
				>
					<path d={bubblePath} />
					<g transform="translate(36, 36)">
						<path d={pose.body} />
					</g>
				</g>

				{/* Dino Character */}
				<g transform="translate(36, 36)">
					<path d={pose.body} fill={BODY} />
					{pose.eye}
					{pose.extra}
				</g>

				{/* Integrated Designer Speech Bubble */}
				<path d={bubblePath} fill={bubbleBg} stroke={bubbleBorder} strokeWidth="1" />
				<text
					x="100"
					y={bubbleY + 20}
					fill={bubbleTextColor}
					fontFamily="var(--font-mono), monospace"
					fontSize="10.8"
					fontWeight="600"
					textAnchor="middle"
					letterSpacing="0.25px"
				>
					{speech}
				</text>
			</svg>
		);
	}

	// Standalone mode: for DuckNote, SiteFooter, NotFound (404), etc.
	return (
		<svg
			className={styles.sticker}
			viewBox="0 0 128 120"
			data-motion={motion}
			aria-hidden="true"
			focusable="false"
		>
			<g className={styles.character}>
				<path
					d={pose.body}
					fill={OUTLINE}
					stroke={OUTLINE}
					strokeWidth="8.5"
					strokeLinejoin="round"
					strokeLinecap="round"
				/>
				<path d={pose.body} fill={BODY} />
				{pose.eye}
			</g>
			{pose.extra}
		</svg>
	);
}
