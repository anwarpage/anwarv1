'use client';

import { useId, type ReactNode } from 'react';
import styles from './home-artwork.module.css';

export type ArtworkKind = 'project' | 'writing' | 'contact' | 'error';

const INK = '#10233e';
const PAPER = '#ffffff';
const DINO_BLUE = '#3d8af7';
const CORAL = '#ef5a46';
const GOLD = '#ffbf1f';
const GREEN = '#4fb05e';
const GREEN_DARK = '#378341';

/* The mascot itself is unchanged: same body paths, eyes and props as before. */
const DINO_STAND_BODY =
	'M56 14H90A6 6 0 0 1 96 20V33A4 4 0 0 1 92 37H73V41H86A2.5 2.5 0 0 1 88.5 43.5V44A2.5 2.5 0 0 1 86 46.5H70V55H79A2.5 2.5 0 0 1 81.5 57.5V62.5A2.2 2.2 0 0 1 77 62.5V59.5H70V70C70 77.5 65.5 83.5 59.5 87C58.5 91 58.5 95 58.5 100H63.5A2.5 2.5 0 0 1 66 102.5V103.5A2.5 2.5 0 0 1 63.5 106H54.5A2.5 2.5 0 0 1 52 103.5V90C52 88 50.5 87 48.5 87C46.5 87 45.5 88.5 44.5 91.5C43.5 94.5 43.5 97 43.5 100H48.5A2.5 2.5 0 0 1 51 102.5V103.5A2.5 2.5 0 0 1 48.5 106H39.5A2.5 2.5 0 0 1 37 103.5V88C37 85 35 83 31.5 81C21.5 75.5 15 66 15 54V45A2.5 2.5 0 0 1 20 44.5C21.5 53 26 58 31.5 58C38 58 45.5 49.5 51 40.5V19A5 5 0 0 1 56 14Z';

const DINO_WAVE_BODY =
	'M56 14H90A6 6 0 0 1 96 20V33A4 4 0 0 1 92 37H73V41H86A2.5 2.5 0 0 1 88.5 43.5V44A2.5 2.5 0 0 1 86 46.5H70V56H77.5V52.5A2.2 2.2 0 0 1 82 52.5V58A2.5 2.5 0 0 1 79.5 60.5H70V70C70 77.5 65.5 83.5 59.5 87C58.8 90 58.5 92.5 58.5 95H63.5A2.5 2.5 0 0 1 66 97.5V98.5A2.5 2.5 0 0 1 63.5 101H54.5A2.5 2.5 0 0 1 52 98.5V90C52 88 50.5 87 48.5 87C46.5 87 45.5 88.5 44.5 91.5C43.5 94.5 43.5 97 43.5 100H48.5A2.5 2.5 0 0 1 51 102.5V103.5A2.5 2.5 0 0 1 48.5 106H39.5A2.5 2.5 0 0 1 37 103.5V88C37 85 35 83 31.5 81C21.5 75.5 15 66 15 54V45A2.5 2.5 0 0 1 20 44.5C21.5 53 26 58 31.5 58C38 58 45.5 49.5 51 40.5V19A5 5 0 0 1 56 14Z';

/* ── Scene frame ─────────────────────────────────────────────
   A tilted sticker window: solid offset shadow, black outer line,
   white band, black inner line around a clipped scene. */
const FRAME = { x: 44, y: 36, w: 288, h: 172, r: 28 };
const INNER = { x: 52, y: 44, w: 272, h: 156, r: 21 };
const FRAME_TILT = 'rotate(-3 188 122)';

/* Rounded "pill" cloud */
function Cloud({ x, y, w, h = 15 }: { x: number; y: number; w: number; h?: number }) {
	return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={PAPER} stroke={INK} strokeWidth="3" />;
}

