<script lang="ts">
	import { browser } from '$app/environment';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import BlogPostCard from '$lib/components/blog/BlogPostCard.svelte';
	import EmptyState from '$lib/components/listing/EmptyState.svelte';
	import SearchField from '$lib/components/listing/SearchField.svelte';
	import { blogPageCopy } from '$lib/content/blog/page';
	import type { ContentType } from '$lib/server/blog-content';
	import { sortContentItems } from '$lib/utils/content-list';
	import { getSearchParamValue, syncQueryStateFromRoute } from '$lib/utils/route-query';
	import type { PageData } from './$types';

	export let data: PageData;

	type WritingItem = PageData['posts'][number];

	const MAX_VISIBLE_TAGS = 3;

	let query = '';
	let syncedRouteQuery = '';
	let activeTab: ContentType = 'blog';

	const items: readonly WritingItem[] = data.posts;
	const featuredPost = data.featuredPost;

	$: routeQuery = browser ? getSearchParamValue(page.url) : '';
	$: ({ query, syncedRouteQuery } = syncQueryStateFromRoute(routeQuery, {
		query,
		syncedRouteQuery
	}));

	$: hasPosts = items.length > 0;

	$: tabbedItems = items.filter((item) => item.type === activeTab);

	$: filteredItems = tabbedItems.filter((item) => {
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

	$: sortedItems = sortContentItems(filteredItems, 'newest');
	$: hasNoResults = hasPosts && tabbedItems.length > 0 && sortedItems.length === 0;
	$: isTabEmpty = tabbedItems.length === 0;

	function switchTab(tab: ContentType) {
		activeTab = tab;
	}
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<svelte:head>
	<title>{blogPageCopy.seoTitle}</title>
	<meta name="description" content={blogPageCopy.seoDescription} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<!-- ── Header ── -->
	<section class="blog-header pt-14 sm:pt-16 md:pt-20 pb-8 sm:pb-10">
		<div class="text-center">
			<h1 class="type-page-title text-black">
				{blogPageCopy.title}
			</h1>
			<p class="blog-header-description">
				{blogPageCopy.description}
			</p>
		</div>
	</section>

	<!-- ── Featured Post ── -->
	{#if featuredPost}
		<section class="pb-10 sm:pb-12" aria-label={blogPageCopy.featuredLabel}>
			<span class="blog-featured-label">{blogPageCopy.featuredLabel}</span>

			<div class="blog-featured-card">
				{#if featuredPost.coverImageUrl}
					<div class="blog-featured-image">
						<img
							src={featuredPost.coverImageUrl}
							alt=""
							loading="eager"
							class="blog-featured-image-img"
						/>
					</div>
				{/if}

				<div class="blog-featured-body">
					<div class="blog-featured-meta">
						<span class="type-meta blog-featured-date">{featuredPost.dateLabel}</span>
					</div>

					<h2 class="blog-featured-title">
						<a href={resolve(`/blog/${featuredPost.slug}`)} class="blog-featured-title-link">
							{featuredPost.title}
						</a>
					</h2>

					{#if featuredPost.tags.length > 0}
						<div class="blog-featured-tags">
							{#each featuredPost.tags.slice(0, MAX_VISIBLE_TAGS) as tag}
								<span class="blog-featured-tag">{tag}</span>
							{/each}
							{#if featuredPost.tags.length > MAX_VISIBLE_TAGS}
								<span class="blog-featured-tag blog-featured-tag-overflow">
									+{featuredPost.tags.length - MAX_VISIBLE_TAGS}
								</span>
							{/if}
						</div>
					{/if}

					<p class="blog-featured-excerpt">
						{featuredPost.description}
					</p>

					<a href={resolve(`/blog/${featuredPost.slug}`)} class="blog-featured-cta">
						Read article
					</a>
				</div>
			</div>
		</section>
	{/if}

	<!-- ── Search + Toggle Bar ── -->
	<section class="pb-8 sm:pb-10">
		<div class="blog-toolbar">
			<div class="blog-search">
				<SearchField bind:value={query} placeholder={blogPageCopy.searchPlaceholder} />
			</div>

			<div class="blog-tabs" role="tablist" aria-label="Content type">
				<button
					type="button"
					role="tab"
					class="blog-tab"
					class:blog-tab-active={activeTab === 'blog'}
					aria-selected={activeTab === 'blog'}
					on:click={() => switchTab('blog')}
				>
					{blogPageCopy.blogTabLabel}
				</button>
				<button
					type="button"
					role="tab"
					class="blog-tab"
					class:blog-tab-active={activeTab === 'publication'}
					aria-selected={activeTab === 'publication'}
					on:click={() => switchTab('publication')}
				>
					{blogPageCopy.publicationTabLabel}
				</button>
			</div>
		</div>
	</section>

	<!-- ── Content ── -->
	<section class="pb-12 sm:pb-14 md:pb-16">
		{#if !hasPosts}
			<EmptyState
				title={blogPageCopy.emptyState.title}
				description={blogPageCopy.emptyState.description}
				mutedDescription={blogPageCopy.emptyState.mutedDescription}
				links={blogPageCopy.emptyState.links}
			/>
		{:else if isTabEmpty}
			<div class="blog-empty-tab">
				<p class="blog-empty-tab-text">
					{activeTab === 'blog'
						? blogPageCopy.noBlogPostsMessage
						: blogPageCopy.noPublicationsMessage}
				</p>
			</div>
		{:else if hasNoResults}
			<div class="blog-empty-tab">
				<p class="blog-empty-tab-text">{blogPageCopy.noResultsMessage}</p>
			</div>
		{:else}
			<div class="blog-grid">
				{#each sortedItems as post (post.slug)}
					<BlogPostCard {post} />
				{/each}
			</div>
		{/if}
	</section>
</div>

<style>
	/* ── Header ── */

	.blog-header-description {
		margin: 0.75rem auto 0;
		max-width: 36rem;
		font-size: 0.95rem;
		line-height: 1.7;
		color: rgb(var(--text-rgb) / 0.55);
	}

	@media (min-width: 640px) {
		.blog-header-description {
			margin-top: 0.85rem;
			font-size: 1rem;
		}
	}

	/* ── Featured Post ── */

	.blog-featured-label {
		display: inline-block;
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: rgb(var(--accent-rgb) / 0.78);
		margin-bottom: 0.65rem;
	}

	.blog-featured-card {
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
		.blog-featured-card:hover {
			border-color: rgb(var(--accent-rgb) / 0.3);
		}
	}

	.blog-featured-image {
		overflow: hidden;
		border-bottom: 1px solid rgb(var(--text-rgb) / 0.08);
	}

	.blog-featured-image-img {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 8;
		object-fit: cover;
	}

	.blog-featured-body {
		padding: 1.5rem;
		display: flex;
		flex-direction: column;
	}

	.blog-featured-meta {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		margin-bottom: 0.4rem;
	}

	.blog-featured-date {
		color: rgb(var(--text-rgb) / 0.5);
		font-size: 0.72rem;
	}

	.blog-featured-title {
		margin: 0 0 0.5rem;
		font-family: var(--font-heading);
		font-size: 1.35rem;
		font-weight: 800;
		letter-spacing: -0.03em;
		line-height: 1.2;
	}

	.blog-featured-title-link {
		color: rgb(var(--text-rgb));
		text-decoration: none;
		transition: color 160ms ease;
	}

	@media (hover: hover) {
		.blog-featured-title-link:hover {
			color: rgb(var(--accent-rgb) / 0.92);
		}
	}

	.blog-featured-title-link:focus-visible {
		color: rgb(var(--accent-rgb));
		outline: 2px solid rgb(var(--accent-rgb) / 0.38);
		outline-offset: 0.14em;
		border-radius: 0.22rem;
	}

	.blog-featured-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-bottom: 0.65rem;
	}

	.blog-featured-tag {
		display: inline-flex;
		align-items: center;
		padding: 0.22rem 0.55rem;
		border-radius: 0.45rem;
		background-color: rgb(var(--text-rgb) / 0.045);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: rgb(var(--text-rgb) / 0.52);
	}

	.blog-featured-tag-overflow {
		background-color: transparent;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		color: rgb(var(--text-rgb) / 0.48);
	}

	.blog-featured-excerpt {
		margin: 0 0 1rem;
		font-size: 0.9rem;
		line-height: 1.65;
		color: rgb(var(--text-rgb) / 0.55);
		display: -webkit-box;
		-webkit-box-orient: vertical;
		line-clamp: 3;
		-webkit-line-clamp: 3;
		overflow: hidden;
	}

	.blog-featured-cta {
		display: inline-flex;
		align-items: center;
		align-self: flex-start;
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
		.blog-featured-cta:hover {
			background-color: rgb(var(--accent-rgb) / 0.2);
			color: rgb(var(--accent-rgb));
		}
	}

	.blog-featured-cta:focus-visible {
		outline: 2px solid rgb(var(--accent-rgb) / 0.38);
		outline-offset: 2px;
	}

	@media (min-width: 640px) {
		.blog-featured-body {
			padding: 1.75rem;
		}

		.blog-featured-title {
			font-size: 1.6rem;
		}

		.blog-featured-excerpt {
			font-size: 0.94rem;
		}
	}

	@media (min-width: 768px) {
		.blog-featured-card {
			grid-template-columns: minmax(0, 1.15fr) minmax(0, 1.85fr);
		}

		.blog-featured-image {
			border-bottom: 0;
			border-right: 1px solid rgb(var(--text-rgb) / 0.08);
		}

		.blog-featured-image-img {
			aspect-ratio: auto;
			height: 100%;
		}

		.blog-featured-body {
			padding: 2rem;
		}

		.blog-featured-title {
			font-size: 1.75rem;
		}
	}

	@media (min-width: 1024px) {
		.blog-featured-body {
			padding: 2.25rem 2.5rem;
		}

		.blog-featured-title {
			font-size: 1.88rem;
		}
	}

	/* ── Toolbar ── */

	.blog-toolbar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
	}

	.blog-search {
		flex: 1;
		min-width: 0;
	}

	.blog-tabs {
		display: flex;
		flex-shrink: 0;
		gap: 0;
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		border-radius: 0.75rem;
		background-color: rgb(var(--text-rgb) / 0.02);
		padding: 0.2rem;
	}

	.blog-tab {
		display: inline-flex;
		align-items: center;
		padding: 0.45rem 0.95rem;
		border: 0;
		border-radius: 0.6rem;
		background-color: transparent;
		color: rgb(var(--text-rgb) / 0.55);
		font-family: var(--font-heading);
		font-size: 0.84rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		cursor: pointer;
		transition:
			background-color 160ms ease,
			color 160ms ease,
			box-shadow 160ms ease;
	}

	.blog-tab:hover {
		color: rgb(var(--text-rgb) / 0.8);
	}

	.blog-tab-active {
		background-color: #3e86ff;
		color: #fff;
		box-shadow:
			0 2px 8px rgb(62 134 255 / 0.32),
			0 0 0 0.5px rgb(62 134 255 / 0.3);
	}

	.blog-tab:focus-visible {
		outline: 2px solid rgb(62 134 255 / 0.48);
		outline-offset: 1px;
	}

	/* ── Grid ── */

	.blog-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.25rem;
	}

	@media (min-width: 640px) {
		.blog-grid {
			gap: 1.5rem;
		}
	}

	@media (min-width: 768px) {
		.blog-grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 1.75rem;
		}
	}

	/* ── Empty / No Results ── */

	.blog-empty-tab {
		padding: 3rem 1.25rem;
		text-align: center;
	}

	.blog-empty-tab-text {
		margin: 0 auto;
		max-width: 30rem;
		font-size: 0.95rem;
		line-height: 1.65;
		color: rgb(var(--text-rgb) / 0.5);
	}
</style>
