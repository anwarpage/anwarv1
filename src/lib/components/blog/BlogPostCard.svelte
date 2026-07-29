<script lang="ts">
	import { resolve } from '$app/paths';
	import type { BlogPostListItem } from '$lib/server/blog-content';

	export let post: BlogPostListItem;
	export let showBanner = true;
	export let variant: 'default' | 'featured' = 'default';
</script>

<article
	class="blog-card"
	class:blog-card-featured={variant === 'featured'}
>
	{#if showBanner && post.coverImageUrl}
		<div class="blog-card-banner">
			<img
				src={post.coverImageUrl}
				alt=""
				loading="lazy"
				class="blog-card-banner-img"
			/>
		</div>
	{/if}

	<div class="blog-card-body">
		<span class="blog-card-date type-meta">{post.dateLabel}</span>

		<h2 class="blog-card-title type-item-title-md">
			<a href={resolve(`/blog/${post.slug}`)} class="blog-card-title-link">
				{post.title}
			</a>
		</h2>

		<span class="blog-card-category">{post.category}</span>

		<p class="blog-card-excerpt">
			{post.description}
		</p>
	</div>
</article>

<style>
	.blog-card {
		display: flex;
		flex-direction: column;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 1rem;
		background-color: var(--surface);
		overflow: hidden;
		transition: border-color 160ms ease;
	}

	@media (hover: hover) {
		.blog-card:hover {
			border-color: rgb(var(--text-rgb) / 0.18);
		}
	}

	.blog-card-featured {
		border-color: rgb(var(--text-rgb) / 0.12);
		background:
			linear-gradient(135deg, rgb(var(--accent-rgb) / 0.04), transparent 50%),
			var(--surface);
	}

	@media (hover: hover) {
		.blog-card-featured:hover {
			border-color: rgb(var(--accent-rgb) / 0.28);
		}
	}

	.blog-card-banner {
		overflow: hidden;
		border-bottom: 1px solid rgb(var(--text-rgb) / 0.08);
	}

	.blog-card-banner-img {
		display: block;
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
	}

	.blog-card-body {
		display: flex;
		flex-direction: column;
		flex: 1;
		padding: 1.25rem 1.25rem 1.4rem;
		gap: 0.5rem;
	}

	.blog-card-date {
		color: rgb(var(--text-rgb) / 0.48);
		font-size: 0.72rem;
	}

	.blog-card-title {
		margin: 0;
		line-height: 1.25;
	}

	.blog-card-title-link {
		color: rgb(var(--text-rgb));
		text-decoration: none;
		transition: color 160ms ease;
	}

	@media (hover: hover) {
		.blog-card-title-link:hover {
			color: rgb(var(--accent-rgb) / 0.92);
		}
	}

	.blog-card-title-link:focus-visible {
		color: rgb(var(--accent-rgb));
		outline: 2px solid rgb(var(--accent-rgb) / 0.38);
		outline-offset: 0.14em;
		border-radius: 0.22rem;
	}

	.blog-card-category {
		display: inline-flex;
		align-items: center;
		align-self: flex-start;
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

	.blog-card-excerpt {
		margin: 0;
		font-size: 0.875rem;
		line-height: 1.65;
		color: rgb(var(--text-rgb) / 0.55);
		display: -webkit-box;
		-webkit-box-orient: vertical;
		line-clamp: 2;
		-webkit-line-clamp: 2;
		overflow: hidden;
	}

	@media (min-width: 640px) {
		.blog-card-body {
			padding: 1.35rem 1.35rem 1.5rem;
		}

		.blog-card-excerpt {
			font-size: 0.9rem;
		}
	}

	@media (min-width: 768px) {
		.blog-card-body {
			padding: 1.5rem;
		}
	}
</style>
