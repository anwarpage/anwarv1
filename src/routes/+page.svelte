<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { featuredProjects, profile, techStack, writings } from '$lib/data/site';
	import { ArrowUpRight, MessageCircle, Search } from '@lucide/svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	const latestProjects = featuredProjects.slice(0, 5);
	const latestWritings = writings.slice(0, 2);
	const latestPublications = data.latestPublications;

	const assistantPrompts = ['What are my key skills?', 'What projects have I built?'];

	let typedPrompt = '';
	let currentPromptIndex = 0;
	let currentCharIndex = 0;
	let isDeleting = false;
	let typingTimer: ReturnType<typeof setTimeout> | undefined;

	const typingSpeed = 56;
	const deletingSpeed = 32;
	const pauseAtEnd = 1400;
	const pauseBetweenPrompts = 480;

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
		return () => {
			if (typingTimer) {
				clearTimeout(typingTimer);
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
		class="flex min-h-[calc(100svh-73px)] items-center justify-center border-b border-black/10 py-10 sm:min-h-[calc(100svh-81px)] sm:py-12"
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
			<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
				Tools I Use
			</p>
			<h2 class="mt-2 text-[1.75rem] font-extrabold tracking-[-0.05em] text-black">Tech Stack</h2>
		</div>

		<div class="mt-6 grid grid-cols-4 gap-x-3 gap-y-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8">
			{#each techStack as item (item.name)}
				<div class="flex flex-col items-center text-center">
					<div
						class="flex h-11 w-11 items-center justify-center rounded-[0.95rem] border border-black/12 bg-white"
					>
						<img
							src={item.icon}
							alt={item.name}
							class="h-5 w-5 object-contain opacity-60 grayscale"
							loading="lazy"
						/>
					</div>

					<p class="mt-2 text-[11px] leading-4 font-medium text-black/44">
						{item.name}
					</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="border-t border-black/10 py-10 sm:py-12">
		<div class="flex items-end justify-between gap-4">
			<div>
				<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
					Selected Work
				</p>
				<h2 class="mt-2 text-[1.9rem] font-extrabold tracking-[-0.05em] text-black">Projects</h2>
			</div>

			<a
				href={resolve('/projects')}
				class="text-sm font-semibold text-black/45 transition hover:text-black"
			>
				See all
			</a>
		</div>

		<div class="mt-7 divide-y divide-black/10 border-t border-black/10">
			{#each latestProjects as project (project.title)}
				<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
					<div class="text-[12px] font-medium text-black/42">
						{project.date}
					</div>

					<div class="mt-3 md:mt-0">
						<h3
							class="text-[1.45rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.9rem]"
						>
							{project.title}
						</h3>

						<div class="mt-3 flex flex-wrap gap-2">
							{#each project.tags as tag (`${project.title}-${tag}`)}
								<span
									class="inline-flex rounded-md bg-black/[0.04] px-2 py-1 text-[11px] font-semibold tracking-[0.12em] text-black/55 uppercase"
								>
									{tag}
								</span>
							{/each}
						</div>

						<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
							{project.description}
						</p>

						<a
							href={resolve(project.href)}
							class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-black/72 transition hover:text-black"
						>
							View details
							<ArrowUpRight size={15} strokeWidth={2} />
						</a>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section class="border-t border-black/10 py-10 sm:py-12">
		<div class="flex items-end justify-between gap-4">
			<div>
				<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
					Recent Writing
				</p>
				<h2 class="mt-2 text-[1.9rem] font-extrabold tracking-[-0.05em] text-black">Blog</h2>
			</div>

			<a
				href={resolve('/blog')}
				class="text-sm font-semibold text-black/45 transition hover:text-black"
			>
				See all
			</a>
		</div>

		<div class="mt-7 divide-y divide-black/10 border-t border-black/10">
			{#each latestWritings as item (item.title)}
				<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
					<div class="text-[12px] font-medium text-black/42">
						{item.date}
					</div>

					<div class="mt-3 md:mt-0">
						<h3
							class="text-[1.45rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.9rem]"
						>
							{item.title}
						</h3>

						<div class="mt-3 flex flex-wrap gap-2">
							{#each item.tags as tag (`${item.title}-${tag}`)}
								<span
									class="inline-flex rounded-md bg-black/[0.04] px-2 py-1 text-[11px] font-semibold tracking-[0.12em] text-black/55 uppercase"
								>
									{tag}
								</span>
							{/each}
						</div>

						<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
							{item.description}
						</p>

						<a
							href={resolve(item.href)}
							class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-black/72 transition hover:text-black"
						>
							Read article
							<ArrowUpRight size={15} strokeWidth={2} />
						</a>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section class="border-t border-black/10 py-10 sm:py-12">
		<div class="flex items-end justify-between gap-4">
			<div>
				<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
					Research & Writing
				</p>
				<h2 class="mt-2 text-[1.9rem] font-extrabold tracking-[-0.05em] text-black">
					Publications
				</h2>
			</div>

			<a
				href={resolve('/publications')}
				class="text-sm font-semibold text-black/45 transition hover:text-black"
			>
				See all
			</a>
		</div>

		<div class="mt-7 divide-y divide-black/10 border-t border-black/10">
			{#each latestPublications as item (item.title)}
				<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
					<div class="text-[12px] font-medium text-black/42">
						{item.dateLabel}
					</div>

					<div class="mt-3 md:mt-0">
						<h3
							class="text-[1.45rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.9rem]"
						>
							{item.title}
						</h3>

						<div class="mt-3 flex flex-wrap gap-2">
							{#each item.tags as tag (`${item.title}-${tag}`)}
								<span
									class="inline-flex rounded-md bg-black/[0.04] px-2 py-1 text-[11px] font-semibold tracking-[0.12em] text-black/55 uppercase"
								>
									{tag}
								</span>
							{/each}
						</div>

						<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
							{item.description}
						</p>

						<a
							href={resolve('/publications')}
							class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-black/72 transition hover:text-black"
						>
							View publication
							<ArrowUpRight size={15} strokeWidth={2} />
						</a>
					</div>
				</article>
			{/each}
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

