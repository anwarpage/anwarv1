<script lang="ts">
	type EmptyStateLink = {
		href: string;
		label: string;
	};

	export let title = '';
	export let description = '';
	export let mutedDescription = '';
	export let links: readonly EmptyStateLink[] = [];
</script>

<div class="empty-state">
	<h2 class="empty-title">{title}</h2>
	<p class="empty-copy">{description}</p>
	{#if mutedDescription}
		<p class="empty-copy empty-copy-muted">{mutedDescription}</p>
	{/if}
	{#if links.length > 0}
		<div class="empty-links">
			{#each links as link (link.href)}
				<a href={link.href} class="empty-link">{link.label}</a>
			{/each}
		</div>
	{/if}
</div>

<style>
	.empty-state {
		padding: 2.25rem 1.25rem;
		background-color: transparent;
		text-align: center;
	}

	.empty-title {
		margin: 0;
		font-size: 1.25rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		color: rgb(var(--text-rgb));
	}

	.empty-copy {
		margin: 0.65rem auto 0;
		max-width: 37rem;
		font-size: 0.96rem;
		line-height: 1.64;
		color: rgb(var(--text-rgb) / 0.7);
	}

	.empty-copy-muted {
		margin-top: 0.35rem;
		font-size: 0.9rem;
		color: rgb(var(--text-rgb) / 0.58);
	}

	.empty-links {
		margin-top: 1rem;
		display: inline-flex;
		gap: 0.55rem;
		flex-wrap: wrap;
		justify-content: center;
	}

	.empty-link {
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

	.empty-link:hover {
		border-color: rgb(var(--accent-rgb) / 0.44);
		color: rgb(var(--accent-rgb) / 0.96);
		background-color: rgb(var(--accent-rgb) / 0.08);
	}
</style>
