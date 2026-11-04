'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { DuckNote } from '@/components/ui/duck-note';
import { homeDuckNotesByLocale } from '@/content/home';
import { useLocale } from '@/hooks/use-locale';
import styles from './home-sections.module.css';

const layers = [
	{ x: 80, nodes: [110, 160, 210, 260], activeCount: 1 },
	{ x: 220, nodes: [60, 110, 160, 210, 260, 310], activeCount: 3 },
	{ x: 360, nodes: [60, 110, 160, 210, 260, 310], activeCount: 4 },
	{ x: 500, nodes: [135, 185, 235], activeCount: 2 },
	{ x: 640, nodes: [160, 210], activeCount: 1 }
] as const;

// Deterministic initial activation for SSR and reduced-motion mode.
const INITIAL_PASS: readonly (readonly number[])[] = [[1], [1, 3, 4], [0, 2, 3, 5], [0, 2], [0]];

function pickRandomIndices(total: number, count: number, avoidIndex?: number): number[] {
	const pool = Array.from({ length: total }, (_, index) => index);
	if (count === 1 && total > 1 && avoidIndex !== undefined) {
		const candidates = pool.filter((index) => index !== avoidIndex);
		return [candidates[Math.floor(Math.random() * candidates.length)]];
	}
	for (let i = pool.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[pool[i], pool[j]] = [pool[j], pool[i]];
	}
	return pool.slice(0, count);
}

function createRandomPass(
	previousPass?: readonly (readonly number[])[]
): readonly (readonly number[])[] {
	return layers.map((layer, layerIndex) =>
		pickRandomIndices(
			layer.nodes.length,
			layer.activeCount,
			layer.activeCount === 1 ? previousPass?.[layerIndex]?.[0] : undefined
		)
	);
}

// Stop each arrow at the node perimeter so its direction remains visible.
const connections = layers.slice(0, -1).flatMap((layer, layerIndex) => {
	const next = layers[layerIndex + 1];
	return layer.nodes.flatMap((y, fromIndex) =>
		next.nodes.map((nextY, toIndex) => {
			const distance = Math.hypot(next.x - layer.x, nextY - y);
			const dx = (next.x - layer.x) / distance;
			const dy = (nextY - y) / distance;
			return {
				key: `${layerIndex}-${fromIndex}-${toIndex}`,
				layerIndex,
				fromIndex,
				toIndex,
				x1: layer.x + dx * 14,
				y1: y + dy * 14,
				x2: next.x - dx * 16,
				y2: nextY - dy * 16
			};
		})
	);
});

