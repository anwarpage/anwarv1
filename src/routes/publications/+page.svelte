<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import { getItemTags, sortContentItems } from '$lib/utils/content-list';
	import { Search, ChevronDown } from '@lucide/svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	type PublicationItem = PageData['publications'][number];
	type YearFilter = 'all' | string;

	const items: readonly PublicationItem[] = data.publications;

	let query = '';
	let syncedRouteQuery = '';
	let yearFilter: YearFilter = 'all';
	let yearDetailsEl: HTMLDetailsElement | null = null;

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
		if (yearDetailsEl) {
			yearDetailsEl.open = false;
		}
	}

	$: routeQuery = browser ? (page.url.searchParams.get('q')?.trim() ?? '') : '';
	$: if (routeQuery !== syncedRouteQuery) {
		query = routeQuery;
		syncedRouteQuery = routeQuery;
	}

	$: yearOptions = buildYearOptions(items);
	$: selectedYearLabel = yearFilter === 'all' ? 'All years' : yearFilter;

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
	<title>Publications - M. Kaspul Anwar</title>
	<meta
		name="description"
		content="Published research papers and literature reviews by M. Kaspul Anwar."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9">
		<div>
			<h1
				class="nav-font text-[1.55rem] font-extrabold tracking-[-0.06em] text-black sm:text-[1.8rem]"
			>
				All Publications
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
					placeholder="Search title, journal, or year"
					class="h-12 w-full rounded-2xl border border-black/10 bg-white pr-4 pl-11 text-[15px] text-black transition outline-none placeholder:text-black/35 focus:border-black/20"
				/>
			</div>

			<details bind:this={yearDetailsEl} class="publication-sort-details">
				<summary class="publication-sort-summary">
					<span>{selectedYearLabel}</span>
					<ChevronDown size={16} strokeWidth={2.2} class="publication-sort-icon" />
				</summary>

				<div class="publication-sort-panel" role="listbox" aria-label="Filter by year">
					<button
						type="button"
						class={`publication-sort-item ${yearFilter === 'all' ? 'publication-sort-item-active' : ''}`}
						on:click={() => selectYear('all')}
					>
						All years
					</button>
					{#each yearOptions as option}
						<button
							type="button"
							class={`publication-sort-item ${yearFilter === option ? 'publication-sort-item-active' : ''}`}
							on:click={() => selectYear(option)}
						>
							{option}
						</button>
					{/each}
				</div>
			</details>
		</div>
	</section>

	<section class="pb-10 sm:pb-12">
		{#if !hasPublications}
			<div class="publication-empty-state">
				<h2 class="publication-empty-title">Publications are coming soon.</h2>
				<p class="publication-empty-copy">
					I am currently turning ongoing work into publish-ready manuscripts.
				</p>
				<p class="publication-empty-copy publication-empty-copy-muted">
					Translation: too many edits, too many references, and one classic
					"final-final-v3.docx".
				</p>
				<div class="publication-empty-links">
					<a href="/projects" class="publication-empty-link">View Projects</a>
					<a href="/blog" class="publication-empty-link">Read Blog</a>
				</div>
			</div>
		{:else if hasNoResults}
			<div class="border-y border-black/10 py-10 text-center">
				<p class="text-[15px] text-black/55">
					No publications match your search. Try a different keyword or reset the year filter.
				</p>
			</div>
		{:else}
			<div class="divide-y divide-black/10 border-y border-black/10">
				{#each sortedItems as item (item.slug)}
					<article class="py-6 sm:py-8 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
						<div class="text-[14px] leading-6 text-black/55 sm:text-[15px]">
							{item.dateLabel}
						</div>

						<div class="mt-3 md:mt-0">
								<h2
									class="text-[1.24rem] leading-tight font-bold tracking-[-0.02em] text-black sm:text-[1.5rem]"
								>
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
								{item.type} · {item.journal}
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

	.publication-sort-details {
		position: relative;
	}

	.publication-sort-summary {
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

	.publication-sort-summary::-webkit-details-marker {
		display: none;
	}

	.publication-sort-summary:hover {
		border-color: rgb(var(--text-rgb) / 0.22);
		background-color: rgb(var(--text-rgb) / 0.015);
	}

	.publication-sort-details[open] .publication-sort-summary {
		border-color: rgb(var(--accent-rgb) / 0.55);
	}

	.publication-sort-icon {
		color: rgb(var(--text-rgb) / 0.62);
		transition:
			color 150ms ease,
			transform 150ms ease;
	}

	.publication-sort-details[open] .publication-sort-icon {
		color: rgb(var(--accent-rgb) / 0.9);
		transform: rotate(180deg);
	}

	.publication-sort-panel {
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

	.publication-sort-item {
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

	.publication-sort-item:hover {
		background-color: rgb(var(--text-rgb) / 0.04);
		color: rgb(var(--text-rgb));
	}

	.publication-sort-item-active {
		background-color: rgb(var(--accent-rgb) / 0.14);
		color: rgb(var(--accent-rgb) / 0.95);
		font-weight: 600;
	}

	.publication-empty-state {
		padding: 2.25rem 1.25rem;
		border-top: 1px solid rgb(var(--text-rgb) / 0.1);
		border-bottom: 1px solid rgb(var(--text-rgb) / 0.1);
		background-color: transparent;
		text-align: center;
	}

	.publication-empty-title {
		margin: 0;
		font-size: 1.25rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		color: rgb(var(--text-rgb));
	}

	.publication-empty-copy {
		margin: 0.65rem auto 0;
		max-width: 37rem;
		font-size: 0.96rem;
		line-height: 1.64;
		color: rgb(var(--text-rgb) / 0.7);
	}

	.publication-empty-copy-muted {
		margin-top: 0.35rem;
		font-size: 0.9rem;
		color: rgb(var(--text-rgb) / 0.58);
	}

	.publication-empty-links {
		margin-top: 1rem;
		display: inline-flex;
		gap: 0.55rem;
		flex-wrap: wrap;
		justify-content: center;
	}

	.publication-empty-link {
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

	.publication-empty-link:hover {
		border-color: rgb(var(--accent-rgb) / 0.44);
		color: rgb(var(--accent-rgb) / 0.96);
		background-color: rgb(var(--accent-rgb) / 0.08);
	}
</style>
