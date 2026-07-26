<script lang="ts">
	import { resolve } from '$app/paths';
	import { homeSectionCopy, homeTechStackItems } from '$lib/content/home';
	import { profile } from '$lib/config/site';
	import { siteSeo, toAbsoluteUrl } from '$lib/config/seo';
	import { ArrowRight, ArrowUpRight, FileText, FolderOpen } from '@lucide/svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	type ProjectItem = PageData['latestProjects'][number];
	type BlogItem = PageData['latestPosts'][number];

	let failedIcons: Record<string, boolean> = {};

	const setIconFailed = (name: string) => {
		failedIcons = {
			...failedIcons,
			[name]: true
		};
	};

	const getVisibleProjectTags = (project: ProjectItem) => project.tags.slice(0, 2);
	const getVisibleBlogTags = (post: BlogItem) => post.tags.slice(0, 2);
</script>

<svelte:head>
	<title>{siteSeo.defaultTitle}</title>
	<meta name="description" content={siteSeo.description} />
	<meta property="og:type" content="profile" />
	<meta property="og:title" content={siteSeo.defaultTitle} />
	<meta property="og:description" content={siteSeo.description} />
	<meta property="profile:first_name" content="Kaspul" />
	<meta property="profile:last_name" content="Anwar" />
	<meta name="twitter:title" content={siteSeo.defaultTitle} />
	<meta name="twitter:description" content={siteSeo.description} />
	<meta name="twitter:url" content={toAbsoluteUrl('/')} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section
		class="hero-section flex min-h-[calc(100svh-73px)] items-center sm:min-h-[calc(100svh-81px)]"
	>
		<div class="hero-copy mx-auto max-w-4xl text-center">
			<div class="hero-intro">
				<p class="hero-name nav-font">{profile.name}</p>
				<span class="hero-intro-divider" aria-hidden="true"></span>
				<p class="hero-role type-data">{profile.role}</p>
			</div>

			<h1 class="hero-title font-extrabold text-black">
				{profile.homeHeadline}
			</h1>

			<p class="hero-description type-body-lg mx-auto mt-5 max-w-2xl text-black/58">
				{profile.homeDescription}
			</p>

			<div class="hero-actions mt-7 flex flex-wrap items-center justify-center gap-3">
				<a
					href={resolve('/projects')}
					class="hero-action hero-btn-primary inline-flex items-center justify-center gap-2 rounded-[0.85rem] border px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none"
				>
					<FolderOpen size={15} strokeWidth={2.1} />
					Explore Projects
				</a>

				<a
					href={resolve(profile.resume)}
					class="hero-action hero-btn-secondary inline-flex items-center justify-center gap-2 rounded-[0.85rem] border px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none"
				>
					<FileText size={15} strokeWidth={2.1} />
					{homeSectionCopy.viewResumeLabel}
				</a>
			</div>
		</div>
	</section>

	<section class="py-10 sm:py-12">
		<div>
			<h2 class="type-section-title text-black">{homeSectionCopy.techStackTitle}</h2>
		</div>

		<div class="mt-6 grid grid-cols-4 gap-x-2 gap-y-4 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-9">
			{#each homeTechStackItems as item (item.name)}
				<div class="group flex flex-col items-center text-center">
					<div
						class="tech-icon-shell flex h-[3.5rem] w-[3.5rem] items-center justify-center rounded-[1rem]"
					>
						{#if failedIcons[item.name]}
							<span class="tech-fallback">{item.fallback}</span>
						{:else}
							<img
								src={item.icon}
								alt={item.name}
								class="tech-icon-image h-[1.58rem] w-[1.58rem] object-contain sm:h-[1.62rem] sm:w-[1.62rem]"
								style={`--tech-icon-scale:${item.scale ?? 1};--tech-gray-light:${item.grayLight ?? 0.95};--tech-gray-dark:${item.grayDark ?? 1.14};--tech-contrast-light:${item.contrastLight ?? 1.03};--tech-contrast-dark:${item.contrastDark ?? 1.07};--tech-dark-invert:${item.darkInvert ? 1 : 0};`}
								loading="lazy"
								on:error={() => setIconFailed(item.name)}
							/>
						{/if}
					</div>

					<p
						class="type-data mt-2 text-[11px] leading-[1.25] font-semibold tracking-[0.03em] text-black/50 sm:text-[12px]"
					>
						{item.name}
					</p>
				</div>
			{/each}
		</div>
	</section>

	<section class="py-10 sm:py-12">
		<h2 class="type-section-title text-black">{homeSectionCopy.latestProjectsTitle}</h2>

		<div class="latest-projects-grid mt-6">
			{#each data.latestProjects as project}
				<article class="latest-project-card">
					<a href={resolve(`/projects/${project.slug}`)} class="latest-project-image-link">
						<img
							src={project.imageUrl ?? '/documents/profile.jpg'}
							alt={`${project.title} preview`}
							class="latest-project-image"
							loading="lazy"
						/>
					</a>

					<div class="pt-4">
						<p class="type-data text-[12px] font-medium text-black/46">{project.dateLabel}</p>

						<h3 class="latest-project-title mt-2 text-black">
							<a href={resolve(`/projects/${project.slug}`)}>{project.title}</a>
						</h3>

						<p class="latest-project-description type-body-compact mt-2 text-black/56">
							{project.description}
						</p>

						<div class="mt-3 flex flex-wrap gap-2">
							{#each getVisibleProjectTags(project) as tag}
								<span class="latest-project-tag">{tag}</span>
							{/each}
						</div>

						<a
							href={resolve(`/projects/${project.slug}`)}
							class="latest-project-action mt-4 inline-flex items-center gap-2 text-sm font-semibold"
						>
							{homeSectionCopy.viewProjectLabel}
							<ArrowUpRight size={15} strokeWidth={2.1} />
						</a>
					</div>
				</article>
			{/each}
		</div>

		<div class="mt-7 flex justify-center">
			<a href={resolve('/projects')} class="view-all-projects-btn">
				{homeSectionCopy.viewAllProjectsLabel}
				<ArrowRight size={15} strokeWidth={2.1} />
			</a>
		</div>
	</section>

	<section class="py-10 sm:py-12">
		<h2 class="type-section-title text-black">{homeSectionCopy.latestBlogTitle}</h2>

		<div class="latest-blog-grid mt-6">
			{#each data.latestPosts as post, index (post.slug)}
				<article class="latest-blog-card">
					<div class="latest-blog-meta">
						<span class="latest-blog-index">{String(index + 1).padStart(2, '0')}</span>
						<p class="type-data text-[12px] font-medium text-black/46">{post.dateLabel}</p>
					</div>

					<div class="latest-blog-content">
						<h3 class="latest-blog-title text-black">
							<a href={resolve(`/blog/${post.slug}`)}>{post.title}</a>
						</h3>

						<p class="latest-blog-description type-body-compact mt-2 text-black/56">
							{post.description}
						</p>

						<div class="mt-3 flex flex-wrap gap-2">
							{#each getVisibleBlogTags(post) as tag}
								<span class="latest-blog-tag">{tag}</span>
							{/each}
						</div>
					</div>

					<a
						href={resolve(`/blog/${post.slug}`)}
						class="latest-blog-action inline-flex items-center gap-2 text-sm font-semibold"
					>
						{homeSectionCopy.readArticleLabel}
						<ArrowUpRight size={15} strokeWidth={2.1} />
					</a>
				</article>
			{/each}
		</div>

		<div class="mt-7 flex justify-center">
			<a href={resolve('/blog')} class="view-all-blog-btn">
				{homeSectionCopy.viewAllBlogLabel}
				<ArrowRight size={15} strokeWidth={2.1} />
			</a>
		</div>
	</section>

	<section class="py-10 sm:py-12">
		<div class="hire-panel mx-auto max-w-3xl rounded-[1rem] px-6 py-7 text-center sm:px-8 sm:py-9">
			<div class="mx-auto w-fit rounded-full p-1.5">
				<img
					src="/documents/profile-closeup.jpg"
					alt={`Portrait of ${profile.name}`}
					class="hire-avatar h-[4.5rem] w-[4.5rem] rounded-full object-cover sm:h-[5rem] sm:w-[5rem]"
				/>
			</div>

			<h2 class="type-section-title mt-4 leading-[1] text-black">
				{homeSectionCopy.availabilityTitle}
			</h2>
			<p class="type-body-lg mx-auto mt-4 max-w-2xl text-black/58">
				{homeSectionCopy.availabilityDescription}
			</p>

			<div class="mt-7 flex flex-wrap items-center justify-center gap-3">
				<a
					href={resolve(profile.contact)}
					class="hire-btn-primary inline-flex items-center justify-center gap-2 rounded-[0.85rem] border px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none"
				>
					{homeSectionCopy.getInTouchLabel}
					<ArrowUpRight size={15} strokeWidth={2.1} />
				</a>

				<a
					href={resolve(profile.resume)}
					class="hire-btn-secondary inline-flex items-center justify-center gap-2 rounded-[0.85rem] border px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none"
				>
					{homeSectionCopy.viewResumeLabel}
				</a>
			</div>
		</div>
	</section>
</div>

<style>
	.hero-title {
		max-width: 13ch;
		margin-inline: auto;
		font-size: clamp(2.75rem, 8vw, 5.5rem);
		line-height: 0.98;
		letter-spacing: -0.085em;
	}

	.hero-intro {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.45rem;
		margin-bottom: 1.65rem;
	}

	.hero-name,
	.hero-role {
		font-size: 0.69rem;
		font-weight: 700;
		letter-spacing: 0.15em;
		text-transform: uppercase;
	}

	.hero-name {
		color: rgb(var(--text-rgb) / 0.78);
	}

	.hero-role {
		color: rgb(var(--accent-rgb));
	}

	.hero-intro-divider {
		display: block;
		width: 1.8rem;
		height: 1px;
		background-color: rgb(var(--text-rgb) / 0.22);
	}

	.hero-description {
		line-height: 1.7;
	}

	.hero-actions {
		flex-direction: column;
		width: min(100%, 15.5rem);
		margin-inline: auto;
	}

	.hero-action {
		width: 100%;
	}

	.hero-btn-primary {
		border-color: rgb(var(--accent-rgb) / 0.55);
		background-color: rgb(var(--accent-rgb) / 0.15);
		color: rgb(var(--accent-rgb));
	}

	.hero-btn-primary:hover {
		border-color: rgb(var(--accent-rgb) / 0.72);
		background-color: rgb(var(--accent-rgb) / 0.24);
	}

	.hero-btn-secondary {
		border-color: rgb(var(--text-rgb) / 0.16);
		background-color: rgb(var(--surface-rgb) / 0.88);
		color: rgb(var(--text-rgb) / 0.74);
	}

	.hero-btn-secondary:hover {
		border-color: rgb(var(--accent-rgb) / 0.5);
		background-color: rgb(var(--accent-rgb) / 0.08);
		color: rgb(var(--accent-rgb));
	}

	.latest-projects-grid {
		display: grid;
		gap: 1.25rem;
	}

	.latest-project-card {
		min-width: 0;
	}

	.latest-project-image-link {
		display: block;
		overflow: hidden;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		border-radius: 0.9rem;
		background-color: rgb(var(--text-rgb) / 0.025);
		transition: border-color 180ms ease;
	}

	.latest-project-image {
		width: 100%;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		transition: transform 220ms ease;
	}

	.latest-project-image-link:hover {
		border-color: rgb(var(--accent-rgb) / 0.38);
	}

	.latest-project-image-link:hover .latest-project-image {
		transform: scale(1.018);
	}

	.latest-project-title {
		font-family: var(--font-heading);
		font-size: 1.08rem;
		line-height: 1.25;
		font-weight: 800;
		letter-spacing: -0.035em;
	}

	.latest-project-title a:hover {
		color: rgb(var(--accent-rgb));
	}

	.latest-project-description {
		display: -webkit-box;
		overflow: hidden;
		-webkit-box-orient: vertical;
		line-clamp: 3;
		-webkit-line-clamp: 3;
	}

	.latest-project-tag {
		display: inline-flex;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 0.38rem;
		padding: 0.3rem 0.46rem;
		color: rgb(var(--text-rgb) / 0.54);
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.latest-project-action {
		color: rgb(var(--accent-rgb));
	}

	.latest-project-action:hover {
		color: rgb(var(--accent-rgb) / 0.78);
	}

	.view-all-projects-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.48rem;
		border: 1px solid rgb(var(--accent-rgb) / 0.38);
		border-radius: 0.8rem;
		padding: 0.72rem 0.92rem;
		background-color: rgb(var(--accent-rgb) / 0.1);
		color: rgb(var(--accent-rgb));
		font-size: 0.84rem;
		font-weight: 700;
		transition:
			border-color 180ms ease,
			background-color 180ms ease;
	}

	.view-all-projects-btn:hover {
		border-color: rgb(var(--accent-rgb) / 0.62);
		background-color: rgb(var(--accent-rgb) / 0.17);
	}

	.latest-blog-action:hover {
		color: rgb(var(--accent-rgb) / 0.76);
	}

	.latest-blog-grid {
		display: grid;
		gap: 0.7rem;
	}

	.latest-blog-card {
		display: grid;
		gap: 0.95rem;
		min-width: 0;
		border: 1px solid transparent;
		border-radius: 0.9rem;
		padding: 1rem;
		background-color: rgb(var(--text-rgb) / 0.018);
		transition:
			border-color 180ms ease,
			background-color 180ms ease;
	}

	.latest-blog-card:hover {
		border-color: rgb(var(--accent-rgb) / 0.12);
		background-color: rgb(var(--accent-rgb) / 0.025);
	}

	.latest-blog-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
	}

	.latest-blog-index {
		font-family: var(--font-mono);
		color: rgb(var(--accent-rgb) / 0.88);
		font-size: 0.72rem;
		font-weight: 800;
		letter-spacing: 0.16em;
	}

	.latest-blog-title {
		font-family: var(--font-heading);
		font-size: 1.08rem;
		line-height: 1.35;
		font-weight: 800;
		letter-spacing: -0.035em;
	}

	.latest-blog-title a:hover {
		color: rgb(var(--accent-rgb));
	}

	.latest-blog-description {
		display: -webkit-box;
		overflow: hidden;
		-webkit-box-orient: vertical;
		line-clamp: 3;
		-webkit-line-clamp: 3;
	}

	.latest-blog-tag {
		display: inline-flex;
		border-radius: 999px;
		padding: 0.32rem 0.5rem;
		background-color: rgb(var(--accent-rgb) / 0.1);
		color: rgb(var(--accent-rgb) / 0.9);
		font-size: 0.64rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.latest-blog-action {
		color: rgb(var(--accent-rgb));
	}

	.view-all-blog-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.48rem;
		border: 1px solid rgb(var(--accent-rgb) / 0.38);
		border-radius: 0.8rem;
		padding: 0.72rem 0.92rem;
		background-color: rgb(var(--accent-rgb) / 0.1);
		color: rgb(var(--accent-rgb));
		font-size: 0.84rem;
		font-weight: 700;
		transition:
			border-color 180ms ease,
			background-color 180ms ease;
	}

	.view-all-blog-btn:hover {
		border-color: rgb(var(--accent-rgb) / 0.62);
		background-color: rgb(var(--accent-rgb) / 0.17);
	}

	@media (min-width: 640px) {
		.hero-intro {
			flex-direction: row;
			justify-content: center;
			gap: 0.75rem;
			margin-bottom: 1.8rem;
		}

		.hero-intro-divider {
			width: 1px;
			height: 0.85rem;
		}

		.hero-actions {
			flex-direction: row;
			width: auto;
		}

		.hero-action {
			width: auto;
		}

		.latest-projects-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}

		.latest-blog-card {
			grid-template-columns: 7.5rem minmax(0, 1fr) auto;
			align-items: start;
			gap: 1.2rem;
			padding: 1.1rem 1.2rem;
		}

		.latest-blog-meta {
			display: grid;
			justify-items: start;
			gap: 0.55rem;
		}
	}

	@media (max-width: 639.98px) {
		.hero-copy {
			max-width: 20rem;
			padding-block: 2rem;
		}

		.hero-title {
			max-width: 11ch;
			font-size: clamp(2.55rem, 12vw, 3rem);
			line-height: 0.99;
			letter-spacing: -0.075em;
		}

		.hero-intro {
			gap: 0.38rem;
			margin-bottom: 1.45rem;
		}

		.hero-name,
		.hero-role {
			font-size: 0.64rem;
			letter-spacing: 0.14em;
		}

		.hero-intro-divider {
			width: 1.45rem;
		}

		.hero-description {
			max-width: 19rem;
			margin-top: 1.15rem;
			font-size: 0.91rem;
			line-height: 1.65;
		}

		.hero-actions {
			margin-top: 1.45rem;
			gap: 0.62rem;
		}
	}

	.hire-panel {
		border: 1px solid rgb(var(--accent-rgb) / 0.52);
		background-color: rgb(var(--accent-rgb) / 0.09);
	}

	:root.dark .hire-panel {
		background-color: rgb(var(--accent-rgb) / 0.14);
	}

	.hire-avatar {
		border: 1px solid rgb(var(--accent-rgb) / 0.35);
	}

	.hire-btn-primary {
		border-color: rgb(var(--accent-rgb) / 0.55);
		background-color: rgb(var(--accent-rgb) / 0.15);
		color: rgb(var(--accent-rgb));
	}

	.hire-btn-primary:hover {
		border-color: rgb(var(--accent-rgb) / 0.72);
		background-color: rgb(var(--accent-rgb) / 0.24);
		color: rgb(var(--accent-rgb));
	}

	.hire-btn-secondary {
		border-color: rgb(var(--text-rgb) / 0.16);
		background-color: rgb(var(--surface-rgb) / 0.88);
		color: rgb(var(--text-rgb) / 0.74);
	}

	.hire-btn-secondary:hover {
		border-color: rgb(var(--accent-rgb) / 0.5);
		color: rgb(var(--accent-rgb));
		background-color: rgb(var(--accent-rgb) / 0.08);
	}

	.tech-icon-shell {
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		background-color: rgb(var(--surface-rgb) / 0.9);
		transition:
			border-color 180ms ease,
			transform 180ms ease;
	}

	.group:hover .tech-icon-shell {
		border-color: rgb(var(--accent-rgb) / 0.68);
		background-color: rgb(var(--accent-rgb) / 0.07);
		transform: translateY(-1px);
	}

	.tech-icon-image {
		opacity: 0.84;
		filter: grayscale(1) saturate(0) contrast(var(--tech-contrast-light, 1.03))
			brightness(var(--tech-gray-light, 0.95));
		transform: scale(var(--tech-icon-scale, 1));
		transition:
			filter 180ms ease,
			opacity 180ms ease,
			transform 180ms ease;
	}

	:root.dark .tech-icon-image {
		opacity: 0.9;
		filter: grayscale(1) saturate(0) contrast(var(--tech-contrast-dark, 1.07))
			brightness(var(--tech-gray-dark, 1.14)) invert(var(--tech-dark-invert, 0));
	}

	.group:hover .tech-icon-image {
		opacity: 1;
		filter: none;
	}

	.group:hover .tech-fallback {
		color: rgb(var(--text-rgb) / 0.82);
	}

	.tech-fallback {
		font-family: var(--font-mono);
		font-size: 0.74rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		color: rgb(var(--text-rgb) / 0.62);
	}
</style>
