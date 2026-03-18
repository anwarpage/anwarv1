<script lang="ts">
	import { resolve } from '$app/paths';
	import { featuredProjects } from '$lib/data/site';
	import { getItemTags, sortContentItems, type SortBy } from '$lib/utils/content-list';
	import { Search, ArrowUpRight, Github } from '@lucide/svelte';

	type ProjectItem = {
		title: string;
		description: string;
		date?: string;
		tags?: readonly string[];
		href?: '/projects';
		meta?: string;
		image?: string;
		github?: string;
	};

	let query = '';
	let sortBy: SortBy = 'newest';

	const items: readonly ProjectItem[] = featuredProjects;

	$: filteredItems = items.filter((item) => {
		const q = query.trim().toLowerCase();
		if (!q) return true;

		const tags = getItemTags(item).join(' ').toLowerCase();
		return (
			item.title.toLowerCase().includes(q) ||
			item.description.toLowerCase().includes(q) ||
			tags.includes(q) ||
			(item.date ?? '').toLowerCase().includes(q)
		);
	});

	$: sortedItems = sortContentItems(filteredItems, sortBy);
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->`n

<svelte:head>
	<title>Projects - M. Kaspul Anwar</title>
	<meta
		name="description"
		content="Selected projects by M. Kaspul Anwar across AI, data, and modern web development."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-10 sm:py-12">
		<div class="flex items-end justify-between gap-4">
			<div class="max-w-4xl">
				<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
					Selected Work
				</p>

				<h1
					class="mt-3 text-[2.8rem] leading-[0.94] font-extrabold tracking-[-0.07em] text-black sm:text-[4rem] md:text-[5rem]"
				>
					All Projects
				</h1>
			</div>

			<a
				href="https://github.com/mkaspulanwar"
				target="_blank"
				rel="noreferrer"
				class="hidden items-center gap-2 rounded-2xl border border-black/10 px-4 py-3 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03] sm:inline-flex"
			>
				GitHub
				<Github size={16} strokeWidth={2} />
			</a>
		</div>

		<div class="mt-6 sm:hidden">
			<a
				href="https://github.com/mkaspulanwar"
				target="_blank"
				rel="noreferrer"
				class="inline-flex items-center gap-2 rounded-2xl border border-black/10 px-4 py-3 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03]"
			>
				GitHub
				<Github size={16} strokeWidth={2} />
			</a>
		</div>

		<div class="mt-8 grid gap-3 md:grid-cols-[minmax(0,1fr)_190px]">
			<div class="relative">
				<div class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-black/35">
					<Search size={16} strokeWidth={2} />
				</div>

				<input
					bind:value={query}
					type="text"
					placeholder="Search projects, tags, or dates"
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
				<p class="text-[15px] text-black/55">No projects found.</p>
			</div>
		{:else}
			<div class="space-y-8 border-t border-black/10 pt-8 sm:space-y-10">
				{#each sortedItems as item (item.title)}
					<article
						class="grid gap-5 border-b border-black/10 pb-8 sm:pb-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8"
					>
						<a
							href={resolve(item.href ?? '/projects')}
							class="block overflow-hidden rounded-[1.6rem] border border-black/10 bg-black/[0.02]"
						>
							{#if item.image}
								<img
									src={item.image}
									alt={item.title}
									class="aspect-[4/3] w-full object-cover transition duration-300 hover:scale-[1.02]"
									loading="lazy"
								/>
							{:else}
								<div
									class="flex aspect-[4/3] items-center justify-center text-sm font-medium text-black/35"
								>
									No preview
								</div>
							{/if}
						</a>

						<div class="min-w-0">
							<p class="text-[12px] font-medium text-black/42">
								{item.date ?? 'Recent'}
							</p>

							<h2
								class="mt-3 text-[1.45rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[2rem]"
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

							<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
								{item.description}
							</p>

							<div class="mt-5 flex flex-wrap items-center gap-4">
								<a
									href={resolve(item.href ?? '/projects')}
									class="inline-flex items-center gap-2 text-sm font-semibold text-black/72 transition hover:text-black"
								>
									View project
									<ArrowUpRight size={15} strokeWidth={2} />
								</a>

								{#if item.github}
									<a
										href={item.github}
										target="_blank"
										rel="noreferrer"
										class="inline-flex items-center gap-2 text-sm font-semibold text-black/52 transition hover:text-black"
									>
										GitHub
										<Github size={15} strokeWidth={2} />
									</a>
								{/if}
							</div>
						</div>
					</article>
				{/each}
			</div>
		{/if}
	</section>
</div>
