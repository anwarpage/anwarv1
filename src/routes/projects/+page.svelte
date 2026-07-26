<script lang="ts">
	import EmptyState from '$lib/components/listing/EmptyState.svelte';
	import { projectsPageCopy } from '$lib/content/projects/page';
	import { sortContentItems } from '$lib/utils/content-list';
	import { ArrowUpRight, Github } from '@lucide/svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	type ProjectItem = PageData['projects'][number];
	type ProjectFilter<T extends string> = 'all' | T;

	const items: readonly ProjectItem[] = data.projects;
	let activeTagFilter: ProjectFilter<string> = 'all';
	let activeTypeFilter: ProjectFilter<string> = 'all';

	const getDetailsHref = (project: ProjectItem) => `/projects/${project.slug}`;

	const getPrimaryTag = (item: ProjectItem) => item.tags[0]?.trim() ?? '';

	const getTagFilterCount = (filter: ProjectFilter<string>, typeFilter: ProjectFilter<string>) =>
		getFilteredItems(filter, typeFilter).length;

	const getTypeFilterCount = (filter: ProjectFilter<string>, tagFilter: ProjectFilter<string>) =>
		getFilteredItems(tagFilter, filter).length;

	const toUniqueSortedList = (values: readonly string[]) =>
		Array.from(new Set(values.map((value) => value.trim()).filter(Boolean))).sort((a, b) =>
			a.localeCompare(b)
		);

	const getFilterLabel = (filter: ProjectFilter<string>) => (filter === 'all' ? 'All' : filter);
	const selectTagFilter = (filter: ProjectFilter<string>) => {
		activeTagFilter = filter;
	};
	const selectTypeFilter = (filter: ProjectFilter<string>) => {
		activeTypeFilter = filter;
	};

	const getFilteredItems = (
		tagFilter: ProjectFilter<string>,
		typeFilter: ProjectFilter<string>
	): readonly ProjectItem[] => {
		return items.filter((item) => {
			const isTagMatch = tagFilter === 'all' || getPrimaryTag(item) === tagFilter;
			const isTypeMatch = typeFilter === 'all' || item.projectType === typeFilter;
			return isTagMatch && isTypeMatch;
		});
	};

	$: tagFilterOptions = ['all', ...toUniqueSortedList(items.map((item) => getPrimaryTag(item)))];
	$: typeFilterOptions = ['all', ...toUniqueSortedList(items.map((item) => item.projectType))];
	$: filteredItems = getFilteredItems(activeTagFilter, activeTypeFilter);
	$: sortedItems = sortContentItems([...filteredItems], 'newest');
	$: hasProjects = items.length > 0;
	$: hasNoResults = hasProjects && sortedItems.length === 0;
</script>

