<script lang="ts">
	import { onMount } from 'svelte';
	import { ArrowLeft, ArrowUp, CalendarDays } from '@lucide/svelte';
	import 'highlight.js/styles/github-dark.css';
	import type { PageData } from './$types';

	export let data: PageData;

	let scrollProgress = 0;

	const updateReadingProgress = () => {
		const doc = document.documentElement;
		const scrollTop = doc.scrollTop || document.body.scrollTop;
		const scrollHeight = doc.scrollHeight - doc.clientHeight;

		if (scrollHeight <= 0) {
			scrollProgress = 0;
			return;
		}

		scrollProgress = Math.max(0, Math.min(100, (scrollTop / scrollHeight) * 100));
	};

	const backToTop = () => {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};

	const tuneArticleTables = () => {
		const root = document.querySelector('.article-body');
		if (!root) {
			return;
		}

		const tables = Array.from(root.querySelectorAll('table'));
		for (const table of tables) {
			const rows = Array.from(table.querySelectorAll('tr'));
			const rowCells = rows.map((row) =>
				Array.from(row.children).filter(
					(cell): cell is HTMLTableCellElement => cell instanceof HTMLTableCellElement
				)
			);
			const firstCellText = rowCells[0]?.[0]?.textContent?.trim().toLowerCase() ?? '';
			if (['no', 'nomor', 'num', '#'].includes(firstCellText)) {
				table.classList.add('article-table-has-index');
			}
		}
	};

	onMount(() => {
		updateReadingProgress();
		tuneArticleTables();
		window.addEventListener('scroll', updateReadingProgress, { passive: true });
		window.addEventListener('resize', updateReadingProgress);

		return () => {
			window.removeEventListener('scroll', updateReadingProgress);
			window.removeEventListener('resize', updateReadingProgress);
		};
	});
</script>

