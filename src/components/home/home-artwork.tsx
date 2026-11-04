'use client';

import { useId } from 'react';
import { homeArtworkSpeechByLocale, type homeArtworkSpeech } from '@/content/home';
import { useLocale } from '@/hooks/use-locale';
import styles from './home-artwork.module.css';

export type ArtworkKind = keyof typeof homeArtworkSpeech;

const INK = '#10233e';
const DINO_BLUE = '#3d8af7';
const CORAL = '#e55947';
const GOLD = '#ffb703';
const SOFT_GOLD = '#fde68a';
const CACTUS_GREEN = '#48a153';
const CACTUS_DARK = '#378341';

const DINO_STAND_BODY =
	'M56 14H90A6 6 0 0 1 96 20V33A4 4 0 0 1 92 37H73V41H86A2.5 2.5 0 0 1 88.5 43.5V44A2.5 2.5 0 0 1 86 46.5H70V55H79A2.5 2.5 0 0 1 81.5 57.5V62.5A2.2 2.2 0 0 1 77 62.5V59.5H70V70C70 77.5 65.5 83.5 59.5 87C58.5 91 58.5 95 58.5 100H63.5A2.5 2.5 0 0 1 66 102.5V103.5A2.5 2.5 0 0 1 63.5 106H54.5A2.5 2.5 0 0 1 52 103.5V90C52 88 50.5 87 48.5 87C46.5 87 45.5 88.5 44.5 91.5C43.5 94.5 43.5 97 43.5 100H48.5A2.5 2.5 0 0 1 51 102.5V103.5A2.5 2.5 0 0 1 48.5 106H39.5A2.5 2.5 0 0 1 37 103.5V88C37 85 35 83 31.5 81C21.5 75.5 15 66 15 54V45A2.5 2.5 0 0 1 20 44.5C21.5 53 26 58 31.5 58C38 58 45.5 49.5 51 40.5V19A5 5 0 0 1 56 14Z';

const DINO_WAVE_BODY =
	'M56 14H90A6 6 0 0 1 96 20V33A4 4 0 0 1 92 37H73V41H86A2.5 2.5 0 0 1 88.5 43.5V44A2.5 2.5 0 0 1 86 46.5H70V56H77.5V52.5A2.2 2.2 0 0 1 82 52.5V58A2.5 2.5 0 0 1 79.5 60.5H70V70C70 77.5 65.5 83.5 59.5 87C58.8 90 58.5 92.5 58.5 95H63.5A2.5 2.5 0 0 1 66 97.5V98.5A2.5 2.5 0 0 1 63.5 101H54.5A2.5 2.5 0 0 1 52 98.5V90C52 88 50.5 87 48.5 87C46.5 87 45.5 88.5 44.5 91.5C43.5 94.5 43.5 97 43.5 100H48.5A2.5 2.5 0 0 1 51 102.5V103.5A2.5 2.5 0 0 1 48.5 106H39.5A2.5 2.5 0 0 1 37 103.5V88C37 85 35 83 31.5 81C21.5 75.5 15 66 15 54V45A2.5 2.5 0 0 1 20 44.5C21.5 53 26 58 31.5 58C38 58 45.5 49.5 51 40.5V19A5 5 0 0 1 56 14Z';

/**
 * Hand-drawn comic oval speech bubble positioned high in the upper sky (y=13..75)
 * with its pointed comic tail stopping at y=83 — well above the Dino's head (y=97)
 * so it never covers or crowds the character.
 */
const COMIC_SPEECH_BUBBLE_PATH =
	'M 248 13 C 312 13, 352 24, 352 44 C 352 64, 312 75, 248 75 C 218 75, 194 72, 178 68 L 148 83 L 164 62 C 150 56, 144 50, 144 44 C 144 24, 184 13, 248 13 Z';

/**
 * Clean, unmistakable comic bird silhouette:
 * Golden pointed beak, rounded head with white eye, plump bird body,
 * and arched wings so it reads as a charming bird in 0.1 seconds.
 */
