<script lang="ts">
	import { featuredProjects, profile, publications, techStack, writings } from '$lib/data/site';
</script>

<svelte:head>
	<title>Home — anwarz.dev</title>
</svelte:head>

<div class="xl:grid xl:grid-cols-[minmax(0,1fr)_360px]">
	<section class="min-w-0">
		<div class="border-b border-black/8 px-5 py-5 md:px-8 xl:px-12">
			<p class="text-[11px] uppercase tracking-[0.24em] text-black/35">Home</p>
		</div>

		<div class="px-5 py-8 md:px-8 md:py-10 xl:px-12 xl:py-12">
			<div class="mx-auto max-w-5xl">
				<div class="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
					<div>
						<div class="mx-auto w-full max-w-[280px] lg:mx-0">
							<img
								src="/profile.jpg"
								alt="Portrait of M. Kaspul Anwar"
								class="aspect-[4/5] w-full border border-black/8 object-cover"
							/>

							<div class="mt-6 border-t border-black/8 pt-4">
								<div class="space-y-3 text-sm">
									<a
										href={profile.github}
										target="_blank"
										rel="noreferrer"
										class="flex items-center justify-between border-b border-black/8 pb-3 text-black/72 transition hover:text-black"
									>
										<span>GitHub</span>
										<span class="text-black/28">↗</span>
									</a>

									<a
										href={profile.linkedin}
										target="_blank"
										rel="noreferrer"
										class="flex items-center justify-between border-b border-black/8 pb-3 text-black/72 transition hover:text-black"
									>
										<span>LinkedIn</span>
										<span class="text-black/28">↗</span>
									</a>

									<a
										href={`mailto:${profile.email}`}
										class="flex items-center justify-between border-b border-black/8 pb-3 text-black/72 transition hover:text-black"
									>
										<span>Email</span>
										<span class="text-black/28">↗</span>
									</a>

									<a
										href={profile.resume}
										target="_blank"
										rel="noreferrer"
										class="flex items-center justify-between border-b border-black pb-3 font-medium text-black transition hover:opacity-70"
									>
										<span>Download Resume</span>
										<span>↓</span>
									</a>
								</div>
							</div>
						</div>
					</div>

					<div class="min-w-0">
						<p class="text-[11px] uppercase tracking-[0.24em] text-black/35">Profile</p>

						<h1 class="mt-4 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.06em] md:text-7xl xl:text-[6rem]">
							M. Kaspul Anwar
						</h1>

						<div class="mt-6 border-t border-black/8 pt-5">
							<p class="text-[1.2rem] text-black/78">{profile.role}</p>
							<p class="mt-1 text-sm text-black/45">{profile.location}</p>
						</div>

						<div class="mt-8 max-w-3xl space-y-4">
							<p class="text-[20px] leading-9 text-black/80">
								{profile.intro}
							</p>
							<p class="text-[16px] leading-8 text-black/58">
								{profile.description}
							</p>
						</div>
					</div>
				</div>

				<div class="mt-12 border-t border-black/8 pt-8">
					<p class="text-[11px] uppercase tracking-[0.22em] text-black/35">Tech stack</p>
					<h2 class="mt-2 text-[1.65rem] font-semibold tracking-[-0.03em]">Tools I use</h2>

					<div class="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[15px] text-black/70">
						{#each techStack as item}
							<span class="border-b border-black/12 pb-1">{item}</span>
						{/each}
					</div>
				</div>

				<div class="mt-12 border-t border-black/8 pt-8">
					<div class="flex items-end justify-between gap-4">
						<div>
							<p class="text-[11px] uppercase tracking-[0.24em] text-black/35">Selected work</p>
							<h2 class="mt-3 text-[2rem] font-semibold tracking-[-0.04em]">Projects</h2>
						</div>
						<a href="/project" class="text-sm text-black/45 hover:text-black">See all</a>
					</div>

					<div class="mt-8 divide-y divide-black/8 border-t border-black/8">
						{#each featuredProjects as project}
							<article class="grid gap-4 py-6 md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
								<div class="text-[11px] uppercase tracking-[0.22em] text-black/35">
									{project.meta}
								</div>

								<div>
									<h3 class="text-[28px] font-semibold leading-tight tracking-[-0.04em]">
										{project.title}
									</h3>
									<p class="mt-3 max-w-2xl text-[16px] leading-8 text-black/58">
										{project.description}
									</p>
									<a
										href="/project"
										class="mt-4 inline-block text-sm text-black/72 underline decoration-black/20 underline-offset-4 hover:text-black"
									>
										View details
									</a>
								</div>
							</article>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</section>

	<aside class="border-t border-black/8 px-5 py-8 md:px-8 xl:border-l xl:border-t-0 xl:px-10 xl:py-12">
		<div class="space-y-12">
			<section>
				<div class="flex items-center justify-between">
					<h3 class="text-lg font-semibold">Writing</h3>
					<a href="/writing" class="text-sm text-black/45 hover:text-black">See all</a>
				</div>

				<div class="mt-6 divide-y divide-black/8 border-t border-black/8">
					{#each writings as item}
						<a href="/writing" class="block py-5">
							<p class="text-[16px] font-medium leading-7 text-black">
								{item.title}
							</p>
							<p class="mt-2 text-sm text-black/42">{item.meta}</p>
						</a>
					{/each}
				</div>
			</section>

			<section>
				<div class="flex items-center justify-between">
					<h3 class="text-lg font-semibold">Publications</h3>
					<a href="/publish" class="text-sm text-black/45 hover:text-black">See all</a>
				</div>

				<div class="mt-6 divide-y divide-black/8 border-t border-black/8">
					{#each publications as item}
						<a href="/publish" class="block py-5">
							<p class="text-[16px] font-medium leading-7 text-black">
								{item.title}
							</p>
							<p class="mt-2 text-sm text-black/42">{item.meta}</p>
						</a>
					{/each}
				</div>
			</section>
		</div>
	</aside>
</div>