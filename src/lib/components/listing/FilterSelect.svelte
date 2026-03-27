<script lang="ts">
	import { onMount } from 'svelte';
	import { createEventDispatcher } from 'svelte';
	import { ChevronDown } from '@lucide/svelte';

	type FilterOption = {
		value: string;
		label: string;
	};

	export let selectedLabel = '';
	export let selectedValue = '';
	export let options: readonly FilterOption[] = [];
	export let ariaLabel = 'Select option';

	const dispatch = createEventDispatcher<{ select: string }>();
	let detailsEl: HTMLDetailsElement | null = null;

	function selectValue(value: string) {
		dispatch('select', value);
		if (detailsEl) {
			detailsEl.open = false;
		}
	}

	onMount(() => {
		const handlePointerDown = (event: PointerEvent) => {
			if (!detailsEl?.open) return;
			const target = event.target;
			if (!(target instanceof Node)) return;
			if (!detailsEl.contains(target)) {
				detailsEl.open = false;
			}
		};

		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape' && detailsEl?.open) {
				detailsEl.open = false;
			}
		};

		document.addEventListener('pointerdown', handlePointerDown);
		window.addEventListener('keydown', handleEscape);

		return () => {
			document.removeEventListener('pointerdown', handlePointerDown);
			window.removeEventListener('keydown', handleEscape);
		};
	});
</script>

<details bind:this={detailsEl} class="filter-details">
	<summary class="filter-summary">
		<span>{selectedLabel}</span>
		<ChevronDown size={16} strokeWidth={2.2} class="filter-icon" />
	</summary>

	<div class="filter-panel" role="listbox" aria-label={ariaLabel}>
		{#each options as option (option.value)}
			<button
				type="button"
				class={`filter-item ${selectedValue === option.value ? 'filter-item-active' : ''}`}
				on:click={() => selectValue(option.value)}
			>
				{option.label}
			</button>
		{/each}
	</div>
</details>

<style>
	.filter-details {
		position: relative;
	}

	.filter-summary {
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

	.filter-summary::-webkit-details-marker {
		display: none;
	}

	.filter-summary:hover {
		border-color: rgb(var(--text-rgb) / 0.22);
		background-color: rgb(var(--text-rgb) / 0.015);
	}

	.filter-details[open] .filter-summary {
		border-color: rgb(var(--accent-rgb) / 0.55);
	}

	.filter-icon {
		color: rgb(var(--text-rgb) / 0.62);
		transition:
			color 150ms ease,
			transform 150ms ease;
	}

	.filter-details[open] .filter-icon {
		color: rgb(var(--accent-rgb) / 0.9);
		transform: rotate(180deg);
	}

	.filter-panel {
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

	.filter-item {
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

	.filter-item:hover {
		background-color: rgb(var(--text-rgb) / 0.04);
		color: rgb(var(--text-rgb));
	}

	.filter-item-active {
		background-color: rgb(var(--accent-rgb) / 0.14);
		color: rgb(var(--accent-rgb) / 0.95);
		font-weight: 600;
	}
</style>
