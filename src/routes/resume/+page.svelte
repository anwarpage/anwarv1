<script lang="ts">
	import { profile } from '$lib/data/site';
	import {
		shortDescription,
		mySkills,
		education,
		experiences,
		organizations,
		awards,
		certifications
	} from '$lib/data/resume';
	import {
		Download,
		Instagram,
		Linkedin,
		Github,
		Mail,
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
		icon: typeof Download;
		isPrimary?: boolean;
	};

	const contactLinks: ContactLink[] = [
		{
			label: 'Download CV',
			href: '/resume.pdf',
			target: '_blank',
			rel: 'noreferrer',
			icon: Download,
			isPrimary: true
		},
		{
			label: 'Email',
			href: `mailto:${profile.email}`,
			icon: Mail
		},
		{
			label: 'LinkedIn',
			href: 'https://linkedin.com/in/mkaspulanwar',
			target: '_blank',
			rel: 'noreferrer',
			icon: Linkedin
		},
		{
			label: 'GitHub',
			href: 'https://github.com/mkaspulanwar',
			target: '_blank',
			rel: 'noreferrer',
			icon: Github
		},
		{
			label: 'Instagram',
			href: 'https://instagram.com/yourusername',
			target: '_blank',
			rel: 'noreferrer',
			icon: Instagram
		}
	] as const;
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->

