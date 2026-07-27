<script lang="ts">
	import { Search } from '@lucide/svelte';

	export let value = '';
	export let placeholder = 'Search';
	export let transparent = false;
</script>

<div class="search-field">
	<div class="search-icon">
		<Search size={16} strokeWidth={2} />
	</div>

	<input
		bind:value
		type="text"
		{placeholder}
		class="search-input"
		class:bg-transparent={transparent}
		class:bg-white={!transparent}
	/>
</div>

<style>
	.search-field {
		position: relative;
	}

	.search-icon {
		position: absolute;
		inset-block: 0;
		left: 1rem;
		z-index: 1;
		display: flex;
		align-items: center;
		color: var(--listing-muted-color, rgb(var(--text-rgb) / 0.5));
		pointer-events: none;
	}

	.search-input {
		width: 100%;
		height: 3rem;
		padding: 0 1rem 0 2.75rem;
		border: 1px solid var(--listing-border-color, rgb(var(--text-rgb) / 0.14));
		border-radius: 1rem;
		color: rgb(var(--text-rgb));
		font-size: 0.95rem;
		outline: none;
		transition:
			border-color 150ms ease,
			box-shadow 150ms ease;
	}

	.search-input::placeholder {
		color: var(--listing-muted-color, rgb(var(--text-rgb) / 0.5));
		opacity: 1;
	}

	.search-input:hover {
		border-color: var(--listing-border-hover-color, rgb(var(--text-rgb) / 0.24));
	}

	.search-input:focus {
		border-color: var(--listing-border-focus-color, rgb(var(--accent-rgb) / 0.7));
		box-shadow: 0 0 0 3px var(--listing-focus-ring-color, rgb(var(--accent-rgb) / 0.1));
	}
</style>
