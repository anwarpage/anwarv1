<script lang="ts">
	import { featuredProjects, profile, publications, techStack, writings } from '$lib/data/site';
	import {
		Github,
		Linkedin,
		Mail,
		Download,
		ArrowUpRight,
		BookOpenText,
		FlaskConical
	} from '@lucide/svelte';

	const techIcons: Record<string, string> = {
		Python: 'https://cdn.simpleicons.org/python',
		PyTorch: 'https://cdn.simpleicons.org/pytorch',
		TensorFlow: 'https://cdn.simpleicons.org/tensorflow',
		'Scikit-learn': 'https://cdn.simpleicons.org/scikitlearn',
		SvelteKit: 'https://cdn.simpleicons.org/svelte',
		TypeScript: 'https://cdn.simpleicons.org/typescript',
		'Tailwind CSS': 'https://cdn.simpleicons.org/tailwindcss',
		PostgreSQL: 'https://cdn.simpleicons.org/postgresql',
		Git: 'https://cdn.simpleicons.org/git',
		Vercel: 'https://cdn.simpleicons.org/vercel'
	};
</script>

<svelte:head>
	<title>Home — anwarz.dev</title>
</svelte:head>

<div class="mx-auto max-w-[1480px] px-5 md:px-8 xl:px-10">
	<div class="grid gap-0 xl:grid-cols-[minmax(0,1fr)_340px]">
		<section class="min-w-0 xl:border-r xl:border-black/10 xl:pr-12">
			<div class="py-8 md:py-10">
				<p class="nav-font text-[11px] font-semibold uppercase tracking-[0.24em] text-black/35">
					Home
				</p>
			</div>

			<div class="pb-12 md:pb-16">
				<div class="grid gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
					<div>
						<div class="mx-auto w-full max-w-[300px] lg:mx-0">
							<img
								src="/profile.jpg"
								alt="Portrait of M. Kaspul Anwar"
								class="aspect-[4/5] w-full rounded-[28px] border border-black/10 object-cover"
							/>

							<div class="mt-6 space-y-3">
								<a
									href={profile.resume}
									target="_blank"
									rel="noreferrer"
									class="nav-font flex items-center justify-between rounded-2xl border border-black/14 px-4 py-3 text-sm font-semibold text-black transition hover:border-black/22 hover:bg-black/[0.025]"
								>
									<span class="flex items-center gap-3">
										<Download size={16} strokeWidth={2} />
										Download CV
									</span>
									<ArrowUpRight size={15} strokeWidth={2} />
								</a>

								<a
									href={profile.github}
									target="_blank"
									rel="noreferrer"
									class="nav-font flex items-center justify-between rounded-2xl border border-black/10 px-4 py-3 text-sm font-semibold text-black/78 transition hover:border-black/18 hover:bg-black/[0.02] hover:text-black"
								>
									<span class="flex items-center gap-3">
										<Github size={16} strokeWidth={2} />
										GitHub
									</span>
									<ArrowUpRight size={15} strokeWidth={2} />
								</a>

								<a
									href={profile.linkedin}
									target="_blank"
									rel="noreferrer"
									class="nav-font flex items-center justify-between rounded-2xl border border-black/10 px-4 py-3 text-sm font-semibold text-black/78 transition hover:border-black/18 hover:bg-black/[0.02] hover:text-black"
								>
									<span class="flex items-center gap-3">
										<Linkedin size={16} strokeWidth={2} />
										LinkedIn
									</span>
									<ArrowUpRight size={15} strokeWidth={2} />
								</a>

								<a
									href={`mailto:${profile.email}`}
									class="nav-font flex items-center justify-between rounded-2xl border border-black/10 px-4 py-3 text-sm font-semibold text-black/78 transition hover:border-black/18 hover:bg-black/[0.02] hover:text-black"
								>
									<span class="flex items-center gap-3">
										<Mail size={16} strokeWidth={2} />
										Email
									</span>
									<ArrowUpRight size={15} strokeWidth={2} />
								</a>
							</div>
						</div>
					</div>

					<div class="min-w-0">
						<p class="nav-font text-[11px] font-semibold uppercase tracking-[0.24em] text-black/35">
							Profile
						</p>

						<h1 class="mt-4 max-w-4xl text-5xl font-extrabold leading-[0.94] tracking-[-0.07em] md:text-7xl xl:text-[5.9rem]">
							M. Kaspul Anwar
						</h1>

						<div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-black/10 pt-5">
							<p class="nav-font text-[1.12rem] font-semibold text-black/82">{profile.role}</p>
							<span class="hidden text-black/25 md:inline">•</span>
							<p class="text-sm text-black/48">{profile.location}</p>
						</div>

						<div class="mt-8 max-w-3xl space-y-4">
							<p class="text-[21px] leading-10 text-black/82">
								{profile.intro}
							</p>
							<p class="text-[16px] leading-8 text-black/60">
								{profile.description}
							</p>
						</div>

						<div class="mt-10 border-t border-black/10 pt-7">
                            <div class="flex items-center gap-3">
                                <FlaskConical size={18} strokeWidth={2} />
                                <h2 class="nav-font text-[1.5rem] font-extrabold tracking-[-0.03em]">
                                    Tech Stack
                                </h2>
                            </div>

                            <div class="mt-6 grid grid-cols-3 gap-x-4 gap-y-5 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                                {#each techStack as item}
                                    <div class="group flex flex-col items-center text-center">
                                        <div
                                            class="flex h-12 w-12 items-center justify-center rounded-[14px] border border-black/12 bg-white transition duration-200 group-hover:border-black/20 group-hover:bg-black/[0.02]"
                                        >
                                            <img
                                                src={techIcons[item]}
                                                alt={item}
                                                class="h-5 w-5 object-contain opacity-65 grayscale transition duration-200 group-hover:opacity-100 group-hover:grayscale-0"
                                                loading="lazy"
                                            />
                                        </div>

                                        <p class="nav-font mt-2 text-[12px] font-semibold leading-4 text-black/38 transition duration-200 group-hover:text-black/72">
                                            {item}
                                        </p>
                                    </div>
                                {/each}
                            </div>
                        </div>
					</div>
				</div>

				<div class="mt-16 border-t border-black/10 pt-8">
					<div class="flex items-center justify-between gap-4">
						<div class="flex items-center gap-3">
							<BookOpenText size={18} strokeWidth={2} />
							<div>
								<p class="nav-font text-[11px] font-semibold uppercase tracking-[0.24em] text-black/35">
									Selected work
								</p>
								<h2 class="mt-2 text-[2rem] font-extrabold tracking-[-0.05em]">Projects</h2>
							</div>
						</div>

						<a href="/project" class="nav-font text-sm font-semibold text-black/48 hover:text-black">
							See all
						</a>
					</div>

					<div class="mt-8 divide-y divide-black/10 border-t border-black/10">
						{#each featuredProjects as project}
							<article class="grid gap-4 py-7 md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
								<div class="nav-font text-[11px] font-semibold uppercase tracking-[0.22em] text-black/35">
									{project.meta}
								</div>

								<div>
									<h3 class="text-[29px] font-extrabold leading-tight tracking-[-0.05em]">
										{project.title}
									</h3>
									<p class="mt-3 max-w-2xl text-[16px] leading-8 text-black/58">
										{project.description}
									</p>
									<a
										href="/project"
										class="nav-font mt-5 inline-flex items-center gap-2 text-sm font-semibold text-black/72 hover:text-black"
									>
										View details
										<ArrowUpRight size={15} strokeWidth={2} />
									</a>
								</div>
							</article>
						{/each}
					</div>
				</div>
			</div>
		</section>

		<aside class="border-t border-black/10 pt-10 xl:border-t-0 xl:pl-10">
			<div class="space-y-12">
				<section>
					<div class="flex items-center justify-between">
						<h3 class="nav-font text-[1.25rem] font-extrabold tracking-[-0.03em]">Writing</h3>
						<a href="/writing" class="nav-font text-sm font-semibold text-black/48 hover:text-black">
							See all
						</a>
					</div>

					<div class="mt-6 divide-y divide-black/10 border-t border-black/10">
						{#each writings as item}
							<a href="/writing" class="block py-5 transition hover:translate-x-[2px]">
								<p class="text-[16px] font-bold leading-7 text-black">
									{item.title}
								</p>
								<p class="nav-font mt-2 text-sm font-medium text-black/42">{item.meta}</p>
							</a>
						{/each}
					</div>
				</section>

				<section>
					<div class="flex items-center justify-between">
						<h3 class="nav-font text-[1.25rem] font-extrabold tracking-[-0.03em]">Publications</h3>
						<a href="/publish" class="nav-font text-sm font-semibold text-black/48 hover:text-black">
							See all
						</a>
					</div>

					<div class="mt-6 divide-y divide-black/10 border-t border-black/10">
						{#each publications as item}
							<a href="/publish" class="block py-5 transition hover:translate-x-[2px]">
								<p class="text-[16px] font-bold leading-7 text-black">
									{item.title}
								</p>
								<p class="nav-font mt-2 text-sm font-medium text-black/42">{item.meta}</p>
							</a>
						{/each}
					</div>
				</section>
			</div>
		</aside>
	</div>
</div>