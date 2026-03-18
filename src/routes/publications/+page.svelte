<script lang="ts">
	import { resolve } from '$app/paths';
	import { publications } from '$lib/data/site';
	import { getItemTags, sortContentItems, type SortBy } from '$lib/utils/content-list';
	import { Search, ArrowUpRight } from '@lucide/svelte';

	type PublicationItem = {
		title: string;
		date?: string;
		tags?: readonly string[];
		description?: string;
		href?: '/publications';
		meta?: string;
	};

	let query = '';
	let sortBy: SortBy = 'newest';

	const items: readonly PublicationItem[] = publications;

	$: filteredItems = items.filter((item) => {
		const q = query.trim().toLowerCase();
		if (!q) return true;

		const tags = getItemTags(item).join(' ').toLowerCase();

		return (
			item.title.toLowerCase().includes(q) ||
			(item.description ?? '').toLowerCase().includes(q) ||
			tags.includes(q) ||
			(item.date ?? '').toLowerCase().includes(q)
		);
	});

	$: sortedItems = sortContentItems(filteredItems, sortBy);
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->`n

<svelte:head>
	<title>Publications - M. Kaspul Anwar</title>
	<meta name="description" content="Publications and research writing by M. Kaspul Anwar." />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-10 sm:py-12">
		<div class="max-w-4xl">
			<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
				Research & Writing
			</p>

			<h1
				class="mt-3 text-[2.8rem] leading-[0.94] font-extrabold tracking-[-0.07em] text-black sm:text-[4rem] md:text-[5rem]"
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
					class="h-12 w-full rounded-2xl border border-black/10 bg-white pr-4 pl-11 text-[15px] text-black transition outline-none placeholder:text-black/35 focus:border-black/20"
				/>
			</div>

			<div>
				<select
					bind:value={sortBy}
					class="h-12 w-full rounded-2xl border border-black/10 bg-white px-4 text-[15px] font-medium text-black transition outline-none focus:border-black/20"
				>
					<option value="newest">Newest first</option>
					<option value="oldest">Oldest first</option>
					<option value="title">Title A-Z</option>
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
								class="text-[1.45rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[2rem]"
							>
								{item.title}
							</h2>

							<div class="mt-3 flex flex-wrap gap-2">
								{#each getItemTags(item) as tag (`${item.title}-${tag}`)}
									<span
										class="inline-flex rounded-md bg-black/[0.04] px-2 py-1 text-[11px] font-semibold tracking-[0.12em] text-black/55 uppercase"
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
								href={resolve(item.href ?? '/publications')}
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
