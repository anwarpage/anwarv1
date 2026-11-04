'use client';

import { TransitionLink as Link } from '@/components/layout/page-transition';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { profile } from '@/content/site';
import { homeHeroAvatars, homeHeroCopyByLocale } from '@/content/home';
import { SocialLinks } from '@/components/ui/social-links';
import { useLocale } from '@/hooks/use-locale';

export function HomeHero() {
	const [locale] = useLocale();
	const copy = homeHeroCopyByLocale[locale];
	const stageRef = useRef<HTMLElement>(null);
	const frameRef = useRef<HTMLDivElement>(null);

	// Keep this query aligned with the desktop motion block in globals.css.
	useEffect(() => {
		const stage = stageRef.current;
		const frame = frameRef.current;
		if (!stage || !frame) return;

		const desktopMotion = window.matchMedia(
			'(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
		);
		let stopMotion: (() => void) | undefined;

		const syncMotion = () => {
			stopMotion?.();
			stopMotion = undefined;
			if (!desktopMotion.matches) return;

			let visible = true;
			let frameRequest = 0;
			let resizeTimer = 0;
			let stageTop = 0;
			let compact = false;

			const measure = () => {
				stageTop = Math.max(0, stage.getBoundingClientRect().top + window.scrollY);
				const width = Math.max(1, frame.offsetWidth);
				const height = Math.max(1, frame.offsetHeight);
				const inset = Math.min(48, Math.max(14, width * 0.035));
				stage.style.setProperty('--hero-scale-x', String(1 - (inset * 2) / width));
				stage.style.setProperty('--hero-scale-y', String(1 - (inset * 2) / height));
				stage.style.setProperty('--hero-inset', inset + 'px');
			};
			const update = () => {
				frameRequest = 0;
				const nextCompact = window.scrollY > stageTop + 4;
				if (compact === nextCompact) return;
				compact = nextCompact;
				stage.classList.toggle('hero-stage-compact', compact);
			};
			const requestUpdate = () => {
				if (visible && !frameRequest) frameRequest = requestAnimationFrame(update);
			};
			const resize = () => {
				clearTimeout(resizeTimer);
				resizeTimer = window.setTimeout(() => {
					measure();
					requestUpdate();
				}, 120);
			};
			const observer = new IntersectionObserver(
				([entry]) => {
					visible = entry.isIntersecting;
					requestUpdate();
				},
				{ threshold: 0.01 }
			);
			observer.observe(stage);
			measure();
			update();
			window.addEventListener('scroll', requestUpdate, { passive: true });
			window.addEventListener('resize', resize, { passive: true });
			stopMotion = () => {
				observer.disconnect();
				window.removeEventListener('scroll', requestUpdate);
				window.removeEventListener('resize', resize);
				cancelAnimationFrame(frameRequest);
				clearTimeout(resizeTimer);
				stage.classList.remove('hero-stage-compact');
				for (const property of ['--hero-scale-x', '--hero-scale-y', '--hero-inset']) {
					stage.style.removeProperty(property);
				}
			};
		};

		syncMotion();
		desktopMotion.addEventListener('change', syncMotion);
		return () => {
			desktopMotion.removeEventListener('change', syncMotion);
			stopMotion?.();
		};
	}, []);

	return (
		<section ref={stageRef} className="hero-stage" aria-labelledby="hero-title">
			<div className="hero-sticky">
				<div ref={frameRef} className="hero-frame" aria-hidden="true" />
				<div className="hero-copy">
					<h1
						id="hero-title"
						className="hero-title"
						aria-label={profile.homeHeadline}
						data-reveal="fade-up"
					>
						<span>{copy.titleLines[0]}</span>
						<em>{copy.titleLines[1]}</em>
					</h1>
					<div className="hero-identity" data-reveal="fade-up" data-reveal-delay="100">
						<div className="hero-avatar-stack" aria-hidden="true">
							{homeHeroAvatars.map((avatar) => (
								<span
									key={avatar.name}
									className={`hero-avatar hero-avatar-${avatar.type} hero-avatar-${avatar.variant}`}
								>
									<Image src={avatar.icon} alt="" width={56} height={56} />
								</span>
							))}
						</div>
						<div className="hero-identity-copy">
							<p>{profile.name}</p>
							<p>{profile.role}</p>
						</div>
					</div>
				</div>
				<div className="hero-cta-anchor">
					<Link href="/projects" className="hero-cta">
						<span>{copy.ctaLabel}</span>
						<span className="hero-cta-icon" aria-hidden="true">
							<ArrowUpRight size={17} />
						</span>
					</Link>
				</div>
				<SocialLinks
					ariaLabel="Social media links"
					className="hero-social-links"
					linkClassName="hero-social-link"
				/>
			</div>
		</section>
	);
}