export function NeuralNetwork() {
	const [locale] = useLocale();
	const notes = homeDuckNotesByLocale[locale];
	const id = useId();
	const figureRef = useRef<HTMLElement>(null);
	const [activePass, setActivePass] = useState<readonly (readonly number[])[]>(INITIAL_PASS);
	const [activeStep, setActiveStep] = useState<number>(2);

	const connectionArrow = `${id}-connection`;
	const connectionArrowActive = `${id}-connection-active`;
	const flowArrow = `${id}-flow`;
	const flowArrowActive = `${id}-flow-active`;

	useEffect(() => {
		const figure = figureRef.current;
		if (!figure) return;

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (reducedMotion.matches) return;

		let timer = 0;
		let isVisible = false;
		let step = 0;

		const scheduleNext = () => {
			window.clearTimeout(timer);
			if (!isVisible || reducedMotion.matches) return;

			// Hold slightly longer on the final output prediction before starting a new pass.
			const delay = step === layers.length - 1 ? 950 : step === -1 ? 320 : 650;
			timer = window.setTimeout(() => {
				if (!isVisible) return;
				if (step >= layers.length - 1) {
					step = -1;
					setActiveStep(-1);
				} else if (step === -1) {
					step = 0;
					setActivePass((prev) => createRandomPass(prev));
					setActiveStep(0);
				} else {
					step += 1;
					setActiveStep(step);
				}
				scheduleNext();
			}, delay);
		};

		const observer = new IntersectionObserver(
			([entry]) => {
				isVisible = entry.isIntersecting;
				if (isVisible) {
					scheduleNext();
				} else {
					window.clearTimeout(timer);
				}
			},
			{ threshold: 0.15 }
		);

		observer.observe(figure);
		return () => {
			observer.disconnect();
			window.clearTimeout(timer);
		};
	}, []);

	const isConnectionActive = (conn: (typeof connections)[number]) =>
		activeStep > 0 &&
		conn.layerIndex === activeStep - 1 &&
		activePass[conn.layerIndex]?.includes(conn.fromIndex) &&
		activePass[conn.layerIndex + 1]?.includes(conn.toIndex);

	const activeConnections = connections.filter(isConnectionActive);

	return (
		<figure
			ref={figureRef}
			className={styles.network}
			data-reveal="fade-up"
			data-reveal-delay="100"
		>
			<svg
				viewBox="0 0 720 370"
				fill="none"
				role="img"
				aria-label="An animated deep neural network showing signal propagation from four input features through three hidden layers to two output predictions."
			>
				<defs>
					<marker
						id={connectionArrow}
						viewBox="0 0 6 6"
						refX="6"
						refY="3"
						markerWidth="5"
						markerHeight="5"
						orient="auto-start-reverse"
					>
						<path d="M0 0 6 3 0 6Z" fill="var(--accent)" />
					</marker>
					<marker
						id={connectionArrowActive}
						viewBox="0 0 6 6"
						refX="6"
						refY="3"
						markerWidth="5.5"
						markerHeight="5.5"
						orient="auto-start-reverse"
					>
						<path d="M0 0 6 3 0 6Z" fill="#d99000" />
					</marker>
					<marker
						id={flowArrow}
						viewBox="0 0 6 6"
						refX="6"
						refY="3"
						markerWidth="6"
						markerHeight="6"
						orient="auto-start-reverse"
					>
						<path d="M0 0 6 3 0 6Z" fill="var(--home-network-flow)" />
					</marker>
					<marker
						id={flowArrowActive}
						viewBox="0 0 6 6"
						refX="6"
						refY="3"
						markerWidth="6"
						markerHeight="6"
						orient="auto-start-reverse"
					>
						<path d="M0 0 6 3 0 6Z" fill="#d99000" />
					</marker>
				</defs>
				<g
					className={`${styles.networkConnections} ${activeStep >= 0 ? styles.networkConnectionsDimmed : ''}`}
					markerEnd={`url(#${connectionArrow})`}
				>
					{connections.map((line) => (
						<line key={line.key} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} />
					))}
				</g>
				<g
					className={styles.networkConnectionsActive}
					markerEnd={`url(#${connectionArrowActive})`}
					aria-hidden="true"
				>
					{activeConnections.map((line) => (
						<line key={line.key} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} />
					))}
				</g>
				<g className={styles.networkFlow}>
					{layers[0].nodes.map((y, nodeIndex) => {
						const isInputActive = activeStep === 0 && activePass[0]?.includes(nodeIndex);
						return (
							<path
								key={y}
								d={`M15 ${y}H63`}
								className={isInputActive ? styles.networkFlowActive : undefined}
								markerEnd={`url(#${isInputActive ? flowArrowActive : flowArrow})`}
							/>
						);
					})}
					{layers[4].nodes.map((y, nodeIndex) => {
						const isOutputActive = activeStep === 4 && activePass[4]?.includes(nodeIndex);
						return (
							<path
								key={y}
								d={`M657 ${y}H705`}
								className={isOutputActive ? styles.networkFlowActive : undefined}
								markerEnd={`url(#${isOutputActive ? flowArrowActive : flowArrow})`}
							/>
						);
					})}
					<path d="M443 20H402L370 47" markerEnd={`url(#${flowArrow})`} />
				</g>
				<text x="453" y="26" className={styles.neuronLabel}>
					Neuron
				</text>
				<path
					d="M22 342v16h116v-16M178 342v16h364v-16M596 342v16h110v-16"
					className={styles.networkFlow}
				/>
				{layers.map((layer, layerIndex) => (
					<g key={layer.x} className={styles.networkNodes}>
						{layer.nodes.map((y, nodeIndex) => {
							const isCurrentActive =
								activeStep === layerIndex && activePass[layerIndex]?.includes(nodeIndex);
							const isVisitedInPass =
								activeStep > layerIndex && activePass[layerIndex]?.includes(nodeIndex);
							return (
								<circle
									key={y}
									cx={layer.x}
									cy={y}
									r="14"
									className={
										isCurrentActive
											? styles.networkHighlight
											: isVisitedInPass
												? styles.networkVisited
												: undefined
									}
								/>
							);
						})}
					</g>
				))}
			</svg>
			<div className={styles.networkLayers} aria-hidden="true">
				<span className={activeStep === 0 ? styles.networkLayerActive : undefined}>
					Input<small>features</small>
				</span>
				<span
					className={
						activeStep >= 1 && activeStep <= 3 ? styles.networkLayerActive : undefined
					}
				>
					Hidden layers<small>learning patterns</small>
				</span>
				<span className={activeStep === 4 ? styles.networkLayerActive : undefined}>
					Output<small>prediction</small>
				</span>
			</div>
			<figcaption className={styles.networkCaption}>
				{notes.networkCaption}
				<div className={styles.networkNote}>
					<DuckNote mood="focused">{notes.network}</DuckNote>
				</div>
			</figcaption>
		</figure>
	);
}
