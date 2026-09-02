<script lang="ts">
	import { resolve } from '$app/paths';
	import SocialIcon from '$lib/components/icons/SocialIcon.svelte';
	import { homeSectionCopy, homeTechStackItems } from '$lib/content/home';
	import { profile, socialLinks } from '$lib/config/site';
	import { siteSeo, toAbsoluteUrl } from '$lib/config/seo';
	import { ArrowUpRight } from '@lucide/svelte';
	import { onMount } from 'svelte';

	let failedIcons: Record<string, boolean> = {};
	let heroStageEl: HTMLElement;
	let heroFrameEl: HTMLElement;
	let heroCtaAnchorEl: HTMLElement;
	let heroSocialLinksEl: HTMLElement;
	let heroVideoEl: HTMLVideoElement;

	const setIconFailed = (name: string) => {
		failedIcons = {
			...failedIcons,
			[name]: true
		};
	};

	onMount(() => {
		const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
		const mobileHeroQuery = window.matchMedia('(max-width: 767.98px)');
		let heroIsVisible = true;
		let frameRequest = 0;
		let resizeTimer = 0;
		let scrollIdleTimer = 0;
		let stageTop = 0;
		let travel = 1;
		let frameWidth = 1;
		let frameHeight = 1;
		let maxInset = 14;
		let lastProgress = -1;

		const syncVideoPlayback = () => {
			if (!heroVideoEl) return;

			if (motionQuery.matches || !heroIsVisible || document.hidden) {
				heroVideoEl.pause();
				return;
			}

			void heroVideoEl.play().catch(() => {
				// The poster remains visible if a browser blocks autoplay.
			});
		};

		const resetHeroStyles = () => {
			heroFrameEl.style.removeProperty('transform');
			heroFrameEl.style.removeProperty('border-radius');
			heroCtaAnchorEl.style.removeProperty('translate');
			heroSocialLinksEl.style.removeProperty('translate');
			lastProgress = -1;
		};

		const measureHero = () => {
			const stageRect = heroStageEl.getBoundingClientRect();
			stageTop = Math.max(0, stageRect.top + window.scrollY);
			frameWidth = Math.max(1, heroFrameEl.offsetWidth);
			frameHeight = Math.max(1, heroFrameEl.offsetHeight);
			travel = Math.max(1, heroStageEl.offsetHeight - frameHeight);
			maxInset = Math.min(48, Math.max(14, frameWidth * 0.035));

			if (mobileHeroQuery.matches) heroFrameEl.style.removeProperty('border-radius');
		};

		const updateHero = () => {
			frameRequest = 0;
			if (motionQuery.matches) return;

			const progress = Math.min(1, Math.max(0, (window.scrollY - stageTop) / travel));
			if (Math.abs(progress - lastProgress) < 0.001) return;

			const insetX = progress * maxInset;
			const scaleX = 1 - (insetX * 2) / frameWidth;
			const scaleY = mobileHeroQuery.matches ? scaleX : 1 - (progress * maxInset * 2) / frameHeight;
			const insetY = (frameHeight * (1 - scaleY)) / 2;

			heroFrameEl.style.transform = `scale3d(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)}, 1)`;
			if (!mobileHeroQuery.matches) {
				heroFrameEl.style.borderRadius = `${(progress * 32).toFixed(2)}px`;
			}
			heroCtaAnchorEl.style.translate = `0 ${(-insetY).toFixed(2)}px`;
			heroSocialLinksEl.style.translate = `${(-insetX).toFixed(2)}px ${(-insetY).toFixed(2)}px`;
			lastProgress = progress;
		};

		const requestHeroUpdate = () => {
			if (heroIsVisible && !frameRequest) frameRequest = window.requestAnimationFrame(updateHero);
		};

		const handleScroll = () => {
			requestHeroUpdate();
			if (!mobileHeroQuery.matches || motionQuery.matches || !heroIsVisible) return;

			heroVideoEl.pause();
			heroFrameEl.classList.add('is-scrolling');
			if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer);
			scrollIdleTimer = window.setTimeout(() => {
				scrollIdleTimer = 0;
				heroFrameEl.classList.remove('is-scrolling');
				syncVideoPlayback();
			}, 160);
		};

		const handleResize = () => {
			if (resizeTimer) window.clearTimeout(resizeTimer);
			resizeTimer = window.setTimeout(() => {
				resizeTimer = 0;
				measureHero();
				lastProgress = -1;
				requestHeroUpdate();
			}, 120);
		};

		const visibilityObserver = new IntersectionObserver(
			([entry]) => {
				heroIsVisible = entry.isIntersecting;
				if (heroIsVisible) requestHeroUpdate();
				syncVideoPlayback();
			},
			{ threshold: 0.01 }
		);

		const handleMotionPreference = () => {
			resetHeroStyles();
			if (!motionQuery.matches) {
				measureHero();
				requestHeroUpdate();
			}
			syncVideoPlayback();
		};

		visibilityObserver.observe(heroStageEl);
		window.addEventListener('scroll', handleScroll, { passive: true });
		window.addEventListener('resize', handleResize, { passive: true });
		document.addEventListener('visibilitychange', syncVideoPlayback);
		motionQuery.addEventListener('change', handleMotionPreference);
		measureHero();
		if (!motionQuery.matches) updateHero();
		syncVideoPlayback();

		return () => {
			visibilityObserver.disconnect();
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('resize', handleResize);
			document.removeEventListener('visibilitychange', syncVideoPlayback);
			motionQuery.removeEventListener('change', handleMotionPreference);
			if (frameRequest) window.cancelAnimationFrame(frameRequest);
			if (resizeTimer) window.clearTimeout(resizeTimer);
			if (scrollIdleTimer) window.clearTimeout(scrollIdleTimer);
			heroFrameEl.classList.remove('is-scrolling');
		};
	});
