'use client';

import { useId, type ReactNode } from 'react';
import styles from './home-artwork.module.css';

export type ArtworkKind = 'project' | 'writing' | 'contact' | 'beliefs' | 'error';

export const INK = '#10233e';
const PAPER = '#ffffff';
export const DINO_BLUE = '#3d8af7';
const CORAL = '#ef5a46';
const GOLD = '#ffbf1f';
const GREEN = '#4fb05e';

/* The mascot itself is unchanged: same body paths, eyes and props as before. */
export const DINO_WAVE_BODY =
	'M56 14H90A6 6 0 0 1 96 20V33A4 4 0 0 1 92 37H73V41H86A2.5 2.5 0 0 1 88.5 43.5V44A2.5 2.5 0 0 1 86 46.5H70V56H77.5V52.5A2.2 2.2 0 0 1 82 52.5V58A2.5 2.5 0 0 1 79.5 60.5H70V70C70 77.5 65.5 83.5 59.5 87C58.8 90 58.5 92.5 58.5 95H63.5A2.5 2.5 0 0 1 66 97.5V98.5A2.5 2.5 0 0 1 63.5 101H54.5A2.5 2.5 0 0 1 52 98.5V90C52 88 50.5 87 48.5 87C46.5 87 45.5 88.5 44.5 91.5C43.5 94.5 43.5 97 43.5 100H48.5A2.5 2.5 0 0 1 51 102.5V103.5A2.5 2.5 0 0 1 48.5 106H39.5A2.5 2.5 0 0 1 37 103.5V88C37 85 35 83 31.5 81C21.5 75.5 15 66 15 54V45A2.5 2.5 0 0 1 20 44.5C21.5 53 26 58 31.5 58C38 58 45.5 49.5 51 40.5V19A5 5 0 0 1 56 14Z';

/* ── Scene frame ─────────────────────────────────────────────
   A tilted sticker window: solid offset shadow, black outer line,
   white band, black inner line around a clipped scene. */
