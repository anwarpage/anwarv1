<script lang="ts">
	import { resolve } from '$app/paths';
	import { profile } from '$lib/config/site';
	import {
		shortDescription,
		mySkills,
		education,
		experiences,
		awards,
		certifications
	} from '$lib/content/resume';
	import { ChevronDown, ChevronUp, Download, Mail, ExternalLink } from '@lucide/svelte';

	type ContactLink = {
		label: string;
		href: string;
		target?: '_blank';
		rel?: 'noreferrer';
		download?: string;
		icon: typeof Download;
		isPrimary?: boolean;
	};

	const contactLinks: ContactLink[] = [
		{
			label: 'Download Resume',
			href: '/documents/resume.pdf',
			download: 'resume-m-kaspul-anwar.pdf',
			icon: Download,
			isPrimary: true
		},
		{
			label: 'Get In Touch',
			href: resolve(profile.contact),
			icon: Mail
		}
	] as const;

	const linkedInCertificationsUrl =
		'https://www.linkedin.com/in/mkaspulanwar/details/certifications/';
	const educationPreviewLimit = 2;
	const experiencePreviewLimit = 3;
	const skillsText = mySkills.join(' ⋅ ');

	let showAllEducation = false;
	let showAllExperiences = false;

	function toggleEducationItems() {
		showAllEducation = !showAllEducation;
	}

	function toggleExperienceItems() {
		showAllExperiences = !showAllExperiences;
	}

	$: visibleEducation = showAllEducation ? education : education.slice(0, educationPreviewLimit);
	$: visibleExperiences = showAllExperiences
		? experiences
		: experiences.slice(0, experiencePreviewLimit);
	$: hasMoreEducation = education.length > educationPreviewLimit;
	$: hasMoreExperiences = experiences.length > experiencePreviewLimit;
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<svelte:head>
	<title>Resume - {profile.name}</title>
	<meta name="description" content={`Resume of ${profile.name}.`} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9">
		<div>
			<h1 class="type-page-title text-black">My Resume</h1>
		</div>
	</section>

	<section class="pb-8 sm:pb-9">
		<div class="grid gap-6 sm:gap-7 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-x-10 lg:gap-y-7">
			<div
				class="mx-auto w-full max-w-[clamp(170px,58vw,220px)] sm:max-w-[240px] lg:mx-0 lg:max-w-[260px]"
			>
				<div
					class="rounded-[1rem] border border-black/12 bg-white p-2 sm:rounded-[1.2rem] sm:p-2.5"
				>
					<img
						src="/documents/profile.jpg"
						alt={`Portrait of ${profile.name}`}
						class="aspect-[4/5] w-full rounded-[0.9rem] border border-black/8 object-cover sm:rounded-[1rem]"
					/>
				</div>

				<div class="mt-4 hidden w-full flex-col gap-2.5 lg:flex">
					{#each contactLinks as link (link.label)}
						<a
							href={link.href}
							target={link.target}
							rel={link.rel}
							download={link.download}
							class={`group inline-flex items-center justify-between rounded-xl border px-4 py-3 text-[13px] font-semibold text-black transition hover:border-black/20 sm:text-sm ${link.isPrimary ? 'primary-cta border-black/10 bg-black/[0.02] hover:bg-black/[0.04]' : 'border-black/10 hover:bg-black/[0.03]'}`}
						>
							<span>{link.label}</span>
							<svelte:component
								this={link.icon}
								size={16}
								strokeWidth={2}
								class="transition group-hover:translate-x-[1px]"
							/>
						</a>
					{/each}
				</div>
			</div>

			<div class="min-w-0">
				<h2
					class="text-center text-[2.15rem] leading-[0.95] font-extrabold tracking-[-0.06em] text-black sm:text-[2.9rem] md:text-[3.45rem] lg:text-left"
				>
					{profile.name}
				</h2>

				<p class="type-body-lg mt-3 text-center font-medium text-black/52 lg:text-left">
					{profile.role}
				</p>

				<div class="mx-auto mt-5 flex w-full max-w-[360px] flex-col gap-2.5 lg:hidden">
					{#each contactLinks as link (link.label)}
						<a
							href={link.href}
							target={link.target}
							rel={link.rel}
							download={link.download}
							class={`group inline-flex items-center justify-between rounded-xl border px-4 py-3 text-[13px] font-semibold text-black transition hover:border-black/20 sm:text-sm ${link.isPrimary ? 'primary-cta border-black/10 bg-black/[0.02] hover:bg-black/[0.04]' : 'border-black/10 hover:bg-black/[0.03]'}`}
						>
							<span>{link.label}</span>
							<svelte:component
								this={link.icon}
								size={16}
								strokeWidth={2}
								class="transition group-hover:translate-x-[1px]"
							/>
						</a>
					{/each}
				</div>

				<p class="type-body-lg mt-4 max-w-3xl whitespace-pre-line text-black/58">
					{shortDescription}
				</p>

				<div class="mt-6 rounded-2xl border border-black/12 px-5 py-4.5 sm:px-6 sm:py-5">
					<h2 class="text-[1.05rem] leading-tight font-extrabold tracking-[0.01em] text-black">
						My Skills
					</h2>

					<p class="type-body mt-3 text-black/56" aria-label={`Skills: ${mySkills.join(', ')}`}>
						{skillsText}
					</p>
				</div>
			</div>
		</div>
	</section>

	{#if education.length > 0}
		<section class="py-3 sm:py-4">
			<div class="flex items-center justify-between gap-3">
				<h2 class="type-section-title text-black">Education</h2>
				<span
					class="inline-flex rounded-lg border border-black/10 px-3 py-2 text-[12px] font-semibold tracking-[0.01em] text-black/56"
				>
					{education.length} education {education.length === 1 ? 'entry' : 'entries'}
				</span>
			</div>

			<div class="mt-1.5">
				{#each visibleEducation as item, index (`${item.organization}-${item.period}-${index}`)}
					<article class="py-2.5 sm:py-3 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
						<div class="type-date text-black/55">
							{item.period}
						</div>

						<div class="mt-1.5 md:mt-0">
							<div class="flex items-start gap-3">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.organization}`}
										class="h-[2.95rem] w-[2.95rem] shrink-0 rounded-lg border border-black/12 bg-white object-contain p-[0.38rem] shadow-[0_1px_0_rgba(15,23,32,0.04)]"
										loading="lazy"
									/>
								{/if}
								<div class="min-w-0">
									<h3 class="type-item-title-md text-black">
										{item.organization}
									</h3>
									<p class="type-meta mt-1 hidden text-black/52 md:block">
										{item.title}
									</p>
								</div>
							</div>

							<p class="type-meta mt-1 text-black/52 md:hidden">
								{item.title}
							</p>

							<p class="type-body mt-2 text-black/56">
								{item.description}
							</p>

							{#if item.gpa || item.location}
								<div class="mt-1.5 flex flex-wrap items-center gap-2">
									{#if item.gpa}
										<span
											class="inline-flex rounded-md border border-black/10 px-2 py-1 text-[11px] font-semibold tracking-[0.08em] text-black/52 uppercase"
										>
											{item.gpa}
										</span>
									{/if}
									{#if item.location}
										<span
											class="inline-flex rounded-md border border-black/10 px-2 py-1 text-[11px] font-semibold tracking-[0.08em] text-black/52 uppercase"
										>
											{item.location}
										</span>
									{/if}
								</div>
							{/if}
						</div>
					</article>
				{/each}
			</div>

			{#if hasMoreEducation}
				<div class="mt-4 flex justify-center">
					<button
						type="button"
						class="resume-toggle-btn type-body-compact inline-flex cursor-pointer items-center gap-1.5 rounded-[0.75rem] border px-3.5 py-2.5 font-semibold focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none"
						onclick={toggleEducationItems}
					>
						{showAllEducation ? 'Show Less' : 'Show More'}
						{#if showAllEducation}
							<ChevronUp size={14} strokeWidth={2.2} />
						{:else}
							<ChevronDown size={14} strokeWidth={2.2} />
						{/if}
					</button>
				</div>
			{/if}
		</section>
	{/if}

	{#if experiences.length > 0}
		<section class="py-3 sm:py-4">
			<div class="flex items-center justify-between gap-3">
				<h2 class="type-section-title text-black">Experience</h2>
				<span
					class="inline-flex rounded-lg border border-black/10 px-3 py-2 text-[12px] font-semibold tracking-[0.01em] text-black/56"
				>
					{experiences.length} experience {experiences.length === 1 ? 'entry' : 'entries'}
				</span>
			</div>

			<div class="mt-1.5">
				{#each visibleExperiences as item, index (`${item.organization}-${item.period}-${index}`)}
					<article class="py-2.5 sm:py-3 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
						<div class="type-date text-black/55">
							{item.period}
						</div>

						<div class="mt-1.5 md:mt-0">
							<h3 class="type-item-title-md text-black">
								{item.title}
							</h3>

							<div class="mt-2.5 flex items-center gap-2.5">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.organization}`}
										class="h-[1.65rem] w-[1.65rem] rounded-md border border-black/12 bg-white object-contain p-0.5 shadow-[0_1px_0_rgba(15,23,32,0.04)]"
										loading="lazy"
									/>
								{/if}
								<p class="type-meta-wide text-black/50">
									{item.organization}
								</p>
							</div>

							<p class="type-body mt-2 text-black/56">
								{item.description}
							</p>

							{#if item.location || item.activityType}
								<div class="mt-1.5 flex flex-wrap items-center gap-2">
									{#if item.location}
										<span
											class="inline-flex rounded-md border border-black/10 px-2 py-1 text-[11px] font-semibold tracking-[0.08em] text-black/52 uppercase"
										>
											{item.location}
										</span>
									{/if}
									{#if item.activityType}
										<span
											class="inline-flex rounded-md border border-black/10 px-2 py-1 text-[11px] font-semibold tracking-[0.08em] text-black/52 uppercase"
										>
											{item.activityType}
										</span>
									{/if}
								</div>
							{/if}
						</div>
					</article>
				{/each}
			</div>

			{#if hasMoreExperiences}
				<div class="mt-4 flex justify-center">
					<button
						type="button"
						class="resume-toggle-btn type-body-compact inline-flex cursor-pointer items-center gap-1.5 rounded-[0.75rem] border px-3.5 py-2.5 font-semibold focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none"
						onclick={toggleExperienceItems}
					>
						{showAllExperiences ? 'Show Less' : 'Show More'}
						{#if showAllExperiences}
							<ChevronUp size={14} strokeWidth={2.2} />
						{:else}
							<ChevronDown size={14} strokeWidth={2.2} />
						{/if}
					</button>
				</div>
			{/if}
		</section>
	{/if}

	{#if awards.length > 0}
		<section class="py-3 sm:py-4">
			<div>
				<h2 class="type-section-title text-black">Awards</h2>
			</div>

			<div class="mt-1.5">
				{#each awards as item (`${item.title}-${item.period}`)}
					<article class="py-2.5 sm:py-3 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
						<div class="type-date text-black/55">
							{item.period}
						</div>

						<div class="mt-1.5 md:mt-0">
							<h3 class="type-item-title-md text-black">
								{item.title}
							</h3>

							<div class="mt-2.5 flex items-center gap-2.5">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.issuer}`}
										class="h-[1.65rem] w-[1.65rem] rounded-md border border-black/12 bg-white object-contain p-0.5 shadow-[0_1px_0_rgba(15,23,32,0.04)]"
										loading="lazy"
									/>
								{/if}
								<p class="type-meta-wide text-black/50">
									{item.issuer}
								</p>
							</div>

							<p class="type-body mt-2 text-black/56">
								{item.description}
							</p>
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}

	{#if certifications.length > 0}
		<section class="py-3 sm:py-4">
			<div class="flex items-center justify-between gap-3">
				<h2 class="type-section-title text-black">Certification</h2>
				<a
					href={linkedInCertificationsUrl}
					target="_blank"
					rel="noreferrer"
					class="inline-flex items-center gap-1.5 rounded-lg border border-black/12 bg-white px-3 py-2 text-[12px] font-semibold tracking-[0.01em] text-black/72 transition hover:border-black/20 hover:bg-black/[0.03] hover:text-black"
				>
					Show more
					<ExternalLink size={14} strokeWidth={2} />
				</a>
			</div>

			<div class="mt-1.5">
				{#each certifications as item (`${item.title}-${item.period}`)}
					<article class="py-2.5 sm:py-3 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
						<div class="type-date text-black/55">
							{item.period}
						</div>

						<div class="mt-1.5 md:mt-0">
							<h3 class="type-item-title-md text-black">
								{item.title}
							</h3>

							<div class="mt-2.5 flex items-center gap-2.5">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.issuer}`}
										class="h-[1.65rem] w-[1.65rem] rounded-md border border-black/12 bg-white object-contain p-0.5 shadow-[0_1px_0_rgba(15,23,32,0.04)]"
										loading="lazy"
									/>
								{/if}
								<p class="type-meta-wide text-black/50">
									{item.issuer}
								</p>
							</div>

							{#if item.credentialUrl}
								<a
									href={item.credentialUrl}
									target="_blank"
									rel="noreferrer"
									class="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-3 py-2 text-[12px] font-semibold text-black/72 transition hover:border-black/20 hover:bg-black/[0.03]"
								>
									Show Credential
									<ExternalLink size={14} strokeWidth={2} />
								</a>
							{/if}
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}
</div>

<style>
	.resume-toggle-btn {
		color: rgb(var(--accent-rgb));
		border-color: rgb(var(--accent-rgb) / 0.38);
		background-color: rgb(var(--accent-rgb) / 0.08);
		transition:
			color 140ms ease,
			border-color 140ms ease,
			background-color 140ms ease;
	}

	.resume-toggle-btn:hover {
		color: rgb(var(--accent-rgb));
		border-color: rgb(var(--accent-rgb) / 0.56);
		background-color: rgb(var(--accent-rgb) / 0.14);
	}
</style>
