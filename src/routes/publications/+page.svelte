<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import EmptyState from '$lib/components/listing/EmptyState.svelte';
	import FilterSelect from '$lib/components/listing/FilterSelect.svelte';
	import SearchField from '$lib/components/listing/SearchField.svelte';
	import { publicationsPageCopy } from '$lib/content/publications/page';
	import { getItemTags, sortContentItems } from '$lib/utils/content-list';
	import { getSearchParamValue, syncQueryStateFromRoute } from '$lib/utils/route-query';
	import type { PageData } from './$types';

	export let data: PageData;

	type PublicationItem = PageData['publications'][number];
	type YearFilter = 'all' | string;

	const items: readonly PublicationItem[] = data.publications;

	let query = '';
	let syncedRouteQuery = '';
	let yearFilter: YearFilter = 'all';

	const getDoiHref = (doi: string | null) => {
		if (!doi) return null;
		if (doi.startsWith('http://') || doi.startsWith('https://')) return doi;
		if (doi.startsWith('10.')) return `https://doi.org/${doi}`;
		return null;
	};

	const buildYearOptions = (entries: readonly PublicationItem[]) => {
		const uniqueYears = Array.from(new Set(entries.map((item) => item.yearLabel))).filter(Boolean);
		return uniqueYears.sort((a, b) => Number(b) - Number(a));
	};

	function selectYear(nextYear: YearFilter) {
		yearFilter = nextYear;
	}

	$: routeQuery = browser ? getSearchParamValue(page.url) : '';
	$: ({ query, syncedRouteQuery } = syncQueryStateFromRoute(routeQuery, {
		query,
		syncedRouteQuery
	}));

	$: yearOptions = buildYearOptions(items);
	$: yearFilterOptions = [
		{ value: 'all', label: publicationsPageCopy.yearFilterAllLabel },
		...yearOptions.map((option) => ({ value: option, label: option }))
	];
	$: selectedYearLabel =
		yearFilter === 'all' ? publicationsPageCopy.yearFilterAllLabel : yearFilter;

	$: filteredByQuery = items.filter((item) => {
		const q = query.trim().toLowerCase();
		if (!q) return true;

		const tags = getItemTags(item).join(' ').toLowerCase();
		const indexedIn = item.indexedIn.join(' ').toLowerCase();

		return (
			item.title.toLowerCase().includes(q) ||
			item.type.toLowerCase().includes(q) ||
			item.journal.toLowerCase().includes(q) ||
			item.author.toLowerCase().includes(q) ||
			indexedIn.includes(q) ||
			tags.includes(q) ||
			item.dateLabel.toLowerCase().includes(q) ||
			item.yearLabel.toLowerCase().includes(q)
		);
	});

	$: filteredItems = filteredByQuery.filter((item) => {
		if (yearFilter === 'all') return true;
		return item.yearLabel === yearFilter;
	});

	$: sortedItems = sortContentItems(filteredItems, 'newest');
	$: hasPublications = items.length > 0;
	$: hasNoResults = hasPublications && sortedItems.length === 0;
</script>

<svelte:head>
	<title>{publicationsPageCopy.seoTitle}</title>
	<meta name="description" content={publicationsPageCopy.seoDescription} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
		<div>
			<h1 class="type-page-title text-black">
				{publicationsPageCopy.title}
			</h1>
		</div>

		<div class="mt-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_210px]">
			<SearchField bind:value={query} placeholder={publicationsPageCopy.searchPlaceholder} />
			<FilterSelect
				selectedLabel={selectedYearLabel}
				selectedValue={yearFilter}
				options={yearFilterOptions}
				ariaLabel={publicationsPageCopy.yearFilterAriaLabel}
				on:select={(event) => selectYear(event.detail as YearFilter)}
			/>
		</div>
	</section>

	<section class="pb-10 sm:pb-12" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
		{#if !hasPublications}
			<EmptyState
				title={publicationsPageCopy.emptyState.title}
				description={publicationsPageCopy.emptyState.description}
				mutedDescription={publicationsPageCopy.emptyState.mutedDescription}
				links={publicationsPageCopy.emptyState.links}
			/>
		{:else if hasNoResults}
			<div class="py-10 text-center">
				<p class="text-[15px] text-black/55">
					{publicationsPageCopy.noResultsMessage}
				</p>
			</div>
		{:else}
			<div>
				{#each sortedItems as item, index (item.slug)}
					<article
						class="py-6 sm:py-8 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10"
						data-aos="fade-up"
						data-aos-anchor-placement="top-bottom"
						data-aos-delay={String((index % 6) * 45)}
					>
						<div class="type-date text-black/55">
							{item.dateLabel}
						</div>

						<div class="mt-3 md:mt-0">
							<h2 class="type-item-title-lg text-black">
								{#if item.journalUrl}
									<a
										href={item.journalUrl}
										target="_blank"
										rel="noreferrer"
										class="publication-title-link"
									>
										{item.title}
									</a>
								{:else}
									{item.title}
								{/if}
							</h2>

							<p class="mt-2 text-[12px] font-semibold tracking-[0.1em] text-black/48 uppercase">
								{item.type} Â· {item.journal}
							</p>
							<p class="mt-2 text-[14px] text-black/56">{item.author}</p>
							{#if item.doi}
								<p class="mt-1.5 text-[13px] text-black/55">
									DOI:
									{#if getDoiHref(item.doi)}
										<a
											href={getDoiHref(item.doi) ?? undefined}
											target="_blank"
											rel="noreferrer"
											class="doi-link"
										>
											{item.doi}
										</a>
									{:else}
										<span>{item.doi}</span>
									{/if}
								</p>
							{/if}

							<div class="mt-4 flex flex-wrap gap-2">
								{#each item.indexedIn as indexValue (`${item.slug}-${indexValue}`)}
									<span
										class="inline-flex rounded-md bg-black/[0.04] px-2 py-1 text-[11px] font-semibold tracking-[0.1em] text-black/55 uppercase"
									>
										{indexValue}
									</span>
								{/each}

								{#each item.tags as tag (`${item.slug}-${tag}`)}
									<span
										class="inline-flex rounded-md border border-black/10 px-2 py-1 text-[11px] font-semibold tracking-[0.08em] text-black/52 uppercase"
									>
										{tag}
									</span>
								{/each}
							</div>
						</div>
					</article>
				{/each}
			</div>
		{/if}
	</section>
</div>

<style>
	.publication-title-link {
		transition: color 160ms ease;
	}

	.publication-title-link:hover {
		color: rgb(var(--accent-rgb) / 0.95);
	}

	.doi-link {
		color: rgb(var(--text-rgb) / 0.72);
		font-weight: 500;
		text-decoration: underline;
		text-underline-offset: 0.15em;
		transition: color 160ms ease;
	}

	.doi-link:hover {
		color: rgb(var(--accent-rgb) / 0.92);
	}
</style>
