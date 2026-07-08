<script lang="ts">
	import { ArrowLeft, ArrowUpRight, CalendarDays, Github } from '@lucide/svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	$: project = data.project;
	$: projectHref =
		project.projectUrl && project.projectUrl !== '/projects'
			? project.projectUrl
			: `/projects/${project.slug}`;
	$: projectExternal = projectHref
		? projectHref.startsWith('http://') || projectHref.startsWith('https://')
		: false;
</script>

<svelte:head>
	<title>{project.title} - Projects - M. Kaspul Anwar</title>
	<meta name="description" content={project.overview} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 pb-16 sm:px-7 md:px-9 lg:px-10">
	<div class="py-8 sm:py-10">
		<a
			href="/projects"
			class="inline-flex items-center gap-2 text-[14px] font-semibold tracking-[-0.01em] text-black/62 transition hover:text-black"
		>
			<ArrowLeft size={16} strokeWidth={2.2} />
			Back to projects
		</a>

		<header class="mt-5" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
			<h1 class="text-[1.92rem] font-black tracking-[-0.05em] text-black sm:text-[2.45rem]">
				{project.title}
			</h1>

			<div class="project-meta-row mt-4">
				<span class="project-meta-item">
					<CalendarDays size={14} strokeWidth={2} />
					{project.dateLabel}
				</span>
				<span class="project-meta-pill">{project.projectType}</span>
			</div>
		</header>

		<div class="mt-9 grid gap-9 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.78fr)] lg:gap-10">
			<aside
				class="project-side order-2 lg:sticky lg:top-24 lg:order-1"
				data-aos="fade-right"
				data-aos-anchor-placement="top-bottom"
			>
				{#if projectHref || project.githubUrl}
					<section class="project-side-section">
						<h3 class="project-side-title">Links</h3>
						<div class="project-links-row mt-3">
							{#if projectHref}
								<a
									href={projectHref}
									target={projectExternal ? '_blank' : undefined}
									rel={projectExternal ? 'noopener noreferrer' : undefined}
									class="project-action-btn project-action-btn-primary"
								>
									View Project
									<ArrowUpRight size={15} strokeWidth={2} />
								</a>
							{/if}

							{#if project.githubUrl}
								<a
									href={project.githubUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="project-action-btn"
								>
									View GitHub
									<Github size={15} strokeWidth={2} />
								</a>
							{/if}
						</div>
					</section>
				{/if}

				{#if project.team.length > 0}
					<section class="project-side-section">
						<h3 class="project-side-title">Team</h3>
						<p class="fact-team mt-3">{project.team.join(', ')}</p>
					</section>
				{/if}

				{#if project.tags.length > 0}
					<section class="project-side-section">
						<h3 class="project-side-title">Tags</h3>
						<div class="fact-chips mt-3">
							{#each project.tags as tag}
								<span class="project-chip">{tag}</span>
							{/each}
						</div>
					</section>
				{/if}

				{#if project.techStack.length > 0}
					<section class="project-side-section">
						<h3 class="project-side-title">Tech Stack</h3>
						<div class="fact-chips mt-3">
							{#each project.techStack as stack}
								<span class="project-chip">{stack}</span>
							{/each}
						</div>
					</section>
				{/if}
			</aside>

			<div class="order-1 space-y-8 lg:order-2">
				{#if project.imageUrl}
					<figure class="project-hero" data-aos="zoom-in" data-aos-anchor-placement="top-bottom">
						<img
							src={project.imageUrl}
							alt={`${project.title} preview`}
							class="project-cover w-full object-cover"
						/>
					</figure>
				{/if}

				<article class="space-y-8">
					<section class="project-section" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
						<h2 class="project-section-title">Overview</h2>
						<p class="project-section-copy">{project.overview}</p>
					</section>

					<section class="project-section" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
						<h2 class="project-section-title">Problem to Solve</h2>
						<p class="project-section-copy">{project.goal}</p>
					</section>

					<section class="project-section" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
						<h2 class="project-section-title">Solution Approach</h2>
						<p class="project-section-copy">{project.solution}</p>
					</section>

					{#if project.impact}
						<section class="project-section" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
							<h2 class="project-section-title">Impact</h2>
							<p class="project-section-copy">{project.impact}</p>
						</section>
					{/if}
				</article>
			</div>
		</div>
	</div>
</div>

<style>
	.project-meta-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.55rem;
	}

	.project-meta-item {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.34rem 0.7rem;
		border-radius: 999px;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		background-color: rgb(var(--text-rgb) / 0.02);
		font-size: 0.74rem;
		font-weight: 700;
		color: rgb(var(--text-rgb) / 0.6);
	}

	.project-meta-pill {
		display: inline-flex;
		align-items: center;
		padding: 0.34rem 0.68rem;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		border-radius: 999px;
		background-color: rgb(var(--text-rgb) / 0.02);
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: rgb(var(--text-rgb) / 0.58);
	}

	.project-hero {
		overflow: hidden;
		border-radius: 1.15rem;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		background:
			linear-gradient(120deg, rgb(var(--accent-rgb) / 0.06), transparent 42%),
			rgb(var(--text-rgb) / 0.03);
	}

	.project-cover {
		display: block;
		aspect-ratio: 16 / 9.3;
	}

	.project-section {
		padding-top: 0;
	}

	.project-section-title {
		margin: 0;
		font-size: clamp(1.18rem, 1.55vw, 1.42rem);
		font-weight: 800;
		letter-spacing: -0.018em;
		line-height: 1.28;
		color: rgb(var(--text-rgb) / 0.95);
	}

	.project-side-title {
		font-size: 0.8rem;
		font-weight: 800;
		letter-spacing: 0.09em;
		text-transform: uppercase;
		color: rgb(var(--accent-rgb) / 0.95);
	}

	.project-section-copy,
	.fact-team {
		margin-top: 0.76rem;
		font-size: 0.99rem;
		line-height: 1.9;
		color: rgb(var(--text-rgb) / 0.8);
	}

	.project-links-row {
		display: grid;
		gap: 0.62rem;
		padding-top: 0.1rem;
	}

	.project-action-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		padding: 0.58rem 0.88rem;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		border-radius: 0.8rem;
		background-color: var(--surface);
		color: rgb(var(--text-rgb) / 0.72);
		font-size: 0.83rem;
		font-weight: 700;
		line-height: 1;
		text-decoration: none;
		transition:
			color 140ms ease,
			border-color 140ms ease,
			background-color 140ms ease;
	}

	.project-action-btn:hover {
		color: rgb(var(--accent-rgb) / 0.95);
		border-color: rgb(var(--accent-rgb) / 0.32);
		background-color: rgb(var(--accent-rgb) / 0.08);
	}

	.project-action-btn-primary {
		border-color: rgb(var(--accent-rgb) / 0.34);
		background-color: rgb(var(--accent-rgb) / 0.1);
		color: rgb(var(--accent-rgb) / 0.95);
	}

	.project-side .project-action-btn {
		width: 100%;
		justify-content: space-between;
	}

	.project-side {
		display: grid;
		gap: 1.35rem;
		align-self: start;
	}

	.project-side-section {
		padding-top: 1rem;
	}

	.fact-chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.project-chip {
		display: inline-flex;
		align-items: center;
		padding: 0.34rem 0.62rem;
		border: 1px solid rgb(var(--text-rgb) / 0.13);
		border-radius: 0.62rem;
		background-color: rgb(var(--text-rgb) / 0.02);
		font-size: 0.72rem;
		font-weight: 700;
		line-height: 1.25;
		color: rgb(var(--text-rgb) / 0.68);
	}

	@media (max-width: 640px) {
		.project-cover {
			aspect-ratio: 16 / 9.9;
		}

		.project-section-copy,
		.fact-team {
			font-size: 0.95rem;
			line-height: 1.82;
		}
	}
</style>
