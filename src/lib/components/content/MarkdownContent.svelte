<script lang="ts">
	import { onMount } from 'svelte';

	export let html: string;
	let root: HTMLDivElement;

	onMount(() => {
		for (const table of root.querySelectorAll('table')) {
			const firstCellText = table
				.querySelector('tr > :first-child')
				?.textContent?.trim()
				.toLowerCase();
			if (firstCellText && ['no', 'nomor', 'num', '#'].includes(firstCellText)) {
				table.classList.add('markdown-table-has-index');
			}
		}
	});
</script>

<div bind:this={root} class="markdown-content max-w-none">
	{@html html}
</div>

<style>
	:global(.markdown-content) {
		color: rgb(var(--text-rgb) / 0.78);
		max-width: 100%;
		overflow-wrap: anywhere;
	}

	:global(.markdown-content > *) {
		max-width: 100%;
	}

	:global(.markdown-content h1),
	:global(.markdown-content h2),
	:global(.markdown-content h3),
	:global(.markdown-content h4) {
		color: rgb(var(--text-rgb) / 0.95);
		font-weight: 800;
		letter-spacing: -0.018em;
		line-height: 1.28;
	}

	:global(.markdown-content h1) {
		font-size: clamp(1.28rem, 1.9vw, 1.62rem);
		margin-bottom: 0.9rem;
		margin-top: 2.2rem;
	}

	:global(.markdown-content h2) {
		font-size: clamp(1.18rem, 1.55vw, 1.42rem);
		margin-bottom: 0.76rem;
		margin-top: 2rem;
	}

	:global(.markdown-content h3) {
		font-size: clamp(1.04rem, 1.2vw, 1.24rem);
		margin-bottom: 0.62rem;
		margin-top: 1.72rem;
	}

	:global(.markdown-content h4) {
		color: rgb(var(--text-rgb) / 0.84);
		font-size: clamp(1rem, 1.1vw, 1.12rem);
		font-weight: 700;
		margin-bottom: 0.56rem;
		margin-top: 1.55rem;
	}

	:global(.markdown-content p) {
		color: rgb(var(--text-rgb) / 0.8);
		font-size: 0.99rem;
		line-height: 1.9;
		margin-bottom: 1.15rem;
		overflow-wrap: anywhere;
	}

	:global(.markdown-content > :first-child) {
		margin-top: 0 !important;
	}

	:global(.markdown-content a) {
		color: rgb(var(--accent-rgb));
		font-weight: 600;
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 2px;
	}

	:global(.markdown-content ul),
	:global(.markdown-content ol) {
		margin: 1rem 0 1.2rem;
		padding-left: 1.45rem;
	}

	:global(.markdown-content ul) {
		list-style-type: disc;
	}

	:global(.markdown-content ul ul) {
		list-style-type: circle;
		margin-bottom: 0.55rem;
		margin-top: 0.45rem;
	}

	:global(.markdown-content ul ul ul) {
		list-style-type: square;
	}

	:global(.markdown-content ol) {
		list-style-type: decimal;
	}

	:global(.markdown-content ol ol) {
		list-style-type: lower-alpha;
		margin-bottom: 0.55rem;
		margin-top: 0.45rem;
	}

	:global(.markdown-content ol ol ol) {
		list-style-type: lower-roman;
	}

	:global(.markdown-content li) {
		margin-bottom: 0.45rem;
		overflow-wrap: anywhere;
		padding-left: 0.15rem;
	}

	:global(.markdown-content li > ul),
	:global(.markdown-content li > ol) {
		margin-bottom: 0.55rem;
		margin-top: 0.45rem;
	}

	:global(.markdown-content ul.contains-task-list),
	:global(.markdown-content li.task-list-item) {
		list-style: none;
		padding-left: 0;
	}

	:global(.markdown-content li.task-list-item) {
		display: flex;
		gap: 0.55rem;
	}

	:global(.markdown-content li.task-list-item > input[type='checkbox']) {
		accent-color: rgb(var(--accent-rgb));
		flex: 0 0 auto;
		margin-top: 0.45rem;
	}

	:global(.markdown-content blockquote) {
		border-left: 3px solid rgb(var(--text-rgb) / 0.18);
		color: rgb(var(--text-rgb) / 0.68);
		font-style: italic;
		margin: 1.5rem 0;
		padding: 0.35rem 0 0.35rem 1rem;
	}

	:global(.markdown-content img) {
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		border-radius: 1rem;
		display: block;
		height: auto;
		margin: 1.75rem auto 0.7rem;
		width: min(100%, 43rem);
	}

	:global(.markdown-content iframe) {
		aspect-ratio: 16 / 9;
		border: 0;
		border-radius: 0.5rem;
		display: block;
		height: auto;
		margin: 1.25rem 0 1.7rem;
		width: 100%;
	}

	:global(.markdown-content p[align='center']) {
		margin: 0.35rem auto 1.7rem;
		max-width: min(100%, 43rem);
		text-align: center;
	}

	:global(.markdown-content p[align='center'] img) {
		margin: 1.35rem auto 0.7rem;
	}

	:global(.markdown-content p[align='center'] em) {
		color: rgb(var(--text-rgb) / 0.66);
		display: inline-block;
		font-size: 0.9rem;
		font-style: italic;
		line-height: 1.55;
		text-align: center;
	}

	:global(.markdown-content pre) {
		background: #0d1117;
		border-radius: 0.85rem;
		margin: 1.2rem 0 1.6rem;
		max-width: 100%;
		overflow-x: auto;
		padding: 1rem;
	}

	:global(.markdown-content pre code) {
		font-size: 0.86rem;
		line-height: 1.7;
	}

	:global(.markdown-content :not(pre) > code) {
		background: rgb(var(--text-rgb) / 0.08);
		border-radius: 0.35rem;
		font-size: 0.875em;
		padding: 0.15rem 0.35rem;
	}

	:global(.markdown-content hr) {
		border: 0;
		border-top: 1px solid rgb(var(--text-rgb) / 0.18);
		margin: 2rem 0;
	}

	:global(.markdown-content table) {
		border-collapse: collapse;
		display: block;
		font-size: 0.95rem;
		margin: 1rem 0 1.5rem;
		max-width: 100%;
		overflow-x: auto;
		-webkit-overflow-scrolling: touch;
		width: 100%;
	}

	:global(.markdown-content table > thead),
	:global(.markdown-content table > tbody),
	:global(.markdown-content table > tfoot) {
		display: table;
		min-width: 100%;
		width: max-content;
	}

	:global(.markdown-content table th),
	:global(.markdown-content table td) {
		border: 1px solid rgb(var(--text-rgb) / 0.18);
		min-width: 5.4rem;
		overflow-wrap: normal;
		padding: 0.5rem 0.6rem;
		vertical-align: top;
		white-space: nowrap;
	}

	:global(.markdown-content table.markdown-table-has-index th:first-child),
	:global(.markdown-content table.markdown-table-has-index td:first-child) {
		max-width: 3.8rem;
		min-width: 3.4rem;
		text-align: center;
		white-space: nowrap;
		width: 3.4rem;
	}

	@media (max-width: 640px) {
		:global(.markdown-content h2) {
			font-size: 1.2rem;
			margin-top: 1.92rem;
		}

		:global(.markdown-content h3) {
			font-size: 1.08rem;
		}

		:global(.markdown-content h4) {
			font-size: 1.02rem;
		}

		:global(.markdown-content p) {
			font-size: 0.95rem;
			line-height: 1.82;
		}

		:global(.markdown-content p[align='center'] em) {
			font-size: 0.86rem;
		}

		:global(.markdown-content ul),
		:global(.markdown-content ol) {
			padding-left: 1.3rem;
		}
	}
</style>