<svelte:head>
	<title>Resume - {profile.name}</title>
	<meta name="description" content={`Resume of ${profile.name}.`} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="border-b border-black/10 py-8 sm:py-10">
		<div class="grid gap-6 sm:gap-7 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-x-10 lg:gap-y-7">
			<div class="mx-auto w-full max-w-[clamp(240px,78vw,290px)] sm:max-w-[260px] lg:mx-0">
				<div
					class="rounded-[1rem] border border-black/12 bg-white p-2 shadow-[0_16px_34px_-28px_rgba(15,23,32,0.55)] sm:rounded-[1.2rem] sm:p-2.5"
				>
					<img
						src="/profile.jpg"
						alt={`Portrait of ${profile.name}`}
						class="aspect-[4/5] w-full rounded-[0.9rem] border border-black/8 object-cover sm:rounded-[1rem]"
					/>
				</div>
			</div>

			<div class="min-w-0">
				<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
					Resume
				</p>

				<h1
					class="mt-2 text-[2.2rem] leading-[0.95] font-extrabold tracking-[-0.06em] text-black sm:text-[3.1rem] md:text-[3.9rem]"
				>
					{profile.name}
				</h1>

				<p class="mt-2.5 text-[15px] font-medium text-black/52 sm:text-[15px]">
					{profile.role}
				</p>

				<p class="mt-4 max-w-3xl text-[15px] leading-[1.9] text-black/60 sm:text-[15px]">
					{shortDescription}
				</p>
			</div>

			<div class="h-px bg-black/10 lg:col-span-2"></div>

			<div class="lg:col-start-1">
				<div class="mx-auto flex w-full max-w-[340px] flex-col gap-2.5 lg:mx-0">
					{#each contactLinks as link (link.label)}
						<a
							href={link.href}
							target={link.target}
							rel={link.rel}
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
					<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
						Expertise
					</p>
					<h2
						class="mt-1.5 text-[1.55rem] font-extrabold tracking-[-0.04em] text-black sm:text-[1.75rem]"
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
		<section class="border-t border-black/10 py-7 sm:py-8">
			<div class="flex items-center gap-3">
				<GraduationCap size={16} strokeWidth={2} />
				<div>
					<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
						Education
					</p>
					<h2
						class="mt-1.5 text-[1.55rem] font-extrabold tracking-[-0.04em] text-black sm:text-[1.7rem]"
					>
						Education
					</h2>
				</div>
			</div>

			<div class="mt-4 divide-y divide-black/10 border-t border-black/10">
				{#each education as item (`${item.organization}-${item.period}`)}
					<article
						class="py-4 sm:py-5 md:grid md:grid-cols-[130px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[150px_minmax(0,1fr)]"
					>
						<div class="text-[12px] font-semibold text-black/44">
							{item.period}
						</div>

						<div class="mt-2 md:mt-0">
							<h3
								class="text-[1.08rem] leading-tight font-bold tracking-[-0.02em] text-black sm:text-[1.3rem]"
							>
								{item.title}
							</h3>

							<div class="mt-1.5 flex items-center gap-2.5">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.organization}`}
										class="h-6 w-6 rounded-md border border-black/10 object-contain p-0.5"
										loading="lazy"
									/>
								{/if}
								<p
									class="text-[11px] font-semibold tracking-[0.14em] text-black/40 uppercase sm:text-[12px]"
								>
									{item.organization}
								</p>
							</div>

							<p class="mt-2.5 max-w-3xl text-[15px] leading-[1.9] text-black/58 sm:text-[15px]">
								{item.description}
							</p>
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}

	{#if experiences.length > 0}
		<section class="border-t border-black/10 py-7 sm:py-8">
			<div class="flex items-center gap-3">
				<Briefcase size={16} strokeWidth={2} />
				<div>
					<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
						Experience
					</p>
					<h2
						class="mt-1.5 text-[1.55rem] font-extrabold tracking-[-0.04em] text-black sm:text-[1.7rem]"
					>
						Experience
					</h2>
				</div>
			</div>

			<div class="mt-4 divide-y divide-black/10 border-t border-black/10">
				{#each experiences as item (`${item.organization}-${item.period}`)}
					<article
						class="py-4 sm:py-5 md:grid md:grid-cols-[130px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[150px_minmax(0,1fr)]"
					>
						<div class="text-[12px] font-semibold text-black/44">
							{item.period}
						</div>

						<div class="mt-2 md:mt-0">
							<h3
								class="text-[1.08rem] leading-tight font-bold tracking-[-0.02em] text-black sm:text-[1.3rem]"
							>
								{item.title}
							</h3>

							<div class="mt-1.5 flex items-center gap-2.5">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.organization}`}
										class="h-6 w-6 rounded-md border border-black/10 object-contain p-0.5"
										loading="lazy"
									/>
								{/if}
								<p
									class="text-[11px] font-semibold tracking-[0.14em] text-black/40 uppercase sm:text-[12px]"
								>
									{item.organization}
								</p>
							</div>

							<p class="mt-2.5 max-w-3xl text-[15px] leading-[1.9] text-black/58 sm:text-[15px]">
								{item.description}
							</p>
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}

	{#if organizations.length > 0}
		<section class="border-t border-black/10 py-7 sm:py-8">
			<div class="flex items-center gap-3">
				<Users size={16} strokeWidth={2} />
				<div>
					<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
						Organization
					</p>
					<h2
						class="mt-1.5 text-[1.55rem] font-extrabold tracking-[-0.04em] text-black sm:text-[1.7rem]"
					>
						Organization
					</h2>
				</div>
			</div>

			<div class="mt-4 divide-y divide-black/10 border-t border-black/10">
				{#each organizations as item (`${item.organization}-${item.period}`)}
					<article
						class="py-4 sm:py-5 md:grid md:grid-cols-[130px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[150px_minmax(0,1fr)]"
					>
						<div class="text-[12px] font-semibold text-black/44">
							{item.period}
						</div>

						<div class="mt-2 md:mt-0">
							<h3
								class="text-[1.08rem] leading-tight font-bold tracking-[-0.02em] text-black sm:text-[1.3rem]"
							>
								{item.title}
							</h3>

							<div class="mt-1.5 flex items-center gap-2.5">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.organization}`}
										class="h-6 w-6 rounded-md border border-black/10 object-contain p-0.5"
										loading="lazy"
									/>
								{/if}
								<p
									class="text-[11px] font-semibold tracking-[0.14em] text-black/40 uppercase sm:text-[12px]"
								>
									{item.organization}
								</p>
							</div>

							<p class="mt-2.5 max-w-3xl text-[15px] leading-[1.9] text-black/58 sm:text-[15px]">
								{item.description}
							</p>
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}

	{#if awards.length > 0}
		<section class="border-t border-black/10 py-7 sm:py-8">
			<div class="flex items-center gap-3">
				<Award size={16} strokeWidth={2} />
				<div>
					<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
						Awards
					</p>
					<h2
						class="mt-1.5 text-[1.55rem] font-extrabold tracking-[-0.04em] text-black sm:text-[1.7rem]"
					>
						Awards
					</h2>
				</div>
			</div>

			<div class="mt-4 divide-y divide-black/10 border-t border-black/10">
				{#each awards as item (`${item.title}-${item.period}`)}
					<article
						class="py-4 sm:py-5 md:grid md:grid-cols-[130px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[150px_minmax(0,1fr)]"
					>
						<div class="text-[12px] font-semibold text-black/44">
							{item.period}
						</div>

						<div class="mt-2 md:mt-0">
							<h3
								class="text-[1.08rem] leading-tight font-bold tracking-[-0.02em] text-black sm:text-[1.3rem]"
							>
								{item.title}
							</h3>

							<div class="mt-1.5 flex items-center gap-2.5">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.issuer}`}
										class="h-6 w-6 rounded-md border border-black/10 object-contain p-0.5"
										loading="lazy"
									/>
								{/if}
								<p
									class="text-[11px] font-semibold tracking-[0.14em] text-black/40 uppercase sm:text-[12px]"
								>
									{item.issuer}
								</p>
							</div>

							<p class="mt-2.5 max-w-3xl text-[15px] leading-[1.9] text-black/58 sm:text-[15px]">
								{item.description}
							</p>
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}

	{#if certifications.length > 0}
		<section class="border-t border-black/10 py-7 sm:py-8">
			<div class="flex items-center gap-3">
				<BadgeCheck size={16} strokeWidth={2} />
				<div>
					<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
						Certification
					</p>
					<h2
						class="mt-1.5 text-[1.55rem] font-extrabold tracking-[-0.04em] text-black sm:text-[1.7rem]"
					>
						Certification
					</h2>
				</div>
			</div>

			<div class="mt-4 divide-y divide-black/10 border-t border-black/10">
				{#each certifications as item (`${item.title}-${item.period}`)}
					<article
						class="py-4 sm:py-5 md:grid md:grid-cols-[130px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[150px_minmax(0,1fr)]"
					>
						<div class="text-[12px] font-semibold text-black/44">
							{item.period}
						</div>

						<div class="mt-2 md:mt-0">
							<h3
								class="text-[1.08rem] leading-tight font-bold tracking-[-0.02em] text-black sm:text-[1.3rem]"
							>
								{item.title}
							</h3>

							<div class="mt-1.5 flex items-center gap-2.5">
								{#if item.logo}
									<img
										src={item.logo}
										alt={`Logo ${item.issuer}`}
										class="h-6 w-6 rounded-md border border-black/10 object-contain p-0.5"
										loading="lazy"
									/>
								{/if}
								<p
									class="text-[11px] font-semibold tracking-[0.14em] text-black/40 uppercase sm:text-[12px]"
								>
									{item.issuer}
								</p>
							</div>

							<p class="mt-2.5 max-w-3xl text-[15px] leading-[1.9] text-black/58 sm:text-[15px]">
								{item.description}
							</p>
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}
</div>
