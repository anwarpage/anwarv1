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

/* The mascot itself is unchanged: same body paths, eyes and props as before. */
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
	return (
		<rect x={x} y={y} width={w} height={h} rx={h / 2} fill={PAPER} stroke={INK} strokeWidth="3" />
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
				<path
					d={shape}
					transform="translate(3 4)"
					fill={INK}
					stroke={INK}
					strokeWidth="9"
					strokeLinejoin="round"
				/>
				<path d={shape} fill={PAPER} stroke={PAPER} strokeWidth="9" strokeLinejoin="round" />
				<path d={shape} fill={fill} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
				{children}
			</g>
		</g>
	);
}

const circle = (r: number) => `M ${-r} 0 A ${r} ${r} 0 1 0 ${r} 0 A ${r} ${r} 0 1 0 ${-r} 0 Z`;
const SPARKLE = 'M 0 -14 C 2 -4 4 -2 14 0 C 4 2 2 4 0 14 C -2 4 -4 2 -14 0 C -4 -2 -2 -4 0 -14 Z';
const STAMP =
	'M -24 -17 H 24 A 4 4 0 0 1 28 -13 V 13 A 4 4 0 0 1 24 17 H -24 A 4 4 0 0 1 -28 13 V -13 A 4 4 0 0 1 -24 -17 Z';
const TICKET =
	'M -26 -15 H 26 A 4 4 0 0 1 30 -11 V -5 A 5 5 0 0 0 30 5 V 11 A 4 4 0 0 1 26 15 H -26 A 4 4 0 0 1 -30 11 V 5 A 5 5 0 0 0 -30 -5 V -11 A 4 4 0 0 1 -26 -15 Z';

const line = {
	stroke: PAPER,
	strokeWidth: 3.4,
	strokeLinecap: 'round' as const,
	strokeLinejoin: 'round' as const,
	fill: 'none'
};