<svelte:head>
	<title>{data.post.title} - Blog - M. Kaspul Anwar</title>
	<meta name="description" content={data.post.description || data.post.title} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 pb-8 sm:px-7 sm:pb-10 md:px-9 lg:px-10">
	<div class="py-8 sm:py-10">
		<a
			href="/blog"
			class="inline-flex items-center gap-2 text-[14px] font-semibold tracking-[-0.01em] text-black/62 transition hover:text-black"
		>
			<ArrowLeft size={16} strokeWidth={2.2} />
			Back to blog
		</a>

		<header class="mt-5" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
			<h1 class="text-[1.92rem] font-black tracking-[-0.05em] text-black sm:text-[2.45rem]">
				{data.post.title}
			</h1>

			<div class="project-meta-row mt-4">
				<span class="project-meta-item">
					<CalendarDays size={14} strokeWidth={2} />
					{data.post.dateLabel}
				</span>
				<span class="project-meta-pill">{data.post.readTimeMinutes} min read</span>
			</div>
		</header>

		<div class="mt-9 grid gap-9 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.78fr)] lg:gap-10">
			<aside
				class="project-side order-2 lg:sticky lg:top-24 lg:order-1"
				data-aos="fade-right"
				data-aos-anchor-placement="top-bottom"
			>
				<section class="project-side-section">
					<h3 class="project-side-title">Author</h3>
					<div class="author-card mt-3">
						<div class="author-avatar-frame">
							<div class="h-full w-full overflow-hidden rounded-full">
								<img
									src="/documents/profile-closeup.jpg"
									alt={data.post.author.name}
									class="h-full w-full object-cover object-center"
								/>
							</div>
						</div>
						<p class="author-name">{data.post.author.name}</p>
					</div>
				</section>

				<section class="project-side-section">
					<h3 class="project-side-title">Tags</h3>
					<div class="fact-chips mt-3">
						{#if data.post.tags.length > 0}
							{#each data.post.tags as tag}
								<span class="project-chip">{tag}</span>
							{/each}
						{:else}
							<span class="project-chip">General</span>
						{/if}
					</div>
				</section>

				{#if data.post.suggestedArticles.length > 0}
					<section class="project-side-section">
						<h3 class="project-side-title">Suggested Articles</h3>
						<div class="suggested-articles-list mt-3">
							{#each data.post.suggestedArticles as article}
								<a href={`/blog/${article.slug}`} class="suggested-article-link">
									<span class="suggested-article-title">{article.title}</span>
									<span class="suggested-article-date">{article.dateLabel}</span>
								</a>
							{/each}
						</div>
					</section>
				{/if}
			</aside>

			<article
				class="order-1 min-w-0 space-y-8 lg:order-2"
				data-aos="fade-left"
				data-aos-anchor-placement="top-bottom"
			>
				{#if data.post.coverImageUrl}
					<figure class="project-hero" data-aos="zoom-in" data-aos-anchor-placement="top-bottom">
						<img
							src={data.post.coverImageUrl}
							alt={data.post.title}
							class="project-cover w-full object-cover"
						/>
					</figure>
				{/if}

				<section class="project-section" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
					<div class="article-body max-w-none">
						{@html data.post.contentHtml}
					</div>
				</section>
			</article>
		</div>
	</div>
</div>

<div class="fixed right-5 bottom-5 z-40 flex flex-col items-center gap-2.5 sm:right-7 sm:bottom-7">
	<div class="reading-progress-ring" style={`--progress:${scrollProgress};`}>
		<div class="reading-progress-ring-inner">
			{Math.round(scrollProgress)}%
		</div>
	</div>
	<button
		type="button"
		on:click={backToTop}
		aria-label="Back to top"
		class="reading-progress-button"
	>
		<ArrowUp size={19} strokeWidth={2.2} />
	</button>
</div>

<style>
	.project-meta-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.55rem;
	}

	.project-meta-item {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.34rem 0.7rem;
		border-radius: 999px;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		background-color: rgb(var(--text-rgb) / 0.02);
		font-size: 0.74rem;
		font-weight: 700;
		color: rgb(var(--text-rgb) / 0.6);
	}

	.project-meta-pill {
		display: inline-flex;
		align-items: center;
		padding: 0.34rem 0.68rem;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		border-radius: 999px;
		background-color: rgb(var(--text-rgb) / 0.02);
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: rgb(var(--text-rgb) / 0.58);
	}

	.project-hero {
		overflow: hidden;
		border-radius: 1.15rem;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		background:
			linear-gradient(120deg, rgb(var(--accent-rgb) / 0.06), transparent 42%),
			rgb(var(--text-rgb) / 0.03);
	}

	.project-cover {
		display: block;
		aspect-ratio: 16 / 9.3;
	}

	.project-section {
		padding-top: 1.05rem;
	}

	.project-side-title {
		font-size: 0.8rem;
		font-weight: 800;
		letter-spacing: 0.09em;
		text-transform: uppercase;
		color: rgb(var(--accent-rgb) / 0.95);
	}

	.project-side {
		display: grid;
		gap: 1.35rem;
		align-self: start;
	}

	.project-side-section {
		padding-top: 1rem;
	}

	.author-card {
		display: flex;
		align-items: center;
		gap: 0.8rem;
	}

	.author-avatar-frame {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 3.15rem;
		width: 3.15rem;
		padding: 2px;
		border-radius: 999px;
		border: 1px solid rgb(var(--text-rgb) / 0.16);
		background: rgb(var(--text-rgb) / 0.02);
	}

	.author-name {
		font-size: 0.97rem;
		font-weight: 800;
		line-height: 1.35;
		letter-spacing: -0.01em;
		color: rgb(var(--text-rgb) / 0.86);
	}

	.fact-chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.project-chip {
		display: inline-flex;
		align-items: center;
		padding: 0.34rem 0.62rem;
		border: 1px solid rgb(var(--text-rgb) / 0.13);
		border-radius: 0.62rem;
		background-color: rgb(var(--text-rgb) / 0.02);
		font-size: 0.72rem;
		font-weight: 700;
		line-height: 1.25;
		color: rgb(var(--text-rgb) / 0.68);
	}

	.suggested-articles-list {
		display: grid;
		gap: 0.7rem;
	}

	.suggested-article-link {
		display: grid;
		gap: 0.2rem;
		text-decoration: none;
		transition: transform 140ms ease;
	}

	.suggested-article-link:hover {
		transform: translateX(2px);
	}

	.suggested-article-title {
		font-size: 0.88rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		line-height: 1.5;
		color: rgb(var(--text-rgb) / 0.74);
		text-decoration: underline;
		text-decoration-color: transparent;
		text-underline-offset: 0.2em;
		transition:
			color 140ms ease,
			text-decoration-color 140ms ease;
	}

	.suggested-article-link:hover .suggested-article-title {
		color: rgb(var(--accent-rgb) / 0.95);
		text-decoration-color: rgb(var(--accent-rgb) / 0.45);
	}

	.suggested-article-date {
		font-size: 0.74rem;
		font-weight: 600;
		letter-spacing: 0.03em;
		text-transform: uppercase;
		color: rgb(var(--text-rgb) / 0.5);
	}

	:global(.article-body) {
		color: rgb(var(--text-rgb) / 0.78);
		max-width: 100%;
		overflow-wrap: anywhere;
	}

	:global(.article-body > *) {
		max-width: 100%;
	}

	:global(.article-body h1),
	:global(.article-body h2),
	:global(.article-body h3),
	:global(.article-body h4) {
		color: rgb(var(--text-rgb) / 0.95);
		font-weight: 800;
		letter-spacing: -0.018em;
		line-height: 1.28;
	}

	:global(.article-body h1) {
		font-size: clamp(1.28rem, 1.9vw, 1.62rem);
		margin-bottom: 0.9rem;
		margin-top: 2.2rem;
	}

	:global(.article-body h2) {
		font-size: clamp(1.18rem, 1.55vw, 1.42rem);
		margin-bottom: 0.76rem;
		margin-top: 2rem;
	}

	:global(.article-body h3) {
		font-size: clamp(1.04rem, 1.2vw, 1.24rem);
		margin-bottom: 0.62rem;
		margin-top: 1.72rem;
	}

	:global(.article-body h4) {
		color: rgb(var(--text-rgb) / 0.84);
		font-size: clamp(1rem, 1.1vw, 1.12rem);
		font-weight: 700;
		margin-bottom: 0.56rem;
		margin-top: 1.55rem;
	}

	:global(.article-body p) {
		color: rgb(var(--text-rgb) / 0.8);
		font-size: 0.99rem;
		line-height: 1.9;
		margin-bottom: 1.15rem;
		overflow-wrap: anywhere;
	}

	:global(.article-body > :first-child) {
		margin-top: 0 !important;
	}

	:global(.article-body a) {
		color: rgb(var(--accent-rgb));
		font-weight: 600;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 2px;
	}

	:global(.article-body ul),
	:global(.article-body ol) {
		margin: 1rem 0 1.2rem;
		padding-left: 1.45rem;
	}

	:global(.article-body ul) {
		list-style-type: disc;
	}

	:global(.article-body ul ul) {
		list-style-type: circle;
		margin-bottom: 0.55rem;
		margin-top: 0.45rem;
	}

	:global(.article-body ul ul ul) {
		list-style-type: square;
	}

	:global(.article-body ol) {
		list-style-type: decimal;
	}

	:global(.article-body ol ol) {
		list-style-type: lower-alpha;
		margin-bottom: 0.55rem;
		margin-top: 0.45rem;
	}

	:global(.article-body ol ol ol) {
		list-style-type: lower-roman;
	}

	:global(.article-body li) {
		margin-bottom: 0.45rem;
		overflow-wrap: anywhere;
		padding-left: 0.15rem;
	}

	:global(.article-body li > ul),
	:global(.article-body li > ol) {
		margin-bottom: 0.55rem;
		margin-top: 0.45rem;
	}

	:global(.article-body ul.contains-task-list),
	:global(.article-body li.task-list-item) {
		list-style: none;
		padding-left: 0;
	}

	:global(.article-body li.task-list-item) {
		display: flex;
		gap: 0.55rem;
	}

	:global(.article-body li.task-list-item > input[type='checkbox']) {
		accent-color: rgb(var(--accent-rgb));
		flex: 0 0 auto;
		margin-top: 0.45rem;
	}

	:global(.article-body blockquote) {
		border-left: 3px solid rgb(var(--text-rgb) / 0.18);
		color: rgb(var(--text-rgb) / 0.68);
		font-style: italic;
		margin: 1.5rem 0;
		padding: 0.35rem 0 0.35rem 1rem;
	}

	:global(.article-body img) {
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		border-radius: 1rem;
		display: block;
		height: auto;
		margin: 1.75rem auto 0.7rem;
		width: min(100%, 43rem);
	}

	:global(.article-body p[align='center']) {
		margin: 0.35rem auto 1.7rem;
		max-width: min(100%, 43rem);
		text-align: center;
	}

	:global(.article-body p[align='center'] img) {
		margin: 1.35rem auto 0.7rem;
	}

	:global(.article-body p[align='center'] em) {
		color: rgb(var(--text-rgb) / 0.66);
		display: inline-block;
		font-size: 0.9rem;
		font-style: italic;
		line-height: 1.55;
		text-align: center;
	}

	:global(.article-body pre) {
		background: #0d1117;
		border-radius: 0.85rem;
		max-width: 100%;
		overflow-x: auto;
		padding: 1rem;
		margin: 1.2rem 0 1.6rem;
	}

	:global(.article-body pre code) {
		font-size: 0.86rem;
		line-height: 1.7;
	}

	:global(.article-body :not(pre) > code) {
		background: rgb(var(--text-rgb) / 0.08);
		border-radius: 0.35rem;
		font-size: 0.875em;
		padding: 0.15rem 0.35rem;
	}

	:global(.article-body hr) {
		border: 0;
		border-top: 1px solid rgb(var(--text-rgb) / 0.18);
		margin: 2rem 0;
	}

	:global(.article-body table) {
		border-collapse: collapse;
		display: block;
		font-size: 0.95rem;
		margin: 1rem 0 1.5rem;
		max-width: 100%;
		overflow-x: auto;
		-webkit-overflow-scrolling: touch;
		width: 100%;
	}

	:global(.article-body table > thead),
	:global(.article-body table > tbody),
	:global(.article-body table > tfoot) {
		display: table;
		min-width: 100%;
		width: max-content;
	}

	:global(.article-body table th),
	:global(.article-body table td) {
		border: 1px solid rgb(var(--text-rgb) / 0.18);
		padding: 0.5rem 0.6rem;
		vertical-align: top;
		white-space: nowrap;
		overflow-wrap: normal;
		min-width: 5.4rem;
	}

	:global(.article-body table.article-table-has-index th:first-child),
	:global(.article-body table.article-table-has-index td:first-child) {
		width: 3.4rem;
		min-width: 3.4rem;
		max-width: 3.8rem;
		text-align: center;
		white-space: nowrap;
	}

	.reading-progress-ring {
		align-items: center;
		background: conic-gradient(
			rgb(var(--accent-rgb)) calc(var(--progress, 0) * 1%),
			rgb(var(--text-rgb) / 0.12) 0
		);
		border-radius: 9999px;
		box-shadow: 0 8px 18px rgb(0 0 0 / 0.08);
		display: flex;
		height: 2.95rem;
		justify-content: center;
		padding: 2.5px;
		transition: background 180ms linear;
		width: 2.95rem;
	}

	.reading-progress-ring-inner {
		align-items: center;
		backdrop-filter: blur(6px);
		background: rgb(var(--surface-rgb) / 0.95);
		border-radius: 9999px;
		color: rgb(var(--text-rgb) / 0.64);
		display: flex;
		font-size: 12px;
		font-weight: 700;
		height: 100%;
		justify-content: center;
		width: 100%;
	}

	.reading-progress-button {
		align-items: center;
		backdrop-filter: blur(6px);
		background: rgb(var(--surface-rgb) / 0.92);
		border: 1px solid rgb(var(--text-rgb) / 0.15);
		border-radius: 9999px;
		box-shadow: 0 8px 18px rgb(0 0 0 / 0.08);
		color: rgb(var(--text-rgb) / 0.68);
		display: inline-flex;
		height: 3.05rem;
		justify-content: center;
		transition:
			border-color 160ms ease,
			color 160ms ease,
			transform 160ms ease;
		width: 3.05rem;
	}

	.reading-progress-button:hover {
		border-color: rgb(var(--text-rgb) / 0.25);
		color: rgb(var(--text-rgb));
		transform: translateY(-1px);
	}

	@media (max-width: 640px) {
		.project-cover {
			aspect-ratio: 16 / 9.9;
		}

		.author-name {
			font-size: 0.95rem;
		}

		:global(.article-body h2) {
			font-size: 1.2rem;
			margin-top: 1.92rem;
		}

		:global(.article-body h3) {
			font-size: 1.08rem;
		}

		:global(.article-body h4) {
			font-size: 1.02rem;
		}

		:global(.article-body p) {
			font-size: 0.95rem;
			line-height: 1.82;
		}

		:global(.article-body p[align='center'] em) {
			font-size: 0.86rem;
		}

		:global(.article-body ul),
		:global(.article-body ol) {
			padding-left: 1.3rem;
		}

		.reading-progress-ring {
			height: 2.62rem;
			width: 2.62rem;
		}

		.reading-progress-button {
			height: 2.72rem;
			width: 2.72rem;
		}
	}
</style>