const FRAME = { x: 44, y: 36, w: 288, h: 172, r: 28 };
const INNER = { x: 52, y: 44, w: 272, h: 156, r: 21 };
const FRAME_TILT = 'rotate(-3 188 122)';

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
const HEART =
	'M 0 13 C -14 4 -19 -5 -14 -12 C -9 -18 -2 -14 0 -9 C 2 -14 9 -18 14 -12 C 19 -5 14 4 0 13 Z';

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
	if (kind === 'beliefs') {
		return (
			<>
				<Sticker
					x={335}
					y={44}
					rotate={9}
					shape={circle(21)}
					fill={NAVY}
					className={styles.stickerA}
				>
					<path
						d="M 0 -12 C 1.8 -3.5 3.5 -1.8 12 0 C 3.5 1.8 1.8 3.5 0 12 C -1.8 3.5 -3.5 1.8 -12 0 C -3.5 -1.8 -1.8 -3.5 0 -12 Z"
						fill={GOLD}
						stroke={PAPER}
						strokeWidth="1.6"
						strokeLinejoin="round"
					/>
				</Sticker>
				<Sticker x={40} y={196} rotate={-10} shape={HEART} fill={CORAL} className={styles.stickerB}>
					<path
						d="M -7 -7 C -8 -4 -6 -2 -4 0"
						fill="none"
						stroke={PAPER}
						strokeWidth="2.4"
						strokeLinecap="round"
					/>
				</Sticker>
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
   One large object per scene carries the idea; the dino holds or uses it.
   Props sit in the dino's own space (raised hand of DINO_WAVE_BODY ≈ x 80, y 52)
   and are drawn in front of the body. */

const NAVY = '#1d4ed8';
const STEEL = '#c9d3e3';

/* Places the mascot on the scene floor (feet at y ≈ 186). */
function SceneDino({ eye, children }: { eye: ReactNode; children?: ReactNode }) {
	return (
		<g transform="translate(66 86) scale(0.95)">
			<ellipse cx="51" cy="105" rx="26" ry="4.5" fill="rgb(16 35 62 / 0.22)" />
			<g className={styles.dinoIdle}>
				<path
					d={DINO_WAVE_BODY}
					fill={DINO_BLUE}
					stroke={INK}
					strokeWidth="4.6"
					strokeLinejoin="round"
					strokeLinecap="round"
					paintOrder="stroke"
				/>
				{eye}
				{children}
			</g>
		</g>
	);
}

function Floor({ fill }: { fill: string }) {
	return <rect x={46} y={186} width={290} height={22} fill={fill} stroke={INK} strokeWidth="3" />;
}

/* PROJECTS — an app being assembled; the dino brings the missing feature block. */
function ProjectScene() {
	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#dbe8ff" />
			<Floor fill="#ffcf5c" />

			<rect
				x={196}
				y={62}
				width={122}
				height={114}
				rx={10}
				fill={PAPER}
				stroke={INK}
				strokeWidth="3"
			/>
			<path
				d="M 206 62 H 308 A 10 10 0 0 1 318 72 V 78 H 196 V 72 A 10 10 0 0 1 206 62 Z"
				fill={CORAL}
				stroke={INK}
				strokeWidth="3"
				strokeLinejoin="round"
			/>
			<circle cx={206} cy={70} r={2.4} fill={PAPER} />
			<circle cx={214} cy={70} r={2.4} fill={PAPER} />
			<circle cx={222} cy={70} r={2.4} fill={PAPER} />

			<rect
				x={204}
				y={86}
				width={49}
				height={33}
				rx={6}
				fill={NAVY}
				stroke={INK}
				strokeWidth="2.6"
			/>
			<circle cx={216} cy={96} r={3.4} fill={PAPER} />
			<path d="M 208 115 L 222 101 L 231 110 L 237 104 L 249 115 Z" fill={PAPER} />
			<rect
				x={261}
				y={86}
				width={49}
				height={33}
				rx={6}
				fill={GOLD}
				stroke={INK}
				strokeWidth="2.6"
			/>
			<rect
				x={270}
				y={102}
				width={8}
				height={11}
				rx={2}
				fill={PAPER}
				stroke={INK}
				strokeWidth="2"
			/>
			<rect x={282} y={96} width={8} height={17} rx={2} fill={PAPER} stroke={INK} strokeWidth="2" />
			<rect x={294} y={91} width={8} height={22} rx={2} fill={PAPER} stroke={INK} strokeWidth="2" />
			<rect
				x={261}
				y={127}
				width={49}
				height={33}
				rx={6}
				fill="#f2f6ff"
				stroke={INK}
				strokeWidth="2.6"
			/>
			<circle cx={272} cy={138} r={4.5} fill={CORAL} stroke={INK} strokeWidth="2" />
			<path
				d="M 281 137 H 302 M 268 150 H 302"
				stroke={INK}
				strokeWidth="2.6"
				strokeLinecap="round"
			/>
			<rect
				className={styles.slot}
				x={204}
				y={127}
				width={49}
				height={33}
				rx={6}
				fill="#eef3ff"
				stroke={INK}
				strokeWidth="2.2"
				strokeDasharray="5 4"
			/>

			<SceneDino
				eye={<path d="M60 20L68 22V26.5H60Z" fill="#ffffff" stroke={INK} strokeWidth="1.4" />}
			>
				<g>
					<path
						d="M 59 1.5 C 63 -6, 79 -6, 83 1.5 Z"
						fill={GOLD}
						stroke={INK}
						strokeWidth="2.8"
						strokeLinejoin="round"
					/>
					<path
						d="M 50 13.5 C 50 1, 59 -3, 71 -3 C 83 -3, 92 1, 92 13.5 Z"
						fill={GOLD}
						stroke={INK}
						strokeWidth="2.8"
						strokeLinejoin="round"
					/>
					<path
						d="M 58 7.5 C 60 3, 64.5 1, 70 1"
						fill="none"
						stroke={PAPER}
						strokeWidth="2.4"
						strokeLinecap="round"
					/>
					<path
						d="M 47 12.5 H 93 C 98 12.5, 102.5 14, 102.5 15.8 C 102.5 16.8, 100.5 17.2, 97.5 17.2 H 47 A 2.35 2.35 0 0 1 47 12.5 Z"
						fill={GOLD}
						stroke={INK}
						strokeWidth="2.8"
						strokeLinejoin="round"
					/>
				</g>
				<g className={styles.carry}>
					<rect
						x={80}
						y={45}
						width={52}
						height={35}
						rx={7}
						fill={GREEN}
						stroke={INK}
						strokeWidth="3"
					/>
					<rect
						x={93}
						y={56}
						width={27}
						height={13}
						rx={6.5}
						fill={PAPER}
						stroke={INK}
						strokeWidth="2.6"
					/>
					<circle cx={113.5} cy={62.5} r={4.4} fill={GREEN} stroke={INK} strokeWidth="2.6" />
				</g>
			</SceneDino>
		</>
	);
}

/* WRITING — an open notebook; the dino writes notes beside a network sketch. */
function WritingScene() {
	const pen = '#2f6fe0';
	const nodes = [
		[
			[264, 104],
			[264, 136]
		],
		[
			[284, 94],
			[284, 120],
			[284, 146]
		],
		[[304, 120]]
	];
	let links = '';
	for (let l = 0; l < nodes.length - 1; l++)
		for (const [x1, y1] of nodes[l])
			for (const [x2, y2] of nodes[l + 1]) links += `M ${x1} ${y1} L ${x2} ${y2} `;

	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#fff0d4" />
			<Floor fill="#e46f4c" />

			<path
				d="M 250 76 C 222 68 196 68 172 76 V 182 C 196 174 222 174 250 182 C 278 174 304 174 326 182 V 76 C 304 68 278 68 250 76 Z"
				fill={NAVY}
				stroke={INK}
				strokeWidth="3"
				strokeLinejoin="round"
			/>
			<path
				d="M 250 72 C 224 64 200 64 178 72 V 176 C 200 168 224 168 250 176 Z"
				fill={PAPER}
				stroke={INK}
				strokeWidth="2.8"
				strokeLinejoin="round"
			/>
			<path
				d="M 250 72 C 276 64 300 64 322 72 V 176 C 300 168 276 168 250 176 Z"
				fill={PAPER}
				stroke={INK}
				strokeWidth="2.8"
				strokeLinejoin="round"
			/>
			<path d="M 190 88 H 226" stroke={CORAL} strokeWidth="3.6" strokeLinecap="round" />
			<path
				d="M 190 102 H 236 M 190 116 H 222 M 190 130 H 232 M 190 144 H 214"
				stroke="#475a7c"
				strokeWidth="2.6"
				strokeLinecap="round"
			/>
			<path d={links} stroke={pen} strokeWidth="2" opacity="0.85" />
			{nodes.flat().map(([x, y]) => (
				<circle key={`${x}-${y}`} cx={x} cy={y} r={5} fill={PAPER} stroke={pen} strokeWidth="2.6" />
			))}
			{[84, 100, 116, 132, 148, 164].map((y) => (
				<circle key={y} cx={250} cy={y} r={2.8} fill={PAPER} stroke={INK} strokeWidth="2" />
			))}

			<SceneDino
				eye={
					<>
						<circle cx="65" cy="23" r="5.5" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
						<circle cx="66" cy="23" r="1.8" fill={INK} />
						<path d="M 54 22 H 59.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
					</>
				}
			>
				<g className={styles.pencil}>
					<g transform="translate(82 53) rotate(-17)">
						<rect
							x={-12}
							y={-4}
							width={8}
							height={8}
							rx={2.2}
							fill="#f6a5c0"
							stroke={INK}
							strokeWidth="2.2"
						/>
						<rect x={-4} y={-4} width={6} height={8} fill={STEEL} stroke={INK} strokeWidth="2.2" />
						<rect x={2} y={-4} width={40} height={8} fill={GOLD} stroke={INK} strokeWidth="2.4" />
						<path
							d="M 42 -4 L 53 0 L 42 4 Z"
							fill="#f5d7b0"
							stroke={INK}
							strokeWidth="2.2"
							strokeLinejoin="round"
						/>
						<path d="M 49.5 -1.3 L 53 0 L 49.5 1.3 Z" fill={INK} />
					</g>
				</g>
			</SceneDino>
		</>
	);
}

