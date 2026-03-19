<script lang="ts">
	import { ArrowLeft } from '@lucide/svelte';
	import 'highlight.js/styles/github-dark.css';
	import type { PageData } from './$types';

	export let data: PageData;
</script>

<svelte:head>
	<title>{data.post.title} - Blog - M. Kaspul Anwar</title>
	<meta name="description" content={data.post.description || data.post.title} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 pb-14 sm:px-7 md:px-9 lg:px-10">
	<header class="mx-auto max-w-4xl py-10 text-center sm:py-12">
		<h1
			class="text-[1.75rem] leading-[1.1] font-extrabold tracking-[-0.045em] text-black sm:text-[2.2rem] md:text-[2.6rem]"
		>
			{data.post.title}
		</h1>
	</header>

	<div class="border-t border-black/10 pt-8 sm:pt-10">
		<div class="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
			<aside>
				<div class="space-y-6 lg:sticky lg:top-24">
					<section class="border-b border-black/10 pb-5">
						<div class="flex items-center gap-3">
							<div class="h-11 w-11 overflow-hidden rounded-full border border-black/10">
								<img
									src="/profile.jpg"
									alt={data.post.author.name}
									class="h-full w-full scale-[1.22] object-cover object-[50%_22%]"
								/>
							</div>
							<div>
								<p class="text-[14px] font-bold text-black/88">{data.post.author.name}</p>
								<p class="text-[12px] font-semibold text-black/56">{data.post.author.role}</p>
							</div>
						</div>
					</section>

					<section class="border-b border-black/10 pb-5">
						<p class="text-[11px] font-semibold tracking-[0.16em] text-black/45 uppercase">Published</p>
						<p class="mt-2 text-[14px] font-semibold text-black/72">{data.post.dateLabel}</p>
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

					<a
						href="/blog"
						class="inline-flex items-center gap-2 text-[15px] font-semibold text-black/70 transition hover:text-black"
					>
						<ArrowLeft size={16} strokeWidth={2} />
						Back to blog
					</a>
				</div>
			</aside>

			<article>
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

<style>
	:global(.article-body) {
		color: rgb(var(--text-rgb) / 0.84);
	}

	:global(.article-body h1),
	:global(.article-body h2),
	:global(.article-body h3),
	:global(.article-body h4) {
		color: rgb(var(--text-rgb) / 0.95);
		font-weight: 800;
		letter-spacing: -0.02em;
		line-height: 1.2;
		margin-bottom: 0.8rem;
		margin-top: 2rem;
	}

	:global(.article-body p) {
		line-height: 1.95;
		margin-bottom: 1.2rem;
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
		padding-left: 1.4rem;
		margin: 1rem 0 1.2rem;
	}

	:global(.article-body li) {
		margin-bottom: 0.45rem;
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
		margin: 1.6rem 0;
		width: 100%;
	}

	:global(.article-body pre) {
		background: #0d1117;
		border-radius: 0.85rem;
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
		font-size: 0.95rem;
		margin: 1rem 0 1.5rem;
		overflow: hidden;
		width: 100%;
	}

	:global(.article-body table th),
	:global(.article-body table td) {
		border: 1px solid rgb(var(--text-rgb) / 0.18);
		padding: 0.5rem 0.6rem;
	}
</style>
