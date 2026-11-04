'use client';

import { useId } from 'react';
import { DuckNote } from '@/components/ui/duck-note';
import { homeDuckNotesByLocale } from '@/content/home';
import { useLocale } from '@/hooks/use-locale';
import styles from './home-sections.module.css';

const layers = [
	{ x: 80, nodes: [110, 160, 210, 260] },
	{ x: 220, nodes: [60, 110, 160, 210, 260, 310] },
	{ x: 360, nodes: [60, 110, 160, 210, 260, 310] },
	{ x: 500, nodes: [135, 185, 235] },
	{ x: 640, nodes: [160, 210] }
];

// Stop each arrow at the node perimeter so its direction remains visible.
const connections = layers.slice(0, -1).flatMap((layer, index) => {
	const next = layers[index + 1];
	return layer.nodes.flatMap((y) =>
		next.nodes.map((nextY) => {
			const distance = Math.hypot(next.x - layer.x, nextY - y);
			const dx = (next.x - layer.x) / distance;
			const dy = (nextY - y) / distance;
			return { x1: layer.x + dx * 14, y1: y + dy * 14, x2: next.x - dx * 16, y2: nextY - dy * 16 };
		})
	);
});

export function NeuralNetwork() {
	const [locale] = useLocale();
	const notes = homeDuckNotesByLocale[locale];
	const id = useId();
	const connectionArrow = `${id}-connection`;
	const flowArrow = `${id}-flow`;
	return (
		<figure className={styles.network} data-reveal="fade-up" data-reveal-delay="100">
			<svg
				viewBox="0 0 720 370"
				fill="none"
				role="img"
				aria-label="A deep neural network: four input features connect through three hidden layers with six, six, and three neurons to two output predictions. Arrows point left to right. One neuron is highlighted in gold."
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
				</defs>
				<g className={styles.networkConnections} markerEnd={`url(#${connectionArrow})`}>
					{connections.map((line, index) => (
						<line key={index} {...line} />
					))}
				</g>
				<g className={styles.networkFlow} markerEnd={`url(#${flowArrow})`}>
					{layers[0].nodes.map((y) => (
						<path key={y} d={`M15 ${y}H63`} />
					))}
					{layers[4].nodes.map((y) => (
						<path key={y} d={`M657 ${y}H705`} />
					))}
					<path d="M443 20H402L370 47" />
				</g>
				<text x="453" y="26" className={styles.neuronLabel}>
					Neuron
				</text>
				{layers.map((layer, index) => (
					<g key={layer.x} className={styles.networkNodes}>
						{layer.nodes.map((y, nodeIndex) => (
							<circle
								key={y}
								cx={layer.x}
								cy={y}
								r="14"
								className={index === 2 && nodeIndex === 0 ? styles.networkHighlight : undefined}
							/>
						))}
					</g>
				))}
				<path
					d="M22 342v16h116v-16M178 342v16h364v-16M596 342v16h110v-16"
					className={styles.networkFlow}
				/>
			</svg>
			<div className={styles.networkLayers} aria-hidden="true">
				<span>
					Input<small>features</small>
				</span>
				<span>
					Hidden layers<small>learning patterns</small>
				</span>
				<span>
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