</script>

<svelte:head>
	<title>{siteSeo.defaultTitle}</title>
	<meta name="description" content={siteSeo.description} />
	<meta property="og:type" content="profile" />
	<meta property="og:title" content={siteSeo.defaultTitle} />
	<meta property="og:description" content={siteSeo.description} />
	<meta property="profile:first_name" content="Kaspul" />
	<meta property="profile:last_name" content="Anwar" />
	<meta name="twitter:title" content={siteSeo.defaultTitle} />
	<meta name="twitter:description" content={siteSeo.description} />
	<meta name="twitter:url" content={toAbsoluteUrl('/')} />
</svelte:head>

<section bind:this={heroStageEl} class="hero-stage" aria-labelledby="hero-title">
	<div class="hero-sticky">
		<div bind:this={heroFrameEl} class="hero-frame">
			<video
				bind:this={heroVideoEl}
				class="hero-video"
				poster="/hero/developer-work-poster.jpg"
				muted
				autoplay
				loop
				playsinline
				preload="metadata"
				aria-hidden="true"
				tabindex="-1"
			>
				<source src="/hero/developer-work.mp4" type="video/mp4" />
			</video>
			<div class="hero-scrim" aria-hidden="true"></div>
		</div>

		<div class="hero-copy">
			<h1 id="hero-title" class="hero-title" aria-label={profile.homeHeadline}>
				<span class="hero-title-line" aria-hidden="true">Where Data</span>
				<span class="hero-title-line hero-title-emphasis" aria-hidden="true">
					Becomes Intelligence
				</span>
			</h1>

			<div class="hero-identity">
				<p class="hero-name">{profile.name}</p>
				<p class="hero-role">{profile.role}</p>
			</div>
		</div>

		<div bind:this={heroCtaAnchorEl} class="hero-cta-anchor">
			<a href={resolve('/projects')} class="hero-cta">
				<span>See My Work</span>
				<span class="hero-cta-icon" aria-hidden="true">
					<ArrowUpRight size={17} strokeWidth={2.2} />
				</span>
			</a>
		</div>

		<nav bind:this={heroSocialLinksEl} class="hero-social-links" aria-label="Social media links">
			{#each socialLinks as link}
				<a
					href={link.url}
					target={link.icon === 'mail' ? undefined : '_blank'}
					rel={link.icon === 'mail' ? undefined : 'noopener noreferrer'}
					class="hero-social-link"
					aria-label={link.label}
				>
					<SocialIcon icon={link.icon} size={20} strokeWidth={2.6} />
				</a>
			{/each}
		</nav>
	</div>
</section>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-10 sm:py-12">
		<div>
			<h2 class="type-section-title text-black">{homeSectionCopy.techStackTitle}</h2>
		</div>

		<div class="mt-6 grid grid-cols-4 gap-x-2 gap-y-4 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-9">
			{#each homeTechStackItems as item (item.name)}
				<div class="tech-stack-item flex flex-col items-center text-center">
					<div
						class="tech-icon-shell flex h-[3.5rem] w-[3.5rem] items-center justify-center rounded-[1rem]"
					>
						{#if failedIcons[item.name]}
							<span class="tech-fallback">{item.fallback}</span>
						{:else}
							<img
								src={item.icon}
								alt={item.name}
								class="tech-icon-image h-[1.58rem] w-[1.58rem] object-contain sm:h-[1.62rem] sm:w-[1.62rem]"
								style={`--tech-icon-scale:${item.scale ?? 1}`}
								loading="lazy"
								on:error={() => setIconFailed(item.name)}
							/>
						{/if}
					</div>

					<p
						class="type-data mt-2 text-[11px] leading-[1.25] font-semibold tracking-[0.03em] text-black/50 sm:text-[12px]"
					>
						{item.name}
					</p>
				</div>
			{/each}
		</div>
	</section>
</div>

<style>
	.hero-stage {
		position: relative;
		height: 170svh;
		margin-top: -3.75rem;
	}

	.hero-sticky {
		position: sticky;
		top: 0;
		height: 100svh;
		container-type: inline-size;
	}

	.hero-frame {
		position: absolute;
		inset: 0;
		isolation: isolate;
		border-radius: 0;
		background: #111820 url('/hero/developer-work-poster.jpg') center / cover no-repeat;
		box-shadow: 0 28px 70px -32px rgb(5 24 54 / 0.65);
		overflow: hidden;
		transform: scale3d(1, 1, 1);
		transform-origin: center;
		backface-visibility: hidden;
	}

	.hero-video,
	.hero-scrim {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.hero-video {
		z-index: -2;
		object-fit: cover;
		object-position: center;
	}

	.hero-scrim {
		z-index: -1;
		background:
			radial-gradient(circle at 50% 43%, transparent 0%, rgb(4 8 14 / 0.24) 68%),
			linear-gradient(180deg, rgb(3 7 12 / 0.5), rgb(3 7 12 / 0.38) 45%, rgb(3 7 12 / 0.72));
	}

	.hero-copy {
		position: absolute;
		z-index: 1;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		max-width: 76rem;
		margin-inline: auto;
		padding: clamp(6.75rem, 12vh, 9rem) clamp(1.5rem, 6vw, 5rem) 10rem;
		color: white;
		text-align: center;
		text-shadow: 0 2px 28px rgb(2 11 24 / 0.5);
	}

	.hero-title {
		width: 100%;
		max-width: 16ch;
		margin-inline: auto;
		font-size: clamp(3rem, 6.6vw, 6.35rem);
		line-height: 0.96;
		font-weight: 650;
		letter-spacing: -0.068em;
		text-wrap: balance;
	}

	.hero-title-line {
		display: block;
		max-width: 100%;
		margin-inline: auto;
		white-space: nowrap;
	}

	.hero-title-emphasis {
		margin-top: 0.12em;
		font-family: Georgia, 'Times New Roman', serif;
		font-size: 0.93em;
		font-style: italic;
		font-weight: 400;
		letter-spacing: -0.06em;
	}

	.hero-identity {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: clamp(0.45rem, 0.8vh, 0.6rem);
		margin-top: clamp(1.85rem, 3.4vh, 2.65rem);
	}

	.hero-name,
	.hero-role {
		font-weight: 600;
		text-transform: uppercase;
	}

	.hero-name {
		font-family: var(--font-heading);
		font-size: clamp(0.76rem, 1vw, 0.88rem);
		letter-spacing: 0.14em;
		color: rgb(255 255 255 / 0.96);
	}

	.hero-role {
		font-family: var(--font-mono);
		font-size: clamp(0.6rem, 0.82vw, 0.7rem);
		letter-spacing: 0.1em;
		color: rgb(255 255 255 / 0.68);
	}

	.hero-cta-anchor {
		position: absolute;
		z-index: 2;
		bottom: max(1.5rem, env(safe-area-inset-bottom));
		left: 50%;
		transform: translateX(-50%);
	}

	.hero-cta {
		display: inline-flex;
		flex-shrink: 0;
		align-items: center;
		gap: 1rem;
		min-height: 3.15rem;
		padding: 0.38rem 0.4rem 0.38rem 1.15rem;
		border: 1px solid rgb(255 255 255 / 0.28);
		border-radius: 1rem;
		background: rgb(9 15 23 / 0.34);
		color: white;
		font-family: var(--font-heading);
		font-size: 0.92rem;
		font-weight: 700;
		letter-spacing: -0.015em;
		white-space: nowrap;
		box-shadow:
			0 18px 42px -18px rgb(0 0 0 / 0.82),
			0 1px 0 rgb(255 255 255 / 0.15) inset;
		backdrop-filter: blur(16px) saturate(1.2);
		-webkit-backdrop-filter: blur(16px) saturate(1.2);
		text-shadow: none;
		transition:
			border-color 180ms ease,
			background-color 180ms ease,
			transform 180ms ease,
			box-shadow 180ms ease;
	}

	.hero-cta-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.42rem;
		height: 2.42rem;
		border: 1px solid white;
		border-radius: 0.67rem;
		background: white;
		color: #101923;
		box-shadow: 0 6px 18px -10px rgb(0 0 0 / 0.85);
		transition:
			background-color 180ms ease,
			color 180ms ease,
			transform 180ms ease;
	}

	.hero-cta:focus-visible {
		outline: 3px solid white;
		outline-offset: 4px;
	}

	.hero-social-links {
		position: absolute;
		z-index: 2;
		right: clamp(1.25rem, 2.5vw, 2.25rem);
		bottom: max(1.25rem, env(safe-area-inset-bottom));
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.2rem;
	}

	.hero-social-link {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 0.5rem;
		color: white;
		filter: drop-shadow(0 2px 8px rgb(0 0 0 / 0.7));
		touch-action: manipulation;
		transition:
			opacity 180ms ease,
			transform 180ms ease;
	}

	@media (hover: hover) {
		.hero-cta:hover {
			transform: translateY(-2px);
			border-color: rgb(255 255 255 / 0.45);
			background: rgb(255 255 255 / 0.2);
			box-shadow: 0 15px 32px -16px rgb(0 0 0 / 0.8);
		}

		.hero-cta:hover .hero-cta-icon {
			transform: rotate(4deg) translate(1px, -1px);
		}

		.hero-social-link:hover {
			opacity: 0.72;
			transform: translateX(-3px);
		}
	}

	.hero-cta:active {
		transform: translateY(1px) scale(0.985);
	}

	.hero-cta:active .hero-cta-icon {
		background: rgb(232 238 247);
		transform: scale(0.96);
	}

	.hero-social-link:active {
		opacity: 0.58;
		transform: scale(0.92);
	}

	.hero-social-link:focus-visible {
		outline: 2px solid white;
		outline-offset: 1px;
	}

	@media (max-width: 767.98px) {
		.hero-stage {
			height: 140svh;
		}

		.hero-frame {
			border-radius: clamp(1.25rem, 6vw, 2rem);
			box-shadow: none;
		}

		.hero-frame:global(.is-scrolling) .hero-video {
			visibility: hidden;
		}

		.hero-copy {
			padding: 6.5rem 1.25rem 9rem;
		}

		.hero-title {
			font-size: clamp(2.5rem, 9.8cqi, 4.5rem);
			line-height: 0.98;
			letter-spacing: -0.06em;
		}

		.hero-cta {
			background: rgb(9 15 23 / 0.68);
			backdrop-filter: none;
			-webkit-backdrop-filter: none;
		}

		.hero-social-link {
			filter: none;
		}
	}

	@media (max-width: 479.98px) {
		.hero-title {
			font-size: clamp(2rem, 11cqi, 3.4rem);
		}

		.hero-title-emphasis {
			font-size: 0.84em;
			letter-spacing: -0.05em;
		}

		.hero-cta-anchor {
			bottom: max(1rem, env(safe-area-inset-bottom));
			left: 1rem;
			transform: none;
		}

		.hero-cta {
			gap: 0.7rem;
			min-height: 2.9rem;
			padding-left: 0.9rem;
			font-size: 0.82rem;
		}

		.hero-cta-icon {
			width: 2.2rem;
			height: 2.2rem;
		}

		.hero-social-links {
			right: 0.75rem;
			bottom: max(0.75rem, env(safe-area-inset-bottom));
			gap: 0.1rem;
		}

		.hero-social-link {
			width: 2.5rem;
			height: 2.5rem;
		}
	}

	@media (max-width: 339.98px) {
		.hero-title-emphasis {
			font-size: 0.8em;
		}
	}

	@media (prefers-reduced-transparency: reduce) {
		.hero-cta {
			background: #111a24;
			backdrop-filter: none;
			-webkit-backdrop-filter: none;
		}
	}

	.tech-icon-shell {
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		background-color: rgb(var(--surface-rgb) / 0.9);
		transition: transform 180ms ease;
	}

	@media (hover: hover) {
		.tech-stack-item:hover .tech-icon-shell {
			transform: translateY(-1px);
		}
	}

	.tech-icon-image {
		transform: scale(var(--tech-icon-scale, 1));
	}

	.tech-fallback {
		font-family: var(--font-mono);
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		color: rgb(var(--text-rgb) / 0.62);
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-stage {
			height: auto;
			margin-top: -3.75rem;
			padding: 0.9rem;
		}

		.hero-sticky {
			position: relative;
			height: min(48rem, calc(100svh - 1.8rem));
			min-height: 38rem;
			padding: 0;
		}

		.hero-frame {
			border-radius: 1.5rem;
			box-shadow: 0 24px 60px -36px rgb(5 24 54 / 0.6);
			transform: none;
		}

		.hero-cta-anchor,
		.hero-social-links {
			translate: none;
		}

		.hero-video {
			display: none;
		}

		.hero-copy {
			transform: none;
		}

		.hero-cta,
		.hero-cta-icon,
		.hero-social-link,
		.tech-icon-shell {
			transition: none;
		}

		.tech-stack-item:hover .tech-icon-shell {
			transform: none;
		}
	}
</style>
