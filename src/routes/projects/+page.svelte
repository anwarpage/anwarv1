<script lang="ts">
	import { featuredProjects } from '$lib/data/site';
	import { Search, ArrowUpRight, Github } from '@lucide/svelte';

	type ProjectItem = {
		title: string;
		description: string;
		date?: string;
		tags?: string[];
		href?: string;
		meta?: string;
		image?: string;
		github?: string;
	};

	let query = '';
	let sortBy: 'newest' | 'oldest' | 'title' = 'newest';

	const items = featuredProjects as ProjectItem[];

	function getTags(item: ProjectItem) {
		if (item.tags?.length) return item.tags;
		if (item.meta) return item.meta.split(/·|\+|,/).map((tag) => tag.trim()).filter(Boolean);
		return [];
	}

	function getDateValue(date?: string) {
		if (!date) return 0;
		const parsed = Date.parse(date);
		return Number.isNaN(parsed) ? 0 : parsed;
	}

	$: filteredItems = items.filter((item) => {
		const q = query.trim().toLowerCase();
		if (!q) return true;

		const tags = getTags(item).join(' ').toLowerCase();
		return (
			item.title.toLowerCase().includes(q) ||
			item.description.toLowerCase().includes(q) ||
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
	<title>Projects — M. Kaspul Anwar</title>
	<meta
		name="description"
		content="Selected projects by M. Kaspul Anwar across AI, data, and modern web development."
	/>
</svelte:head>

<div class="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 xl:px-12">
	<section class="py-10 sm:py-12">
		<div class="flex items-end justify-between gap-4">
			<div class="max-w-4xl">
				<p class="nav-font text-[11px] font-semibold uppercase tracking-[0.24em] text-black/35">
					Selected Work
				</p>

				<h1
					class="mt-3 text-[2.8rem] font-extrabold leading-[0.94] tracking-[-0.07em] text-black sm:text-[4rem] md:text-[5rem]"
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
				<p class="text-[15px] text-black/55">No projects found.</p>
			</div>
		{:else}
			<div class="space-y-8 border-t border-black/10 pt-8 sm:space-y-10">
				{#each sortedItems as item (item.title)}
					<article class="grid gap-5 border-b border-black/10 pb-8 sm:pb-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
						<a
							href={item.href ?? '/projects'}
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
								<div class="flex aspect-[4/3] items-center justify-center text-sm font-medium text-black/35">
									No preview
								</div>
							{/if}
						</a>

						<div class="min-w-0">
							<p class="text-[12px] font-medium text-black/42">
								{item.date ?? 'Recent'}
							</p>

							<h2
								class="mt-3 text-[1.45rem] font-extrabold leading-tight tracking-[-0.05em] text-black sm:text-[2rem]"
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

							<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
								{item.description}
							</p>

							<div class="mt-5 flex flex-wrap items-center gap-4">
								<a
									href={item.href ?? '/projects'}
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