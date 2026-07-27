<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import EmptyState from '$lib/components/listing/EmptyState.svelte';
	import FilterSelect from '$lib/components/listing/FilterSelect.svelte';
	import SearchField from '$lib/components/listing/SearchField.svelte';
	import { projectsPageCopy } from '$lib/content/projects/page';
	import { sortContentItems } from '$lib/utils/content-list';
	import { getSearchParamValue, syncQueryStateFromRoute } from '$lib/utils/route-query';
	import { ArrowUpRight, Github } from '@lucide/svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	type ProjectItem = PageData['projects'][number];
	type FilterValue = 'all' | string;

	const items: readonly ProjectItem[] = data.projects;
	let query = '';
	let syncedRouteQuery = '';
	let categoryFilter: FilterValue = 'all';
	let typeFilter: FilterValue = 'all';

	const getDetailsHref = (project: ProjectItem) => `/projects/${project.slug}`;

	const toUniqueSortedList = (values: readonly string[]) =>
		Array.from(new Set(values.map((value) => value.trim()).filter(Boolean))).sort((a, b) =>
			a.localeCompare(b)
		);

	function selectCategory(nextValue: FilterValue) {
		categoryFilter = nextValue;
	}

	function selectType(nextValue: FilterValue) {
		typeFilter = nextValue;
	}

	$: routeQuery = browser ? getSearchParamValue(page.url) : '';
	$: ({ query, syncedRouteQuery } = syncQueryStateFromRoute(routeQuery, {
		query,
		syncedRouteQuery
	}));

	$: categoryOptions = toUniqueSortedList(items.map((item) => item.category));
	$: typeOptions = toUniqueSortedList(items.map((item) => item.projectType));
	$: selectedCategoryLabel =
		categoryFilter === 'all' ? projectsPageCopy.categoryFilterAllLabel : categoryFilter;
	$: selectedTypeLabel = typeFilter === 'all' ? projectsPageCopy.typeFilterAllLabel : typeFilter;

	$: filteredByQuery = items.filter((item) => {
		const q = query.trim().toLowerCase();
		if (!q) return true;

		return (
			item.title.toLowerCase().includes(q) ||
			item.description.toLowerCase().includes(q) ||
			item.category.toLowerCase().includes(q) ||
			item.tags.join(' ').toLowerCase().includes(q) ||
			item.projectType.toLowerCase().includes(q) ||
			item.dateLabel.toLowerCase().includes(q)
		);
	});

	$: categoryFilterOptions = [
		{
			value: 'all',
			label: projectsPageCopy.categoryFilterAllLabel,
			count: filteredByQuery.filter(
				(item) => typeFilter === 'all' || item.projectType === typeFilter
			).length
		},
		...categoryOptions.map((category) => ({
			value: category,
			label: category,
			count: filteredByQuery.filter(
				(item) =>
					item.category === category && (typeFilter === 'all' || item.projectType === typeFilter)
			).length
		}))
	];

	$: typeFilterOptions = [
		{
			value: 'all',
			label: projectsPageCopy.typeFilterAllLabel,
			count: filteredByQuery.filter(
				(item) => categoryFilter === 'all' || item.category === categoryFilter
			).length
		},
		...typeOptions.map((projectType) => ({
			value: projectType,
			label: projectType,
			count: filteredByQuery.filter(
				(item) =>
					item.projectType === projectType &&
					(categoryFilter === 'all' || item.category === categoryFilter)
			).length
		}))
	];

	$: filteredItems = filteredByQuery.filter((item) => {
		const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
		const matchesType = typeFilter === 'all' || item.projectType === typeFilter;
		return matchesCategory && matchesType;
	});

	$: sortedItems = sortContentItems([...filteredItems], 'newest');
	$: hasProjects = items.length > 0;
	$: hasNoResults = hasProjects && sortedItems.length === 0;
</script>

<svelte:head>
	<title>{projectsPageCopy.seoTitle}</title>
	<meta name="description" content={projectsPageCopy.seoDescription} />
</svelte:head>