/* Big flat sun with speed lines, like a sticker-sheet sun */
function Sun({ cx, cy, r, fill = GOLD }: { cx: number; cy: number; r: number; fill?: string }) {
	return (
		<g className={styles.sun}>
			<circle cx={cx} cy={cy} r={r} fill={fill} stroke={INK} strokeWidth="3" />
			<path
				d={`M ${cx - r * 0.62} ${cy - r * 0.2} H ${cx - r * 0.1} M ${cx - r * 0.78} ${cy + r * 0.16} H ${cx - r * 0.18} M ${cx - r * 0.6} ${cy + r * 0.52} H ${cx - r * 0.12}`}
				stroke={INK}
				strokeWidth="3"
				strokeLinecap="round"
			/>
		</g>
	);
}

/* Wavy band from y to the bottom of the scene */
function Waves({ y, fill, amp = 5, step = 34 }: { y: number; fill: string; amp?: number; step?: number }) {
	let d = `M ${INNER.x - 6} ${y}`;
	for (let x = INNER.x - 6; x < INNER.x + INNER.w + 6; x += step) {
		d += ` q ${step / 4} ${-amp} ${step / 2} 0 t ${step / 2} 0`;
	}
	d += ` V ${INNER.y + INNER.h + 6} H ${INNER.x - 6} Z`;
	return <path d={d} fill={fill} stroke={INK} strokeWidth="3" strokeLinejoin="round" />;
}

