<script lang="ts">
	import { onMount } from 'svelte';
	import { createEventDispatcher } from 'svelte';
	import { ChevronDown, X } from '@lucide/svelte';

	type FilterOption = {
		value: string;
		label: string;
		count?: number;
	};

	export let selectedLabel = '';
	export let selectedValue = '';
	export let selectedCount: number | undefined = undefined;
	export let options: readonly FilterOption[] = [];
	export let ariaLabel = 'Select option';
	export let animatedIcon = false;
	export let maxVisibleOptions = 0;
	export let clearable = false;
	export let clearAriaLabel = 'Clear selection';
	export let transparent = false;

	const dispatch = createEventDispatcher<{ select: string }>();
	let detailsEl: HTMLDetailsElement | null = null;

	function selectValue(value: string) {
		dispatch('select', value);
		if (detailsEl) {
			detailsEl.open = false;
		}
	}

	function clearSelection() {
		dispatch('select', 'all');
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

	$: panelMaxHeight =
		maxVisibleOptions > 0 ? `min(calc(${maxVisibleOptions} * 2.25rem + 0.7rem), 55vh)` : '';
</script>

<details
	bind:this={detailsEl}
	class="filter-details"
	style={panelMaxHeight ? `--filter-panel-max-height: ${panelMaxHeight};` : undefined}
>
	<summary class="filter-summary" class:filter-summary-transparent={transparent}>
		<span class="filter-summary-label">
			<span>{selectedLabel}</span>
			{#if selectedCount !== undefined}
				<span class="filter-summary-count">{selectedCount}</span>
			{/if}
		</span>
		<span class="filter-icon-wrap">
			<ChevronDown
				size={16}
				strokeWidth={2.2}
				class={`filter-icon ${animatedIcon ? 'filter-icon-animated' : ''}`}
			/>
		</span>
	</summary>

	{#if clearable && selectedValue !== 'all'}
		<button
			type="button"
			class="filter-clear"
			aria-label={clearAriaLabel}
			title={clearAriaLabel}
			on:click={clearSelection}
		>
			<X size={14} strokeWidth={2.2} />
		</button>
	{/if}

	<div class="filter-panel" role="listbox" aria-label={ariaLabel}>
		{#each options as option (option.value)}
			<button
				type="button"
				class={`filter-item ${selectedValue === option.value ? 'filter-item-active' : ''}`}
				on:click={() => selectValue(option.value)}
			>
				<span>{option.label}</span>
				{#if option.count !== undefined}
					<span class="filter-item-count">{option.count}</span>
				{/if}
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
		padding: 0 2.75rem 0 1rem;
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

	.filter-summary-label {
		display: inline-flex;
		min-width: 0;
		align-items: center;
		gap: 0.45rem;
	}

	.filter-summary:hover {
		border-color: rgb(var(--text-rgb) / 0.22);
		background-color: rgb(var(--text-rgb) / 0.015);
	}

	.filter-summary-transparent,
	.filter-summary-transparent:hover {
		background-color: transparent;
	}

	.filter-details[open] .filter-summary {
		border-color: rgb(var(--accent-rgb) / 0.55);
	}

	.filter-icon {
		color: rgb(var(--text-rgb) / 0.62);
		transition: color 150ms ease;
	}

	.filter-icon-wrap {
		position: absolute;
		right: 1rem;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		transition: transform 150ms ease;
	}

	.filter-clear {
		position: absolute;
		top: 1.5rem;
		right: 2.65rem;
		z-index: 2;
		display: inline-flex;
		width: 1.65rem;
		height: 1.65rem;
		align-items: center;
		justify-content: center;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: transparent;
		color: rgb(var(--text-rgb) / 0.48);
		cursor: pointer;
		transform: translateY(-50%);
		transition:
			background-color 140ms ease,
			color 140ms ease;
	}

	.filter-clear:hover {
		background-color: rgb(var(--text-rgb) / 0.06);
		color: rgb(var(--text-rgb) / 0.82);
	}

	.filter-clear:focus-visible {
		outline: 2px solid rgb(var(--accent-rgb) / 0.42);
		outline-offset: 1px;
	}

	.filter-details[open] .filter-icon {
		color: rgb(var(--accent-rgb) / 0.9);
	}

	.filter-details[open] .filter-icon-wrap {
		transform: rotate(180deg);
	}

	.filter-details[open] .filter-icon-animated {
		animation: filter-chevron-bounce 320ms ease-out;
	}

	@keyframes filter-chevron-bounce {
		0% {
			transform: translateY(0);
		}

		35% {
			transform: translateY(-2px);
		}

		70% {
			transform: translateY(1px);
		}

		100% {
			transform: translateY(0);
		}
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
		max-height: var(--filter-panel-max-height, none);
		overflow-y: auto;
		overscroll-behavior: contain;
	}

	.filter-item {
		display: flex;
		width: 100%;
		align-items: center;
		gap: 0.45rem;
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

	.filter-item-count,
	.filter-summary-count {
		display: inline-flex;
		min-width: 1.25rem;
		height: 1.25rem;
		align-items: center;
		justify-content: center;
		padding: 0 0.32rem;
		border-radius: 999px;
		background-color: rgb(var(--text-rgb) / 0.07);
		color: rgb(var(--text-rgb) / 0.58);
		font-size: 0.68rem;
		font-weight: 600;
		line-height: 1;
	}

	.filter-summary-count {
		flex: 0 0 auto;
		background-color: rgb(var(--accent-rgb) / 0.12);
		color: rgb(var(--accent-rgb) / 0.92);
	}

	.filter-item-active .filter-item-count {
		background-color: rgb(var(--accent-rgb) / 0.16);
		color: rgb(var(--accent-rgb) / 0.92);
	}
</style>