function Stickers({ kind }: { kind: ArtworkKind }) {
	if (kind === 'project') {
		return (
			<>
				<Sticker
					x={336}
					y={44}
					rotate={10}
					shape={circle(21)}
					fill={DINO_BLUE}
					className={styles.stickerA}
				>
					<path d="M -6 -8 L -13 0 L -6 8 M 6 -8 L 13 0 L 6 8 M 3 -10 L -3 10" {...line} />
				</Sticker>
				<Sticker
					x={40}
					y={196}
					rotate={-8}
					shape={SPARKLE}
					fill={GOLD}
					className={styles.stickerB}
				/>
			</>
		);
	}
	if (kind === 'writing') {
		return (
			<>
				<Sticker
					x={336}
					y={44}
					rotate={-9}
					shape={circle(21)}
					fill={CORAL}
					className={styles.stickerA}
				>
					<text
						x="0"
						y="17"
						textAnchor="middle"
						fill={PAPER}
						fontFamily="Georgia, 'Times New Roman', serif"
						fontWeight="700"
						fontSize="40"
					>
						&ldquo;
					</text>
				</Sticker>
				<Sticker
					x={40}
					y={196}
					rotate={12}
					shape={SPARKLE}
					fill={GOLD}
					className={styles.stickerB}
				/>
			</>
		);
	}
	if (kind === 'contact') {
		return (
			<>
				<Sticker x={334} y={46} rotate={9} shape={STAMP} fill={GOLD} className={styles.stickerA}>
					<rect
						x="-15"
						y="-10"
						width="30"
						height="20"
						rx="3"
						fill={PAPER}
						stroke={INK}
						strokeWidth="2.6"
					/>
					<path
						d="M -13 -8 L 0 2 L 13 -8"
						fill="none"
						stroke={INK}
						strokeWidth="2.4"
						strokeLinejoin="round"
					/>
				</Sticker>
				<Sticker
					x={40}
					y={196}
					rotate={-10}
					shape={SPARKLE}
					fill={CORAL}
					className={styles.stickerB}
				/>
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

/* ── Scenes (drawn inside INNER) ───────────────────────────────
   Each scene tells what its page is about; the dino holds the one prop
   that carries the idea. Prop coordinates are in the dino's own space
   (raised hand of DINO_WAVE_BODY sits around x 80, y 52). */

const STEEL = '#c9d3e3';
const NAVY = '#1d4ed8';

function DinoShadow({ cx, cy, rx }: { cx: number; cy: number; rx: number }) {
	return <ellipse cx={cx} cy={cy} rx={rx} ry="4.5" fill="rgb(16 35 62 / 0.22)" />;
}

function gridPath(step: number) {
	let d = '';
	for (let x = INNER.x + 8; x < INNER.x + INNER.w; x += step)
		d += `M ${x} ${INNER.y} V ${INNER.y + INNER.h} `;
	for (let y = INNER.y + 8; y < INNER.y + INNER.h; y += step)
		d += `M ${INNER.x} ${y} H ${INNER.x + INNER.w} `;
	return d;
}

/* PROJECTS — a product workshop: web, data and mobile blocks being assembled. */
function ProjectScene() {
	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#dbe8ff" />
			<path d={gridPath(16)} stroke="#c3d6fb" strokeWidth="1.2" />
			<rect x={46} y={177} width={290} height={30} fill="#ffcf5c" stroke={INK} strokeWidth="3" />
			<path
				d="M 112 186 H 134 M 300 186 H 318 M 236 194 H 258"
				stroke={INK}
				strokeWidth="2.4"
				strokeLinecap="round"
				opacity="0.3"
			/>

			<g className={styles.tower}>
				{/* Web: browser window */}
				<rect
					x={178}
					y={124}
					width={112}
					height={53}
					rx={7}
					fill={PAPER}
					stroke={INK}
					strokeWidth="3"
				/>
				<path
					d="M 185 124 H 283 A 7 7 0 0 1 290 131 V 137 H 178 V 131 A 7 7 0 0 1 185 124 Z"
					fill={CORAL}
					stroke={INK}
					strokeWidth="3"
					strokeLinejoin="round"
				/>
				<circle cx={187} cy={130.5} r={2.2} fill={PAPER} />
				<circle cx={195} cy={130.5} r={2.2} fill={PAPER} />
				<circle cx={203} cy={130.5} r={2.2} fill={PAPER} />
				<rect
					x={188}
					y={145}
					width={28}
					height={23}
					rx={4}
					fill={DINO_BLUE}
					stroke={INK}
					strokeWidth="2.6"
				/>
				<circle cx={197} cy={152} r={2.8} fill={PAPER} />
				<path d="M 191 166 L 200 157.5 L 205.5 162.5 L 209 159.5 L 214 166 Z" fill={PAPER} />
				<path
					d="M 224 149 H 278 M 224 157 H 270 M 224 165 H 252"
					stroke={INK}
					strokeWidth="2.6"
					strokeLinecap="round"
				/>

				{/* Data: chart card */}
				<rect
					x={196}
					y={86}
					width={72}
					height={38}
					rx={7}
					fill={GOLD}
					stroke={INK}
					strokeWidth="3"
				/>
				<rect
					x={206}
					y={104}
					width={10}
					height={12}
					rx={2}
					fill={PAPER}
					stroke={INK}
					strokeWidth="2.4"
				/>
				<rect
					x={222}
					y={98}
					width={10}
					height={18}
					rx={2}
					fill={PAPER}
					stroke={INK}
					strokeWidth="2.4"
				/>
				<rect
					x={238}
					y={92}
					width={10}
					height={24}
					rx={2}
					fill={PAPER}
					stroke={INK}
					strokeWidth="2.4"
				/>
				<path
					d="M 254 108 L 260 98 M 256 97 H 260.5 V 101.5"
					stroke={INK}
					strokeWidth="2.4"
					strokeLinecap="round"
					strokeLinejoin="round"
					fill="none"
				/>
			</g>

			{/* Mobile: phone being set on top */}
			<g className={styles.phoneDrop}>
				<path
					d="M 216 62 H 224 M 213 72 H 222 M 266 58 H 274"
					stroke={INK}
					strokeWidth="2.4"
					strokeLinecap="round"
				/>
				<g transform="translate(244 66) rotate(9)">
					<rect
						x={-11.5}
						y={-19}
						width={23}
						height={38}
						rx={5.5}
						fill={NAVY}
						stroke={INK}
						strokeWidth="3"
					/>
					<rect
						x={-8}
						y={-13.5}
						width={16}
						height={26}
						rx={2.5}
						fill={PAPER}
						stroke={INK}
						strokeWidth="2"
					/>
					<rect x={-3.5} y={-17} width={7} height={2} rx={1} fill={PAPER} />
					<rect x={-5} y={-9.5} width={10} height={6} rx={2} fill={CORAL} />
					<path
						d="M -5 0 H 5 M -5 4.5 H 1.5"
						stroke={INK}
						strokeWidth="1.8"
						strokeLinecap="round"
					/>
				</g>
			</g>

			<g transform="translate(66, 76) scale(0.95)">
				<DinoShadow cx={52} cy={105} rx={26} />
				<g className={styles.projectDino}>
					<path
						d={DINO_WAVE_BODY}
						fill={DINO_BLUE}
						stroke={INK}
						strokeWidth="4.6"
						strokeLinejoin="round"
						strokeLinecap="round"
						paintOrder="stroke"
					/>
					<path d="M60 20L68 22V26.5H60Z" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
					{/* Hammer, gripped in the raised hand */}
					<g className={styles.hammer}>
						<g transform="translate(80 56) rotate(58)">
							<rect
								x={-2.6}
								y={-28}
								width={5.2}
								height={31}
								rx={2.6}
								fill="#e3a868"
								stroke={INK}
								strokeWidth="2.2"
							/>
							<path
								d="M -9 -36 H 8 A 3 3 0 0 1 11 -33 V -27 A 3 3 0 0 1 8 -24 H -9 C -12 -24 -14 -27 -14 -30 C -14 -33 -12 -36 -9 -36 Z"
								fill={STEEL}
								stroke={INK}
								strokeWidth="2.4"
								strokeLinejoin="round"
							/>
							<path
								d="M -9 -32 H 6"
								stroke={PAPER}
								strokeWidth="1.8"
								strokeLinecap="round"
								opacity="0.8"
							/>
						</g>
					</g>
					{/* Hard hat */}
					<g className={styles.hat}>
						<path
							d="M 55 14 C 56 3 66 -1 75 -1 C 85 -1 93 4 94 13 Z"
							fill={GOLD}
							stroke={INK}
							strokeWidth="2.6"
							strokeLinejoin="round"
						/>
						<path d="M 75 -1 V 11" stroke={INK} strokeWidth="2" strokeLinecap="round" />
						<rect
							x={50}
							y={11.5}
							width={49}
							height={4.5}
							rx={2}
							fill={GOLD}
							stroke={INK}
							strokeWidth="2.4"
						/>
					</g>
				</g>
			</g>
		</>
	);
}

/* WRITING — an open notebook: notes on the left page, a network sketch on the right. */
function WritingScene() {
	const nodes = {
		a: [
			[242, 112],
			[242, 138]
		],
		b: [
			[260, 103],
			[260, 125],
			[260, 147]
		],
		c: [[278, 125]]
	};
	let links = '';
	for (const [x1, y1] of nodes.a)
		for (const [x2, y2] of nodes.b) links += `M ${x1} ${y1} L ${x2} ${y2} `;
	for (const [x1, y1] of nodes.b)
		for (const [x2, y2] of nodes.c) links += `M ${x1} ${y1} L ${x2} ${y2} `;
	const pen = '#2f6fe0';

	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#fff0d4" />
			<rect x={46} y={168} width={290} height={40} fill="#e46f4c" stroke={INK} strokeWidth="3" />
			<path d="M 46 176 H 336" stroke={INK} strokeWidth="2.4" opacity="0.3" />

			{/* Plant on the desk */}
			<g className={styles.plant}>
				<path
					d="M 307 148 C 300 134 302 124 306 116 C 312 126 312 138 307 148 Z"
					fill={GREEN}
					stroke={INK}
					strokeWidth="2.4"
					strokeLinejoin="round"
				/>
				<path
					d="M 306 148 C 296 142 290 134 288 126 C 298 128 304 136 306 148 Z"
					fill={GREEN}
					stroke={INK}
					strokeWidth="2.4"
					strokeLinejoin="round"
				/>
				<path
					d="M 308 148 C 316 142 322 136 324 128 C 314 130 309 138 308 148 Z"
					fill={GREEN}
					stroke={INK}
					strokeWidth="2.4"
					strokeLinejoin="round"
				/>
				<path
					d="M 296 146 H 318 L 314.5 168 H 299.5 Z"
					fill={GOLD}
					stroke={INK}
					strokeWidth="2.6"
					strokeLinejoin="round"
				/>
			</g>

			{/* Notebook */}
			<g className={styles.notebook}>
				<path
					d="M 228 96 C 204 90 180 90 160 96 V 172 C 180 166 204 166 228 172 C 252 166 276 166 296 172 V 96 C 276 90 252 90 228 96 Z"
					fill={NAVY}
					stroke={INK}
					strokeWidth="3"
					strokeLinejoin="round"
				/>
				<path
					d="M 228 92 C 206 86 184 86 166 92 V 166 C 184 160 206 160 228 166 Z"
					fill={PAPER}
					stroke={INK}
					strokeWidth="2.8"
					strokeLinejoin="round"
				/>
				<path
					d="M 228 92 C 250 86 272 86 290 92 V 166 C 272 160 250 160 228 166 Z"
					fill={PAPER}
					stroke={INK}
					strokeWidth="2.8"
					strokeLinejoin="round"
				/>
				<path d="M 176 104 H 206" stroke={CORAL} strokeWidth="3.2" strokeLinecap="round" />
				<path
					d="M 176 116 H 210 M 176 127 H 190 M 194 127 H 218 M 176 138 H 206 M 176 149 H 198"
					stroke="#475a7c"
					strokeWidth="2.2"
					strokeLinecap="round"
				/>
				<path d={links} stroke={pen} strokeWidth="1.6" opacity="0.85" />
				{[...nodes.a, ...nodes.b, ...nodes.c].map(([x, y]) => (
					<circle
						key={`${x}-${y}`}
						cx={x}
						cy={y}
						r={4}
						fill={PAPER}
						stroke={pen}
						strokeWidth="2.2"
					/>
				))}
				{[100, 112, 124, 136, 148, 160].map((y) => (
					<circle key={y} cx={228} cy={y} r={2.4} fill={PAPER} stroke={INK} strokeWidth="1.8" />
				))}
			</g>

			<g transform="translate(66, 76) scale(0.95)">
				<DinoShadow cx={51} cy={105} rx={25} />
				<g className={styles.writingDino}>
					<path
						d={DINO_WAVE_BODY}
						fill={DINO_BLUE}
						stroke={INK}
						strokeWidth="4.6"
						strokeLinejoin="round"
						strokeLinecap="round"
						paintOrder="stroke"
					/>
					<circle cx="65" cy="23" r="5.5" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
					<circle cx="66" cy="23" r="1.8" fill={INK} />
					<path d="M 54 22 H 59.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
					{/* Pencil, writing on the left page */}
					<g className={styles.pencil}>
						<g transform="translate(78 50) rotate(10)">
							<rect
								x={-11}
								y={-3.5}
								width={7}
								height={7}
								rx={2}
								fill="#f6a5c0"
								stroke={INK}
								strokeWidth="2"
							/>
							<rect
								x={-5}
								y={-3.5}
								width={5}
								height={7}
								fill={STEEL}
								stroke={INK}
								strokeWidth="2"
							/>
							<rect
								x={0}
								y={-3.5}
								width={30}
								height={7}
								fill={GOLD}
								stroke={INK}
								strokeWidth="2.2"
							/>
							<path
								d="M 30 -3.5 L 38 0 L 30 3.5 Z"
								fill="#f5d7b0"
								stroke={INK}
								strokeWidth="2"
								strokeLinejoin="round"
							/>
							<path d="M 35.4 -1.1 L 38 0 L 35.4 1.1 Z" fill={INK} />
						</g>
					</g>
				</g>
			</g>
		</>
	);
}

/* CONTACT — a conversation: typing, read receipts and a reaction rise from the dino's phone. */
function ContactScene() {
	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#d8f3ea" />
			<Cloud x={84} y={60} w={42} />
			<path
				d="M 46 178 C 120 168 210 170 336 176 V 206 H 46 Z"
				fill="#9fe0c8"
				stroke={INK}
				strokeWidth="3"
				strokeLinejoin="round"
			/>

			<g className={styles.bubbles}>
				{/* Typing */}
				<path
					d="M 170 142 L 160 154 L 182 146 Z"
					fill={PAPER}
					stroke={INK}
					strokeWidth="3"
					strokeLinejoin="round"
				/>
				<rect
					x={160}
					y={120}
					width={58}
					height={28}
					rx={14}
					fill={PAPER}
					stroke={INK}
					strokeWidth="3"
				/>
				<circle cx={177} cy={134} r={3.2} fill={INK} />
				<circle cx={189} cy={134} r={3.2} fill={INK} opacity="0.55" />
				<circle cx={201} cy={134} r={3.2} fill={INK} opacity="0.3" />

				{/* Sent and read */}
				<path
					d="M 268 106 L 282 116 L 260 110 Z"
					fill="#3e86ff"
					stroke={INK}
					strokeWidth="3"
					strokeLinejoin="round"
				/>
				<rect
					x={204}
					y={82}
					width={78}
					height={30}
					rx={15}
					fill="#3e86ff"
					stroke={INK}
					strokeWidth="3"
				/>
				<path d="M 216 97 H 244" stroke={PAPER} strokeWidth="3" strokeLinecap="round" />
				<path
					d="M 252 97.5 L 256 101.5 L 263 93.5 M 260 101.5 L 267 93.5"
					stroke={PAPER}
					strokeWidth="2.6"
					strokeLinecap="round"
					strokeLinejoin="round"
					fill="none"
				/>

				{/* Reaction */}
				<circle cx={298} cy={140} r={15} fill={CORAL} stroke={INK} strokeWidth="3" />
				<path
					d="M 298 147 C 291 141.5 289.5 138.5 289.5 135.8 A 4.2 4.2 0 0 1 298 134.2 A 4.2 4.2 0 0 1 306.5 135.8 C 306.5 138.5 305 141.5 298 147 Z"
					fill={PAPER}
				/>
			</g>

			<g className={styles.plane}>
				<path
					d="M 282 82 C 296 74 288 62 300 58"
					fill="none"
					stroke={INK}
					strokeWidth="2.2"
					strokeDasharray="4 4"
					strokeLinecap="round"
				/>
				<path
					d="M 300 56 L 322 47 L 316 68 L 310 62 L 307 67 V 60 L 317 52 L 305 58 Z"
					fill={PAPER}
					stroke={INK}
					strokeWidth="2.4"
					strokeLinejoin="round"
				/>
			</g>

			<g transform="translate(66, 76) scale(0.95)">
				<DinoShadow cx={51} cy={105} rx={25} />
				<g className={styles.contactDino}>
					<path
						d={DINO_WAVE_BODY}
						fill={DINO_BLUE}
						stroke={INK}
						strokeWidth="4.6"
						strokeLinejoin="round"
						strokeLinecap="round"
						paintOrder="stroke"
					/>
					<rect
						x="61"
						y="20"
						width="6.5"
						height="6.5"
						rx="1.6"
						fill="#ffffff"
						stroke={INK}
						strokeWidth="1.4"
					/>
					{/* Phone, held up in the raised hand */}
					<g transform="translate(86 46) rotate(-10)">
						<rect
							x={-8}
							y={-14}
							width={16}
							height={27}
							rx={4}
							fill={INK}
							stroke={INK}
							strokeWidth="1.6"
						/>
						<rect x={-5.5} y={-10.5} width={11} height={18} rx={1.8} fill="#bfe0ff" />
						<rect x={-3.5} y={-7} width={7} height={3} rx={1.5} fill="#3e86ff" />
						<rect x={-3.5} y={-1.5} width={5} height={3} rx={1.5} fill={PAPER} />
					</g>
				</g>
			</g>
		</>
	);
}

