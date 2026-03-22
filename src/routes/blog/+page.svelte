<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { getItemTags, sortContentItems, type SortBy } from '$lib/utils/content-list';
	import { Search, ChevronDown } from '@lucide/svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	type WritingItem = PageData['posts'][number];
	type SortOption = { value: SortBy; label: string };

	let query = '';
	let syncedRouteQuery = '';
	let sortBy: SortBy = 'newest';
	let sortDetailsEl: HTMLDetailsElement | null = null;

	const items: readonly WritingItem[] = data.posts;
	const sortOptions: SortOption[] = [
		{ value: 'newest', label: 'Newest first' },
		{ value: 'oldest', label: 'Oldest first' },
		{ value: 'title', label: 'Title A-Z' }
	];

	function selectSort(nextSort: SortBy) {
		sortBy = nextSort;
		if (sortDetailsEl) {
			sortDetailsEl.open = false;
		}
	}

	$: routeQuery = browser ? (page.url.searchParams.get('q')?.trim() ?? '') : '';
	$: if (routeQuery !== syncedRouteQuery) {
		query = routeQuery;
		syncedRouteQuery = routeQuery;
	}

	$: filteredItems = items.filter((item) => {
		const q = query.trim().toLowerCase();
		if (!q) return true;

		const tags = getItemTags(item).join(' ').toLowerCase();
		return (
			item.title.toLowerCase().includes(q) ||
			(item.description ?? '').toLowerCase().includes(q) ||
			tags.includes(q) ||
			(item.dateLabel ?? '').toLowerCase().includes(q)
		);
	});

	$: sortedItems = sortContentItems(filteredItems, sortBy);
	$: selectedSortLabel =
		sortOptions.find((option) => option.value === sortBy)?.label ?? sortOptions[0].label;
	$: hasPosts = items.length > 0;
	$: hasNoResults = hasPosts && sortedItems.length === 0;
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<svelte:head>
	<title>Blog - M. Kaspul Anwar</title>
	<meta
		name="description"
		content="Writing by M. Kaspul Anwar on AI, cloud, and modern web engineering."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9">
		<div>
			<h1 class="nav-font text-[1.55rem] font-extrabold tracking-[-0.06em] text-black sm:text-[1.8rem]">
				All Posts
			</h1>
		</div>

		<div class="mt-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_210px]">
			<div class="relative">
				<div class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-black/35">
					<Search size={16} strokeWidth={2} />
				</div>

				<input
					bind:value={query}
					type="text"
					placeholder="Search articles, tags, or dates"
					class="h-12 w-full rounded-2xl border border-black/10 bg-white pr-4 pl-11 text-[15px] text-black transition outline-none placeholder:text-black/35 focus:border-black/20"
				/>
			</div>

			<details bind:this={sortDetailsEl} class="blog-sort-details">
				<summary class="blog-sort-summary">
					<span>{selectedSortLabel}</span>
					<ChevronDown size={16} strokeWidth={2.2} class="blog-sort-icon" />
				</summary>

				<div class="blog-sort-panel" role="listbox" aria-label="Sort articles">
					{#each sortOptions as option}
						<button
							type="button"
							class={`blog-sort-item ${sortBy === option.value ? 'blog-sort-item-active' : ''}`}
							on:click={() => selectSort(option.value)}
						>
							{option.label}
						</button>
					{/each}
				</div>
			</details>
		</div>
	</section>

	<section class="pb-10 sm:pb-12">
		{#if !hasPosts}
			<div class="blog-empty-state">
				<h2 class="blog-empty-title">No posts yet.</h2>
				<p class="blog-empty-copy">
					I have not published any blog entries yet, but drafts are already in progress.
				</p>
				<p class="blog-empty-copy blog-empty-copy-muted">
					Still brewing ideas, editing headlines, and pretending each draft is the final one.
				</p>
				<div class="blog-empty-links">
					<a href="/projects" class="blog-empty-link">View Projects</a>
					<a href="/resume" class="blog-empty-link">Open Resume</a>
				</div>
			</div>
		{:else if hasNoResults}
			<div class="border-y border-black/10 py-10 text-center">
				<p class="text-[15px] text-black/55">
					No posts match your search. Try another keyword or clear the sorting and search query.
				</p>
			</div>
		{:else}
			<div class="divide-y divide-black/10 border-y border-black/10">
				{#each sortedItems as item (item.slug)}
					<article class="py-6 sm:py-8 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
						<div class="text-[14px] leading-6 text-black/55 sm:text-[15px]">{item.dateLabel}</div>

						<div class="mt-3 md:mt-0">
							<h2 class="text-[1.24rem] leading-tight font-bold tracking-[-0.02em] text-black sm:text-[1.5rem]">
								<a
									href={resolve(`/blog/${item.slug}`)}
									class="blog-title-link"
								>
									{item.title}
								</a>
							</h2>

							<div class="mt-3 flex flex-wrap gap-2">
								{#each getItemTags(item) as tag (`${item.slug}-${tag}`)}
									<span
										class="inline-flex rounded-md bg-black/[0.04] px-2 py-1 text-[11px] font-semibold tracking-[0.1em] text-black/55 uppercase"
									>
										{tag}
									</span>
								{/each}
							</div>

							{#if item.description}
								<p class="mt-4 text-[14px] leading-7 text-black/56 sm:text-[15px]">
									{item.description}
								</p>
							{/if}
						</div>
					</article>
				{/each}
			</div>
		{/if}
	</section>
</div>

<style>
	.blog-title-link {
		transition: color 160ms ease;
	}

	.blog-title-link:hover {
		color: rgb(var(--accent-rgb) / 0.95);
	}

	.blog-title-link:focus-visible {
		color: rgb(var(--accent-rgb) / 0.95);
		outline: 2px solid rgb(var(--accent-rgb) / 0.38);
		outline-offset: 0.14em;
		border-radius: 0.22rem;
	}

	.blog-sort-details {
		position: relative;
	}

	.blog-sort-summary {
		display: flex;
		height: 3rem;
		width: 100%;
		align-items: center;
		justify-content: space-between;
		padding: 0 1rem;
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		border-radius: 1rem;
		background-color: var(--surface);
		color: rgb(var(--text-rgb));
		font-size: 0.95rem;
		font-weight: 600;
		cursor: pointer;
		list-style: none;
		transition:
			border-color 150ms ease,
			background-color 150ms ease;
	}

	.blog-sort-summary::-webkit-details-marker {
		display: none;
	}

	.blog-sort-summary:hover {
		border-color: rgb(var(--text-rgb) / 0.22);
		background-color: rgb(var(--text-rgb) / 0.015);
	}

	.blog-sort-details[open] .blog-sort-summary {
		border-color: rgb(var(--accent-rgb) / 0.55);
	}

	.blog-sort-icon {
		color: rgb(var(--text-rgb) / 0.62);
		transition:
			color 150ms ease,
			transform 150ms ease;
	}

	.blog-sort-details[open] .blog-sort-icon {
		color: rgb(var(--accent-rgb) / 0.9);
		transform: rotate(180deg);
	}

	.blog-sort-panel {
		position: absolute;
		top: calc(100% + 0.45rem);
		right: 0;
		left: 0;
		z-index: 20;
		padding: 0.35rem;
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		border-radius: 0.9rem;
		background-color: var(--surface);
	}

	.blog-sort-item {
		display: block;
		width: 100%;
		padding: 0.55rem 0.65rem;
		border: 0;
		border-radius: 0.6rem;
		background: transparent;
		color: rgb(var(--text-rgb) / 0.82);
		font-size: 0.92rem;
		font-weight: 500;
		text-align: left;
		cursor: pointer;
		transition:
			background-color 140ms ease,
			color 140ms ease;
	}

	.blog-sort-item:hover {
		background-color: rgb(var(--text-rgb) / 0.04);
		color: rgb(var(--text-rgb));
	}

	.blog-sort-item-active {
		background-color: rgb(var(--accent-rgb) / 0.14);
		color: rgb(var(--accent-rgb) / 0.95);
		font-weight: 600;
	}

	.blog-empty-state {
		padding: 2.25rem 1.25rem;
		border-top: 1px solid rgb(var(--text-rgb) / 0.1);
		border-bottom: 1px solid rgb(var(--text-rgb) / 0.1);
		background-color: transparent;
		text-align: center;
	}

	.blog-empty-title {
		margin: 0;
		font-size: 1.25rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		color: rgb(var(--text-rgb));
	}

	.blog-empty-copy {
		margin: 0.65rem auto 0;
		max-width: 37rem;
		font-size: 0.96rem;
		line-height: 1.64;
		color: rgb(var(--text-rgb) / 0.7);
	}

	.blog-empty-copy-muted {
		margin-top: 0.35rem;
		font-size: 0.9rem;
		color: rgb(var(--text-rgb) / 0.58);
	}

	.blog-empty-links {
		margin-top: 1rem;
		display: inline-flex;
		gap: 0.55rem;
		flex-wrap: wrap;
		justify-content: center;
	}

	.blog-empty-link {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.42rem 0.78rem;
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		border-radius: 999px;
		background-color: var(--surface);
		font-size: 0.79rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: rgb(var(--text-rgb) / 0.72);
		transition:
			border-color 150ms ease,
			color 150ms ease,
			background-color 150ms ease;
	}

	.blog-empty-link:hover {
		border-color: rgb(var(--accent-rgb) / 0.44);
		color: rgb(var(--accent-rgb) / 0.96);
		background-color: rgb(var(--accent-rgb) / 0.08);
	}
</style>

