<script lang="ts">
	import { publications } from '$lib/data/site';
	import { Search, ArrowUpRight } from '@lucide/svelte';

	type PublicationItem = {
		title: string;
		date?: string;
		tags?: string[];
		description?: string;
		href?: string;
		meta?: string;
	};

	let query = '';
	let sortBy: 'newest' | 'oldest' | 'title' = 'newest';

	const items = publications as PublicationItem[];

	function getTags(item: PublicationItem) {
		if (item.tags?.length) return item.tags;
		if (item.meta) return item.meta.split('·').map((tag) => tag.trim());
		return [];
	}

	function getDateValue(date?: string) {
		if (!date) return 0;

		const parsed = Date.parse(date);
		if (!Number.isNaN(parsed)) return parsed;

		const yearOnly = Number(date);
		if (!Number.isNaN(yearOnly) && yearOnly > 0) {
			return new Date(yearOnly, 0, 1).getTime();
		}

		return 0;
	}

	$: filteredItems = items.filter((item) => {
		const q = query.trim().toLowerCase();
		if (!q) return true;

		const tags = getTags(item).join(' ').toLowerCase();

		return (
			item.title.toLowerCase().includes(q) ||
			(item.description ?? '').toLowerCase().includes(q) ||
			tags.includes(q) ||
			(item.date ?? '').toLowerCase().includes(q)
		);
	});

	$: sortedItems = [...filteredItems].sort((a, b) => {
		if (sortBy === 'title') {
			return a.title.localeCompare(b.title);
		}

		const aDate = getDateValue(a.date);
		const bDate = getDateValue(b.date);

		if (sortBy === 'oldest') return aDate - bDate;
		return bDate - aDate;
	});
</script>

<svelte:head>
	<title>Publications — M. Kaspul Anwar</title>
	<meta
		name="description"
		content="Publications and research writing by M. Kaspul Anwar."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-10 sm:py-12">
		<div class="max-w-4xl">
			<p class="nav-font text-[11px] font-semibold uppercase tracking-[0.24em] text-black/35">
				Research & Writing
			</p>

			<h1
				class="mt-3 text-[2.8rem] font-extrabold leading-[0.94] tracking-[-0.07em] text-black sm:text-[4rem] md:text-[5rem]"
			>
				Publications
			</h1>
		</div>

		<div class="mt-8 grid gap-3 md:grid-cols-[minmax(0,1fr)_190px]">
			<div class="relative">
				<div class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-black/35">
					<Search size={16} strokeWidth={2} />
				</div>

				<input
					bind:value={query}
					type="text"
					placeholder="Search publications, tags, or dates"
					class="h-12 w-full rounded-2xl border border-black/10 bg-white pl-11 pr-4 text-[15px] text-black outline-none transition placeholder:text-black/35 focus:border-black/20"
				/>
			</div>

			<div>
				<select
					bind:value={sortBy}
					class="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[15px] font-medium text-black outline-none transition focus:border-black/20"
				>
					<option value="newest">Newest first</option>
					<option value="oldest">Oldest first</option>
					<option value="title">Title A–Z</option>
				</select>
			</div>
		</div>
	</section>

	<section class="pb-10 sm:pb-12">
		{#if sortedItems.length === 0}
			<div class="border-t border-black/10 py-10">
				<p class="text-[15px] text-black/55">No publications found.</p>
			</div>
		{:else}
			<div class="divide-y divide-black/10 border-t border-black/10">
				{#each sortedItems as item (item.title)}
					<article class="py-6 sm:py-8 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
						<div class="text-[12px] font-medium text-black/42">
							{item.date ?? 'Recent'}
						</div>

						<div class="mt-3 md:mt-0">
							<h2
								class="text-[1.45rem] font-extrabold leading-tight tracking-[-0.05em] text-black sm:text-[2rem]"
							>
								{item.title}
							</h2>

							<div class="mt-3 flex flex-wrap gap-2">
								{#each getTags(item) as tag}
									<span
										class="inline-flex rounded-md bg-black/[0.04] px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-black/55"
									>
										{tag}
									</span>
								{/each}
							</div>

							{#if item.description}
								<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
									{item.description}
								</p>
							{/if}

							<a
								href={item.href ?? '/publications'}
								class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-black/72 transition hover:text-black"
							>
								View publication
								<ArrowUpRight size={15} strokeWidth={2} />
							</a>
						</div>
					</article>
				{/each}
			</div>
		{/if}
	</section>
</div>