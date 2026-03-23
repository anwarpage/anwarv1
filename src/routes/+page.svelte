<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { profile } from '$lib/content/site';
	import { ArrowUpRight, MessageCircle, Search } from '@lucide/svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	type StatKey = 'projects' | 'certificates' | 'blogAndPublications' | 'experience';
	type StatCard = {
		key: StatKey;
		label: string;
		target: number;
	};

	type TechItem = {
		name: string;
		icon: string;
		fallback: string;
		scale?: number;
		grayLight?: number;
		grayDark?: number;
		contrastLight?: number;
		contrastDark?: number;
		darkInvert?: boolean;
	};

	const techStackItems: TechItem[] = [
		{
			name: 'Python',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
			fallback: 'Py',
			scale: 1.18,
			grayLight: 0.8,
			grayDark: 1.22
		},
		{
			name: 'JupyterLab',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg',
			fallback: 'JL',
			grayLight: 0.95,
			grayDark: 1.2
		},
		{
			name: 'C++',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
			fallback: 'C++',
			scale: 1.2,
			grayLight: 0.9,
			grayDark: 1.16
		},
		{
			name: 'Svelte',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg',
			fallback: 'Sv',
			grayLight: 0.94,
			grayDark: 1.16
		},
		{
			name: 'Next.js',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
			fallback: 'Nx',
			grayLight: 0.9,
			grayDark: 1.05,
			darkInvert: true
		},
		{
			name: 'FastAPI',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
			fallback: 'Fa',
			grayLight: 0.96,
			grayDark: 1.12
		},
		{
			name: 'Git',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
			fallback: 'Git',
			grayLight: 0.94,
			grayDark: 1.12
		},
		{
			name: 'TypeScript',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
			fallback: 'TS',
			grayLight: 0.94,
			grayDark: 1.14
		},
		{
			name: 'Vite',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
			fallback: 'Vi',
			grayLight: 0.95,
			grayDark: 1.14
		},
		{
			name: 'Tailwind',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
			fallback: 'Tw',
			grayLight: 0.95,
			grayDark: 1.14
		},
		{
			name: 'TensorFlow',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
			fallback: 'Tf',
			grayLight: 0.94,
			grayDark: 1.12
		},
		{
			name: 'PyTorch',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',
			fallback: 'Pt',
			grayLight: 0.93,
			grayDark: 1.12
		},
		{
			name: 'Power BI',
			icon: 'https://api.iconify.design/simple-icons:powerbi.svg?color=%23F2C811',
			fallback: 'BI',
			grayLight: 0.94,
			grayDark: 1.14
		},
		{
			name: 'Tableau',
			icon: 'https://api.iconify.design/simple-icons:tableau.svg?color=%23E97627',
			fallback: 'Tb',
			grayLight: 0.94,
			grayDark: 1.14
		},
		{
			name: 'Anaconda',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/anaconda/anaconda-original.svg',
			fallback: 'An',
			grayLight: 0.95,
			grayDark: 1.12
		},
		{
			name: 'Google Colab',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecolab/googlecolab-original.svg',
			fallback: 'GC',
			grayLight: 0.95,
			grayDark: 1.14
		},
		{
			name: 'Appwrite',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/appwrite/appwrite-original.svg',
			fallback: 'Aw',
			grayLight: 0.95,
			grayDark: 1.14
		},
		{
			name: 'Supabase',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
			fallback: 'Sb',
			grayLight: 0.94,
			grayDark: 1.13
		},
		{
			name: 'Vercel',
			icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
			fallback: 'Vc',
			grayLight: 0.86,
			grayDark: 1.04,
			darkInvert: true
		}
	];

	const assistantPrompts = ['What are my key skills?', 'What projects have I built?'];

	let statsCards: StatCard[] = [];
	let animatedStats: Record<StatKey, number> = {
		projects: 0,
		certificates: 0,
		blogAndPublications: 0,
		experience: 0
	};
	let typedPrompt = '';
	let currentPromptIndex = 0;
	let currentCharIndex = 0;
	let isDeleting = false;
	let failedIcons: Record<string, boolean> = {};
	let typingTimer: ReturnType<typeof setTimeout> | undefined;
	let statsAnimationFrame: number | undefined;

	const typingSpeed = 56;
	const deletingSpeed = 32;
	const pauseAtEnd = 1400;
	const pauseBetweenPrompts = 480;

	$: statsCards = [
		{
			key: 'projects',
			label: 'Projects',
			target: data.stats.projectsCount
		},
		{
			key: 'certificates',
			label: 'Certificates',
			target: data.stats.certificatesCount
		},
		{
			key: 'blogAndPublications',
			label: 'Writing',
			target: data.stats.blogPublicationsCount
		},
		{
			key: 'experience',
			label: 'Experience',
			target: data.stats.experienceCount
		}
	];

	const formatStatValue = (value: number) => new Intl.NumberFormat('en-US').format(value);

	const setIconFailed = (name: string) => {
		failedIcons = {
			...failedIcons,
			[name]: true
		};
	};

	const animateStats = () => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion || statsCards.length === 0) {
			const finalState = { ...animatedStats };
			for (const stat of statsCards) {
				finalState[stat.key] = stat.target;
			}
			animatedStats = finalState;
			return;
		}

		const durationMs = 1100;
		const startTime = performance.now();

		const tick = (currentTime: number) => {
			const progress = Math.min(1, (currentTime - startTime) / durationMs);
			const eased = 1 - Math.pow(1 - progress, 3);
			const nextState = { ...animatedStats };

			for (const stat of statsCards) {
				nextState[stat.key] = Math.round(stat.target * eased);
			}

			animatedStats = nextState;

			if (progress < 1) {
				statsAnimationFrame = requestAnimationFrame(tick);
			}
		};

		statsAnimationFrame = requestAnimationFrame(tick);
	};

	const scheduleTyping = (delay: number) => {
		typingTimer = setTimeout(typePrompt, delay);
	};

	const typePrompt = () => {
		const activePrompt = assistantPrompts[currentPromptIndex];
		if (!activePrompt) {
			return;
		}

		if (!isDeleting) {
			currentCharIndex += 1;
			typedPrompt = activePrompt.slice(0, currentCharIndex);
			if (currentCharIndex >= activePrompt.length) {
				isDeleting = true;
				scheduleTyping(pauseAtEnd);
				return;
			}

			scheduleTyping(typingSpeed);
			return;
		}

		currentCharIndex -= 1;
		typedPrompt = activePrompt.slice(0, Math.max(0, currentCharIndex));
		if (currentCharIndex <= 0) {
			isDeleting = false;
			currentPromptIndex = (currentPromptIndex + 1) % assistantPrompts.length;
			scheduleTyping(pauseBetweenPrompts);
			return;
		}

		scheduleTyping(deletingSpeed);
	};

	onMount(() => {
		scheduleTyping(420);
		animateStats();
		return () => {
			if (typingTimer) {
				clearTimeout(typingTimer);
			}
			if (statsAnimationFrame) {
				cancelAnimationFrame(statsAnimationFrame);
			}
		};
	});