function ComicBird({
	x,
	y,
	scale = 1,
	fill = CORAL
}: {
	x: number;
	y: number;
	scale?: number;
	fill?: string;
}) {
	return (
		<g transform={`translate(${x}, ${y}) scale(${scale})`}>
			<g className={styles.bird}>
				{/* Far wing */}
				<path
					d="M 24 16 C 27 5, 36 2, 42 5 C 40 12, 35 16, 30 18 Z"
					fill={GOLD}
					stroke={INK}
					strokeWidth="2.4"
					strokeLinejoin="round"
				/>
				{/* Golden pointed beak */}
				<path
					d="M 12 15 L 2 19 L 12 22.5 Z"
					fill={GOLD}
					stroke={INK}
					strokeWidth="2.4"
					strokeLinejoin="round"
				/>
				{/* Plump bird head, belly & notched tail */}
				<path
					d="M 11 16 C 11 10, 20 9, 24 14 C 31 15, 39 15, 46 12 L 53 10 L 49 18 L 54 23 L 44 23 C 35 27, 19 28, 13 22 C 11.5 20.5, 11 18.5, 11 16 Z"
					fill={fill}
					stroke={INK}
					strokeWidth="2.5"
					strokeLinejoin="round"
				/>
				{/* Foreground arched wing */}
				<path
					d="M 21 18 C 25 6, 36 3, 44 7 C 41 15, 34 20, 26 21 Z"
					fill={fill}
					stroke={INK}
					strokeWidth="2.5"
					strokeLinejoin="round"
				/>
				{/* Crisp eye */}
				<circle cx="16.5" cy="16.5" r="2.2" fill="#ffffff" />
			</g>
		</g>
	);
}

/**
 * Iconic Flaming Meteor with the Wi-Fi Symbol inside its circular core
 * (inspired directly by the offline Dino Wi-Fi Meteor illustration).
 */