function Cactus({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
	return (
		<g transform={`translate(${x}, ${y}) scale(${scale})`}>
			<path
				d="M -6.5 60 V 7 A 6.5 6.5 0 0 1 6.5 7 V 22 H 13.5 A 2 2 0 0 0 15.5 20 V 11 A 4.5 4.5 0 0 1 24.5 11 V 23 A 8 8 0 0 1 16.5 31 H 6.5 V 60 Z M -6.5 37 H -13.5 A 2 2 0 0 1 -15.5 35 V 19 A 4.5 4.5 0 0 0 -24.5 19 V 37 A 8 8 0 0 0 -16.5 45 H -6.5 Z"
				fill={GREEN}
				stroke={INK}
				strokeWidth="3"
				strokeLinejoin="round"
			/>
			<path d="M 0 9 V 54" stroke={GREEN_DARK} strokeWidth="2.2" strokeLinecap="round" />
		</g>
	);
}

/* ── Stickers around the frame ───────────────────────────────
   White die-cut halo + solid ink shadow, slightly rotated. */
function Sticker({
	x,
	y,
	rotate = 0,
	shape,
	fill,
	children,
	className = ''
}: {
	x: number;
	y: number;
	rotate?: number;
	shape: string;
	fill: string;
	children?: ReactNode;
	className?: string;
}) {
	return (
		<g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(1.25)`}>
			<g className={`${styles.sticker} ${className}`}>
				<path d={shape} transform="translate(3 4)" fill={INK} stroke={INK} strokeWidth="9" strokeLinejoin="round" />
				<path d={shape} fill={PAPER} stroke={PAPER} strokeWidth="9" strokeLinejoin="round" />
				<path d={shape} fill={fill} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
				{children}
			</g>
		</g>
	);
}

const circle = (r: number) => `M ${-r} 0 A ${r} ${r} 0 1 0 ${r} 0 A ${r} ${r} 0 1 0 ${-r} 0 Z`;
const SPARKLE = 'M 0 -14 C 2 -4 4 -2 14 0 C 4 2 2 4 0 14 C -2 4 -4 2 -14 0 C -4 -2 -2 -4 0 -14 Z';
const STAMP = 'M -24 -17 H 24 A 4 4 0 0 1 28 -13 V 13 A 4 4 0 0 1 24 17 H -24 A 4 4 0 0 1 -28 13 V -13 A 4 4 0 0 1 -24 -17 Z';
const TICKET = 'M -26 -15 H 26 A 4 4 0 0 1 30 -11 V -5 A 5 5 0 0 0 30 5 V 11 A 4 4 0 0 1 26 15 H -26 A 4 4 0 0 1 -30 11 V 5 A 5 5 0 0 0 -30 -5 V -11 A 4 4 0 0 1 -26 -15 Z';

const line = { stroke: PAPER, strokeWidth: 3.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };

function Stickers({ kind }: { kind: ArtworkKind }) {
	if (kind === 'project') {
		return (
			<>
				<Sticker x={336} y={44} rotate={10} shape={circle(21)} fill={DINO_BLUE} className={styles.stickerA}>
					<path d="M -6 -8 L -13 0 L -6 8 M 6 -8 L 13 0 L 6 8 M 3 -10 L -3 10" {...line} />
				</Sticker>
				<Sticker x={40} y={196} rotate={-8} shape={SPARKLE} fill={GOLD} className={styles.stickerB} />
			</>
		);
	}
	if (kind === 'writing') {
		return (
			<>
				<Sticker x={336} y={44} rotate={-9} shape={circle(21)} fill={CORAL} className={styles.stickerA}>
					<text x="0" y="17" textAnchor="middle" fill={PAPER} fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="40">
						&ldquo;
					</text>
				</Sticker>
				<Sticker x={40} y={196} rotate={12} shape={SPARKLE} fill={GOLD} className={styles.stickerB} />
			</>
		);
	}
	if (kind === 'contact') {
		return (
			<>
				<Sticker x={334} y={46} rotate={9} shape={STAMP} fill={GOLD} className={styles.stickerA}>
					<rect x="-15" y="-10" width="30" height="20" rx="3" fill={PAPER} stroke={INK} strokeWidth="2.6" />
					<path d="M -13 -8 L 0 2 L 13 -8" fill="none" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
				</Sticker>
				<Sticker x={40} y={196} rotate={-10} shape={SPARKLE} fill={CORAL} className={styles.stickerB} />
			</>
		);
	}
	return (
		<>
			<Sticker x={334} y={46} rotate={-8} shape={TICKET} fill={CORAL} className={styles.stickerA}>
				<path d="M -12 -3 A 17 17 0 0 1 12 -3 M -7 3 A 10 10 0 0 1 7 3" {...line} />
				<circle cx="0" cy="8.5" r="2.4" fill={PAPER} />
				<path d="M -14 -10 L 14 12" {...line} />
			</Sticker>
			<Sticker x={40} y={196} rotate={10} shape={SPARKLE} fill={GOLD} className={styles.stickerB} />
		</>
	);
}

/* ── Scenes (drawn inside INNER) ─────────────────────────────── */

function DinoShadow({ cx, cy, rx }: { cx: number; cy: number; rx: number }) {
	return <ellipse cx={cx} cy={cy} rx={rx} ry="4.5" fill="rgb(16 35 62 / 0.22)" />;
}

function ProjectScene() {
	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#cfe2ff" />
			<Sun cx={258} cy={94} r={30} />
			<Cloud x={84} y={66} w={48} />
			<Cloud x={186} y={56} w={34} h={13} />
			<path
				d="M 46 172 C 92 150 142 150 188 166 S 276 150 330 160 V 206 H 46 Z"
				fill={GREEN}
				stroke={INK}
				strokeWidth="3"
				strokeLinejoin="round"
			/>
			<Cactus x={292} y={124} scale={0.62} />

			<g transform="translate(66, 76) scale(0.95)">
				<DinoShadow cx={52} cy={105} rx={26} />
				<g className={styles.projectDino}>
					<path d={DINO_WAVE_BODY} fill={DINO_BLUE} stroke={INK} strokeWidth="4.6" strokeLinejoin="round" strokeLinecap="round" paintOrder="stroke" />
					<path d="M60 20L68 22V26.5H60Z" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
					<g className={styles.headband}>
						<path d="M 52 15 C 42 8, 34 9, 26 14 L 30 19 C 38 15, 45 16, 52 18 Z" fill={CORAL} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
						<path d="M 52 17 C 43 18, 36 22, 31 28 L 37 30 C 42 25, 47 21, 53 20 Z" fill={CORAL} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
						<circle cx="52" cy="16.5" r="3.6" fill={CORAL} stroke={INK} strokeWidth="2.2" />
						<rect x="53" y="13.5" width="43" height="5.5" rx="2.2" fill={CORAL} stroke={INK} strokeWidth="2.2" />
						<circle cx="76" cy="16.2" r="1.8" fill="#ffffff" />
					</g>
					<path className={styles.fistSpark} d="M 92 48 L 101 43 M 94 55 L 104 55 M 91 62 L 99 67" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
				</g>
			</g>
		</>
	);
}

function WritingScene() {
	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#fdecc8" />
			<Sun cx={262} cy={88} r={26} fill={CORAL} />
			<Cloud x={88} y={62} w={44} />
			<Cloud x={198} y={110} w={30} h={12} />
			<path
				d="M 46 168 C 110 156 170 158 230 166 S 300 160 330 164 V 206 H 46 Z"
				fill={GOLD}
				stroke={INK}
				strokeWidth="3"
				strokeLinejoin="round"
			/>

			<g transform="translate(206, 140)">
				<g className={styles.book}>
					<path d="M 0 36 L 8 14 L 38 20 L 68 14 L 76 36 L 38 42 Z" fill="#1d4ed8" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
					<path d="M 5 31 L 12 10 Q 26 12 38 18 Q 50 12 64 10 L 71 31 Q 53 31 38 37 Q 23 31 5 31 Z" fill="#ffffff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
					<path d="M 38 18 V 37 M 16 18 L 31 21 M 14 24 L 30 27 M 45 21 L 60 18 M 46 27 L 62 24" stroke={INK} strokeWidth="2" strokeLinecap="round" />
				</g>
			</g>

			<g transform="translate(70, 76) scale(0.95)">
				<DinoShadow cx={51} cy={105} rx={25} />
				<g className={styles.writingDino}>
					<path d={DINO_STAND_BODY} fill={DINO_BLUE} stroke={INK} strokeWidth="4.6" strokeLinejoin="round" strokeLinecap="round" paintOrder="stroke" />
					<circle cx="65" cy="23" r="5.5" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
					<circle cx="66" cy="23" r="1.8" fill={INK} />
					<path d="M 54 22 H 59.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
					<g transform="translate(108, 34)">
						<g className={styles.lightbulb}>
							<path d="M 0 -15 V -19 M 12 -10 L 15 -13 M -12 -10 L -15 -13 M 15 2 H 19 M -15 2 H -19" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
							<path d="M -7 6 C -10 2, -10 -8, 0 -10 C 10 -8, 10 2, 7 6 L 5 10 H -5 Z" fill={GOLD} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
							<rect x="-4.5" y="10" width="9" height="5" rx="1.5" fill="#ffffff" stroke={INK} strokeWidth="2" />
						</g>
					</g>
				</g>
			</g>
		</>
	);
}

function ContactScene() {
	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#d4f2e8" />
			<Sun cx={266} cy={84} r={22} />
			<Cloud x={84} y={58} w={42} />
			<Cloud x={176} y={54} w={30} h={12} />
			<Waves y={170} fill={DINO_BLUE} />

			<g className={styles.courierGroup}>
				<g transform="translate(232, 108) scale(0.92)">
					<g className={styles.bird}>
						<path d="M 24 16 C 27 5, 36 2, 42 5 C 40 12, 35 16, 30 18 Z" fill={GOLD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
						<path d="M 12 15 L 2 19 L 12 22.5 Z" fill={GOLD} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
						<path d="M 11 16 C 11 10, 20 9, 24 14 C 31 15, 39 15, 46 12 L 53 10 L 49 18 L 54 23 L 44 23 C 35 27, 19 28, 13 22 C 11.5 20.5, 11 18.5, 11 16 Z" fill={CORAL} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
						<path d="M 21 18 C 25 6, 36 3, 44 7 C 41 15, 34 20, 26 21 Z" fill={CORAL} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
						<circle cx="16.5" cy="16.5" r="2.2" fill="#ffffff" />
					</g>
				</g>
				<g transform="translate(240, 134) rotate(-8)">
					<rect x="0" y="0" width="32" height="21" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
					<path d="M 2 2 L 16 12 L 30 2" fill="none" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
					<circle cx="16" cy="11.5" r="3.2" fill={CORAL} stroke={INK} strokeWidth="1.6" />
				</g>
			</g>

			<g transform="translate(66, 76) scale(0.95)">
				<DinoShadow cx={51} cy={105} rx={25} />
				<g className={styles.contactDino}>
					<path d={DINO_WAVE_BODY} fill={DINO_BLUE} stroke={INK} strokeWidth="4.6" strokeLinejoin="round" strokeLinecap="round" paintOrder="stroke" />
					<rect x="61" y="20" width="6.5" height="6.5" rx="1.6" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
					<path d="M 88 52 Q 112 56 126 38" fill="none" stroke={INK} strokeWidth="2.2" strokeDasharray="4 4" strokeLinecap="round" />
					<path className={styles.plane} d="M116 30L144 19L136 45L126 38L122 44V35L135 25L120 32Z" fill={GOLD} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
				</g>
			</g>
		</>
	);
}

function ErrorScene() {
	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#ece4ff" />
			<Sun cx={262} cy={86} r={24} fill="#ffd8a8" />
			<Cloud x={90} y={64} w={44} />
			<Cloud x={196} y={112} w={28} h={12} />
			<path
				d="M 46 170 C 104 154 168 156 220 166 S 296 158 330 164 V 206 H 46 Z"
				fill="#f28c5b"
				stroke={INK}
				strokeWidth="3"
				strokeLinejoin="round"
			/>

			<g transform="translate(270, 132) rotate(6)">
				<g className={styles.signpost}>
					<rect x="-3" y="12" width="6" height="34" fill="#ffffff" stroke={INK} strokeWidth="2.6" />
					<rect x="-28" y="-12" width="56" height="28" rx="6" fill={GOLD} stroke={INK} strokeWidth="2.8" />
					<text x="0" y="7" textAnchor="middle" fill={INK} fontFamily="var(--font-mono)" fontWeight="700" fontSize="16">
						404
					</text>
				</g>
			</g>

			<g transform="translate(66, 76) scale(0.95)">
				<DinoShadow cx={51} cy={105} rx={26} />
				<g className={styles.errorDino}>
					<path d={DINO_STAND_BODY} fill={DINO_BLUE} stroke={INK} strokeWidth="4.6" strokeLinejoin="round" strokeLinecap="round" paintOrder="stroke" />
					<circle cx="64.5" cy="23.5" r="4.5" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
					<circle cx="65.5" cy="23.5" r="1.8" fill={INK} />
					<path d="M 52 22 C 52 22, 48 27, 48 29.5 A 2.5 2.5 0 0 0 53 29.5 C 53 27, 52 22, 52 22 Z" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
					<g className={styles.questionMark}>
						<path d="M 103 24 C 103 17, 114 17, 114 23 C 114 27, 108.5 27.5, 108.5 32" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
						<circle cx="108.5" cy="38" r="2.2" fill={INK} />
					</g>
				</g>
			</g>
		</>
	);
}

const SCENES: Record<ArtworkKind, () => ReactNode> = {
	project: ProjectScene,
	writing: WritingScene,
	contact: ContactScene,
	error: ErrorScene
};

export function HomeArtwork({ kind }: { kind: ArtworkKind }) {
	const clipId = useId();
	const Scene = SCENES[kind];

	return (
		<div className={styles.artwork}>
			<svg className={styles.canvas} viewBox="0 0 380 240" aria-hidden="true" focusable="false">
				<defs>
					<clipPath id={clipId}>
						<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} rx={INNER.r} />
					</clipPath>
				</defs>

				<g transform={FRAME_TILT}>
					<g className={styles.frame}>
						<rect className={styles.frameShadow} x={FRAME.x + 7} y={FRAME.y + 8} width={FRAME.w} height={FRAME.h} rx={FRAME.r} fill={INK} />
						<rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} rx={FRAME.r} fill={PAPER} stroke={INK} strokeWidth="3.4" />
						<g clipPath={`url(#${clipId})`}>
							<Scene />
						</g>
						<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} rx={INNER.r} fill="none" stroke={INK} strokeWidth="3" />
					</g>
				</g>

				<Stickers kind={kind} />
			</svg>
		</div>
	);
}
