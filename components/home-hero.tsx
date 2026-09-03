'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { profile, socialLinks } from '$lib/config/site';
import { SocialIcon } from '@/components/social-icon';

export function HomeHero() {
	const stageRef = useRef<HTMLElement>(null);
	const frameRef = useRef<HTMLDivElement>(null);
	const ctaRef = useRef<HTMLDivElement>(null);
	const socialRef = useRef<HTMLElement>(null);
	const videoRef = useRef<HTMLVideoElement>(null);

	useEffect(() => {
		const stage = stageRef.current;
		const frame = frameRef.current;
		const cta = ctaRef.current;
		const social = socialRef.current;
		const video = videoRef.current;
		if (!stage || !frame || !cta || !social || !video) return;

		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		const mobile = window.matchMedia('(max-width: 767.98px)');
		let visible = true;
		let frameRequest = 0;
		let resizeTimer = 0;
		let stageTop = 0;
		let travel = 1;
		let frameWidth = 1;
		let frameHeight = 1;
		let maxInset = 14;

		const measure = () => {
			const rect = stage.getBoundingClientRect();
			stageTop = Math.max(0, rect.top + window.scrollY);
			frameWidth = Math.max(1, frame.offsetWidth);
			frameHeight = Math.max(1, frame.offsetHeight);
			travel = Math.max(1, stage.offsetHeight - frameHeight);
			maxInset = Math.min(48, Math.max(14, frameWidth * 0.035));
		};
		const update = () => {
			frameRequest = 0;
			if (reduceMotion.matches) return;
			const progress = Math.min(1, Math.max(0, (window.scrollY - stageTop) / travel));
			const insetX = progress * maxInset;
			const scaleX = 1 - (insetX * 2) / frameWidth;
			const scaleY = mobile.matches ? scaleX : 1 - (progress * maxInset * 2) / frameHeight;
			const insetY = (frameHeight * (1 - scaleY)) / 2;
			frame.style.transform = `scale3d(${scaleX}, ${scaleY}, 1)`;
			frame.style.borderRadius = `${progress * (mobile.matches ? 24 : 32)}px`;
			cta.style.translate = `0 ${-insetY}px`;
			social.style.translate = `${-insetX}px ${-insetY}px`;
		};
		const requestUpdate = () =>
			visible && !frameRequest && (frameRequest = requestAnimationFrame(update));
		const syncVideo = () => {
			if (reduceMotion.matches || mobile.matches || !visible || document.hidden) video.pause();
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
		};
	}, []);

	return (
		<section ref={stageRef} className="hero-stage" aria-labelledby="hero-title">
			<div className="hero-sticky">
				<div ref={frameRef} className="hero-frame">
					<video
						ref={videoRef}
						className="hero-video"
						poster="/hero/developer-work-poster.jpg"
						muted
						loop
						playsInline
						preload="metadata"
						aria-hidden="true"
					>
						<source src="/hero/developer-work.mp4" type="video/mp4" media="(min-width: 768px)" />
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
				<div ref={ctaRef} className="hero-cta-anchor">
					<Link href="/projects" className="hero-cta">
						<span>See My Work</span>
						<span className="hero-cta-icon">
							<ArrowUpRight size={17} />
						</span>
					</Link>
				</div>
				<nav ref={socialRef} className="hero-social-links" aria-label="Social media links">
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
