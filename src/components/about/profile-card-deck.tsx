'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Shuffle } from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';
import styles from './profile-card-deck.module.css';

export interface ProfileCardData {
	src: string;
	alt: string;
	tag?: string;
	title: string;
	subtitle: string;
	cardBadge?: string;
}

interface ProfileCardDeckProps {
	cards: readonly ProfileCardData[];
}

export function ProfileCardDeck({ cards }: ProfileCardDeckProps) {
	const [locale] = useLocale();
	const [topIndex, setTopIndex] = useState(0);
	const [isStageHovered, setIsStageHovered] = useState(false);
	const stageRef = useRef<HTMLDivElement>(null);

	const total = cards.length;

	useEffect(() => {
		if (!isStageHovered) return;

		const handleScroll = () => setIsStageHovered(false);
		const handlePointerDownOutside = (event: PointerEvent) => {
			if (stageRef.current && !stageRef.current.contains(event.target as Node)) {
				setIsStageHovered(false);
			}
		};

		window.addEventListener('scroll', handleScroll, { passive: true, once: true });
		document.addEventListener('pointerdown', handlePointerDownOutside, { passive: true });

		return () => {
			window.removeEventListener('scroll', handleScroll);
			document.removeEventListener('pointerdown', handlePointerDownOutside);
		};
	}, [isStageHovered]);

	const cycleNext = useCallback(() => {
		setIsStageHovered(true);
		setTopIndex((prev) => (prev + 1) % total);
	}, [total]);

	const handleCardClick = (index: number) => {
		setIsStageHovered(true);
		if (index === topIndex) {
			cycleNext();
		} else {
			setTopIndex(index);
		}
	};

	const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			handleCardClick(index);
		} else if (e.key === 'ArrowRight') {
			e.preventDefault();
			cycleNext();
		} else if (e.key === 'ArrowLeft') {
			e.preventDefault();
			setTopIndex((prev) => (prev - 1 + total) % total);
		}
	};

	return (
		<div
			ref={stageRef}
			className={styles.deckStage}
			onMouseEnter={() => setIsStageHovered(true)}
			onMouseLeave={() => setIsStageHovered(false)}
		>
			<div
				className={styles.deckContainer}
				role="region"
				aria-label="Profile photo playing card deck"
			>
				{cards.map((card, index) => {
					// Position in stack: 2 is top, 1 is middle, 0 is bottom
					const pos =
						(index - topIndex + total) % total === 0
							? 2
							: (index - topIndex + total) % total === 2
								? 1
								: 0;
					const isTop = pos === 2;

					// Visible fanned deck by default (Awwwards / Framer resting geometry)
					let rot = pos === 0 ? -7 : pos === 1 ? 6 : -0.5;
					let x = pos === 0 ? -23 : pos === 1 ? 23 : 0;
					let y = pos === 0 ? 7 : pos === 1 ? -2 : 0;
					let scale = pos === 0 ? 0.95 : pos === 1 ? 0.975 : 1.0;
					const z = pos === 0 ? 1 : pos === 1 ? 2 : 3;
					const opacity = pos === 0 ? 0.94 : pos === 1 ? 0.97 : 1.0;

					// Subtle, graceful stage hover — fans slightly wider
					if (isStageHovered) {
						if (pos === 0) {
							rot = -9.5;
							x = -34;
							y = 10;
							scale = 0.96;
						} else if (pos === 1) {
							rot = 8.5;
							x = 34;
							y = -3;
							scale = 0.985;
						} else {
							rot = 0;
							x = 0;
							y = -5;
							scale = 1.01;
						}
					}

					const cardStyle: React.CSSProperties = {
						transform: `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`,
						zIndex: z,
						opacity
					};

					return (
						<button
							key={card.src}
							type="button"
							className={`${styles.card} ${isTop ? styles.cardActive : ''}`}
							style={cardStyle}
							onClick={() => handleCardClick(index)}
							onKeyDown={(e) => handleKeyDown(e, index)}
							aria-label={`${card.title} - ${card.subtitle}. Click to cycle card.`}
							aria-current={isTop ? 'true' : undefined}
						>
							<div className={styles.cardMedia}>
								<Image
									src={card.src}
									alt={card.alt}
									fill
									sizes="(max-width: 600px) 290px, 350px"
									preload={index === 0}
									loading={index === 0 ? undefined : 'eager'}
								/>

								<div className={styles.bottomOverlay}>
									<h4 className={styles.cardTitle}>{card.title}</h4>
									<p className={styles.cardSubtitle}>{card.subtitle}</p>
								</div>
							</div>

							<div className={styles.cardFooter}>
								<span className={styles.cardFooterTag}>
									{card.cardBadge ?? `Card 0${index + 1}`}
								</span>
								<span className={styles.cardFooterHint}>
									{isTop
										? locale === 'id'
											? 'Aktif'
											: 'In focus'
										: locale === 'id'
											? 'Ketuk kartu'
											: 'Tap to view'}
								</span>
							</div>
						</button>
					);
				})}
			</div>

			<div className={styles.controls}>
				<button
					type="button"
					className={styles.shuffleBtn}
					onClick={cycleNext}
					aria-label={locale === 'id' ? 'Acak kartu profil' : 'Shuffle card deck'}
				>
					<Shuffle size={13} aria-hidden="true" />
					<span>{locale === 'id' ? 'Acak kartu' : 'Shuffle cards'}</span>
				</button>
			</div>
		</div>
	);
}
