<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import EmptyState from '$lib/components/listing/EmptyState.svelte';
	import FilterSelect from '$lib/components/listing/FilterSelect.svelte';
	import SearchField from '$lib/components/listing/SearchField.svelte';
	import { projectsPageCopy } from '$lib/content/projects/page';
	import { getItemTags, sortContentItems } from '$lib/utils/content-list';
	import { getSearchParamValue, syncQueryStateFromRoute } from '$lib/utils/route-query';
	import { ArrowUpRight, Github } from '@lucide/svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	type ProjectItem = PageData['projects'][number];
	type FilterValue = 'all' | string;

	const githubProfileUrl = 'https://github.com/mkaspulanwar';
	const MAX_VISIBLE_TAGS = 2;

	let query = '';
	let syncedRouteQuery = '';
	let tagFilter: FilterValue = 'all';
	let typeFilter: FilterValue = 'all';

	const items: readonly ProjectItem[] = data.projects;

	const getVisibleTags = (item: ProjectItem) => item.tags.slice(0, MAX_VISIBLE_TAGS);
	const getHiddenTagCount = (item: ProjectItem) => Math.max(0, item.tags.length - MAX_VISIBLE_TAGS);

	const buildOptions = (entries: readonly string[], allLabel: string) => [
		{ value: 'all', label: allLabel },
		...entries.map((entry) => ({ value: entry, label: entry }))
	];

	const toUniqueSortedList = (values: readonly string[]) =>
		Array.from(new Set(values.map((value) => value.trim()).filter(Boolean))).sort((a, b) =>
			a.localeCompare(b)
		);

	const getDetailsHref = (project: ProjectItem) => `/projects/${project.slug}`;

	function selectTag(nextValue: FilterValue) {
		tagFilter = nextValue;
	}

	function selectType(nextValue: FilterValue) {
		typeFilter = nextValue;
	}

	$: routeQuery = browser ? getSearchParamValue(page.url) : '';
	$: ({ query, syncedRouteQuery } = syncQueryStateFromRoute(routeQuery, {
		query,
		syncedRouteQuery
	}));

	$: tagOptions = toUniqueSortedList(items.flatMap((item) => item.tags));
	$: typeOptions = toUniqueSortedList(items.map((item) => item.projectType));
	$: tagFilterOptions = buildOptions(tagOptions, projectsPageCopy.tagFilterAllLabel);
	$: typeFilterOptions = buildOptions(typeOptions, projectsPageCopy.typeFilterAllLabel);
	$: selectedTagLabel = tagFilter === 'all' ? projectsPageCopy.tagFilterAllLabel : tagFilter;
	$: selectedTypeLabel = typeFilter === 'all' ? projectsPageCopy.typeFilterAllLabel : typeFilter;

	$: filteredByQuery = items.filter((item) => {
		const q = query.trim().toLowerCase();
		if (!q) return true;

		const tags = getItemTags(item).join(' ').toLowerCase();
		const techStack = item.techStack.join(' ').toLowerCase();
		const team = item.team.join(' ').toLowerCase();

		return (
			item.title.toLowerCase().includes(q) ||
			item.overview.toLowerCase().includes(q) ||
			item.dateLabel.toLowerCase().includes(q) ||
			item.projectType.toLowerCase().includes(q) ||
			item.goal.toLowerCase().includes(q) ||
			item.solution.toLowerCase().includes(q) ||
			tags.includes(q) ||
			team.includes(q) ||
			techStack.includes(q)
		);
	});

	$: filteredItems = filteredByQuery.filter((item) => {
		const isTagMatch = tagFilter === 'all' || item.tags.includes(tagFilter);
		const isTypeMatch = typeFilter === 'all' || item.projectType === typeFilter;
		return isTagMatch && isTypeMatch;
	});

	$: sortedItems = sortContentItems(filteredItems, 'newest');
	$: hasProjects = items.length > 0;
	$: hasNoResults = hasProjects && sortedItems.length === 0;
</script>

