<script lang="ts">
	import { resolve } from '$app/paths';
	import { featuredProjects, profile, publications, techStack, writings } from '$lib/data/site';
	import { ArrowUpRight, FileText, MessageCircle } from '@lucide/svelte';

	const latestProjects = featuredProjects.slice(0, 5);
	const latestWritings = writings.slice(0, 2);
	const latestPublications = publications.slice(0, 2);
</script>

<svelte:head>
	<title>{profile.name} - AI Engineer & Developer</title>
	<meta
		name="description"
		content="Projects, writing, publications, and technical work by M. Kaspul Anwar."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section
		class="flex min-h-[calc(100svh-73px)] items-center justify-center border-b border-black/10 py-10 sm:min-h-[calc(100svh-81px)] sm:py-12"
	>
		<div class="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
			<div
				class="inline-flex items-center rounded-full border border-black/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.24em] text-black/48 uppercase"
			>
				{profile.role}
			</div>

			<h1
				class="mt-6 max-w-[11ch] text-[3rem] leading-[0.9] font-extrabold tracking-[-0.08em] text-black sm:max-w-none sm:text-[4.3rem] md:text-[5.2rem]"
			>
				{profile.homeHeadline}
			</h1>

			<p class="mt-4 max-w-xl text-[15px] leading-7 text-black/56 sm:text-[16px]">
				{profile.homeDescription}
			</p>

			<div class="mt-8 flex flex-wrap items-center justify-center gap-3">
				<a
					href={resolve(profile.resume)}
					class="inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03]"
				>
					Resume
					<FileText size={16} strokeWidth={2} />
				</a>

				<a
					href={resolve(profile.assistant)}
					class="inline-flex items-center gap-2 rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03]"
				>
					Ask My Assistant
					<MessageCircle size={16} strokeWidth={2} />
				</a>
			</div>
		</div>
	</section>

	<section class="py-10 sm:py-12">
		<div>
			<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
				Tools I Use
			</p>
			<h2 class="mt-2 text-[1.75rem] font-extrabold tracking-[-0.05em] text-black">Tech Stack</h2>
		</div>

		<div class="mt-6 grid grid-cols-4 gap-x-3 gap-y-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8">
			{#each techStack as item (item.name)}
				<div class="flex flex-col items-center text-center">
					<div
						class="flex h-11 w-11 items-center justify-center rounded-[0.95rem] border border-black/12 bg-white"
					>
						<img
							src={item.icon}
							alt={item.name}
							class="h-5 w-5 object-contain opacity-60 grayscale"
							loading="lazy"
						/>
					</div>

					<p class="mt-2 text-[11px] leading-4 font-medium text-black/44">
						{item.name}
					</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="border-t border-black/10 py-10 sm:py-12">
		<div class="flex items-end justify-between gap-4">
			<div>
				<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
					Selected Work
				</p>
				<h2 class="mt-2 text-[1.9rem] font-extrabold tracking-[-0.05em] text-black">Projects</h2>
			</div>

			<a
				href={resolve('/projects')}
				class="text-sm font-semibold text-black/45 transition hover:text-black"
			>
				See all
			</a>
		</div>

		<div class="mt-7 divide-y divide-black/10 border-t border-black/10">
			{#each latestProjects as project (project.title)}
				<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
					<div class="text-[12px] font-medium text-black/42">
						{project.date}
					</div>

					<div class="mt-3 md:mt-0">
						<h3
							class="text-[1.45rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.9rem]"
						>
							{project.title}
						</h3>

						<div class="mt-3 flex flex-wrap gap-2">
							{#each project.tags as tag (`${project.title}-${tag}`)}
								<span
									class="inline-flex rounded-md bg-black/[0.04] px-2 py-1 text-[11px] font-semibold tracking-[0.12em] text-black/55 uppercase"
								>
									{tag}
								</span>
							{/each}
						</div>

						<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
							{project.description}
						</p>

						<a
							href={resolve(project.href)}
							class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-black/72 transition hover:text-black"
						>
							View details
							<ArrowUpRight size={15} strokeWidth={2} />
						</a>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section class="border-t border-black/10 py-10 sm:py-12">
		<div class="flex items-end justify-between gap-4">
			<div>
				<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
					Recent Writing
				</p>
				<h2 class="mt-2 text-[1.9rem] font-extrabold tracking-[-0.05em] text-black">Blog</h2>
			</div>

			<a
				href={resolve('/blog')}
				class="text-sm font-semibold text-black/45 transition hover:text-black"
			>
				See all
			</a>
		</div>

		<div class="mt-7 divide-y divide-black/10 border-t border-black/10">
			{#each latestWritings as item (item.title)}
				<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
					<div class="text-[12px] font-medium text-black/42">
						{item.date}
					</div>

					<div class="mt-3 md:mt-0">
						<h3
							class="text-[1.45rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.9rem]"
						>
							{item.title}
						</h3>

						<div class="mt-3 flex flex-wrap gap-2">
							{#each item.tags as tag (`${item.title}-${tag}`)}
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

						<a
							href={resolve(item.href)}
							class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-black/72 transition hover:text-black"
						>
							Read article
							<ArrowUpRight size={15} strokeWidth={2} />
						</a>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section class="border-t border-black/10 py-10 sm:py-12">
		<div class="flex items-end justify-between gap-4">
			<div>
				<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
					Research & Writing
				</p>
				<h2 class="mt-2 text-[1.9rem] font-extrabold tracking-[-0.05em] text-black">
					Publications
				</h2>
			</div>

			<a
				href={resolve('/publications')}
				class="text-sm font-semibold text-black/45 transition hover:text-black"
			>
				See all
			</a>
		</div>

		<div class="mt-7 divide-y divide-black/10 border-t border-black/10">
			{#each latestPublications as item (item.title)}
				<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
					<div class="text-[12px] font-medium text-black/42">
						{item.date}
					</div>

					<div class="mt-3 md:mt-0">
						<h3
							class="text-[1.45rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.9rem]"
						>
							{item.title}
						</h3>

						<div class="mt-3 flex flex-wrap gap-2">
							{#each item.tags as tag (`${item.title}-${tag}`)}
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

						<a
							href={resolve(item.href)}
							class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-black/72 transition hover:text-black"
						>
							View publication
							<ArrowUpRight size={15} strokeWidth={2} />
						</a>
					</div>
				</article>
			{/each}
		</div>
	</section>
</div>
