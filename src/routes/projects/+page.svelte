<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import { getItemTags, sortContentItems, type SortBy } from '$lib/utils/content-list';
	import { Search, ChevronDown, ArrowUpRight, Github, X } from '@lucide/svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	type ProjectItem = PageData['projects'][number];
	type SortOption = { value: SortBy; label: string };
	type TagFilter = 'all' | string;

	const githubProfileUrl = 'https://github.com/mkaspulanwar';

	let query = '';
	let syncedRouteQuery = '';
	let sortBy: SortBy = 'newest';
	let tagFilter: TagFilter = 'all';
	let sortDetailsEl: HTMLDetailsElement | null = null;
	let tagDetailsEl: HTMLDetailsElement | null = null;
	let activeProject: ProjectItem | null = null;

	const items: readonly ProjectItem[] = data.projects;

	const sortOptions: SortOption[] = [
		{ value: 'newest', label: 'Newest first' },
		{ value: 'oldest', label: 'Oldest first' },
		{ value: 'title', label: 'Title A-Z' }
	];
	const MAX_VISIBLE_TAGS = 3;

	const buildTagOptions = (entries: readonly ProjectItem[]) => {
		const uniqueTags = entries.flatMap((item) => getItemTags(item));
		return Array.from(new Set(uniqueTags)).sort((a, b) => a.localeCompare(b));
	};

	const getVisibleTags = (item: ProjectItem) => item.tags.slice(0, MAX_VISIBLE_TAGS);
	const getHiddenTagCount = (item: ProjectItem) => Math.max(0, item.tags.length - MAX_VISIBLE_TAGS);

	function selectSort(nextSort: SortBy) {
		sortBy = nextSort;
		if (sortDetailsEl) {
			sortDetailsEl.open = false;
		}
	}

	function selectTag(nextTag: TagFilter) {
		tagFilter = nextTag;
		if (tagDetailsEl) {
			tagDetailsEl.open = false;
		}
	}

	function openDetails(project: ProjectItem) {
		activeProject = project;
	}

	function closeDetails() {
		activeProject = null;
	}

	function handleWindowKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && activeProject) {
			closeDetails();
		}
	}

	$: routeQuery = browser ? (page.url.searchParams.get('q')?.trim() ?? '') : '';
	$: if (routeQuery !== syncedRouteQuery) {
		query = routeQuery;
		syncedRouteQuery = routeQuery;
	}

	$: tagOptions = buildTagOptions(items);
	$: selectedSortLabel =
		sortOptions.find((option) => option.value === sortBy)?.label ?? sortOptions[0].label;
	$: selectedTagLabel = tagFilter === 'all' ? 'All tags' : tagFilter;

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
			item.goal.toLowerCase().includes(q) ||
			item.solution.toLowerCase().includes(q) ||
			tags.includes(q) ||
			team.includes(q) ||
			techStack.includes(q)
		);
	});

	$: filteredItems = filteredByQuery.filter((item) => {
		if (tagFilter === 'all') return true;
		return getItemTags(item).includes(tagFilter);
	});

	$: sortedItems = sortContentItems(filteredItems, sortBy);
	$: hasProjects = items.length > 0;
	$: hasNoResults = hasProjects && sortedItems.length === 0;
</script>

<svelte:window on:keydown={handleWindowKeydown} />