</script>

<svelte:head>
	<title>{profile.name} - AI Engineer & Data Scientist</title>
	<meta
		name="description"
		content="Portfolio of M. Kaspul Anwar, focused on AI engineering, data science, and real-world model implementation."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section
		class="flex min-h-[calc(100svh-73px)] items-center justify-center py-10 sm:min-h-[calc(100svh-81px)] sm:py-12"
	>
		<div class="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
			<p class="nav-font text-[12px] font-semibold tracking-[0.12em] text-black/46 sm:text-[13px]">
				{profile.role}
			</p>

			<h1
				class="mt-6 max-w-[11ch] text-[3rem] leading-[0.9] font-extrabold tracking-[-0.08em] text-black sm:max-w-none sm:text-[4.3rem] md:text-[5.2rem]"
			>
				{profile.homeHeadline}
			</h1>

			<p class="mt-4 max-w-xl text-[15px] leading-7 text-black/56 sm:text-[16px]">
				{profile.homeDescription}
			</p>

			<div
				class="mt-9 w-full rounded-[1.3rem] border border-black/10 bg-white p-4 shadow-[0_18px_44px_-34px_rgba(15,23,32,0.36)] sm:p-6"
			>
				<div
					class="rounded-[1rem] border border-black/10 bg-black/[0.015] px-4 py-4 text-left sm:px-6 sm:py-5"
				>
					<div class="flex items-center gap-3">
						<span
							class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/12 bg-white text-black"
						>
							<Search size={17} strokeWidth={2.2} />
						</span>

						<div class="w-full">
							<p class="text-[15px] leading-7 font-medium text-black/44">Try asking:</p>
							<p class="search-typing-text text-[17px] leading-7 font-semibold text-black/88">
								{typedPrompt}<span class="typing-caret" aria-hidden="true"></span>
							</p>
						</div>
					</div>
				</div>

				<div class="mt-4 flex justify-end">
					<a
						href={resolve(profile.assistant)}
						class="primary-cta inline-flex items-center gap-2 rounded-[0.9rem] border border-black/12 bg-white px-3.5 py-2.5 text-sm font-semibold text-black shadow-[0_1px_0_rgba(15,23,32,0.02)] transition-all duration-200 hover:border-black/25 hover:shadow-[0_10px_24px_-20px_rgba(15,23,32,0.55)] focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none"
					>
						<MessageCircle size={16} strokeWidth={2.1} />
						Ask My Assistant
					</a>
				</div>
			</div>
		</div>
	</section>

	<section class="py-10 sm:py-12">
		<div>
			<h2 class="text-[1.75rem] font-extrabold tracking-[-0.05em] text-black">Statistics</h2>
		</div>

		<div class="stats-rail mt-7">
			{#each statsCards as stat (stat.key)}
				<article class="stat-slot px-4 py-5 sm:px-6 sm:py-6">
					<p class="text-[2.15rem] leading-none font-extrabold tracking-[-0.07em] text-black sm:text-[2.4rem]">
						{formatStatValue(animatedStats[stat.key])}+
					</p>
					<p class="mt-2.5 text-[11px] font-semibold tracking-[0.18em] text-black/46 uppercase">
						{stat.label}
					</p>
				</article>
			{/each}
		</div>
	</section>

	<section class="py-10 sm:py-12">
		<div>
			<h2 class="text-[1.75rem] font-extrabold tracking-[-0.05em] text-black">Tech Stack</h2>
		</div>

		<div class="mt-6 grid grid-cols-4 gap-x-2 gap-y-4 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-9">
			{#each techStackItems as item (item.name)}
				<div class="group flex flex-col items-center text-center">
					<div class="tech-icon-shell flex h-[3.5rem] w-[3.5rem] items-center justify-center rounded-[1rem]">
						{#if failedIcons[item.name]}
							<span class="tech-fallback">{item.fallback}</span>
						{:else}
							<img
								src={item.icon}
								alt={item.name}
								class="tech-icon-image h-[1.58rem] w-[1.58rem] object-contain sm:h-[1.62rem] sm:w-[1.62rem]"
								style={`--tech-icon-scale:${item.scale ?? 1};--tech-gray-light:${item.grayLight ?? 0.95};--tech-gray-dark:${item.grayDark ?? 1.14};--tech-contrast-light:${item.contrastLight ?? 1.03};--tech-contrast-dark:${item.contrastDark ?? 1.07};--tech-dark-invert:${item.darkInvert ? 1 : 0};`}
								loading="lazy"
								on:error={() => setIconFailed(item.name)}
							/>
						{/if}
					</div>

					<p
						class="mt-2 text-[11px] leading-[1.25] font-semibold tracking-[0.03em] text-black/50 sm:text-[12px]"
					>
						{item.name}
					</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="py-10 sm:py-12">
		<div class="hire-panel mx-auto max-w-3xl rounded-[1rem] px-6 py-7 text-center sm:px-8 sm:py-9">
			<div class="mx-auto w-fit rounded-full p-1.5">
				<img
					src="/profile-closeup.jpg"
					alt={`Portrait of ${profile.name}`}
					class="hire-avatar h-[4.5rem] w-[4.5rem] rounded-full object-cover sm:h-[5rem] sm:w-[5rem]"
				/>
			</div>

			<h2 class="mt-4 text-[1.65rem] leading-[1] font-extrabold tracking-[-0.05em] text-black sm:text-[1.85rem]">
				Available for AI Engineer Roles
			</h2>
			<p class="mx-auto mt-4 max-w-2xl text-[15px] leading-[1.9] text-black/58 sm:text-[16px]">
				Open to full-time opportunities and selected collaborations in machine learning, AI systems, and data-driven product development.
			</p>

			<div class="mt-7 flex flex-wrap items-center justify-center gap-3">
				<a
					href={`mailto:${profile.email}`}
					class="hire-btn-primary inline-flex items-center justify-center gap-2 rounded-[0.85rem] border px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none"
				>
					Get in Touch
					<ArrowUpRight size={15} strokeWidth={2.1} />
				</a>

				<a
					href={resolve(profile.resume)}
					class="hire-btn-secondary inline-flex items-center justify-center gap-2 rounded-[0.85rem] border px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none"
				>
					View Resume
				</a>
			</div>
		</div>
	</section>
</div>

<style>
	.search-typing-text {
		height: 3.5rem;
		overflow: hidden;
		word-break: break-word;
		display: -webkit-box;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
	}

	@media (min-width: 640px) {
		.search-typing-text {
			height: 2rem;
			line-clamp: 1;
			-webkit-line-clamp: 1;
		}
	}

	.typing-caret {
		display: inline-block;
		margin-left: 0.12rem;
		height: 1em;
		width: 2px;
		transform: translateY(2px);
		background-color: rgb(var(--text-rgb) / 0.72);
		animation: blink-caret 0.95s steps(1, end) infinite;
	}

	.stats-rail {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		border-top: 1px solid rgb(var(--text-rgb) / 0.1);
		border-bottom: 1px solid rgb(var(--text-rgb) / 0.1);
	}

	.stat-slot:nth-child(odd) {
		border-right: 1px solid rgb(var(--text-rgb) / 0.1);
	}

	.stat-slot:nth-child(n + 3) {
		border-top: 1px solid rgb(var(--text-rgb) / 0.1);
	}

	@media (min-width: 1024px) {
		.stats-rail {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.stat-slot {
			border-top: 0;
			border-right: 1px solid rgb(var(--text-rgb) / 0.1);
		}

		.stat-slot:last-child {
			border-right: 0;
		}
	}

	.hire-panel {
		border: 1px solid rgb(var(--accent-rgb) / 0.52);
		background-color: rgb(var(--accent-rgb) / 0.09);
	}

	:root.dark .hire-panel {
		background-color: rgb(var(--accent-rgb) / 0.14);
	}

	.hire-avatar {
		border: 1px solid rgb(var(--accent-rgb) / 0.35);
	}

	.hire-btn-primary {
		border-color: rgb(var(--accent-rgb) / 0.55);
		background-color: rgb(var(--accent-rgb) / 0.15);
		color: rgb(var(--accent-rgb));
	}

	.hire-btn-primary:hover {
		border-color: rgb(var(--accent-rgb) / 0.72);
		background-color: rgb(var(--accent-rgb) / 0.24);
		color: rgb(var(--accent-rgb));
	}

	.hire-btn-secondary {
		border-color: rgb(var(--text-rgb) / 0.16);
		background-color: rgb(var(--surface-rgb) / 0.88);
		color: rgb(var(--text-rgb) / 0.74);
	}

	.hire-btn-secondary:hover {
		border-color: rgb(var(--accent-rgb) / 0.5);
		color: rgb(var(--accent-rgb));
		background-color: rgb(var(--accent-rgb) / 0.08);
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
		filter:
			grayscale(1) saturate(0) contrast(var(--tech-contrast-light, 1.03))
			brightness(var(--tech-gray-light, 0.95));
		transform: scale(var(--tech-icon-scale, 1));
		transition:
			filter 180ms ease,
			opacity 180ms ease,
			transform 180ms ease;
	}

	:root.dark .tech-icon-image {
		opacity: 0.9;
		filter:
			grayscale(1) saturate(0) contrast(var(--tech-contrast-dark, 1.07))
			brightness(var(--tech-gray-dark, 1.14)) invert(var(--tech-dark-invert, 0));
	}

	.group:hover .tech-icon-image {
		opacity: 1;
		filter: none;
	}

	.group:hover .tech-fallback {
		color: rgb(var(--text-rgb) / 0.82);
	}

	.tech-fallback {
		font-family: 'Manrope', ui-sans-serif, system-ui, sans-serif;
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		color: rgb(var(--text-rgb) / 0.62);
	}

	@keyframes blink-caret {
		0%,
		48% {
			opacity: 1;
		}
		49%,
		100% {
			opacity: 0;
		}
	}
</style>
