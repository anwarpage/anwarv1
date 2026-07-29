<script lang="ts">
	import { resolve } from '$app/paths';
	import type { BlogPostListItem } from '$lib/server/blog-content';

	export let post: BlogPostListItem;
</script>

<article class="post-row">
	{#if post.coverImageUrl}
		<div class="post-row-image">
			<img
				src={post.coverImageUrl}
				alt=""
				loading="lazy"
				class="post-row-image-img"
			/>
		</div>
	{/if}

	<div class="post-row-body">
		<div class="post-row-meta">
			<span class="post-row-date">{post.dateLabel}</span>
			<span class="post-row-category">{post.category}</span>
		</div>

		<h2 class="post-row-title">
			<a href={resolve(`/blog/${post.slug}`)} class="post-row-title-link">
				{post.title}
			</a>
		</h2>

		<p class="post-row-excerpt">
			{post.description}
		</p>
	</div>

</article>

<style>
	.post-row {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
		gap: 0.75rem;
		align-items: start;
		padding-block: 1rem;
		border-bottom: 1px solid rgb(var(--text-rgb) / 0.08);
	}

	.post-row:first-child {
		padding-top: 0;
	}

	.post-row-image {
		overflow: hidden;
		border-radius: 0.5rem;
	}

	.post-row-image-img {
		display: block;
		width: 100%;
		aspect-ratio: 1 / 1;
		object-fit: cover;
	}

	.post-row-body {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		min-width: 0;
	}

	.post-row-meta {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		flex-wrap: wrap;
	}

	.post-row-date {
		font-size: 0.7rem;
		font-weight: 600;
		color: rgb(var(--text-rgb) / 0.45);
	}

	.post-row-category {
		display: inline-flex;
		align-items: center;
		padding: 0.12rem 0.4rem;
		border-radius: 0.32rem;
		background-color: rgb(var(--accent-rgb) / 0.1);
		font-family: var(--font-mono);
		font-size: 0.58rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: rgb(var(--accent-rgb) / 0.82);
	}

	.post-row-title {
		margin: 0;
		font-family: var(--font-heading);
		font-size: 0.95rem;
		font-weight: 800;
		letter-spacing: -0.03em;
		line-height: 1.22;
	}

	.post-row-title-link {
		color: rgb(var(--text-rgb));
		text-decoration: none;
		transition: color 160ms ease;
	}

	@media (hover: hover) {
		.post-row-title-link:hover {
			color: rgb(var(--accent-rgb) / 0.92);
		}
	}

	.post-row-title-link:focus-visible {
		color: rgb(var(--accent-rgb));
		outline: 2px solid rgb(var(--accent-rgb) / 0.38);
		outline-offset: 0.14em;
		border-radius: 0.22rem;
	}

	.post-row-excerpt {
		margin: 0;
		font-size: 0.8rem;
		line-height: 1.55;
		color: rgb(var(--text-rgb) / 0.55);
		display: -webkit-box;
		-webkit-box-orient: vertical;
		line-clamp: 2;
		-webkit-line-clamp: 2;
		overflow: hidden;
	}

	@media (min-width: 480px) {
		.post-row {
			gap: 0.9rem;
			padding-block: 1.15rem;
		}

		.post-row-image-img {
			aspect-ratio: 4 / 3;
		}

		.post-row-body {
			gap: 0.35rem;
		}

		.post-row-date {
			font-size: 0.72rem;
		}

		.post-row-category {
			font-size: 0.6rem;
		}

		.post-row-title {
			font-size: 1.05rem;
		}

		.post-row-excerpt {
			font-size: 0.84rem;
		}
	}

	@media (min-width: 640px) {
		.post-row {
			grid-template-columns: minmax(0, 1fr) minmax(0, 2.2fr);
			gap: 1.35rem;
			padding-block: 1.5rem;
		}

		.post-row-image {
			border-radius: 0.65rem;
		}

		.post-row-image-img {
			aspect-ratio: 3 / 2;
		}

		.post-row-body {
			gap: 0.35rem;
		}

		.post-row-date {
			font-size: 0.76rem;
			color: rgb(var(--text-rgb) / 0.48);
		}

		.post-row-category {
			padding: 0.16rem 0.48rem;
			border-radius: 0.38rem;
			font-size: 0.62rem;
		}

		.post-row-title {
			font-size: 1.32rem;
		}

		.post-row-excerpt {
			font-size: 0.94rem;
			line-height: 1.65;
			line-clamp: 3;
			-webkit-line-clamp: 3;
		}
	}

	@media (min-width: 768px) {
		.post-row {
			grid-template-columns: minmax(0, 1fr) minmax(0, 2.6fr);
			gap: 1.6rem;
			padding-block: 1.65rem;
		}

		.post-row-title {
			font-size: 1.4rem;
		}
	}
</style>
