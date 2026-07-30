<script lang="ts">
	import { browser } from '$app/environment';
	import { resolve } from '$app/paths';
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
	const featuredProject = data.featuredProject;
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
	<!-- ── Header ── -->
	<section class="projects-header pt-14 sm:pt-16 md:pt-20 pb-8 sm:pb-10">
		<div class="text-center">
			<h1 class="type-page-title text-black">
				{projectsPageCopy.title}
			</h1>
			<p class="projects-header-description">
				{projectsPageCopy.description}
			</p>
		</div>
	</section>

	<!-- ── Featured Project ── -->
	{#if featuredProject}
		<section class="pb-10 sm:pb-12" aria-label={projectsPageCopy.featuredLabel}>
			<span class="projects-featured-label">{projectsPageCopy.featuredLabel}</span>

			<div class="projects-featured-card">
				{#if featuredProject.imageUrl}
					<div class="projects-featured-image">
						<img
							src={featuredProject.imageUrl}
							alt=""
							loading="eager"
							class="projects-featured-image-img"
						/>
					</div>
				{/if}

				<div class="projects-featured-body">
					<div class="projects-featured-meta">
						<span class="type-meta projects-featured-date">{featuredProject.dateLabel}</span>
						<span class="projects-featured-category">{featuredProject.category}</span>
					</div>

					<h2 class="projects-featured-title">
						<a
							href={resolve(`/projects/${featuredProject.slug}`)}
							class="projects-featured-title-link"
						>
							{featuredProject.title}
						</a>
					</h2>

					<p class="projects-featured-excerpt">
						{featuredProject.description}
					</p>

					{#if featuredProject.techStack.length > 0}
						<div class="projects-featured-tech">
							{#each featuredProject.techStack.slice(0, 4) as tech}
								<span class="projects-featured-tech-chip">{tech}</span>
							{/each}
							{#if featuredProject.techStack.length > 4}
								<span class="projects-featured-tech-chip"
									>+{featuredProject.techStack.length - 4}</span
								>
							{/if}
						</div>
					{/if}

					<div class="projects-featured-actions">
						<a
							href={resolve(`/projects/${featuredProject.slug}`)}
							class="projects-featured-cta"
						>
							{projectsPageCopy.detailButtonLabel}
						</a>

						{#if featuredProject.githubUrl}
							<a
								href={featuredProject.githubUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="projects-featured-cta-secondary"
								aria-label={`View ${featuredProject.title} on GitHub`}
							>
								<Github size={17} strokeWidth={2} />
								{projectsPageCopy.githubButtonLabel}
							</a>
						{/if}
					</div>
				</div>
			</div>
		</section>
	{/if}

	<!-- ── Search + Filters ── -->
	{#if hasProjects}
		<section class="pb-8 sm:pb-10">
			<div
				class="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,55fr)_minmax(0,22.5fr)_minmax(0,22.5fr)]"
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
		</section>
	{/if}

	<!-- ── Project Grid ── -->
	<section class="pb-12 sm:pb-14 md:pb-16">
		{#if !hasProjects}
			<EmptyState
				title={projectsPageCopy.emptyState.title}
				description={projectsPageCopy.emptyState.description}
				mutedDescription={projectsPageCopy.emptyState.mutedDescription}
				links={projectsPageCopy.emptyState.links}
			/>
		{:else if hasNoResults}
			<div class="py-10 text-center">
				<p class="projects-muted text-[15px]">{projectsPageCopy.noResultsMessage}</p>
			</div>
		{:else}
			<div class="projects-grid">
				{#each sortedItems as item}
					{@const detailsHref = getDetailsHref(item)}

					<article class="projects-card">
						<div class="projects-card-image-wrap">
							<a href={detailsHref} class="projects-card-image-link">
								<img
									src={item.imageUrl ?? '/documents/profile.jpg'}
									alt={`${item.title} preview`}
									class="projects-card-image"
									loading="lazy"
								/>
							</a>

							{#if item.category}
								<span class="projects-card-category">{item.category}</span>
							{/if}
						</div>

						<div class="projects-card-body">
							<div class="projects-card-meta">
								<span class="projects-card-date">{item.dateLabel}</span>
								<span class="projects-card-type-badge">{item.projectType}</span>
							</div>

							<h2 class="projects-card-title">
								<a href={detailsHref} class="projects-card-title-link">{item.title}</a>
							</h2>

							<p class="projects-card-description projects-muted">
								{item.description}
							</p>

							<div class="projects-card-actions">
								<a href={detailsHref} class="projects-card-cta">
									{projectsPageCopy.detailButtonLabel}
									<ArrowUpRight size={13} strokeWidth={2.5} />
								</a>

								{#if item.githubUrl}
									<a
										href={item.githubUrl}
										target="_blank"
										rel="noopener noreferrer"
										class="projects-card-gh"
										aria-label={`View ${item.title} on GitHub`}
										title={`View ${item.title} on GitHub`}
									>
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
	.project-page {
		--project-muted-color: #626873;
		--project-border-color: rgb(var(--text-rgb) / 0.08);
		--project-card-bg: var(--surface);
		--listing-muted-color: var(--project-muted-color);
		--listing-border-color: var(--project-border-color);
		--listing-border-hover-color: rgb(var(--accent-rgb) / 0.42);
		--listing-border-focus-color: rgb(var(--accent-rgb) / 0.62);
		--listing-focus-ring-color: rgb(var(--accent-rgb) / 0.16);
	}

	:global(:root.dark) .project-page {
		--project-muted-color: #aeb4bf;
		--project-border-color: rgb(var(--text-rgb) / 0.1);
		--listing-border-hover-color: rgb(var(--accent-rgb) / 0.48);
		--listing-border-focus-color: rgb(var(--accent-rgb) / 0.62);
		--listing-focus-ring-color: rgb(var(--accent-rgb) / 0.18);
	}

	.projects-muted {
		color: var(--project-muted-color);
	}

	/* ── Header ── */

	.projects-header-description {
		margin: 0.75rem auto 0;
		max-width: 36rem;
		font-size: 0.95rem;
		line-height: 1.7;
		color: rgb(var(--text-rgb) / 0.55);
	}

	@media (min-width: 640px) {
		.projects-header-description {
			margin-top: 0.85rem;
			font-size: 1rem;
		}
	}

	/* ── Featured Project ── */

	.projects-featured-label {
		display: inline-block;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: rgb(var(--accent-rgb) / 0.78);
		margin-bottom: 0.65rem;
	}

	.projects-featured-card {
		display: grid;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		border-radius: 1rem;
		background:
			linear-gradient(135deg, rgb(var(--accent-rgb) / 0.045), transparent 55%),
			var(--surface);
		overflow: hidden;
		transition: border-color 160ms ease;
	}

	@media (hover: hover) {
		.projects-featured-card:hover {
			border-color: rgb(var(--accent-rgb) / 0.3);
		}
	}

	.projects-featured-image {
		overflow: hidden;
		border-bottom: 1px solid rgb(var(--text-rgb) / 0.08);
	}

	.projects-featured-image-img {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 8;
		object-fit: cover;
	}

	.projects-featured-body {
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
	}

	.projects-featured-meta {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		margin-bottom: 0.4rem;
		flex-wrap: wrap;
	}

	.projects-featured-date {
		color: rgb(var(--text-rgb) / 0.5);
		font-size: 0.72rem;
	}

	.projects-featured-category {
		display: inline-flex;
		align-items: center;
		padding: 0.22rem 0.6rem;
		border-radius: 0.45rem;
		background-color: rgb(var(--accent-rgb) / 0.1);
		font-family: var(--font-mono);
		font-size: 0.66rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: rgb(var(--accent-rgb) / 0.82);
	}

	.projects-featured-title {
		margin: 0 0 0.5rem;
		font-family: var(--font-heading);
		font-size: 1.35rem;
		font-weight: 800;
		letter-spacing: -0.03em;
		line-height: 1.2;
	}

	.projects-featured-title-link {
		color: rgb(var(--text-rgb));
		text-decoration: none;
		transition: color 160ms ease;
	}

	@media (hover: hover) {
		.projects-featured-title-link:hover {
			color: rgb(var(--accent-rgb) / 0.92);
		}
	}

	.projects-featured-title-link:focus-visible {
		color: rgb(var(--accent-rgb));
		outline: 2px solid rgb(var(--accent-rgb) / 0.38);
		outline-offset: 0.14em;
		border-radius: 0.22rem;
	}

	.projects-featured-excerpt {
		margin: 0 0 0.85rem;
		font-size: 0.9rem;
		line-height: 1.65;
		color: rgb(var(--text-rgb) / 0.55);
		display: -webkit-box;
		-webkit-box-orient: vertical;
		line-clamp: 3;
		-webkit-line-clamp: 3;
		overflow: hidden;
	}

	.projects-featured-tech {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-bottom: 1rem;
	}

	.projects-featured-tech-chip {
		display: inline-flex;
		align-items: center;
		padding: 0.2rem 0.55rem;
		border-radius: 0.4rem;
		background-color: rgb(var(--text-rgb) / 0.06);
		font-family: var(--font-mono);
		font-size: 0.62rem;
		font-weight: 600;
		letter-spacing: 0.03em;
		color: rgb(var(--text-rgb) / 0.55);
	}

	.projects-featured-actions {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		flex-wrap: wrap;
	}

	.projects-featured-cta {
		display: inline-flex;
		align-items: center;
		padding: 0.48rem 0.95rem;
		border-radius: 0.6rem;
		background-color: rgb(var(--accent-rgb) / 0.12);
		color: rgb(var(--accent-rgb) / 0.92);
		font-family: var(--font-heading);
		font-size: 0.82rem;
		font-weight: 700;
		letter-spacing: -0.01em;
		text-decoration: none;
		transition:
			background-color 160ms ease,
			color 160ms ease;
	}

	@media (hover: hover) {
		.projects-featured-cta:hover {
			background-color: rgb(var(--accent-rgb) / 0.2);
			color: rgb(var(--accent-rgb));
		}
	}

	.projects-featured-cta:focus-visible {
		outline: 2px solid rgb(var(--accent-rgb) / 0.38);
		outline-offset: 2px;
	}

	.projects-featured-cta-secondary {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.48rem 0.85rem;
		border-radius: 0.6rem;
		background-color: rgb(var(--text-rgb) / 0.05);
		color: rgb(var(--text-rgb) / 0.6);
		font-family: var(--font-heading);
		font-size: 0.8rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		text-decoration: none;
		transition:
			background-color 160ms ease,
			color 160ms ease;
	}

	@media (hover: hover) {
		.projects-featured-cta-secondary:hover {
			background-color: rgb(var(--text-rgb) / 0.1);
			color: rgb(var(--text-rgb) / 0.78);
		}
	}

	.projects-featured-cta-secondary:focus-visible {
		outline: 2px solid rgb(var(--accent-rgb) / 0.38);
		outline-offset: 2px;
	}

	@media (min-width: 640px) {
		.projects-featured-body {
			padding: 1.75rem;
		}

		.projects-featured-title {
			font-size: 1.6rem;
		}

		.projects-featured-excerpt {
			font-size: 0.94rem;
		}
	}

	@media (min-width: 768px) {
		.projects-featured-card {
			grid-template-columns: minmax(0, 1.15fr) minmax(0, 1.85fr);
		}

		.projects-featured-image {
			border-bottom: 0;
			border-right: 1px solid rgb(var(--text-rgb) / 0.08);
		}

		.projects-featured-image-img {
			aspect-ratio: auto;
			height: 100%;
		}

		.projects-featured-body {
			padding: 2rem;
		}

		.projects-featured-title {
			font-size: 1.75rem;
		}
	}

	@media (min-width: 1024px) {
		.projects-featured-body {
			padding: 2.25rem 2.5rem;
		}

		.projects-featured-title {
			font-size: 1.88rem;
		}
	}

	/* ── Grid ── */

	.projects-grid {
		display: grid;
		gap: 1.25rem;
	}

	@media (min-width: 640px) {
		.projects-grid {
			gap: 1.5rem;
		}
	}

	@media (min-width: 768px) {
		.projects-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (min-width: 1280px) {
		.projects-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}

	/* ── Card ── */

	.projects-card {
		display: flex;
		flex-direction: column;
		border: 1px solid var(--project-border-color);
		border-radius: 0.95rem;
		background:
			linear-gradient(180deg, transparent 0%, rgb(var(--text-rgb) / 0.012) 100%),
			var(--project-card-bg);
		overflow: hidden;
		transition:
			border-color 180ms ease,
			box-shadow 180ms ease,
			transform 180ms ease;
		box-shadow: 0 1px 2px rgb(var(--text-rgb) / 0.04);
	}

	@media (hover: hover) {
		.projects-card:hover {
			border-color: rgb(var(--accent-rgb) / 0.3);
			box-shadow:
				0 8px 30px -8px rgb(var(--text-rgb) / 0.12),
				0 2px 8px -2px rgb(var(--text-rgb) / 0.06);
			transform: translateY(-1px);
		}
	}

	.projects-card-image-wrap {
		position: relative;
		overflow: hidden;
	}

	.projects-card-image-link {
		display: block;
		overflow: hidden;
		width: 100%;
	}

	.projects-card-image {
		aspect-ratio: 16 / 9.5;
		object-fit: cover;
		transition: transform 400ms cubic-bezier(0.16, 1, 0.3, 1);
	}

	@media (hover: hover) {
		.projects-card:hover .projects-card-image {
			transform: scale(1.04);
		}
	}

	.projects-card-category {
		position: absolute;
		top: 0.7rem;
		right: 0.7rem;
		z-index: 1;
		display: inline-flex;
		align-items: center;
		padding: 0.2rem 0.52rem;
		border-radius: 0.35rem;
		background-color: rgb(0 0 0 / 0.55);
		backdrop-filter: blur(8px);
		-webkit-backdrop-filter: blur(8px);
		font-family: var(--font-mono);
		font-size: 0.56rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: #f1f5f9;
		pointer-events: none;
	}

	@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
		.projects-card-category {
			background-color: rgb(15 23 42 / 0.82);
		}
	}

	.projects-card-body {
		display: flex;
		flex: 1;
		flex-direction: column;
		padding: 1rem 1.15rem 1.15rem;
	}

	@media (min-width: 640px) {
		.projects-card-body {
			padding: 1.15rem 1.3rem 1.3rem;
		}
	}

	.projects-card-meta {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 0.3rem;
	}

	.projects-card-date {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 600;
		letter-spacing: 0.03em;
		color: rgb(var(--text-rgb) / 0.45);
	}

	.projects-card-type-badge {
		display: inline-flex;
		align-items: center;
		padding: 0.1rem 0.4rem;
		border-radius: 0.3rem;
		background-color: rgb(62 134 255 / 0.12);
		font-family: var(--font-mono);
		font-size: 0.54rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: #3e86ff;
	}

	:global(:root.dark) .projects-card-type-badge {
		background-color: rgb(114 167 255 / 0.16);
		color: #72a7ff;
	}

	.projects-card-title {
		margin: 0 0 0.35rem;
		font-family: var(--font-heading);
		font-size: 1.05rem;
		font-weight: 800;
		letter-spacing: -0.025em;
		line-height: 1.22;
	}

	@media (min-width: 640px) {
		.projects-card-title {
			font-size: 1.12rem;
		}
	}

	.projects-card-title-link {
		color: rgb(var(--text-rgb));
		text-decoration: none;
		transition: color 160ms ease;
	}

	@media (hover: hover) {
		.projects-card-title-link:hover {
			color: rgb(var(--accent-rgb) / 0.92);
		}
	}

	.projects-card-title-link:focus-visible {
		color: rgb(var(--accent-rgb));
		outline: 2px solid rgb(var(--accent-rgb) / 0.38);
		outline-offset: 0.14em;
		border-radius: 0.22rem;
	}

	.projects-card-description {
		margin: 0;
		font-size: 0.8rem;
		line-height: 1.58;
		display: -webkit-box;
		-webkit-box-orient: vertical;
		line-clamp: 2;
		-webkit-line-clamp: 2;
		overflow: hidden;
	}

	@media (min-width: 640px) {
		.projects-card-description {
			font-size: 0.84rem;
			line-height: 1.6;
		}
	}

	.projects-card-actions {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		margin-top: auto;
		padding-top: 0.9rem;
	}

	.projects-card-cta {
		display: inline-flex;
		flex: 1;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		padding: 0.45rem 0.85rem;
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		border-radius: 0.55rem;
		background-color: rgb(var(--accent-rgb) / 0.1);
		color: rgb(var(--accent-rgb) / 0.88);
		font-family: var(--font-heading);
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: -0.01em;
		text-decoration: none;
		white-space: nowrap;
		transition:
			background-color 160ms ease,
			border-color 160ms ease,
			color 160ms ease;
	}

	@media (hover: hover) {
		.projects-card-cta:hover {
			background-color: rgb(var(--accent-rgb) / 0.18);
			border-color: rgb(var(--accent-rgb) / 0.32);
			color: rgb(var(--accent-rgb));
		}
	}

	.projects-card-cta:focus-visible {
		outline: 2px solid rgb(var(--accent-rgb) / 0.38);
		outline-offset: 2px;
	}

	.projects-card-gh {
		display: inline-flex;
		flex-shrink: 0;
		align-items: center;
		justify-content: center;
		width: 2.2rem;
		height: 2.2rem;
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		border-radius: 0.55rem;
		background-color: rgb(var(--text-rgb) / 0.04);
		color: rgb(var(--text-rgb) / 0.48);
		text-decoration: none;
		transition:
			background-color 160ms ease,
			border-color 160ms ease,
			color 160ms ease;
	}

	@media (hover: hover) {
		.projects-card-gh:hover {
			background-color: rgb(var(--text-rgb) / 0.08);
			border-color: rgb(var(--text-rgb) / 0.24);
			color: rgb(var(--text-rgb) / 0.68);
		}
	}

	.projects-card-gh:focus-visible {
		outline: 2px solid rgb(var(--accent-rgb) / 0.38);
		outline-offset: 2px;
	}
</style>