function WifiMeteor({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
	return (
		<g transform={`translate(${x}, ${y}) scale(${scale})`}>
			<g className={styles.meteor}>
				{/* Flaming meteor tail angling up-right */}
				<g transform="rotate(-38)">
					{/* Outer flame body */}
					<path
						d="M -18 0 C -18 -11, -9 -18, 2 -18 C 14 -18, 28 -14, 42 -21 C 36 -12, 34 -8, 41 -6 C 52 -5, 64 -10, 78 -14 C 65 -3, 56 2, 63 5 C 51 9, 39 11, 45 16 C 31 18, 14 18, 2 18 C -9 18, -18 11, -18 0 Z"
						fill={CORAL}
						stroke={INK}
						strokeWidth="2.6"
						strokeLinejoin="round"
					/>
					{/* Inner golden flame tongues */}
					<path
						d="M -10 0 C -10 -7, -3 -12, 5 -12 C 16 -12, 28 -8, 40 -11 C 32 -4, 31 0, 38 2 C 27 6, 16 11, 5 11 C -3 11, -10 7, -10 0 Z"
						fill={GOLD}
					/>
				</g>

				{/* Circular White Meteor Head */}
				<circle cx="0" cy="0" r="14.5" fill="#ffffff" stroke={INK} strokeWidth="2.6" />

				{/* Crisp Wi-Fi Icon Centered Inside the Meteor Core */}
				<path
					d="M -8.5 -2.5 A 12 12 0 0 1 8.5 -2.5"
					fill="none"
					stroke={INK}
					strokeWidth="2.3"
					strokeLinecap="round"
				/>
				<path
					d="M -5 2 A 7 7 0 0 1 5 2"
					fill="none"
					stroke={INK}
					strokeWidth="2.3"
					strokeLinecap="round"
				/>
				<circle cx="0" cy="6.2" r="2" fill={INK} />
			</g>
		</g>
	);
}

/**
 * Custom smooth-vector Cactus inspired by the classic offline Dino obstacle,
 * built with rounded vertical stems and 90-degree geometric arms.
 */
function SmoothCactus({
	x,
	y,
	scale = 1,
	variant = 'tall'
}: {
	x: number;
	y: number;
	scale?: number;
	variant?: 'tall' | 'compact';
}) {
	return (
		<g transform={`translate(${x}, ${y}) scale(${scale})`}>
			<ellipse cx="0" cy="60" rx="15" ry="4" fill="rgb(16 35 62 / 0.18)" />
			{variant === 'tall' ? (
				<>
					<path
						d="M -6.5 60 V 7 A 6.5 6.5 0 0 1 6.5 7 V 22 H 13.5 A 2 2 0 0 0 15.5 20 V 11 A 4.5 4.5 0 0 1 24.5 11 V 23 A 8 8 0 0 1 16.5 31 H 6.5 V 60 Z M -6.5 37 H -13.5 A 2 2 0 0 1 -15.5 35 V 19 A 4.5 4.5 0 0 0 -24.5 19 V 37 A 8 8 0 0 0 -16.5 45 H -6.5 Z"
						fill={CACTUS_GREEN}
						stroke={INK}
						strokeWidth="2.6"
						strokeLinejoin="round"
					/>
					<path
						d="M 0 9 V 54"
						stroke={CACTUS_DARK}
						strokeWidth="2"
						strokeLinecap="round"
					/>
				</>
			) : (
				<>
					<path
						d="M -5.5 60 V 22 A 5.5 5.5 0 0 1 5.5 22 V 36 H 11 A 1.8 1.8 0 0 0 12.8 34.2 V 27 A 4 4 0 0 1 20.8 27 V 37 A 6.5 6.5 0 0 1 14.3 43.5 H 5.5 V 60 Z M -5.5 44 H -11 A 1.8 1.8 0 0 1 -12.8 42.2 V 32 A 4 4 0 0 0 -20.8 32 V 44 A 6.5 6.5 0 0 0 -14.3 50.5 H -5.5 Z"
						fill={CACTUS_GREEN}
						stroke={INK}
						strokeWidth="2.6"
						strokeLinejoin="round"
					/>
					<path
						d="M 0 24 V 55"
						stroke={CACTUS_DARK}
						strokeWidth="1.8"
						strokeLinecap="round"
					/>
				</>
			)}
		</g>
	);
}

/**
 * SCENE 1: PROJECTS — "Ganbatte Mode vs. The Wi-Fi Meteor"
 * Minimalist & high-impact: Dino wearing a Japanese 'Ganbatte' Hachimaki headband
 * pumping its fist to push one last commit before the Wi-Fi Meteor hits!
 */
function ProjectScene() {
	return (
		<>
			{/* Sky & Floor */}
			<rect x="4" y="4" width="366" height="154" fill="#fdf5df" />
			<rect x="4" y="158" width="366" height="72" fill="#78a875" />
			<line x1="4" y1="158" x2="370" y2="158" stroke={INK} strokeWidth="2.8" />

			{/* Desert Runner Ground Dashes */}
			<path
				d="M 28 182 H 48 M 192 178 H 222 M 264 196 H 286"
				stroke={INK}
				strokeWidth="2.2"
				strokeLinecap="round"
				opacity="0.55"
			/>

			{/* Right Sky: Falling Wi-Fi Meteor */}
			<WifiMeteor x={246} y={114} scale={0.96} />

			{/* Right Ground: Single Clean Saguaro Cactus */}
			<SmoothCactus x={318} y={118} scale={1} variant="tall" />

			{/* Main Character: Ganbatte Dino with Red Hachimaki Headband */}
			<g transform="translate(46, 82) scale(1.08)">
				<ellipse cx="52" cy="105" rx="28" ry="5.5" fill="rgb(16 35 62 / 0.22)" />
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
					{/* Determined Ganbatte Eye */}
					<path d="M60 20L68 22V26.5H60Z" fill="#ffffff" stroke={INK} strokeWidth="1.4" />

					{/* Red 'Ganbatte' Hachimaki Headband + Fluttering Tails */}
					<g className={styles.headband}>
						{/* Fluttering headband tails behind the head */}
						<path
							d="M 52 15 C 42 8, 34 9, 26 14 L 30 19 C 38 15, 45 16, 52 18 Z"
							fill={CORAL}
							stroke={INK}
							strokeWidth="2.2"
							strokeLinejoin="round"
						/>
						<path
							d="M 52 17 C 43 18, 36 22, 31 28 L 37 30 C 42 25, 47 21, 53 20 Z"
							fill={CORAL}
							stroke={INK}
							strokeWidth="2.2"
							strokeLinejoin="round"
						/>
						{/* Headband knot */}
						<circle cx="52" cy="16.5" r="3.6" fill={CORAL} stroke={INK} strokeWidth="2.2" />
						{/* Headband strap across forehead */}
						<rect
							x="53"
							y="13.5"
							width="43"
							height="5.5"
							rx="2.2"
							fill={CORAL}
							stroke={INK}
							strokeWidth="2.2"
						/>
						{/* White Ganbatte sun badge on the headband */}
						<circle cx="76" cy="16.2" r="1.8" fill="#ffffff" />
					</g>

					{/* Pumped-up determination sparks near raised fist */}
					<path
						className={styles.fistSpark}
						d="M 92 48 L 101 43 M 94 55 L 104 55 M 91 62 L 99 67"
						stroke={INK}
						strokeWidth="2.4"
						strokeLinecap="round"
					/>
				</g>
			</g>
		</>
	);
}

/**
 * SCENE 2: WRITING / BLOG — "Deep Focus & Eureka Moment"
 * Clean, uncluttered editorial composition: Scholar Dino wearing round glasses
 * on a bold Coral Oatside mat, glowing Eureka lightbulb, and oversized open book.
 */
function WritingScene() {
	return (
		<>
			{/* Sky & Floor */}
			<rect x="4" y="4" width="366" height="154" fill="#e5f0ff" />
			<rect x="4" y="158" width="366" height="72" fill="#f3c969" />
			<line x1="4" y1="158" x2="370" y2="158" stroke={INK} strokeWidth="2.8" />

			{/* Bold Coral Study Mat on the Floor */}
			<rect
				x="48"
				y="174"
				width="238"
				height="36"
				rx="10"
				fill={CORAL}
				stroke={INK}
				strokeWidth="2.6"
			/>

			{/* Right Ground: Single Clean Cactus */}
			<SmoothCactus x={324} y={118} scale={0.94} variant="compact" />

			{/* Oversized Open Hardcover Book on the Mat */}
			<g transform="translate(198, 146)">
				<g className={styles.book}>
					<path
						d="M 0 36 L 8 14 L 38 20 L 68 14 L 76 36 L 38 42 Z"
						fill="#1d4ed8"
						stroke={INK}
						strokeWidth="2.5"
						strokeLinejoin="round"
					/>
					<path
						d="M 5 31 L 12 10 Q 26 12 38 18 Q 50 12 64 10 L 71 31 Q 53 31 38 37 Q 23 31 5 31 Z"
						fill="#ffffff"
						stroke={INK}
						strokeWidth="2.4"
						strokeLinejoin="round"
					/>
					<path
						d="M 38 18 V 37 M 16 18 L 31 21 M 14 24 L 30 27 M 45 21 L 60 18 M 46 27 L 62 24"
						stroke={INK}
						strokeWidth="2"
						strokeLinecap="round"
					/>
				</g>
			</g>

			{/* Main Character: Scholar Dino with Round Glasses + Eureka Lightbulb */}
			<g transform="translate(52, 82) scale(1.08)">
				<ellipse cx="51" cy="105" rx="26" ry="5" fill="rgb(16 35 62 / 0.24)" />
				<g className={styles.writingDino}>
					<path
						d={DINO_STAND_BODY}
						fill={DINO_BLUE}
						stroke={INK}
						strokeWidth="4.6"
						strokeLinejoin="round"
						strokeLinecap="round"
						paintOrder="stroke"
					/>
					{/* Round Scholar Glasses on Snout */}
					<circle
						cx="65"
						cy="23"
						r="5.5"
						fill="#ffffff"
						stroke={INK}
						strokeWidth="2.4"
					/>
					<circle cx="66" cy="23" r="1.8" fill={INK} />
					<path d="M 54 22 H 59.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />

					{/* Glowing Golden Eureka Lightbulb */}
					<g transform="translate(108, 34)">
						<g className={styles.lightbulb}>
							{/* Radiating idea rays */}
							<path
								d="M 0 -15 V -19 M 12 -10 L 15 -13 M -12 -10 L -15 -13 M 15 2 H 19 M -15 2 H -19"
								stroke={INK}
								strokeWidth="2.2"
								strokeLinecap="round"
							/>
							{/* Bulb glass */}
							<path
								d="M -7 6 C -10 2, -10 -8, 0 -10 C 10 -8, 10 2, 7 6 L 5 10 H -5 Z"
								fill={GOLD}
								stroke={INK}
								strokeWidth="2.3"
								strokeLinejoin="round"
							/>
							{/* Bulb screw base */}
							<rect
								x="-4.5"
								y="10"
								width="9"
								height="5"
								rx="1.5"
								fill="#ffffff"
								stroke={INK}
								strokeWidth="2"
							/>
						</g>
					</g>
				</g>
			</g>
		</>
	);
}

/**
 * SCENE 3: CONTACT — Kept as the User Loves It!
 * Oatside mint sky, cobalt-blue floor, waving Dino launching golden paper plane,
 * and Courier Bird carrying a sealed envelope.
 */
function ContactScene() {
	return (
		<>
			{/* Sky & Floor (Oatside Mint Sky + Cobalt Blue Floor) */}
			<rect x="4" y="4" width="366" height="154" fill="#d9f2ea" />
			<rect x="4" y="158" width="366" height="72" fill="#3b75c4" />
			<line x1="4" y1="158" x2="370" y2="158" stroke={INK} strokeWidth="2.8" />

			{/* Left Ground: Smooth-Vector Cactus */}
			<SmoothCactus x={36} y={118} scale={0.86} variant="compact" />

			{/* Warm Gold Stage Mat on the Cobalt Floor */}
			<rect
				x="54"
				y="174"
				width="136"
				height="34"
				rx="10"
				fill={SOFT_GOLD}
				stroke={INK}
				strokeWidth="2.6"
			/>

			{/* Right Ground: Tall Smooth-Vector Cactus */}
			<SmoothCactus x={324} y={116} scale={1.02} variant="tall" />

			{/* Courier Bird Swooping in the Right Sky Carrying a Red-Sealed Envelope */}
			<g className={styles.courierGroup}>
				<ComicBird x={242} y={86} scale={1.08} fill={CORAL} />
				<g transform="translate(248, 114) rotate(-8)">
					<rect
						x="0"
						y="0"
						width="36"
						height="24"
						rx="3"
						fill="#ffffff"
						stroke={INK}
						strokeWidth="2.4"
					/>
					<path
						d="M 2 2 L 18 14 L 34 2"
						fill="none"
						stroke={INK}
						strokeWidth="2.2"
						strokeLinejoin="round"
					/>
					<circle cx="18" cy="13" r="3.5" fill={CORAL} stroke={INK} strokeWidth="1.6" />
				</g>
			</g>

			{/* Main Character: Waving Dino Launching Golden Paper Airplane */}
			<g transform="translate(52, 82) scale(1.08)">
				<ellipse cx="51" cy="105" rx="26" ry="5" fill="rgb(16 35 62 / 0.22)" />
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
					<path
						d="M 88 52 Q 112 56 126 38"
						fill="none"
						stroke={INK}
						strokeWidth="2.2"
						strokeDasharray="4 4"
						strokeLinecap="round"
					/>
					<path
						className={styles.plane}
						d="M116 30L144 19L136 45L126 38L122 44V35L135 25L120 32Z"
						fill={GOLD}
						stroke={INK}
						strokeWidth="2.3"
						strokeLinejoin="round"
					/>
				</g>
			</g>
		</>
	);
}

/**
 * SCENE 4: ERROR 404 — "Even the Dino is Offline"
 * Shocked/Confused Dino watching the giant Wi-Fi Meteor streak toward a tilted '404' desert signpost.
 */
function ErrorScene() {
	return (
		<>
			{/* Sky & Floor */}
			<rect x="4" y="4" width="366" height="154" fill="#f6efe2" />
			<rect x="4" y="158" width="366" height="72" fill="#e59866" />
			<line x1="4" y1="158" x2="370" y2="158" stroke={INK} strokeWidth="2.8" />

			{/* Right Sky: Falling Wi-Fi Meteor */}
			<WifiMeteor x={228} y={110} scale={1.04} />

			{/* Right Ground: Tilted '404' Desert Highway Signpost + Cactus */}
			<g transform="translate(296, 134) rotate(7)">
				<ellipse cx="0" cy="52" rx="16" ry="4" fill="rgb(16 35 62 / 0.18)" />
				<g className={styles.signpost}>
					<rect x="-3" y="12" width="6" height="40" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
					<rect
						x="-28"
						y="-12"
						width="56"
						height="28"
						rx="5"
						fill={GOLD}
						stroke={INK}
						strokeWidth="2.5"
					/>
					<text
						x="0"
						y="7"
						textAnchor="middle"
						fill={INK}
						fontFamily="var(--font-mono)"
						fontWeight="700"
						fontSize="16"
					>
						404
					</text>
				</g>
			</g>

			<SmoothCactus x={342} y={120} scale={0.78} variant="compact" />

			{/* Main Character: Shocked/Puzzled Offline Dino */}
			<g transform="translate(46, 82) scale(1.08)">
				<ellipse cx="51" cy="105" rx="28" ry="5.5" fill="rgb(16 35 62 / 0.22)" />
				<g className={styles.errorDino}>
					<path
						d={DINO_STAND_BODY}
						fill={DINO_BLUE}
						stroke={INK}
						strokeWidth="4.6"
						strokeLinejoin="round"
						strokeLinecap="round"
						paintOrder="stroke"
					/>
					{/* Wide shocked eye */}
					<circle cx="64.5" cy="23.5" r="4.5" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
					<circle cx="65.5" cy="23.5" r="1.8" fill={INK} />
					{/* Comic sweat drop */}
					<path
						d="M 52 22 C 52 22, 48 27, 48 29.5 A 2.5 2.5 0 0 0 53 29.5 C 53 27, 52 22, 52 22 Z"
						fill="#ffffff"
						stroke={INK}
						strokeWidth="1.8"
					/>
					{/* Floating '?' above snout */}
					<g className={styles.questionMark}>
						<path
							d="M 103 24 C 103 17, 114 17, 114 23 C 114 27, 108.5 27.5, 108.5 32"
							fill="none"
							stroke={INK}
							strokeWidth="3.2"
							strokeLinecap="round"
						/>
						<circle cx="108.5" cy="38" r="2.2" fill={INK} />
					</g>
				</g>
			</g>
		</>
	);
}

export function HomeArtwork({ kind, inverted = false }: { kind: ArtworkKind; inverted?: boolean }) {
	const [locale] = useLocale();
	const clipId = useId();

	return (
		<div className={`${styles.artwork} ${inverted ? styles.inverted : ''}`}>
			<svg
				className={styles.canvas}
				viewBox="0 0 380 240"
				aria-hidden="true"
				focusable="false"
			>
				<defs>
					<clipPath id={clipId}>
						<rect x="4" y="4" width="366" height="226" rx="22" />
					</clipPath>
				</defs>

				{/* Offset Comic Panel Shadow (makes the SVG itself feel like a physical art canvas) */}
				<rect
					className={styles.panelShadow}
					x="9"
					y="9"
					width="366"
					height="226"
					rx="22"
					fill={INK}
				/>

				{/* Clipped Illustration World (Zero subpixel gap between fills and frame border) */}
				<g clipPath={`url(#${clipId})`}>
					{kind === 'project' ? (
						<ProjectScene />
					) : kind === 'writing' ? (
						<WritingScene />
					) : kind === 'contact' ? (
						<ContactScene />
					) : (
						<ErrorScene />
					)}

					{/* Hand-Drawn Comic Speech Bubble (TRY-CERATOPS & Oatside Style) */}
					<path
						className={styles.bubbleShape}
						d={COMIC_SPEECH_BUBBLE_PATH}
						fill="#ffffff"
						stroke={INK}
						strokeWidth="2.8"
						strokeLinejoin="round"
					/>
				</g>

				{/* Crisp Ink Frame Outline Painted Directly Over the Clipped Scene Edge */}
				<rect
					x="4"
					y="4"
					width="366"
					height="226"
					rx="22"
					fill="none"
					stroke={INK}
					strokeWidth="3.2"
				/>
			</svg>

			{/* Joke Text Centered Inside the Upper Comic Speech Bubble */}
			<p className={styles.speech}>{homeArtworkSpeechByLocale[locale][kind]}</p>
		</div>
	);
}
