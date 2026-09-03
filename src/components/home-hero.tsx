'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { profile, socialLinks } from '@/lib/config/site';
import { SocialIcon } from '@/components/social-icon';

export function HomeHero() {
	const stageRef = useRef<HTMLElement>(null);
	const frameRef = useRef<HTMLDivElement>(null);
	const videoRef = useRef<HTMLVideoElement>(null);

	useEffect(() => {
		const stage = stageRef.current;
		const frame = frameRef.current;
		const video = videoRef.current;
		if (!stage || !frame || !video) return;

		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		const mobile = window.matchMedia('(max-width: 767.98px)');
		let visible = true;
		let frameRequest = 0;
		let resizeTimer = 0;
		let stageTop = 0;
		let compact = false;

		const measure = () => {
			const rect = stage.getBoundingClientRect();
			stageTop = Math.max(0, rect.top + window.scrollY);
			const frameWidth = Math.max(1, frame.offsetWidth);
			const frameHeight = Math.max(1, frame.offsetHeight);
			const inset = Math.min(48, Math.max(14, frameWidth * 0.035));
			stage.style.setProperty('--hero-scale-x', String(1 - (inset * 2) / frameWidth));
			stage.style.setProperty(
				'--hero-scale-y',
				String(mobile.matches ? 1 - (inset * 2) / frameWidth : 1 - (inset * 2) / frameHeight)
			);
			stage.style.setProperty('--hero-inset-x', `${inset}px`);
			stage.style.setProperty(
				'--hero-inset-y',
				`${mobile.matches ? (frameHeight * (inset * 2)) / frameWidth / 2 : inset}px`
			);
		};
		const update = () => {
			frameRequest = 0;
			const nextCompact = !reduceMotion.matches && window.scrollY > stageTop + 4;
			if (compact === nextCompact) return;
			compact = nextCompact;
			stage.classList.toggle('hero-stage-compact', compact);
		};
		const requestUpdate = () =>
			visible && !frameRequest && (frameRequest = requestAnimationFrame(update));
		const syncVideo = () => {
			if (reduceMotion.matches || !visible || document.hidden) video.pause();
			else void video.play().catch(() => undefined);
		};
		const resize = () => {
			clearTimeout(resizeTimer);
			resizeTimer = window.setTimeout(() => {
				measure();
				requestUpdate();
				syncVideo();
			}, 120);
		};
		const observer = new IntersectionObserver(
			([entry]) => {
				visible = entry.isIntersecting;
				requestUpdate();
				syncVideo();
			},
			{ threshold: 0.01 }
		);
		observer.observe(stage);
		measure();
		update();
		syncVideo();
		window.addEventListener('scroll', requestUpdate, { passive: true });
		window.addEventListener('resize', resize, { passive: true });
		document.addEventListener('visibilitychange', syncVideo);
		reduceMotion.addEventListener('change', resize);
		return () => {
			observer.disconnect();
			window.removeEventListener('scroll', requestUpdate);
			window.removeEventListener('resize', resize);
			document.removeEventListener('visibilitychange', syncVideo);
			reduceMotion.removeEventListener('change', resize);
			cancelAnimationFrame(frameRequest);
			clearTimeout(resizeTimer);
			stage.classList.remove('hero-stage-compact');
		};
	}, []);

	return (
		<section ref={stageRef} className="hero-stage" aria-labelledby="hero-title">
			<div className="hero-sticky">
				<div ref={frameRef} className="hero-frame">
					<video
						ref={videoRef}
						className="hero-video"
						poster="/hero/rainforest-drive-34658305-poster.avif"
						muted
						loop
						playsInline
						preload="metadata"
						disablePictureInPicture
						aria-hidden="true"
					>
						<source
							src="/hero/rainforest-drive-34658305-mobile.mp4"
							type="video/mp4"
							media="(max-width: 767.98px)"
						/>
						<source src="/hero/rainforest-drive-34658305-desktop.mp4" type="video/mp4" />
					</video>
					<div className="hero-scrim" />
				</div>
				<div className="hero-copy">
					<h1 id="hero-title" className="hero-title" aria-label={profile.homeHeadline}>
						<span>Where Data</span>
						<em>Becomes Intelligence</em>
					</h1>
					<div className="hero-identity">
						<p>{profile.name}</p>
						<p>{profile.role}</p>
					</div>
				</div>
				<div className="hero-cta-anchor">
					<Link href="/projects" className="hero-cta">
						<span>See My Work</span>
						<span className="hero-cta-icon">
							<ArrowUpRight size={17} />
						</span>
					</Link>
				</div>
				<nav className="hero-social-links" aria-label="Social media links">
					{socialLinks.map((link) => (
						<a
							key={link.label}
							href={link.url}
							target={link.icon === 'mail' ? undefined : '_blank'}
							rel={link.icon === 'mail' ? undefined : 'noopener noreferrer'}
							className="hero-social-link"
							aria-label={link.label}
						>
							<SocialIcon icon={link.icon} />
						</a>
					))}
				</nav>
			</div>
		</section>
	);
}
