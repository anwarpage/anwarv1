<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import EmptyState from '$lib/components/listing/EmptyState.svelte';
	import FilterSelect from '$lib/components/listing/FilterSelect.svelte';
	import SearchField from '$lib/components/listing/SearchField.svelte';
	import { blogPageCopy } from '$lib/content/blog/page';
	import { defaultSortOptions, type SortOption } from '$lib/config/sort-options';
	import { getItemTags, sortContentItems, type SortBy } from '$lib/utils/content-list';
	import { getSearchParamValue, syncQueryStateFromRoute } from '$lib/utils/route-query';
	import type { PageData } from './$types';

	export let data: PageData;

	type WritingItem = PageData['posts'][number];

	let query = '';
	let syncedRouteQuery = '';
	let sortBy: SortBy = 'newest';

	const items: readonly WritingItem[] = data.posts;
	const sortOptions: readonly SortOption[] = defaultSortOptions;

	function selectSort(nextSort: SortBy) {
		sortBy = nextSort;
	}

	$: routeQuery = browser ? getSearchParamValue(page.url) : '';
	$: ({ query, syncedRouteQuery } = syncQueryStateFromRoute(routeQuery, {
		query,
		syncedRouteQuery
	}));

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
	<title>{blogPageCopy.seoTitle}</title>
	<meta
		name="description"
		content={blogPageCopy.seoDescription}
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9">
		<div>
			<h1 class="nav-font text-[1.55rem] font-extrabold tracking-[-0.06em] text-black sm:text-[1.8rem]">
				{blogPageCopy.title}
			</h1>
		</div>

		<div class="mt-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_210px]">
			<SearchField bind:value={query} placeholder={blogPageCopy.searchPlaceholder} />
			<FilterSelect
				selectedLabel={selectedSortLabel}
				selectedValue={sortBy}
				options={sortOptions}
				ariaLabel={blogPageCopy.sortAriaLabel}
				on:select={(event) => selectSort(event.detail as SortBy)}
			/>
		</div>
	</section>

	<section class="pb-10 sm:pb-12">
		{#if !hasPosts}
			<EmptyState
				title={blogPageCopy.emptyState.title}
				description={blogPageCopy.emptyState.description}
				mutedDescription={blogPageCopy.emptyState.mutedDescription}
				links={blogPageCopy.emptyState.links}
			/>
		{:else if hasNoResults}
			<div class="py-10 text-center">
				<p class="text-[15px] text-black/55">
					{blogPageCopy.noResultsMessage}
				</p>
			</div>
		{:else}
			<div>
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
</style>