<svelte:head>
	<title>{projectsPageCopy.seoTitle}</title>
	<meta name="description" content={projectsPageCopy.seoDescription} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<h1 class="type-page-title text-black">
				{projectsPageCopy.title}
			</h1>

			<a
				href={githubProfileUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="project-header-github inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white"
			>
				{projectsPageCopy.githubButtonLabel}
				<Github size={18} strokeWidth={2} />
			</a>
		</div>

		<div class="mt-5 grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_200px_200px]">
			<SearchField bind:value={query} placeholder={projectsPageCopy.searchPlaceholder} />
			<FilterSelect
				selectedLabel={selectedTagLabel}
				selectedValue={tagFilter}
				options={tagFilterOptions}
				ariaLabel={projectsPageCopy.tagFilterAriaLabel}
				maxVisibleOptions={6}
				on:select={(event) => selectTag(event.detail as FilterValue)}
			/>
			<FilterSelect
				selectedLabel={selectedTypeLabel}
				selectedValue={typeFilter}
				options={typeFilterOptions}
				ariaLabel={projectsPageCopy.typeFilterAriaLabel}
				maxVisibleOptions={6}
				on:select={(event) => selectType(event.detail as FilterValue)}
			/>
		</div>
	</section>

	<section class="pb-10 sm:pb-12" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
		{#if !hasProjects}
			<EmptyState
				title={projectsPageCopy.emptyState.title}
				description={projectsPageCopy.emptyState.description}
				mutedDescription={projectsPageCopy.emptyState.mutedDescription}
				links={projectsPageCopy.emptyState.links}
			/>
		{:else if hasNoResults}
			<div class="py-10 text-center">
				<p class="text-[15px] text-black/55">
					{projectsPageCopy.noResultsMessage}
				</p>
			</div>
		{:else}
			<div class="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
				{#each sortedItems as item, index}
					{@const detailsHref = getDetailsHref(item)}

					<article
						class="project-card rounded-[1.35rem] border border-black/10 bg-white p-3.5 sm:p-4"
						data-aos="fade-up"
						data-aos-anchor-placement="top-bottom"
						data-aos-delay={String((index % 6) * 45)}
					>
						<div class="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.02]">
							<img
								src={item.imageUrl ?? '/documents/profile.jpg'}
								alt={`${item.title} preview`}
								class="project-image w-full object-cover"
								loading="lazy"
							/>
						</div>

						<p class="mt-2.5 text-[12px] font-medium text-black/46">{item.dateLabel}</p>

						<h2 class="type-item-title-md mt-2 text-black">
							<a href={detailsHref} class="project-title-link">{item.title}</a>
						</h2>

						<p class="project-description type-body-compact mt-2 text-black/56">
							{item.overview}
						</p>

						<div class="mt-3 grid grid-cols-2 gap-2">
							<a
								href={detailsHref}
								class={`project-action-btn project-action-btn-primary ${item.githubUrl ? '' : 'col-span-2'}`}
							>
								{projectsPageCopy.detailButtonLabel}
								<ArrowUpRight size={15} strokeWidth={2} />
							</a>

							{#if item.githubUrl}
								<a
									href={item.githubUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="project-action-btn"
								>
									View {projectsPageCopy.githubButtonLabel}
									<Github size={15} strokeWidth={2} />
								</a>
							{/if}
						</div>

						<div class="mt-2.5 flex flex-wrap gap-2">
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
					</article>
				{/each}
			</div>
		{/if}
	</section>
</div>

<style>
	.project-image {
		aspect-ratio: 16 / 8.3;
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

	.project-header-github {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.52rem;
		padding: 0.7rem 1.05rem;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		border-radius: 0.82rem;
		background-color: var(--surface);
		color: rgb(var(--text-rgb) / 0.74);
		font-size: 0.9rem;
		font-weight: 600;
		line-height: 1;
		text-decoration: none;
		transition:
			color 140ms ease,
			border-color 140ms ease,
			background-color 140ms ease;
	}

	.project-action-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.48rem;
		padding: 0.58rem 0.84rem;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		border-radius: 0.7rem;
		background-color: var(--surface);
		color: rgb(var(--text-rgb) / 0.74);
		font-size: 0.83rem;
		font-weight: 600;
		line-height: 1;
		text-decoration: none;
		transition:
			color 140ms ease,
			border-color 140ms ease,
			background-color 140ms ease;
	}

	.project-header-github:hover,
	.project-action-btn:hover {
		color: rgb(var(--accent-rgb) / 0.95);
		border-color: rgb(var(--accent-rgb) / 0.32);
		background-color: rgb(var(--accent-rgb) / 0.08);
	}

	.project-action-btn-primary {
		border-color: rgb(var(--accent-rgb) / 0.3);
		background-color: rgb(var(--accent-rgb) / 0.1);
		color: rgb(var(--accent-rgb) / 0.95);
	}
</style>
