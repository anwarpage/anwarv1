'use client';

import { useEffect, useId, useState, type ReactNode } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import styles from './project-carousel.module.css';

export function ProjectCarousel({ children, count }: { children: ReactNode; count: number }) {
	const id = useId();
	const [viewportRef, api] = useEmblaCarousel({ loop: count > 1, align: 'start' });
	const [selected, setSelected] = useState(0);

	useEffect(() => {
		if (!api) return;
		const update = () => setSelected(api.selectedScrollSnap());
		api.on('select', update).on('reInit', update);
		const frame = requestAnimationFrame(update);
		return () => {
			cancelAnimationFrame(frame);
			api.off('select', update).off('reInit', update);
		};
	}, [api]);

	const move = (direction: -1 | 1) => {
		const jump = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (direction === -1) api?.scrollPrev(jump);
		else api?.scrollNext(jump);
	};

	return (
		<div
			className={styles.carousel}
			role="region"
			aria-roledescription="carousel"
			aria-label="Project gallery"
		>
			<div
				ref={viewportRef}
				className={styles.viewport}
				data-ready={Boolean(api)}
				tabIndex={0}
				role="group"
				aria-label="Projects. Use the left and right arrow keys to explore."
				onKeyDown={(event) => {
					if (event.target !== event.currentTarget || !api) return;
					if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
						event.preventDefault();
						move(event.key === 'ArrowRight' ? 1 : -1);
					}
				}}
			>
				<ul id={id} className={styles.track}>
					{children}
				</ul>
			</div>
			<div className={styles.controls}>
				<p className={styles.hint}>
					Drag to explore <span aria-hidden="true">↔</span>
				</p>
				<div className={styles.navigation}>
					<span className={styles.counter} aria-live="polite" aria-atomic="true">
						<span className="sr-only">Project </span>
						{count ? selected + 1 : 0} / {count}
					</span>
					<button
						type="button"
						aria-label="Previous projects"
						aria-controls={id}
						disabled={!api || count < 2}
						onClick={() => move(-1)}
					>
						<ArrowLeft size={19} aria-hidden="true" />
					</button>
					<button
						type="button"
						aria-label="Next projects"
						aria-controls={id}
						disabled={!api || count < 2}
						onClick={() => move(1)}
					>
						<ArrowRight size={19} aria-hidden="true" />
					</button>
				</div>
			</div>
		</div>
	);
}
