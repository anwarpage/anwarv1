<script lang="ts">
	import { resolve } from '$app/paths';
	import { getItemTags, sortContentItems, type SortBy } from '$lib/utils/content-list';
	import { Search, ChevronDown } from '@lucide/svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	type WritingItem = PageData['posts'][number];
	type SortOption = { value: SortBy; label: string };

	let query = '';
	let sortBy: SortBy = 'newest';
	let sortMenuOpen = false;
	let sortMenuEl: HTMLDivElement | null = null;

	const items: readonly WritingItem[] = data.posts;
	const sortOptions: SortOption[] = [
		{ value: 'newest', label: 'Newest first' },
		{ value: 'oldest', label: 'Oldest first' },
		{ value: 'title', label: 'Title A-Z' }
	];

	function toggleSortMenu() {
		sortMenuOpen = !sortMenuOpen;
	}

	function selectSort(nextSort: SortBy) {
		sortBy = nextSort;
		sortMenuOpen = false;
	}

	function handleWindowClick(event: MouseEvent) {
		if (!sortMenuOpen || !sortMenuEl) return;
		if (event.target instanceof Node && !sortMenuEl.contains(event.target)) {
			sortMenuOpen = false;
		}
	}

	function handleWindowKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			sortMenuOpen = false;
		}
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
	$: normalizedQuery = query.trim();
	$: resultCountLabel = `${sortedItems.length} article${sortedItems.length === 1 ? '' : 's'}`;
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<svelte:head>
	<title>Blog - M. Kaspul Anwar</title>
	<meta
		name="description"
		content="Writing by M. Kaspul Anwar on AI, cloud, and modern web engineering."
	/>
</svelte:head>

<svelte:window on:click={handleWindowClick} on:keydown={handleWindowKeydown} />

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9">
		<div class="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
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

			<div class="blog-sort-wrap" bind:this={sortMenuEl}>
				<button
					type="button"
					class="blog-sort-trigger"
					on:click={toggleSortMenu}
					aria-haspopup="listbox"
					aria-expanded={sortMenuOpen}
				>
					<span>{selectedSortLabel}</span>
					<span class="blog-sort-icon" class:blog-sort-icon-open={sortMenuOpen}>
						<ChevronDown size={16} strokeWidth={2.2} />
					</span>
				</button>

				{#if sortMenuOpen}
					<div class="blog-sort-menu" role="listbox" aria-label="Sort articles">
						{#each sortOptions as option}
							<button
								type="button"
								role="option"
								class="blog-sort-option"
								class:blog-sort-option-active={sortBy === option.value}
								aria-selected={sortBy === option.value}
								on:click={() => selectSort(option.value)}
							>
								{option.label}
							</button>
						{/each}
					</div>
				{/if}
			</div>
		</div>

		<p class="mt-3 text-[13px] font-medium text-black/45">
			{resultCountLabel}
			{#if normalizedQuery}
				for "{normalizedQuery}"
			{/if}
		</p>
	</section>

	<section class="pb-10 sm:pb-12">
		{#if sortedItems.length === 0}
			<div class="border-y border-black/10 py-10">
				<p class="text-[15px] text-black/55">No articles found.</p>
			</div>
		{:else}
			<div class="space-y-3 sm:space-y-4">
				{#each sortedItems as item (item.slug)}
					<article>
						<a
							href={resolve(`/blog/${item.slug}`)}
							class="blog-card group block rounded-2xl px-5 py-5 focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none sm:px-6 sm:py-6 md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-10"
						>
							<div class="text-[15px] leading-7 text-black/58 sm:text-[16px]">{item.dateLabel}</div>

							<div class="mt-3 flex flex-col md:mt-0">
								<h2
									class="text-[1.45rem] leading-tight font-extrabold tracking-[-0.05em] text-black/88 transition-colors group-hover:text-[rgb(var(--accent-rgb))] sm:text-[2rem]"
								>
									{item.title}
								</h2>

								<div class="mt-3 flex flex-wrap gap-2">
									{#each getItemTags(item) as tag (`${item.slug}-${tag}`)}
										<span
											class="inline-flex rounded-md bg-black/[0.04] px-2 py-1 text-[11px] font-semibold tracking-[0.12em] text-black/55 uppercase"
										>
											{tag}
										</span>
									{/each}
								</div>

								{#if item.description}
									<p class="mt-4 text-[15px] leading-7 text-black/58 sm:text-[16px]">
										{item.description}
									</p>
								{/if}
							</div>
						</a>
					</article>
				{/each}
			</div>
		{/if}
	</section>
</div>

<style>
	.blog-card {
		background-color: transparent;
		transition: background-color 170ms ease;
	}

	.blog-card:hover {
		background-color: rgb(var(--text-rgb) / 0.03);
	}

	.blog-sort-wrap {
		position: relative;
	}

	.blog-sort-trigger {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 100%;
		height: 3rem;
		padding: 0 1rem;
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		border-radius: 1rem;
		background-color: var(--surface);
		color: rgb(var(--text-rgb));
		font-size: 0.95rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			border-color 170ms ease,
			background-color 170ms ease,
			box-shadow 170ms ease;
	}

	.blog-sort-trigger:hover {
		border-color: rgb(var(--text-rgb) / 0.24);
		background-color: rgb(var(--text-rgb) / 0.015);
	}

	.blog-sort-trigger:focus-visible {
		outline: none;
		border-color: rgb(var(--accent-rgb) / 0.66);
		box-shadow: 0 0 0 3px rgb(var(--accent-rgb) / 0.22);
	}

	.blog-sort-icon {
		color: rgb(var(--text-rgb) / 0.62);
		transition:
			transform 170ms ease,
			color 170ms ease;
	}

	.blog-sort-icon-open {
		transform: rotate(180deg);
		color: rgb(var(--accent-rgb) / 0.9);
	}

	.blog-sort-menu {
		position: absolute;
		top: calc(100% + 0.44rem);
		left: 0;
		right: 0;
		z-index: 30;
		padding: 0.35rem;
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		border-radius: 0.95rem;
		background-color: var(--surface);
	}

	.blog-sort-option {
		display: block;
		width: 100%;
		padding: 0.56rem 0.64rem;
		border: 0;
		border-radius: 0.6rem;
		background: transparent;
		color: rgb(var(--text-rgb) / 0.82);
		font-size: 0.92rem;
		font-weight: 500;
		text-align: left;
		cursor: pointer;
		transition:
			background-color 160ms ease,
			color 160ms ease;
	}

	.blog-sort-option:hover {
		background-color: rgb(var(--text-rgb) / 0.04);
		color: rgb(var(--text-rgb));
	}

	.blog-sort-option-active {
		background-color: rgb(var(--accent-rgb) / 0.14);
		color: rgb(var(--accent-rgb) / 0.95);
		font-weight: 600;
	}

</style>