/* CONTACT — a conversation: a reply is being typed, the message was read. */
function ContactScene() {
	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#d8f3ea" />
			<Floor fill="#9fe0c8" />

			<path
				d="M 210 98 L 196 110 L 222 102 Z"
				fill={PAPER}
				stroke={INK}
				strokeWidth="3"
				strokeLinejoin="round"
			/>
			<rect
				x={198}
				y={64}
				width={86}
				height={38}
				rx={19}
				fill={PAPER}
				stroke={INK}
				strokeWidth="3"
			/>
			<g className={styles.typing}>
				<circle cx={225} cy={83} r={4.6} fill={INK} />
				<circle cx={241} cy={83} r={4.6} fill={INK} />
				<circle cx={257} cy={83} r={4.6} fill={INK} />
			</g>

			<path
				d="M 304 156 L 320 168 L 294 162 Z"
				fill="#3e86ff"
				stroke={INK}
				strokeWidth="3"
				strokeLinejoin="round"
			/>
			<rect
				x={210}
				y={114}
				width={106}
				height={50}
				rx={22}
				fill="#3e86ff"
				stroke={INK}
				strokeWidth="3"
			/>
			<path
				d="M 226 132 H 294 M 226 146 H 262"
				stroke={PAPER}
				strokeWidth="3.6"
				strokeLinecap="round"
			/>
			<path
				d="M 272 146.5 L 277 151.5 L 286 141.5 M 283 151.5 L 292 141.5"
				stroke={PAPER}
				strokeWidth="3"
				strokeLinecap="round"
				strokeLinejoin="round"
				fill="none"
			/>

			<SceneDino
				eye={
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
				}
			>
				<g transform="translate(95 64) rotate(-10)">
					<rect x={-13} y={-22} width={26} height={44} rx={6} fill={INK} />
					<rect x={-9.5} y={-17} width={19} height={32} rx={3} fill="#bfe0ff" />
					<rect x={-6.5} y={-12} width={13} height={5.5} rx={2.75} fill="#3e86ff" />
					<rect x={-6.5} y={-3} width={8.5} height={5.5} rx={2.75} fill={PAPER} />
				</g>
			</SceneDino>
		</>
	);
}

