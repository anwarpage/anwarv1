<script lang="ts">
	import { resolve } from '$app/paths';
	import { homeSectionCopy, homeTechStackItems } from '$lib/content/home';
	import { profile } from '$lib/config/site';
	import { siteSeo, toAbsoluteUrl } from '$lib/config/seo';
	import { FileText, FolderOpen } from '@lucide/svelte';

	let failedIcons: Record<string, boolean> = {};

	const setIconFailed = (name: string) => {
		failedIcons = {
			...failedIcons,
			[name]: true
		};
	};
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

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section
		class="hero-section flex min-h-[calc(100svh-73px)] items-center sm:min-h-[calc(100svh-81px)]"
	>
		<div class="hero-copy mx-auto max-w-4xl text-center">
			<div class="hero-intro">
				<p class="hero-name nav-font">{profile.name}</p>
				<span class="hero-intro-divider" aria-hidden="true"></span>
				<p class="hero-role type-data">{profile.role}</p>
			</div>

			<h1 class="hero-title font-extrabold text-black">
				{profile.homeHeadline}
			</h1>

			<p class="hero-description type-body-lg mx-auto mt-5 max-w-2xl text-black/58">
				{profile.homeDescription}
			</p>

			<div class="hero-actions mt-7 flex flex-wrap items-center justify-center gap-3">
				<a
					href={resolve('/projects')}
					class="hero-action hero-btn-primary inline-flex items-center justify-center gap-2 rounded-[0.85rem] border px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none"
				>
					<FolderOpen size={15} strokeWidth={2.1} />
					Explore Projects
				</a>

				<a
					href={resolve(profile.resume)}
					class="hero-action hero-btn-secondary inline-flex items-center justify-center gap-2 rounded-[0.85rem] border px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none"
				>
					<FileText size={15} strokeWidth={2.1} />
					{homeSectionCopy.viewResumeLabel}
				</a>
			</div>
		</div>
	</section>

	<section class="py-10 sm:py-12">
		<div>
			<h2 class="type-section-title text-black">{homeSectionCopy.techStackTitle}</h2>
		</div>

		<div class="mt-6 grid grid-cols-4 gap-x-2 gap-y-4 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-9">
			{#each homeTechStackItems as item (item.name)}
				<div class="group flex flex-col items-center text-center">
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
								style={`--tech-icon-scale:${item.scale ?? 1};--tech-gray-light:${item.grayLight ?? 0.95};--tech-contrast-light:${item.contrastLight ?? 1.03};`}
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
	.hero-title {
		max-width: 13ch;
		margin-inline: auto;
		font-size: clamp(2.75rem, 8vw, 5.5rem);
		line-height: 0.98;
		letter-spacing: -0.085em;
	}

	.hero-intro {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.45rem;
		margin-bottom: 1.65rem;
	}

	.hero-name,
	.hero-role {
		font-size: 0.69rem;
		font-weight: 700;
		letter-spacing: 0.15em;
		text-transform: uppercase;
	}

	.hero-name {
		color: rgb(var(--text-rgb) / 0.78);
	}

	.hero-role {
		color: rgb(var(--accent-rgb));
	}

	.hero-intro-divider {
		display: block;
		width: 1.8rem;
		height: 1px;
		background-color: rgb(var(--text-rgb) / 0.22);
	}

	.hero-description {
		line-height: 1.7;
	}

	.hero-actions {
		flex-direction: column;
		width: min(100%, 15.5rem);
		margin-inline: auto;
	}

	.hero-action {
		width: 100%;
	}

	.hero-btn-primary {
		border-color: rgb(var(--accent-rgb) / 0.55);
		background-color: rgb(var(--accent-rgb) / 0.15);
		color: rgb(var(--accent-rgb));
	}

	.hero-btn-primary:hover {
		border-color: rgb(var(--accent-rgb) / 0.72);
		background-color: rgb(var(--accent-rgb) / 0.24);
	}

	.hero-btn-secondary {
		border-color: rgb(var(--text-rgb) / 0.16);
		background-color: rgb(var(--surface-rgb) / 0.88);
		color: rgb(var(--text-rgb) / 0.74);
	}

	.hero-btn-secondary:hover {
		border-color: rgb(var(--accent-rgb) / 0.5);
		background-color: rgb(var(--accent-rgb) / 0.08);
		color: rgb(var(--accent-rgb));
	}

	@media (min-width: 640px) {
		.hero-intro {
			flex-direction: row;
			justify-content: center;
			gap: 0.75rem;
			margin-bottom: 1.8rem;
		}

		.hero-intro-divider {
			width: 1px;
			height: 0.85rem;
		}

		.hero-actions {
			flex-direction: row;
			width: auto;
		}

		.hero-action {
			width: auto;
		}
	}

	@media (max-width: 639.98px) {
		.hero-copy {
			max-width: 20rem;
			padding-block: 2rem;
		}

		.hero-title {
			max-width: 11ch;
			font-size: clamp(2.55rem, 12vw, 3rem);
			line-height: 0.99;
			letter-spacing: -0.075em;
		}

		.hero-intro {
			gap: 0.38rem;
			margin-bottom: 1.45rem;
		}

		.hero-name,
		.hero-role {
			font-size: 0.64rem;
			letter-spacing: 0.14em;
		}

		.hero-intro-divider {
			width: 1.45rem;
		}

		.hero-description {
			max-width: 19rem;
			margin-top: 1.15rem;
			font-size: 0.91rem;
			line-height: 1.65;
		}

		.hero-actions {
			margin-top: 1.45rem;
			gap: 0.62rem;
		}
	}

	.tech-icon-shell {
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		background-color: rgb(var(--surface-rgb) / 0.9);
		transition:
			border-color 180ms ease,
			transform 180ms ease;
	}

	.group:hover .tech-icon-shell {
		border-color: rgb(var(--accent-rgb) / 0.68);
		background-color: rgb(var(--accent-rgb) / 0.07);
		transform: translateY(-1px);
	}

	.tech-icon-image {
		opacity: 0.84;
		filter: grayscale(1) saturate(0) contrast(var(--tech-contrast-light, 1.03))
			brightness(var(--tech-gray-light, 0.95));
		transform: scale(var(--tech-icon-scale, 1));
		transition:
			filter 180ms ease,
			opacity 180ms ease,
			transform 180ms ease;
	}

	.group:hover .tech-icon-image {
		opacity: 1;
		filter: none;
	}

	.group:hover .tech-fallback {
		color: rgb(var(--text-rgb) / 0.82);
	}

	.tech-fallback {
		font-family: var(--font-mono);
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		color: rgb(var(--text-rgb) / 0.62);
	}
</style>