<svelte:head>
	<title>{projectsPageCopy.seoTitle}</title>
	<meta name="description" content={projectsPageCopy.seoDescription} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9">
		<div>
			<h1 class="type-page-title text-center text-black">
				{projectsPageCopy.title}
			</h1>

			<p class="mx-auto mt-3 max-w-2xl text-center text-[15px] leading-7 text-black/56">
				{projectsPageCopy.subtitle}
			</p>

			{#if hasProjects}
				<div class="project-filter-stack mt-5">
					<div class="project-filter-row" aria-label="Filter projects by tag">
						<span class="project-filter-label">Tags</span>
						<div class="project-filter-badges">
							{#each tagFilterOptions as filter}
								<button
									type="button"
									class:project-category-badge-active={activeTagFilter === filter}
									class="project-category-badge"
									aria-pressed={activeTagFilter === filter}
									on:click={() => selectTagFilter(filter)}
								>
									<span>{getFilterLabel(filter)}</span>
									<span class="project-category-count"
										>{getTagFilterCount(filter, activeTypeFilter)}</span
									>
								</button>
							{/each}
						</div>
					</div>

					<div class="project-filter-row" aria-label="Filter projects by type">
						<span class="project-filter-label">Types</span>
						<div class="project-filter-badges">
							{#each typeFilterOptions as filter}
								<button
									type="button"
									class:project-category-badge-active={activeTypeFilter === filter}
									class="project-category-badge"
									aria-pressed={activeTypeFilter === filter}
									on:click={() => selectTypeFilter(filter)}
								>
									<span>{getFilterLabel(filter)}</span>
									<span class="project-category-count"
										>{getTypeFilterCount(filter, activeTagFilter)}</span
									>
								</button>
							{/each}
						</div>
					</div>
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
				<p class="text-[15px] text-black/55">No projects available for this category yet.</p>
			</div>
		{:else}
			<div class="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
				{#each sortedItems as item, index}
					{@const detailsHref = getDetailsHref(item)}
					{@const primaryTag = getPrimaryTag(item)}

					<article
						class="project-card overflow-hidden rounded-[1.35rem] border border-black/10 bg-white"
					>
						<a href={detailsHref} class="project-image-link">
							<img
								src={item.imageUrl ?? '/documents/profile.jpg'}
								alt={`${item.title} preview`}
								class="project-image w-full object-cover"
								loading="lazy"
							/>
						</a>

						<div class="project-card-divider"></div>

						<div class="flex flex-1 flex-col p-3.5 pt-3 sm:p-4 sm:pt-3.5">
							<div class="project-card-meta">
								<p class="type-data text-[12px] font-medium text-black/46">{item.dateLabel}</p>

								<div class="project-card-tags">
									{#if primaryTag}
										<span class="project-card-category-badge">
											{primaryTag}
										</span>
									{/if}
								</div>
							</div>

							<h2 class="type-item-title-md mt-2 text-black">
								<a href={detailsHref} class="project-title-link">{item.title}</a>
							</h2>

							<p class="project-description type-body-compact mt-2 text-black/56">
								{item.overview}
							</p>

							<div class="mt-auto grid grid-cols-2 gap-2 pt-3">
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
						</div>
					</article>
				{/each}
			</div>
		{/if}
	</section>
</div>

<style>
	.project-card {
		display: flex;
		flex-direction: column;
		box-shadow:
			0 4px 20px -2px rgb(0 0 0 / 0.05),
			0 2px 6px -1px rgb(0 0 0 / 0.03);
	}

	:root.dark .project-card {
		box-shadow:
			0 4px 20px -2px rgb(0 0 0 / 0.25),
			0 2px 6px -1px rgb(0 0 0 / 0.15);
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
		background-color: rgb(var(--text-rgb) / 0.1);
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

	.project-filter-stack {
		display: grid;
		gap: 0.7rem;
	}

	.project-filter-row {
		display: grid;
		grid-template-columns: 3.6rem minmax(0, 1fr);
		align-items: start;
		gap: 0.72rem;
	}

	.project-filter-label {
		padding-top: 0.34rem;
		color: rgb(var(--text-rgb) / 0.68);
		font-size: 0.78rem;
		font-weight: 700;
		line-height: 1;
	}

	.project-filter-badges {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.project-category-badge,
	.project-card-category-badge {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		background-color: var(--surface);
		color: rgb(var(--text-rgb) / 0.68);
		font-weight: 700;
		line-height: 1;
	}

	.project-category-badge {
		gap: 0.38rem;
		border-radius: 999px;
		background-color: transparent;
		padding: 0.38rem 0.62rem;
		font-size: 0.66rem;
		cursor: pointer;
		transition:
			border-color 140ms ease,
			background-color 140ms ease;
	}

	.project-category-badge:hover {
		border-color: rgb(var(--accent-rgb) / 0.28);
		background-color: transparent;
		color: rgb(var(--accent-rgb) / 1);
	}

	.project-category-badge-active {
		border-color: rgb(var(--accent-rgb) / 1);
		background-color: rgb(var(--accent-rgb) / 1);
		color: #fff;
	}

	.project-category-badge-active:hover {
		background-color: rgb(var(--accent-rgb) / 1);
		color: #fff;
	}

	.project-category-count {
		display: inline-flex;
		min-width: 1.15rem;
		height: 1.15rem;
		align-items: center;
		justify-content: center;
		border-radius: 999px;
		background-color: rgb(var(--text-rgb) / 0.08);
		color: rgb(var(--text-rgb) / 0.68);
		font-size: 0.62rem;
	}

	.project-category-badge-active .project-category-count {
		background-color: rgb(255 255 255 / 0.2);
		color: #fff;
	}

	:root.dark .project-category-badge {
		border-color: rgb(var(--text-rgb) / 0.14);
		background-color: transparent;
		color: rgb(var(--text-rgb) / 0.72);
	}

	:root.dark .project-card-category-badge {
		border-color: rgb(var(--text-rgb) / 0.14);
		background-color: rgb(var(--surface-rgb) / 0.82);
		color: rgb(var(--text-rgb) / 0.72);
	}

	:root.dark .project-category-badge:hover {
		border-color: rgb(var(--accent-rgb) / 0.42);
		background-color: transparent;
		color: rgb(var(--accent-rgb) / 1);
	}

	:root.dark .project-category-badge-active {
		border-color: rgb(var(--accent-rgb) / 1);
		background-color: rgb(var(--accent-rgb) / 1);
		color: #fff;
	}

	:root.dark .project-category-badge-active:hover {
		background-color: rgb(var(--accent-rgb) / 1);
		color: #fff;
	}

	:root.dark .project-category-count {
		background-color: rgb(var(--text-rgb) / 0.1);
		color: rgb(var(--text-rgb) / 0.72);
	}

	:root.dark .project-category-badge-active .project-category-count {
		background-color: rgb(255 255 255 / 0.2);
		color: #fff;
	}

	.project-card-meta {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: start;
		gap: 0.7rem;
	}

	.project-card-tags {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.35rem;
		min-width: 0;
	}

	.project-card-category-badge {
		border-radius: 0.55rem;
		padding: 0.32rem 0.48rem;
		font-size: 0.6rem;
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

	@media (max-width: 480px) {
		.project-filter-row {
			grid-template-columns: 1fr;
			gap: 0.45rem;
		}

		.project-filter-label {
			padding-top: 0;
		}
	}
</style>
