<script lang="ts">
	import { resolve } from '$app/paths';
	import { profile } from '$lib/config/site';
	import {
		shortDescription,
		mySkills,
		education,
		experiences,
		organizations,
		awards,
		certifications
	} from '$lib/content/resume';
	import {
		Download,
		Mail,
		ExternalLink,
		GraduationCap,
		Briefcase,
		Users,
		Award,
		BadgeCheck
	} from '@lucide/svelte';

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
			href: '/resume.pdf',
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
			<div class="mx-auto w-full max-w-[clamp(170px,58vw,220px)] sm:max-w-[240px] lg:mx-0 lg:max-w-[260px]">
				<div
					class="rounded-[1rem] border border-black/12 bg-white p-2 sm:rounded-[1.2rem] sm:p-2.5"
				>
					<img
						src="/profile.jpg"
						alt={`Portrait of ${profile.name}`}
						class="aspect-[4/5] w-full rounded-[0.9rem] border border-black/8 object-cover sm:rounded-[1rem]"
					/>
				</div>
			</div>

			<div class="min-w-0">
				<h2
					class="text-center text-[2.15rem] leading-[0.95] font-extrabold tracking-[-0.06em] text-black sm:text-[2.9rem] md:text-[3.45rem] lg:text-left"
				>
					{profile.name}
				</h2>

				<p class="mt-3 text-center type-body-lg font-medium text-black/52 lg:text-left">
					{profile.role}
				</p>

				<p class="mt-4 max-w-3xl type-body-lg text-black/58">
					{shortDescription}
				</p>

				<div class="mx-auto mt-4 flex w-full max-w-[360px] flex-col gap-2.5 lg:hidden">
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

			<div class="lg:col-span-2"></div>

			<div class="hidden lg:col-start-1 lg:block">
				<div class="mx-auto flex w-full max-w-[340px] flex-col gap-2.5 lg:mx-0">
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

			<div class="min-w-0 lg:col-start-2">
				<div>
					<h2
						class="type-section-title text-black"
					>
						My Skills
					</h2>
				</div>

				<div class="mt-4 flex flex-wrap gap-2">
					{#each mySkills as skill (skill)}
						<span
							class="inline-flex rounded-full border border-black/10 px-3 py-1.5 text-[11px] font-semibold text-black/72 transition hover:border-black/20 hover:bg-black/[0.03] sm:text-[12px]"
						>
							{skill}
						</span>
					{/each}
				</div>
			</div>
		</div>
	</section>

	{#if education.length > 0}
		<section class="py-3 sm:py-4">
			<div class="flex items-center gap-2.5">
				<GraduationCap size={16} strokeWidth={2} />
				<div>
					<h2
						class="type-section-title text-black"
					>
						Education
					</h2>
				</div>
			</div>

			<div class="mt-1.5">
				{#each education as item (`${item.organization}-${item.period}`)}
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
										class="h-[2.95rem] w-[2.95rem] shrink-0 rounded-lg border border-black/12 bg-white p-[0.38rem] object-contain shadow-[0_1px_0_rgba(15,23,32,0.04)]"
										loading="lazy"
									/>
								{/if}
								<div class="min-w-0">
									<h3
										class="type-item-title-md text-black"
									>
										{item.organization}
									</h3>
									<p
										class="mt-1 hidden type-meta text-black/52 md:block"
									>
										{item.title}
									</p>
								</div>
							</div>

							<p class="mt-1 type-meta text-black/52 md:hidden">
								{item.title}
							</p>

							<p class="mt-2 type-body text-black/56">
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
		</section>
	{/if}

	{#if experiences.length > 0}
		<section class="py-3 sm:py-4">
			<div class="flex items-center gap-2.5">
				<Briefcase size={16} strokeWidth={2} />
				<div>
					<h2
						class="type-section-title text-black"
					>
						Experience
					</h2>
				</div>
			</div>

			<div class="mt-1.5">
				{#each experiences as item (`${item.organization}-${item.period}`)}
					<article class="py-2.5 sm:py-3 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
						<div class="type-date text-black/55">
							{item.period}
						</div>

						<div class="mt-1.5 md:mt-0">
							<h3
								class="type-item-title-md text-black"
							>
								{item.title}
							</h3>

							<div class="mt-2.5 flex items-center gap-2.5">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.organization}`}
										class="h-[1.65rem] w-[1.65rem] rounded-md border border-black/12 bg-white p-0.5 object-contain shadow-[0_1px_0_rgba(15,23,32,0.04)]"
										loading="lazy"
									/>
								{/if}
								<p
									class="type-meta-wide text-black/50"
								>
									{item.organization}
								</p>
							</div>

							<p class="mt-2 type-body text-black/56">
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
		</section>
	{/if}

	{#if organizations.length > 0}
		<section class="py-3 sm:py-4">
			<div class="flex items-center gap-2.5">
				<Users size={16} strokeWidth={2} />
				<div>
					<h2
						class="type-section-title text-black"
					>
						Organization
					</h2>
				</div>
			</div>

			<div class="mt-1.5">
				{#each organizations as item (`${item.organization}-${item.period}`)}
					<article class="py-2.5 sm:py-3 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
						<div class="type-date text-black/55">
							{item.period}
						</div>

						<div class="mt-1.5 md:mt-0">
							<h3
								class="type-item-title-md text-black"
							>
								{item.title}
							</h3>

							<div class="mt-2.5 flex items-center gap-2.5">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.organization}`}
										class="h-[1.65rem] w-[1.65rem] rounded-md border border-black/12 bg-white p-0.5 object-contain shadow-[0_1px_0_rgba(15,23,32,0.04)]"
										loading="lazy"
									/>
								{/if}
								<p
									class="type-meta-wide text-black/50"
								>
									{item.organization}
								</p>
							</div>

							<p class="mt-2 type-body text-black/56">
								{item.description}
							</p>

						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}

	{#if awards.length > 0}
		<section class="py-3 sm:py-4">
			<div class="flex items-center gap-2.5">
				<Award size={16} strokeWidth={2} />
				<div>
					<h2
						class="type-section-title text-black"
					>
						Awards
					</h2>
				</div>
			</div>

			<div class="mt-1.5">
				{#each awards as item (`${item.title}-${item.period}`)}
					<article class="py-2.5 sm:py-3 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
						<div class="type-date text-black/55">
							{item.period}
						</div>

						<div class="mt-1.5 md:mt-0">
							<h3
								class="type-item-title-md text-black"
							>
								{item.title}
							</h3>

							<div class="mt-2.5 flex items-center gap-2.5">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.issuer}`}
										class="h-[1.65rem] w-[1.65rem] rounded-md border border-black/12 bg-white p-0.5 object-contain shadow-[0_1px_0_rgba(15,23,32,0.04)]"
										loading="lazy"
									/>
								{/if}
								<p
									class="type-meta-wide text-black/50"
								>
									{item.issuer}
								</p>
							</div>

							<p class="mt-2 type-body text-black/56">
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
			<div class="flex items-center gap-2.5">
				<BadgeCheck size={16} strokeWidth={2} />
				<div>
					<h2
						class="type-section-title text-black"
					>
						Certification
					</h2>
				</div>
			</div>

			<div class="mt-1.5">
				{#each certifications as item (`${item.title}-${item.period}`)}
					<article class="py-2.5 sm:py-3 md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
						<div class="type-date text-black/55">
							{item.period}
						</div>

						<div class="mt-1.5 md:mt-0">
							<h3
								class="type-item-title-md text-black"
							>
								{item.title}
							</h3>

							<div class="mt-2.5 flex items-center gap-2.5">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.issuer}`}
										class="h-[1.65rem] w-[1.65rem] rounded-md border border-black/12 bg-white p-0.5 object-contain shadow-[0_1px_0_rgba(15,23,32,0.04)]"
										loading="lazy"
									/>
								{/if}
								<p
									class="type-meta-wide text-black/50"
								>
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

