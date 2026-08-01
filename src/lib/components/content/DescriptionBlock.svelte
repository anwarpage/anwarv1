<script lang="ts">
	import { onMount } from 'svelte';
	import type { DescriptionBlock } from '$lib/content/resume/page';

	export let description: string | string[] | DescriptionBlock[];

	let expanded = false;
	let needsTruncation = false;
	let measured = false;
	let contentEl: HTMLDivElement;

	$: blocks = normalize(description);

	function normalize(value: typeof description): DescriptionBlock[] {
		if (typeof value === 'string') return [value];
		if (value.length === 0) return [];
		// If every element is a plain string, treat as a shorthand bullet list
		if (value.every((item) => typeof item === 'string')) {
			return [{ bullets: value as string[] }];
		}
		return value as DescriptionBlock[];
	}

	onMount(() => {
		if (!contentEl) return;
		const style = getComputedStyle(contentEl);
		const lineHeight = parseFloat(style.lineHeight);
		const twoLineHeight = lineHeight * 2;
		needsTruncation = contentEl.scrollHeight > twoLineHeight + 1;
		measured = true;
	});

	function toggle() {
		expanded = !expanded;
	}
</script>

<div class="desc-block" class:expanded>
	<div
		bind:this={contentEl}
		class="desc-content"
		class:desc-clamped={!expanded && needsTruncation && measured}
	>
		{#each blocks as block, i}
			<div class="desc-segment" class:desc-segment-gap={i > 0}>
				{#if typeof block === 'string'}
					<p class="desc-text">{block}</p>
				{:else}
					<ul class="desc-list">
						{#each block.bullets as item}
							<li>{item}</li>
						{/each}
					</ul>
				{/if}
			</div>
		{/each}
	</div>

	{#if measured && needsTruncation}
		<button class="desc-toggle" on:click={toggle}>
			{#if expanded}
				Show less
			{:else}
				…&nbsp;Show more
			{/if}
		</button>
	{/if}
</div>

<style>
	.desc-block {
		position: relative;
		margin-top: 0.55rem;
	}

	.desc-content {
		font-size: 0.84rem;
		line-height: 1.68;
		color: rgb(var(--text-rgb) / 0.56);
	}

	@media (min-width: 640px) {
		.desc-content {
			font-size: 0.875rem;
		}
	}

	.desc-content.desc-clamped {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.desc-segment-gap {
		margin-top: 0.55rem;
	}

	.desc-text {
		margin: 0;
	}

	.desc-list {
		margin: 0;
		padding-left: 1.15rem;
		list-style: none;
	}

	.desc-list li {
		position: relative;
		padding-left: 0.1rem;
	}

	.desc-list li::before {
		content: '•';
		position: absolute;
		left: -1rem;
		color: rgb(var(--text-rgb) / 0.32);
		font-size: 0.78rem;
		line-height: inherit;
	}

	.desc-list li + li {
		margin-top: 0.2rem;
	}

	.desc-toggle {
		display: inline;
		border: none;
		background: none;
		padding: 0;
		font-family: inherit;
		font-size: 0.82rem;
		font-weight: 500;
		color: rgb(var(--accent-rgb) / 0.72);
		cursor: pointer;
		transition: color 150ms ease;
	}

	.desc-toggle:hover {
		color: rgb(var(--accent-rgb));
	}

	.desc-toggle:focus-visible {
		outline: 2px solid rgb(var(--accent-rgb) / 0.45);
		outline-offset: 2px;
		border-radius: 2px;
	}

	/* X-style fade: when clamped, overlay the toggle at bottom-right */
	.desc-block:not(.expanded) .desc-toggle {
		position: absolute;
		bottom: 0;
		right: 0;
		padding-left: 2.5rem;
		line-height: 1.68;
		background: linear-gradient(
			to right,
			transparent 0%,
			var(--surface) 35%
		);
	}

	.desc-block.expanded .desc-toggle {
		margin-top: 0.35rem;
	}

	@media (prefers-reduced-motion: reduce) {
		.desc-toggle {
			transition: none;
		}
	}
</style>