<div class="project-page mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9">
		<div>
			<h1 class="type-page-title text-center text-black">
				{projectsPageCopy.title}
			</h1>

			<p class="project-muted mx-auto mt-3 max-w-2xl text-center text-[15px] leading-7">
				{projectsPageCopy.subtitle}
			</p>

			{#if hasProjects}
				<div
					class="mt-5 grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,55fr)_minmax(0,22.5fr)_minmax(0,22.5fr)]"
				>
					<SearchField
						bind:value={query}
						placeholder={projectsPageCopy.searchPlaceholder}
						transparent={true}
					/>
					<FilterSelect
						selectedLabel={selectedCategoryLabel}
						selectedValue={categoryFilter}
						selectedCount={filteredItems.length}
						options={categoryFilterOptions}
						ariaLabel={projectsPageCopy.categoryFilterAriaLabel}
						maxVisibleOptions={6}
						transparent={true}
						on:select={(event) => selectCategory(event.detail as FilterValue)}
					/>
					<FilterSelect
						selectedLabel={selectedTypeLabel}
						selectedValue={typeFilter}
						selectedCount={filteredItems.length}
						options={typeFilterOptions}
						ariaLabel={projectsPageCopy.typeFilterAriaLabel}
						maxVisibleOptions={6}
						transparent={true}
						on:select={(event) => selectType(event.detail as FilterValue)}
					/>
				</div>
			{/if}
		</div>
	</section>

	<section class="pb-10 sm:pb-12">
		{#if !hasProjects}
			<EmptyState
				title={projectsPageCopy.emptyState.title}
				description={projectsPageCopy.emptyState.description}
				mutedDescription={projectsPageCopy.emptyState.mutedDescription}
				links={projectsPageCopy.emptyState.links}
			/>
		{:else if hasNoResults}
			<div class="py-10 text-center">
				<p class="project-muted text-[15px]">{projectsPageCopy.noResultsMessage}</p>
			</div>
		{:else}
			<div class="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
				{#each sortedItems as item}
					{@const detailsHref = getDetailsHref(item)}

					<article class="project-card overflow-hidden rounded-[1.35rem] border bg-white">
						<div class="project-image-wrap">
							<a href={detailsHref} class="project-image-link">
								<img
									src={item.imageUrl ?? '/documents/profile.jpg'}
									alt={`${item.title} preview`}
									class="project-image w-full object-cover"
									loading="lazy"
								/>
							</a>

							{#if item.category}
								<span class="project-card-category-badge">
									{item.category}
								</span>
							{/if}
						</div>

						<div class="project-card-divider"></div>

						<div class="flex flex-1 flex-col p-3.5 pt-3 sm:p-4 sm:pt-3.5">
							<div class="project-card-meta">
								<p class="project-muted type-data text-[12px] font-medium">{item.dateLabel}</p>
							</div>

							<h2 class="type-item-title-md mt-2 text-black">
								<a href={detailsHref} class="project-title-link">{item.title}</a>
							</h2>

							<p class="project-description project-muted type-body-compact mt-2">
								{item.description}
							</p>

							<div class="project-action-row mt-auto pt-3">
								<a href={detailsHref} class="project-action-btn project-action-btn-primary">
									{projectsPageCopy.detailButtonLabel}
									<ArrowUpRight size={15} strokeWidth={2} />
								</a>

								{#if item.githubUrl}
									<a
										href={item.githubUrl}
										target="_blank"
										rel="noopener noreferrer"
										class="project-action-btn project-action-btn-icon"
										aria-label={`View ${item.title} on GitHub`}
										title={`View ${item.title} on GitHub`}
									>
										<Github size={17} strokeWidth={2} />
									</a>
								{/if}
							</div>
						</div>
					</article>
				{/each}
			</div>
		{/if}
	</section>
</div>

<style>
	.project-page {
		--project-muted-color: #626873;
		--project-border-color: rgb(var(--text-rgb) / 0.24);
		--project-border-hover-color: #3e86ff;
		--project-border-focus-color: #3e86ff;
		--project-focus-ring-color: rgb(62 134 255 / 0.14);
		--listing-muted-color: var(--project-muted-color);
		--listing-border-color: var(--project-border-color);
		--listing-border-hover-color: var(--project-border-hover-color);
		--listing-border-focus-color: var(--project-border-focus-color);
		--listing-focus-ring-color: var(--project-focus-ring-color);
	}

	:global(:root.dark) .project-page {
		--project-muted-color: #aeb4bf;
		--project-border-color: rgb(var(--text-rgb) / 0.28);
		--project-border-hover-color: #3e86ff;
		--project-border-focus-color: #72a7ff;
		--project-focus-ring-color: rgb(114 167 255 / 0.18);
	}

	.project-muted {
		color: var(--project-muted-color);
	}

	.project-card {
		display: flex;
		flex-direction: column;
		border-color: var(--project-border-color);
		box-shadow:
			0 5px 22px -4px rgb(18 24 35 / 0.1),
			0 2px 7px -2px rgb(18 24 35 / 0.08);
	}

	:root.dark .project-card {
		box-shadow:
			0 4px 20px -2px rgb(0 0 0 / 0.25),
			0 2px 6px -1px rgb(0 0 0 / 0.15);
	}

	.project-image-wrap {
		position: relative;
	}

	.project-image-link {
		display: block;
		overflow: hidden;
		width: 100%;
	}

	.project-image {
		aspect-ratio: 16 / 8.3;
		transition: transform 350ms cubic-bezier(0.16, 1, 0.3, 1);
	}

	.project-image-link:hover .project-image {
		transform: scale(1.035);
	}

	.project-card-divider {
		height: 1px;
		background-color: var(--project-border-color);
	}

	.project-title-link {
		color: inherit;
		text-decoration: none;
		transition: color 140ms ease;
	}

	.project-title-link:hover {
		color: rgb(var(--accent-rgb) / 0.95);
	}

	.project-description {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		line-clamp: 2;
		-webkit-line-clamp: 2;
		overflow: hidden;
	}

	.project-card-category-badge {
		position: absolute;
		top: 0.75rem;
		right: 0.75rem;
		z-index: 1;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		max-width: calc(100% - 1.5rem);
		border: 1px solid #3e86ff;
		border-radius: 0.55rem;
		background-color: #3e86ff;
		box-shadow: 0 5px 14px rgb(22 67 143 / 0.2);
		color: #fff;
		padding: 0.32rem 0.48rem;
		font-size: 0.6rem;
		font-weight: 700;
		line-height: 1;
		pointer-events: none;
	}

	:root.dark .project-card-category-badge {
		border-color: #72a7ff;
		background-color: #3e86ff;
		color: #fff;
		box-shadow: 0 0 0 1px rgb(114 167 255 / 0.12);
	}

	.project-card-meta {
		display: flex;
		align-items: center;
	}

	.project-action-row {
		display: flex;
		gap: 0.5rem;
	}

	.project-action-btn {
		display: inline-flex;
		min-height: 2.5rem;
		align-items: center;
		justify-content: center;
		gap: 0.48rem;
		padding: 0.58rem 0.84rem;
		border: 1px solid var(--project-border-color);
		border-radius: 0.7rem;
		background-color: var(--surface);
		color: var(--project-muted-color);
		font-size: 0.83rem;
		font-weight: 600;
		line-height: 1;
		text-decoration: none;
		transition:
			color 140ms ease,
			border-color 140ms ease,
			background-color 140ms ease;
	}

	.project-action-btn:hover {
		color: rgb(var(--accent-rgb) / 0.95);
		border-color: var(--project-border-color);
		background-color: rgb(var(--accent-rgb) / 0.08);
	}

	.project-action-btn-primary {
		flex: 1 1 auto;
		border-color: var(--project-border-color);
		background-color: rgb(62 134 255 / 0.14);
		color: #3e86ff;
	}

	.project-action-btn-primary:hover {
		border-color: var(--project-border-color);
		background-color: rgb(62 134 255 / 0.24);
		color: #2f73e6;
	}

	.project-action-btn-icon {
		flex: 0 0 2.5rem;
		width: 2.5rem;
		padding: 0;
	}
</style>
