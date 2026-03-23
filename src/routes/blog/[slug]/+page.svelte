<script lang="ts">
	import { onMount } from 'svelte';
	import { ArrowLeft, ArrowUp, Clock3 } from '@lucide/svelte';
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
					(cell): cell is HTMLTableCellElement =>
						cell instanceof HTMLTableCellElement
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

<div class="mx-auto max-w-6xl px-7 pb-14 sm:px-7 md:px-9 lg:px-10">
	<header class="mx-auto max-w-5xl border-b border-black/10 py-10 text-left sm:py-11 sm:text-center">
		<h1
			class="mr-auto max-w-[22ch] text-[1.58rem] leading-[1.17] font-extrabold tracking-[-0.028em] text-black sm:mx-auto sm:max-w-none sm:text-[1.86rem] md:text-[2.12rem] lg:text-[2.2rem]"
		>
			{data.post.title}
		</h1>

		<div class="mt-5 flex items-center gap-2 text-[14px] font-medium text-[rgb(var(--text-rgb)/0.58)] sm:hidden">
			<span>{data.post.readTimeMinutes} min read</span>
			<span aria-hidden="true" class="text-black/35">·</span>
			<span>{data.post.dateLabel}</span>
		</div>

		<div class="mt-4 inline-flex items-center gap-2.5 sm:hidden">
			<img
				src="/profile-closeup.jpg"
				alt={data.post.author.name}
				class="author-avatar-mobile h-9 w-9 rounded-full border object-cover object-center"
			/>
			<span class="text-[14px] font-medium text-[rgb(var(--text-rgb)/0.74)]">{data.post.author.name}</span>
		</div>

		<div
			class="mt-6 hidden flex-wrap items-center justify-center gap-3 rounded-full border border-black/10 px-4 py-2 text-[13.5px] font-medium text-black/68 sm:inline-flex"
		>
			<span>{data.post.dateLabel}</span>
			<span class="text-black/35">•</span>
			<span class="inline-flex items-center gap-1.5">
				<Clock3 size={14} strokeWidth={2} />
				{data.post.readTimeMinutes} min read
			</span>
		</div>

	</header>

	<div class="pt-8 sm:pt-10">
		<div class="grid items-start gap-8 sm:gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
			<aside class="order-2 lg:order-1 lg:sticky lg:top-24 lg:self-start">
				<div class="space-y-6 lg:pr-2">
					<section class="hidden border-b border-black/10 pb-5 sm:block">
						<div class="flex items-center gap-3">
							<div
								class="author-avatar-frame flex h-[3.7rem] w-[3.7rem] items-center justify-center rounded-full border p-[2px]"
							>
								<div class="h-full w-full overflow-hidden rounded-full">
									<img
										src="/profile-closeup.jpg"
										alt={data.post.author.name}
										class="h-full w-full object-cover object-center"
									/>
								</div>
							</div>
							<div>
								<p class="text-[15px] font-bold text-black/88">{data.post.author.name}</p>
								<p class="text-[12px] font-semibold text-black/56">{data.post.author.role}</p>
							</div>
						</div>
					</section>

					{#if data.post.tags.length > 0}
						<section class="border-b border-black/10 pb-5">
							<p class="text-[11px] font-semibold tracking-[0.16em] text-black/45 uppercase">Tags</p>
							<div class="mt-3 flex flex-wrap gap-2">
								{#each data.post.tags as tag (`${data.post.slug}-${tag}`)}
									<span
										class="inline-flex rounded-md bg-black/[0.04] px-2 py-1 text-[11px] font-semibold tracking-[0.12em] text-black/55 uppercase"
									>
										{tag}
									</span>
								{/each}
							</div>
						</section>
					{/if}

					{#if data.post.previousArticle}
						<section class="border-b border-black/10 pb-5">
							<p class="text-[11px] font-semibold tracking-[0.16em] text-black/45 uppercase">Previous Article</p>
							<a
								href={`/blog/${data.post.previousArticle.slug}`}
								class="mt-2 inline-block text-[14px] leading-6 font-semibold tracking-[-0.005em] text-black/72 transition hover:text-black"
							>
								{data.post.previousArticle.title}
							</a>
						</section>
					{/if}

					<a
						href="/blog"
						class="inline-flex items-center gap-2 text-[15px] font-semibold text-black/70 transition hover:text-black"
					>
						<ArrowLeft size={16} strokeWidth={2} />
						Back to blog
					</a>
				</div>
			</aside>

			<article class="order-1 min-w-0 lg:order-2 lg:pr-3">
				{#if data.post.coverImageUrl}
					<img
						src={data.post.coverImageUrl}
						alt={data.post.title}
						class="mb-8 h-auto w-full rounded-2xl border border-black/10 object-cover"
					/>
				{/if}

				<div class="article-body max-w-none text-[16px] leading-8">
					{@html data.post.contentHtml}
				</div>
			</article>
		</div>
	</div>
</div>

<div class="fixed right-5 bottom-5 z-40 flex flex-col items-center gap-2.5 sm:right-7 sm:bottom-7">
	<div
		class="reading-progress-ring"
		style={`--progress:${scrollProgress};`}
	>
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
	:global(.article-body) {
		color: rgb(var(--text-rgb) / 0.84);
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
		letter-spacing: -0.02em;
		line-height: 1.24;
	}

	:global(.article-body h1) {
		font-size: clamp(1.28rem, 1.9vw, 1.66rem);
		margin-bottom: 0.9rem;
		margin-top: 2.35rem;
	}

	:global(.article-body h2) {
		color: rgb(var(--text-rgb) / 0.96);
		font-size: clamp(1.18rem, 1.55vw, 1.48rem);
		margin-bottom: 0.82rem;
		margin-top: 2.2rem;
	}

	:global(.article-body h3) {
		color: rgb(var(--text-rgb) / 0.9);
		font-size: clamp(1.08rem, 1.2vw, 1.28rem);
		margin-bottom: 0.68rem;
		margin-top: 1.85rem;
	}

	:global(.article-body h4) {
		color: rgb(var(--text-rgb) / 0.84);
		font-size: clamp(1.06rem, 1.25vw, 1.18rem);
		font-weight: 700;
		margin-bottom: 0.65rem;
		margin-top: 1.8rem;
	}

	:global(.article-body p) {
		color: rgb(var(--text-rgb) / 0.86);
		font-size: 1.045rem;
		line-height: 1.9;
		margin-bottom: 1.2rem;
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
		overflow-x: auto;
		-webkit-overflow-scrolling: touch;
		width: max-content;
		min-width: 100%;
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

	.author-avatar-mobile {
		border-color: rgb(var(--accent-rgb) / 0.38);
	}

	.author-avatar-frame {
		border-color: rgb(var(--accent-rgb) / 0.42);
		background: linear-gradient(
			145deg,
			rgb(var(--accent-rgb) / 0.2),
			rgb(var(--accent-rgb) / 0.06)
		);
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
		:global(.article-body) {
			font-size: 0.98rem;
			line-height: 1.82;
		}

		:global(.article-body h2) {
			font-size: 1.24rem;
			margin-top: 2.05rem;
		}

		:global(.article-body h3) {
			font-size: 1.12rem;
		}

		:global(.article-body h4) {
			font-size: 1.04rem;
		}

		:global(.article-body p) {
			font-size: 1rem;
			line-height: 1.84;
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
