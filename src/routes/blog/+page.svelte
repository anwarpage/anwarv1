<script lang="ts">
	import { browser } from '$app/environment';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import EmptyState from '$lib/components/listing/EmptyState.svelte';
	import FilterSelect from '$lib/components/listing/FilterSelect.svelte';
	import SearchField from '$lib/components/listing/SearchField.svelte';
	import { blogPageCopy } from '$lib/content/blog/page';
	import { sortContentItems, type SortBy } from '$lib/utils/content-list';
	import { getSearchParamValue, syncQueryStateFromRoute } from '$lib/utils/route-query';
	import type { PageData } from './$types';

	export let data: PageData;

	type WritingItem = PageData['posts'][number];
	type FilterValue = 'all' | string;
	type SortOption = {
		value: SortBy;
		label: string;
	};

	const MAX_VISIBLE_TAGS = 3;

	let query = '';
	let syncedRouteQuery = '';
	let tagFilter: FilterValue = 'all';
	let sortBy: SortBy = 'newest';

	const items: readonly WritingItem[] = data.posts;
	const sortOptions: readonly SortOption[] = [
		{ value: 'newest', label: 'Newest' },
		{ value: 'oldest', label: 'Oldest' }
	];

	const buildOptions = (entries: readonly string[], allLabel: string) => [
		{ value: 'all', label: allLabel },
		...entries.map((entry) => ({ value: entry, label: entry }))
	];

	const toUniqueSortedList = (values: readonly string[]) =>
		Array.from(new Set(values.map((value) => value.trim()).filter(Boolean))).sort((a, b) =>
			a.localeCompare(b)
		);

	const getVisibleTags = (item: WritingItem) => item.tags.slice(0, MAX_VISIBLE_TAGS);
	const getHiddenTagCount = (item: WritingItem) => Math.max(0, item.tags.length - MAX_VISIBLE_TAGS);

	function selectTag(nextValue: FilterValue) {
		tagFilter = nextValue;
	}

	function selectSort(nextSort: SortBy) {
		sortBy = nextSort;
	}

	$: routeQuery = browser ? getSearchParamValue(page.url) : '';
	$: ({ query, syncedRouteQuery } = syncQueryStateFromRoute(routeQuery, {
		query,
		syncedRouteQuery
	}));

	$: tagOptions = toUniqueSortedList(items.flatMap((item) => item.tags));
	$: tagFilterOptions = buildOptions(tagOptions, blogPageCopy.tagFilterAllLabel);
	$: selectedTagLabel = tagFilter === 'all' ? blogPageCopy.tagFilterAllLabel : tagFilter;
	$: selectedSortLabel =
		sortOptions.find((option) => option.value === sortBy)?.label ?? sortOptions[0].label;

	$: filteredByQuery = items.filter((item) => {
		const q = query.trim().toLowerCase();
		if (!q) return true;
		const tags = item.tags.join(' ').toLowerCase();

		return (
			item.title.toLowerCase().includes(q) ||
			(item.description ?? '').toLowerCase().includes(q) ||
			tags.includes(q) ||
			(item.dateLabel ?? '').toLowerCase().includes(q)
		);
	});

	$: filteredItems = filteredByQuery.filter((item) => {
		return tagFilter === 'all' || item.tags.includes(tagFilter);
	});

	$: sortedItems = sortContentItems(filteredItems, sortBy);
	$: hasPosts = items.length > 0;
	$: hasNoResults = hasPosts && sortedItems.length === 0;
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<svelte:head>
	<title>{blogPageCopy.seoTitle}</title>
	<meta name="description" content={blogPageCopy.seoDescription} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
		<div>
			<h1 class="type-page-title text-black">
				{blogPageCopy.title}
			</h1>
		</div>

		<div class="mt-5 grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_200px_200px]">
			<SearchField bind:value={query} placeholder={blogPageCopy.searchPlaceholder} />
			<FilterSelect
				selectedLabel={selectedTagLabel}
				selectedValue={tagFilter}
				options={tagFilterOptions}
				ariaLabel={blogPageCopy.tagFilterAriaLabel}
				maxVisibleOptions={6}
				on:select={(event) => selectTag(event.detail as FilterValue)}
			/>
			<FilterSelect
				selectedLabel={selectedSortLabel}
				selectedValue={sortBy}
				options={sortOptions}
				ariaLabel={blogPageCopy.sortAriaLabel}
				animatedIcon={true}
				on:select={(event) => selectSort(event.detail as SortBy)}
			/>
		</div>
	</section>

	<section class="pb-10 sm:pb-12" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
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
				{#each sortedItems as item, index (item.slug)}
					<article
						class="blog-list-item py-6 sm:py-8 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10"
						data-aos="fade-up"
						data-aos-anchor-placement="top-bottom"
						data-aos-delay={String((index % 6) * 45)}
					>
						<div
							class="md:type-date text-[12px] font-semibold tracking-[0.02em] text-black/46 md:text-black/55"
						>
							{item.dateLabel}
						</div>

						<div class="mt-2.5 md:mt-0">
							<h2 class="type-item-title-lg text-black">
								<a href={resolve(`/blog/${item.slug}`)} class="blog-title-link">
									{item.title}
								</a>
							</h2>

							<div class="mt-3 flex flex-wrap gap-2">
								{#each getVisibleTags(item) as tag}
									<span
										class="inline-flex rounded-md bg-black/[0.04] px-2 py-1 text-[11px] font-semibold tracking-[0.1em] text-black/55 uppercase"
									>
										{tag}
									</span>
								{/each}
								{#if getHiddenTagCount(item) > 0}
									<span
										class="inline-flex rounded-md border border-black/10 px-2 py-1 text-[11px] font-semibold tracking-[0.1em] text-black/50 uppercase"
									>
										+{getHiddenTagCount(item)}
									</span>
								{/if}
							</div>

							{#if item.description}
								<p
									class="blog-description mt-3 text-[0.96rem] leading-7 text-black/56 md:mt-4 md:text-base"
								>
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
	.blog-list-item:first-child {
		padding-top: 0;
	}

	.blog-title-link {
		color: inherit;
		text-decoration: none;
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

	.blog-description {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		line-clamp: 2;
		-webkit-line-clamp: 2;
		overflow: hidden;
	}
</style>