/* BELIEFS — values that guide the way: a compass oriented to true north (faith),
   a steady sprout (perseverance), and the dino holding a genuine heart. */
function BeliefsScene() {
	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#e8efff" />
			<circle cx={254} cy={120} r={66} fill="#ffffff" opacity="0.45" />
			<Floor fill="#97dba7" />

			{/* Guiding North Star above-right of the compass */}
			<g className={styles.starPulse}>
				<path
					d="M 304 58 C 305.5 64 307 65.5 313 67 C 307 68.5 305.5 70 304 76 C 302.5 70 301 68.5 295 67 C 301 65.5 302.5 64 304 58 Z"
					fill={GOLD}
					stroke={INK}
					strokeWidth="2.2"
					strokeLinejoin="round"
				/>
			</g>
			<circle cx={206} cy={70} r={3} fill={GOLD} stroke={INK} strokeWidth="1.6" />
			<circle cx={312} cy={88} r={2.3} fill={PAPER} stroke={INK} strokeWidth="1.4" />

			{/* Pocket compass — faith & true direction */}
			<circle cx={254} cy={63} r={9.5} fill={GOLD} stroke={INK} strokeWidth="2.8" />
			<circle cx={254} cy={63} r={4.2} fill="#e8efff" stroke={INK} strokeWidth="2.2" />
			<rect
				x={247}
				y={69}
				width={14}
				height={9}
				rx={3}
				fill={GOLD}
				stroke={INK}
				strokeWidth="2.8"
			/>
			<circle cx={254} cy={120} r={46} fill={GOLD} stroke={INK} strokeWidth="3.2" />
			<circle cx={254} cy={120} r={37} fill={PAPER} stroke={INK} strokeWidth="2.8" />
			<circle
				cx={254}
				cy={120}
				r={29}
				fill="none"
				stroke="#d5e2f8"
				strokeWidth="1.8"
				strokeDasharray="3 4"
			/>
			<path d="M 254 87 L 258 94 H 250 Z" fill={CORAL} />
			<path
				d="M 254 148 V 153 M 221 120 H 226 M 282 120 H 287"
				stroke={INK}
				strokeWidth="2.6"
				strokeLinecap="round"
			/>
			<g className={styles.compassNeedle}>
				<path
					d="M 254 93 L 261 120 L 254 125 L 247 120 Z"
					fill={CORAL}
					stroke={INK}
					strokeWidth="2.4"
					strokeLinejoin="round"
				/>
				<path
					d="M 254 147 L 261 120 L 254 115 L 247 120 Z"
					fill={NAVY}
					stroke={INK}
					strokeWidth="2.4"
					strokeLinejoin="round"
				/>
				<circle cx={254} cy={120} r={4.2} fill={PAPER} stroke={INK} strokeWidth="2.4" />
			</g>

			{/* Small sturdy sprout — quiet perseverance */}
			<path d="M 178 186 A 8 4.5 0 0 1 194 186 Z" fill="#5da86a" stroke={INK} strokeWidth="2.4" />
			<path
				d="M 186 184 C 186 174 185 167 186 160"
				fill="none"
				stroke={INK}
				strokeWidth="3"
				strokeLinecap="round"
			/>
			<path
				d="M 186 172 C 176 171 171 163 175 157 C 181 157 186 164 186 172 Z"
				fill={GREEN}
				stroke={INK}
				strokeWidth="2.4"
				strokeLinejoin="round"
			/>
			<path
				d="M 186 166 C 196 164 201 156 196 151 C 190 151 186 158 186 166 Z"
				fill={GREEN}
				stroke={INK}
				strokeWidth="2.4"
				strokeLinejoin="round"
			/>

			{/* Dino holding a genuine coral heart */}
			<SceneDino
				eye={
					<>
						<circle cx="64.5" cy="23" r="4.6" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
						<circle cx="65.8" cy="22.8" r="2" fill={INK} />
						<ellipse cx="60" cy="29.5" rx="3.2" ry="1.7" fill="#ffb3c1" opacity="0.85" />
					</>
				}
			>
				<g className={styles.heartFloat}>
					<g transform="translate(97 50)">
						<path
							d="M 0 11 C -12 3 -17 -5 -12 -12 C -8 -17 -2 -14 0 -9 C 2 -14 8 -17 12 -12 C 17 -5 12 3 0 11 Z"
							fill={CORAL}
							stroke={INK}
							strokeWidth="3"
							strokeLinejoin="round"
						/>
						<path
							d="M -7 -7 C -8 -4 -6 -2 -4 0"
							fill="none"
							stroke={PAPER}
							strokeWidth="2.2"
							strokeLinecap="round"
						/>
					</g>
				</g>
			</SceneDino>
		</>
	);
}

