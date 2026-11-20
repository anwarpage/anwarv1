'use client';

import { useEffect, useRef, useState } from 'react';
import { DINO_BLUE, DINO_WAVE_BODY, INK } from '@/components/home/home-artwork';
import { homeDuckNotesByLocale } from '@/content/home';
import { useLocale } from '@/hooks/use-locale';
import { FRUITS, TREES, VOTE_ROWS, predict, type FruitKind } from '@/lib/fruit-forest';
import styles from './home-sections.module.css';

const JUDGE_X = [180, 335, 490];
const GROUND_Y = 272;

// Bubble and tail as one path, so no border line crosses the tail's base.
function bubblePath(x: number, y: number, w: number, h: number, r: number, tailX: number) {
	const b = y + h;
	return `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${b - r}A${r} ${r} 0 0 1 ${x + w - r} ${b}H${tailX + 8}L${tailX} ${b + 10}L${tailX - 8} ${b}H${x + r}A${r} ${r} 0 0 1 ${x} ${b - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
}

const COPY = {
	en: {
		fruit: { apple: 'Apple', orange: 'Orange', banana: 'Banana' },
		question: { round: 'round?', red: 'red?', green: 'green?', orange: 'orange?', yellow: 'yellow?', long: 'long?' },
		color: { red: 'red', green: 'green', orange: 'orange', yellow: 'yellow' },
		shape: { round: 'round', long: 'long' },
		yes: 'yes',
		no: 'no',
		colorLabel: 'color',
		shapeLabel: 'shape',
		label: 'label',
		right: 'correct!',
		wrong: 'wrong, learn again',
		phases: ['See', 'Ask', 'Vote', 'Check'],
		story: [
			'A new fruit arrives. The model only sees its color and shape.',
			'Each cactus is one decision tree, asking its own questions.',
			'Every cactus guesses, and the majority vote wins.'
		],
		storyRight: 'The teacher checks the true label: correct!',
		storyWrong: 'Wrong guess, so the model learns from this mistake.',
		aria: 'An animated random forest: three cactus judges (each a decision tree) ask two questions about a fruit, hold up their guess, the majority vote wins, and a dino teacher checks it against the true label.'
	},
	id: {
		fruit: { apple: 'Apel', orange: 'Jeruk', banana: 'Pisang' },
		question: { round: 'bulat?', red: 'merah?', green: 'hijau?', orange: 'oranye?', yellow: 'kuning?', long: 'panjang?' },
		color: { red: 'merah', green: 'hijau', orange: 'oranye', yellow: 'kuning' },
		shape: { round: 'bulat', long: 'panjang' },
		yes: 'ya',
		no: 'tidak',
		colorLabel: 'warna',
		shapeLabel: 'bentuk',
		label: 'label',
		right: 'benar!',
		wrong: 'salah, belajar lagi',
		phases: ['Lihat', 'Tanya', 'Voting', 'Cek'],
		story: [
			'Ada buah baru. Model hanya melihat warna dan bentuknya.',
			'Setiap kaktus adalah satu decision tree yang bertanya dengan caranya sendiri.',
			'Setiap kaktus menebak, suara terbanyak menang.'
		],
		storyRight: 'Dino guru mencocokkan dengan label asli: benar!',
		storyWrong: 'Tebakannya salah, jadi model belajar dari kesalahan ini.',
		aria: 'Animasi random forest: tiga kaktus juri (masing-masing satu decision tree) mengajukan dua pertanyaan tentang buah, mengangkat tebakannya, suara terbanyak menang, lalu dino guru mencocokkannya dengan label asli.'
	}
} as const;

// Steps: 0 fruit in, 1 features, 2 first question, 3 second question, 4 signs up, 5 tally, 6 teacher checks.
const LAST_STEP = 6;
const phaseOf = (step: number) => (step <= 1 ? 0 : step <= 3 ? 1 : step <= 5 ? 2 : 3);

function Fruit({ kind, green = false }: { kind: FruitKind; green?: boolean }) {
	if (kind === 'apple') {
		return (
			<g className={styles.fruit}>
				<path d="M0 -24c-8-7-30-8-34 12-4 18 10 40 22 40 6 0 8-3 12-3s6 3 12 3c12 0 26-22 22-40-4-20-26-19-34-12Z" fill={green ? '#8bc34a' : '#e5484d'} />
				<path d="M0 -24c0-8 2-14 6-18" fill="none" />
				<path d="M4 -30c6-12 18-12 22-8-6 8-14 10-22 8Z" fill="#46a758" />
				<path d="M-22 -6c2-8 8-12 14-12" fill="none" stroke="#fff" strokeOpacity="0.7" />
			</g>
		);
	}
	if (kind === 'orange') {
		return (
			<g className={styles.fruit}>
				<circle r="32" fill="#f76b15" />
				<path d="M-4 -32c4-10 16-12 22-8-6 8-14 10-22 8Z" fill="#46a758" />
				<path d="M-18 -12c3-7 9-11 15-12" fill="none" stroke="#fff" strokeOpacity="0.7" />
				<g fill="#c2410c" stroke="none">
					<circle cx="10" cy="4" r="1.6" />
					<circle cx="-6" cy="12" r="1.6" />
					<circle cx="14" cy="16" r="1.6" />
				</g>
			</g>
		);
	}
	return (
		<g className={styles.fruit}>
			<path d="M-34 -6c10 26 46 30 66 2 4-6 4-14 0-20-12 20-40 26-60 10-2-2-6 2-6 8Z" fill="#f5d90a" />
			<path d="M32 -24l6-8" fill="none" />
			<path d="M-34 -6l-4 4" fill="none" />
		</g>
	);
}

export function RandomForest() {
	const [locale] = useLocale();
	const notes = homeDuckNotesByLocale[locale];
	const copy = COPY[locale];
	const figureRef = useRef<HTMLElement>(null);
	const [fruitIndex, setFruitIndex] = useState(0);
	// Start on the finished pass so SSR and reduced-motion show a complete prediction.
	const [step, setStep] = useState(LAST_STEP);

	useEffect(() => {
		const figure = figureRef.current;
		if (!figure) return;

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (reducedMotion.matches) return;

		let timer = 0;
		let isVisible = false;
		let current = LAST_STEP;

		const scheduleNext = () => {
			window.clearTimeout(timer);
			if (!isVisible || reducedMotion.matches) return;
			const delay = current === LAST_STEP ? 3000 : current === 2 || current === 3 ? 1300 : 900;
			timer = window.setTimeout(() => {
				if (!isVisible) return;
				if (current === LAST_STEP) {
					current = 0;
					setFruitIndex((index) => (index + 1) % FRUITS.length);
				} else {
					current += 1;
				}
				setStep(current);
				scheduleNext();
			}, delay);
		};

		const observer = new IntersectionObserver(
			([entry]) => {
				isVisible = entry.isIntersecting;
				if (isVisible) scheduleNext();
				else window.clearTimeout(timer);
			},
			{ threshold: 0.15 }
		);

		observer.observe(figure);
		return () => {
			observer.disconnect();
			window.clearTimeout(timer);
		};
	}, []);

	const fruit = FRUITS[fruitIndex];
	const { paths, votes, prediction } = predict(fruit.features);
	const isCorrect = prediction === fruit.kind;
	const isGreen = fruit.features[1] === 'green';
	const colorFeature = fruit.features[1] as keyof typeof copy.color;
	const shapeFeature = fruit.features[0] as keyof typeof copy.shape;
	const phase = phaseOf(step);
	const story = phase === 3 ? (isCorrect ? copy.storyRight : copy.storyWrong) : copy.story[phase as 0 | 1 | 2];

	return (
		<figure ref={figureRef} className={`${styles.network} ${styles.forest}`} data-reveal="fade-up" data-reveal-delay="100">
			<div className={styles.forestHead}>
				<p>{notes.networkCaption}</p>
				<ol aria-hidden="true">
					{copy.phases.map((label, i) => (
						<li key={label} className={i === phase ? styles.phaseNow : i < phase ? styles.phaseDone : undefined}>
							{label}
						</li>
					))}
				</ol>
			</div>

			<svg viewBox="0 0 600 352" fill="none" role="img" aria-label={copy.aria}>
				{/* One shared stage: sky and ground that every character stands on */}
				<rect width="600" height="352" className={styles.sky} />
				<path d={`M-4 ${GROUND_Y}Q300 ${GROUND_Y - 10} 604 ${GROUND_Y}V356H-4Z`} className={styles.ground} />

				{/* Lines from the fruit to every judge: they all look at the same fruit */}
				{JUDGE_X.map((cx) => (
					<path
						key={cx}
						d={`M300 94C300 106 ${cx} 98 ${cx} 112`}
						className={`${styles.look} ${step >= 2 && step <= 3 ? styles.lookOn : ''}`}
					/>
				))}

				<g key={fruitIndex} transform="translate(300 56) scale(0.75)">
					<g className={styles.pop}>
						<Fruit kind={fruit.kind} green={isGreen} />
					</g>
				</g>
				{[
					[copy.colorLabel, copy.color[colorFeature]],
					[copy.shapeLabel, copy.shape[shapeFeature]]
				].map(([label, value], index) => (
					<g key={label} className={`${styles.chip} ${step >= 1 ? styles.chipOn : ''}`}>
						<rect x={index ? 350 : 110} y="40" width="140" height="30" rx="15" />
						<text x={index ? 420 : 180} y="60" textAnchor="middle">
							{label}: <tspan fontWeight="700">{value}</tspan>
						</text>
					</g>
				))}

				{/* Three tree judges */}
				{TREES.map((tree, i) => {
					const cx = JUDGE_X[i];
					const path = paths[i];
					const question =
						step === 2
							? `${copy.question[tree.root]} ${path.branch === 0 ? copy.yes : copy.no}`
							: `${copy.question[tree.mids[path.branch]]} ${path.leaf % 2 === 0 ? copy.yes : copy.no}`;
					const isHappy = step < LAST_STEP || path.guess === fruit.kind;
					return (
						<g key={cx}>
							<ellipse cx={cx} cy={GROUND_Y} rx="36" ry="5" fill="rgb(16 35 62 / 0.15)" />
							<g className={step === 2 || step === 3 ? styles.thinking : undefined}>
								<g fill="#5cb85c" stroke={INK} strokeWidth="3" strokeLinejoin="round">
									<path d={`M${cx - 20} 236H${cx - 34}a10 10 0 0 1-10-10V206a8 8 0 0 1 16 0V220H${cx - 20}Z`} />
									<path d={`M${cx + 20} 222H${cx + 34}a10 10 0 0 0 10-10V192a8 8 0 0 0-16 0V206H${cx + 20}Z`} />
									<path d={`M${cx - 20} ${GROUND_Y + 2}V188a20 20 0 0 1 40 0V${GROUND_Y + 2}Z`} />
								</g>
								<path d={`M${cx - 9} 230v28M${cx + 9} 230v28`} stroke="#3e8f45" strokeWidth="2.5" strokeLinecap="round" />
								<circle cx={cx - 8} cy="198" r="3.4" fill={INK} />
								<circle cx={cx + 8} cy="198" r="3.4" fill={INK} />
								<path
									d={isHappy ? `M${cx - 7} 208q7 7 14 0` : `M${cx - 7} 214q7-6 14 0`}
									stroke={INK}
									strokeWidth="3"
									strokeLinecap="round"
								/>
							</g>
							{(step === 2 || step === 3) && (
								<g key={step} className={styles.pop}>
									<path d={bubblePath(cx - 72, 112, 144, 34, 17, cx)} fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
									<text x={cx} y="135" textAnchor="middle" className={styles.bubbleText}>
										{question}
									</text>
								</g>
							)}
							{step >= 4 && (
								<g className={styles.popUp}>
									<path d={`M${cx + 72} 214l-6 ${GROUND_Y - 218}`} stroke={INK} strokeWidth="4" strokeLinecap="round" />
									<rect x={cx + 50} y="170" width="44" height="44" rx="10" fill="#fff" stroke={INK} strokeWidth="2.5" />
									<g transform={`translate(${cx + 72} 192) scale(0.46)`}>
										<Fruit kind={path.guess} />
									</g>
								</g>
							)}
						</g>
					);
				})}

				{/* Dino teacher stands on the same ground and holds the true label */}
				<ellipse cx="58" cy={GROUND_Y} rx="30" ry="5" fill="rgb(16 35 62 / 0.15)" />
				<g transform={`translate(10 ${GROUND_Y - 95}) scale(0.9)`}>
					<path d={DINO_WAVE_BODY} fill={DINO_BLUE} stroke={INK} strokeWidth="4.6" strokeLinejoin="round" strokeLinecap="round" paintOrder="stroke" />
					<path d="M60 20L68 22V26.5H60Z" fill="#fff" stroke={INK} strokeWidth="1.4" />
				</g>
				{step >= LAST_STEP && (
					<g className={styles.popUp}>
						<path d={bubblePath(8, 104, 160, 56, 14, 82)} fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
						<text x="88" y="128" textAnchor="middle" className={styles.bubbleText}>
							{copy.label}: <tspan fontWeight="700">{copy.fruit[fruit.kind]}</tspan>
						</text>
						<text x="88" y="149" textAnchor="middle" className={isCorrect ? styles.verdictRight : styles.verdictWrong}>
							{isCorrect ? `✓ ${copy.right}` : `✗ ${copy.wrong}`}
						</text>
					</g>
				)}

				{/* Vote tally, on the ground under the judges */}
				{step >= 5 &&
					VOTE_ROWS.map((kind, i) => (
						<g key={kind} className={styles.pop}>
							<g transform={`translate(${262 + i * 92} 312) scale(0.5)`}>
								<Fruit kind={kind} />
							</g>
							<text x={286 + i * 92} y="319" className={kind === prediction ? styles.tallyWin : styles.tally}>
								×{votes[i]}
							</text>
						</g>
					))}
			</svg>

			<figcaption className={styles.forestFoot} aria-live="polite">
				<span>{phase + 1}</span>
				{story}
			</figcaption>
		</figure>
	);
}
