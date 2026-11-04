'use client';

import { useEffect, useRef } from 'react';
import styles from './contact-artwork.module.css';

interface ContactArtworkProps {
	className?: string;
}

export function ContactArtwork({ className }: ContactArtworkProps) {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let isMounted = true;
		const img = new window.Image();
		img.decoding = 'async';
		img.src = '/contact/contact.avif';

		const render = () => {
			if (!isMounted || !canvasRef.current) return;
			ctx.imageSmoothingEnabled = true;
			ctx.imageSmoothingQuality = 'high';
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
		};

		if (img.complete) {
			render();
		} else {
			img.onload = render;
		}

		return () => {
			isMounted = false;
			img.onload = null;
		};
	}, []);

	const preventDefault = (e: React.SyntheticEvent) => {
		e.preventDefault();
		return false;
	};

	return (
		<div
			className={`${styles.artwork} ${className || ''}`}
			role="img"
			aria-label="Contact illustration"
			onContextMenu={preventDefault}
			onDragStart={preventDefault}
			onCopy={preventDefault}
			onCut={preventDefault}
			draggable={false}
		>
			<div className={styles.frame}>
				{/* shortcut: UI shield prevents right-click, dragging, and inspector selection; network tab capture cannot be prevented on client-side web */}
				{/* Transparent protective shield that intercepts inspect clicks, drags, and context menu */}
				<div
					className={styles.shield}
					aria-hidden="true"
					onContextMenu={preventDefault}
					onDragStart={preventDefault}
					draggable={false}
				/>
				{/* Canvas rendering: No <img> tag or exposed image URL in DOM attributes */}
				<canvas
					ref={canvasRef}
					className={styles.canvas}
					width={2752}
					height={1536}
					aria-hidden="true"
				/>
			</div>
		</div>
	);
}