/* 404 — offline: the dino holds the unplugged cable next to an empty wall outlet. */
function ErrorScene() {
	return (
		<>
			<rect x={INNER.x} y={INNER.y} width={INNER.w} height={INNER.h} fill="#ebe3ff" />
			<Floor fill="#f28c5b" />

			<rect
				x={238}
				y={70}
				width={70}
				height={98}
				rx={14}
				fill={PAPER}
				stroke={INK}
				strokeWidth="3"
			/>
			{[84, 126].map((y) => (
				<g key={y}>
					<rect
						x={254}
						y={y}
						width={38}
						height={30}
						rx={10}
						fill="#eef1f7"
						stroke={INK}
						strokeWidth="2.6"
					/>
					<path
						d={`M 265 ${y + 9} V ${y + 21} M 281 ${y + 9} V ${y + 21}`}
						stroke={INK}
						strokeWidth="3.4"
						strokeLinecap="round"
					/>
				</g>
			))}

			<SceneDino
				eye={
					<>
						<circle cx="64.5" cy="23.5" r="4.5" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
						<circle cx="65.5" cy="23.5" r="1.8" fill={INK} />
						<path
							d="M 52 22 C 52 22, 48 27, 48 29.5 A 2.5 2.5 0 0 0 53 29.5 C 53 27, 52 22, 52 22 Z"
							fill="#ffffff"
							stroke={INK}
							strokeWidth="1.8"
						/>
					</>
				}
			>
				<path
					d="M 90 78 C 92 96 96 104 112 106 C 150 110 200 106 300 104"
					fill="none"
					stroke={INK}
					strokeWidth="5.5"
					strokeLinecap="round"
				/>
				<g className={styles.plug}>
					<path
						d="M 103 55 H 115 M 103 67 H 115"
						stroke={INK}
						strokeWidth="3.6"
						strokeLinecap="round"
					/>
					<rect
						x={78}
						y={47}
						width={26}
						height={30}
						rx={6}
						fill={PAPER}
						stroke={INK}
						strokeWidth="3"
					/>
				</g>
			</SceneDino>
		</>
	);
}

const SCENES: Record<ArtworkKind, () => ReactNode> = {
	project: ProjectScene,
	writing: WritingScene,
	contact: ContactScene,
	beliefs: BeliefsScene,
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