<svelte:head>
	<title>Projects - M. Kaspul Anwar</title>
	<meta
		name="description"
		content="Selected projects by M. Kaspul Anwar across AI, data, and modern web development."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<h1 class="nav-font text-[1.55rem] font-extrabold tracking-[-0.06em] text-black sm:text-[1.8rem]">
				All Projects
			</h1>

			<a
				href={githubProfileUrl}
				target="_blank"
				rel="noreferrer"
				class="project-header-github inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-2.5 text-[14px] font-semibold text-black/72"
			>
				GitHub
				<Github size={15} strokeWidth={2} />
			</a>
		</div>

		<div class="mt-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_180px_180px]">
			<div class="relative">
				<div class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-black/35">
					<Search size={16} strokeWidth={2} />
				</div>

				<input
					bind:value={query}
					type="text"
					placeholder="Search projects, tags, or dates"
					class="h-12 w-full rounded-2xl border border-black/10 bg-white pr-4 pl-11 text-[15px] text-black transition outline-none placeholder:text-black/35 focus:border-black/20"
				/>
			</div>

			<details bind:this={tagDetailsEl} class="project-filter-details">
				<summary class="project-filter-summary">
					<span>{selectedTagLabel}</span>
					<ChevronDown size={16} strokeWidth={2.2} class="project-filter-icon" />
				</summary>

				<div class="project-filter-panel" role="listbox" aria-label="Filter by tag">
					<button
						type="button"
						class={`project-filter-item ${tagFilter === 'all' ? 'project-filter-item-active' : ''}`}
						on:click={() => selectTag('all')}
					>
						All tags
					</button>
					{#each tagOptions as option}
						<button
							type="button"
							class={`project-filter-item ${tagFilter === option ? 'project-filter-item-active' : ''}`}
							on:click={() => selectTag(option)}
						>
							{option}
						</button>
					{/each}
				</div>
			</details>

			<details bind:this={sortDetailsEl} class="project-filter-details">
				<summary class="project-filter-summary">
					<span>{selectedSortLabel}</span>
					<ChevronDown size={16} strokeWidth={2.2} class="project-filter-icon" />
				</summary>

				<div class="project-filter-panel" role="listbox" aria-label="Sort projects">
					{#each sortOptions as option}
						<button
							type="button"
							class={`project-filter-item ${sortBy === option.value ? 'project-filter-item-active' : ''}`}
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
		{#if !hasProjects}
			<div class="project-empty-state">
				<h2 class="project-empty-title">No projects published yet.</h2>
				<p class="project-empty-copy">
					This section is still empty while I prepare selected projects for public release.
				</p>
				<p class="project-empty-copy project-empty-copy-muted">
					Shipping soon, after the "just one more polish" phase is finally over.
				</p>
				<div class="project-empty-links">
					<a href="/blog" class="project-empty-link">Read Blog</a>
					<a href="/resume" class="project-empty-link">Open Resume</a>
				</div>
			</div>
		{:else if hasNoResults}
			<div class="border-y border-black/10 py-10 text-center">
				<p class="text-[15px] text-black/55">
					No projects match your search. Try another keyword or reset the tag filter.
				</p>
			</div>
		{:else}
			<div class="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
				{#each sortedItems as item}
					{@const projectHref = item.projectUrl ?? '/projects'}
					{@const projectExternal = projectHref.startsWith('http://') || projectHref.startsWith('https://')}

					<article class="project-card rounded-[1.35rem] border border-black/10 bg-white p-3.5 sm:p-4">
						<div class="overflow-hidden rounded-2xl border border-black/10 bg-black/[0.02]">
							<img
								src={item.imageUrl ?? '/profile.jpg'}
								alt={`${item.title} preview`}
								class="project-image w-full object-cover"
								loading="lazy"
							/>
						</div>

						<p class="mt-2.5 text-[12px] font-medium text-black/46">{item.dateLabel}</p>

						<h2 class="mt-1.5 text-[1.14rem] leading-tight font-bold tracking-[-0.03em] text-black sm:text-[1.25rem]">
							{item.title}
						</h2>

						<p class="project-description mt-2 text-[13px] leading-6 text-black/56 sm:text-[14px]">
							{item.overview}
						</p>

						<div class="mt-3 space-y-2">
							<button type="button" class="project-action-btn project-action-btn-primary w-full" on:click={() => openDetails(item)}>
								View Details
							</button>

							<div class="grid grid-cols-2 gap-2">
								<a
									href={projectHref}
									target={projectExternal ? '_blank' : undefined}
									rel={projectExternal ? 'noreferrer' : undefined}
									class={`project-action-btn project-action-btn-secondary ${item.githubUrl ? '' : 'col-span-2'}`}
								>
									View Project
									<ArrowUpRight size={14} strokeWidth={2} />
								</a>

								{#if item.githubUrl}
									<a
										href={item.githubUrl}
										target="_blank"
										rel="noreferrer"
										class="project-action-btn project-action-btn-secondary"
									>
										View GitHub
										<Github size={14} strokeWidth={2} />
									</a>
								{/if}
							</div>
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

{#if activeProject}
	<div class="project-modal-overlay" role="presentation">
		<button
			type="button"
			class="project-modal-backdrop"
			on:click={closeDetails}
			aria-label="Close project detail"
		></button>
		<div
			class="project-modal"
			role="dialog"
			tabindex="-1"
			aria-modal="true"
			aria-labelledby="project-detail-title"
		>
			<div class="project-modal-header flex items-start justify-between gap-3">
				<div>
					<h2 id="project-detail-title" class="text-[1.25rem] font-bold tracking-[-0.03em] text-black sm:text-[1.45rem]">
						{activeProject.title}
					</h2>
					<p class="mt-1 text-[13px] text-black/46">{activeProject.dateLabel}</p>
				</div>

				<button
					type="button"
					on:click={closeDetails}
					class="project-modal-close"
					aria-label="Close project detail"
				>
					<X size={16} strokeWidth={2} />
				</button>
			</div>

			<div class="project-modal-content mt-4 space-y-5">
				<section>
					<h3 class="project-modal-section-title">Overview</h3>
					<p class="project-modal-copy mt-2">{activeProject.overview}</p>
				</section>

				{#if activeProject.team.length > 0}
					<section>
						<h3 class="project-modal-section-title">Team</h3>
						<div class="mt-2 flex flex-wrap gap-2">
							{#each activeProject.team as member}
								<span class="project-modal-team-chip">{member}</span>
							{/each}
						</div>
					</section>
				{/if}

				<section>
					<h3 class="project-modal-section-title">Problem to Solve</h3>
					<p class="project-modal-copy mt-2">{activeProject.goal}</p>
				</section>

				<section>
					<h3 class="project-modal-section-title">Solution Approach</h3>
					<p class="project-modal-copy mt-2">{activeProject.solution}</p>
				</section>

				<section>
					<h3 class="project-modal-section-title">Tech Stack</h3>
					<div class="mt-2 flex flex-wrap gap-2">
						{#each activeProject.techStack as stack}
							<span class="inline-flex rounded-md border border-black/10 px-2 py-1 text-[11px] font-semibold tracking-[0.08em] text-black/56 uppercase">
								{stack}
							</span>
						{/each}
					</div>
				</section>

				{#if activeProject.impact}
					<section>
						<h3 class="project-modal-section-title">Impact</h3>
						<p class="project-modal-copy mt-2">{activeProject.impact}</p>
					</section>
				{/if}
			</div>
		</div>
	</div>
{/if}

<style>
	.project-card {
		transition:
			border-color 140ms ease,
			background-color 140ms ease;
	}

	.project-image {
		aspect-ratio: 16 / 8.3;
	}

	.project-description {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		line-clamp: 2;
		-webkit-line-clamp: 2;
		overflow: hidden;
	}

	.project-header-github,
	.project-action-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		padding: 0.52rem 0.74rem;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		border-radius: 0.68rem;
		background-color: var(--surface);
		color: rgb(var(--text-rgb) / 0.74);
		font-size: 0.8rem;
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

	.project-filter-details {
		position: relative;
	}

	.project-filter-summary {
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

	.project-filter-summary::-webkit-details-marker {
		display: none;
	}

	.project-filter-summary:hover {
		border-color: rgb(var(--text-rgb) / 0.22);
		background-color: rgb(var(--text-rgb) / 0.015);
	}

	.project-filter-details[open] .project-filter-summary {
		border-color: rgb(var(--accent-rgb) / 0.55);
	}

	.project-filter-icon {
		color: rgb(var(--text-rgb) / 0.62);
		transition:
			color 150ms ease,
			transform 150ms ease;
	}

	.project-filter-details[open] .project-filter-icon {
		color: rgb(var(--accent-rgb) / 0.9);
		transform: rotate(180deg);
	}

	.project-filter-panel {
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

	.project-filter-item {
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

	.project-filter-item:hover {
		background-color: rgb(var(--text-rgb) / 0.04);
		color: rgb(var(--text-rgb));
	}

	.project-filter-item-active {
		background-color: rgb(var(--accent-rgb) / 0.14);
		color: rgb(var(--accent-rgb) / 0.95);
		font-weight: 600;
	}

	.project-empty-state {
		padding: 2.25rem 1.25rem;
		border-top: 1px solid rgb(var(--text-rgb) / 0.1);
		border-bottom: 1px solid rgb(var(--text-rgb) / 0.1);
		background-color: transparent;
		text-align: center;
	}

	.project-empty-title {
		margin: 0;
		font-size: 1.25rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		color: rgb(var(--text-rgb));
	}

	.project-empty-copy {
		margin: 0.65rem auto 0;
		max-width: 37rem;
		font-size: 0.96rem;
		line-height: 1.64;
		color: rgb(var(--text-rgb) / 0.7);
	}

	.project-empty-copy-muted {
		margin-top: 0.35rem;
		font-size: 0.9rem;
		color: rgb(var(--text-rgb) / 0.58);
	}

	.project-empty-links {
		margin-top: 1rem;
		display: inline-flex;
		gap: 0.55rem;
		flex-wrap: wrap;
		justify-content: center;
	}

	.project-empty-link {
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

	.project-empty-link:hover {
		border-color: rgb(var(--accent-rgb) / 0.44);
		color: rgb(var(--accent-rgb) / 0.96);
		background-color: rgb(var(--accent-rgb) / 0.08);
	}

	.project-modal-overlay {
		position: fixed;
		inset: 0;
		z-index: 70;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1rem;
	}

	.project-modal-backdrop {
		position: absolute;
		inset: 0;
		border: 0;
		background-color: rgb(0 0 0 / 0.42);
		backdrop-filter: blur(2px);
	}

	.project-modal {
		position: relative;
		width: min(100%, 720px);
		max-height: min(88vh, 760px);
		display: flex;
		flex-direction: column;
		overflow: hidden;
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		border-radius: 1.2rem;
		background-color: var(--surface);
		padding: 1.2rem;
	}

	.project-modal-header {
		flex: 0 0 auto;
	}

	.project-modal-close {
		flex: 0 0 auto;
		width: 2.25rem;
		height: 2.25rem;
		min-width: 2.25rem;
		min-height: 2.25rem;
		aspect-ratio: 1 / 1;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 999px;
		background-color: transparent;
		color: rgb(var(--text-rgb) / 0.6);
		line-height: 1;
		transition:
			border-color 160ms ease,
			color 160ms ease;
	}

	.project-modal-close:hover {
		border-color: rgb(var(--text-rgb) / 0.2);
		color: rgb(var(--text-rgb));
	}

	.project-modal-content {
		flex: 1 1 auto;
		min-height: 0;
		overflow-y: auto;
		padding-right: 0.2rem;
	}

	.project-modal-section-title {
		display: inline-flex;
		align-items: center;
		padding: 0.24rem 0.56rem;
		border: 1px solid rgb(var(--accent-rgb) / 0.34);
		border-radius: 999px;
		background-color: rgb(var(--accent-rgb) / 0.1);
		font-size: 0.72rem;
		font-weight: 800;
		letter-spacing: 0.09em;
		text-transform: uppercase;
		color: rgb(var(--accent-rgb) / 0.95);
	}

	.project-modal-copy {
		font-size: 0.94rem;
		line-height: 1.72;
		color: rgb(var(--text-rgb) / 0.68);
	}

	.project-modal-team-chip {
		display: inline-flex;
		align-items: center;
		padding: 0.33rem 0.62rem;
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		border-radius: 999px;
		background-color: rgb(var(--text-rgb) / 0.02);
		font-size: 0.76rem;
		font-weight: 600;
		color: rgb(var(--text-rgb) / 0.74);
	}

	@media (min-width: 640px) {
		.project-modal {
			padding: 1.4rem;
		}
	}
</style>