/* 404 — offline: the dino holds an unplugged cable, the power strip's light is off. */
function ErrorScene() {
	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#ebe3ff" />
			<path
				d="M 108 58 A 16 16 0 1 0 108 86 A 12 12 0 1 1 108 58 Z"
				fill="#ffd98a"
				stroke={INK}
				strokeWidth="2.8"
				strokeLinejoin="round"
			/>
			<path
				d="M 150 58 C 151 62 152 63 156 64 C 152 65 151 66 150 70 C 149 66 148 65 144 64 C 148 63 149 62 150 58 Z"
				fill={PAPER}
				stroke={INK}
				strokeWidth="1.8"
				strokeLinejoin="round"
			/>
			<path
				d="M 214 72 C 215 75 216 76 219 77 C 216 78 215 79 214 82 C 213 79 212 78 209 77 C 212 76 213 75 214 72 Z"
				fill={PAPER}
				stroke={INK}
				strokeWidth="1.8"
				strokeLinejoin="round"
			/>
			<path
				d="M 46 176 C 110 164 170 166 230 174 S 300 168 336 172 V 206 H 46 Z"
				fill="#f28c5b"
				stroke={INK}
				strokeWidth="3"
				strokeLinejoin="round"
			/>

			{/* Cable from the strip to the dino's hand */}
			<path
				className={styles.cable}
				d="M 244 168 C 220 180 196 188 172 184 C 156 181 150 150 144 128"
				fill="none"
				stroke={INK}
				strokeWidth="5"
				strokeLinecap="round"
			/>
			<path
				d="M 244 168 C 220 180 196 188 172 184 C 156 181 150 150 144 128"
				fill="none"
				stroke="#4d5f80"
				strokeWidth="2"
				strokeLinecap="round"
			/>

			{/* Power strip with its light off */}
			<g className={styles.strip}>
				<rect
					x={244}
					y={150}
					width={62}
					height={26}
					rx={8}
					fill={PAPER}
					stroke={INK}
					strokeWidth="3"
				/>
				<rect
					x={252}
					y={156}
					width={16}
					height={14}
					rx={4}
					fill="#eef1f7"
					stroke={INK}
					strokeWidth="2.2"
				/>
				<rect
					x={274}
					y={156}
					width={16}
					height={14}
					rx={4}
					fill="#eef1f7"
					stroke={INK}
					strokeWidth="2.2"
				/>
				<path
					d="M 257 160 V 165 M 263 160 V 165 M 279 160 V 165 M 285 160 V 165"
					stroke={INK}
					strokeWidth="2"
					strokeLinecap="round"
				/>
				<circle cx={299} cy={163} r={2.6} fill="#b9c2d3" stroke={INK} strokeWidth="1.4" />
			</g>

			<g transform="translate(66, 76) scale(0.95)">
				<DinoShadow cx={51} cy={105} rx={26} />
				<g className={styles.errorDino}>
					<path
						d={DINO_WAVE_BODY}
						fill={DINO_BLUE}
						stroke={INK}
						strokeWidth="4.6"
						strokeLinejoin="round"
						strokeLinecap="round"
						paintOrder="stroke"
					/>
					<circle cx="64.5" cy="23.5" r="4.5" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
					<circle cx="65.5" cy="23.5" r="1.8" fill={INK} />
					<path
						d="M 52 22 C 52 22, 48 27, 48 29.5 A 2.5 2.5 0 0 0 53 29.5 C 53 27, 52 22, 52 22 Z"
						fill="#ffffff"
						stroke={INK}
						strokeWidth="1.8"
					/>
					{/* Unplugged plug, prongs pointing away from the strip */}
					<g transform="translate(86 47) rotate(-18)">
						<path d="M 8 -4 H 14 M 8 4 H 14" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
						<rect
							x={-7}
							y={-8}
							width={15}
							height={16}
							rx={3.5}
							fill={PAPER}
							stroke={INK}
							strokeWidth="2.4"
						/>
						<path
							d="M -2 -4 V 4"
							stroke={INK}
							strokeWidth="1.8"
							strokeLinecap="round"
							opacity="0.4"
						/>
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
						<rect
							className={styles.frameShadow}
							x={FRAME.x + 7}
							y={FRAME.y + 8}
							width={FRAME.w}
							height={FRAME.h}
							rx={FRAME.r}
							fill={INK}
						/>
						<rect
							x={FRAME.x}
							y={FRAME.y}
							width={FRAME.w}
							height={FRAME.h}
							rx={FRAME.r}
							fill={PAPER}
							stroke={INK}
							strokeWidth="3.4"
						/>
						<g clipPath={`url(#${clipId})`}>
							<Scene />
						</g>
						<rect
							x={INNER.x}
							y={INNER.y}
							width={INNER.w}
							height={INNER.h}
							rx={INNER.r}
							fill="none"
							stroke={INK}
							strokeWidth="3"
						/>
					</g>
				</g>

				<Stickers kind={kind} />
			</svg>
		</div>
	);
}
