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
	<section class="border-b border-black/10 py-10 sm:py-12">
		<div class="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-x-12 lg:gap-y-8">
			<div class="mx-auto w-full max-w-[220px] lg:mx-0 lg:max-w-[260px]">
				<img
					src="/profile.jpg"
					alt={`Portrait of ${profile.name}`}
					class="aspect-[4/5] w-full rounded-[2rem] border border-black/10 object-cover"
				/>
			</div>

			<div class="min-w-0">
				<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
					Resume
				</p>

				<h1
					class="mt-3 text-[2.6rem] leading-[0.94] font-extrabold tracking-[-0.07em] text-black sm:text-[3.6rem] md:text-[4.4rem]"
				>
					{profile.name}
				</h1>

				<p class="mt-4 text-[15px] font-medium text-black/52 sm:text-[16px]">
					{profile.role}
				</p>

				<p class="mt-6 max-w-3xl text-[15px] leading-8 text-black/62 sm:text-[16px]">
					{shortDescription}
				</p>
			</div>

			<div class="h-px bg-black/10 lg:col-span-2"></div>

			<div class="lg:col-start-1">
				<div class="flex flex-col gap-3">
					{#each contactLinks as link (link.label)}
						<a
							href={link.href}
							target={link.target}
							rel={link.rel}
							class={`group inline-flex items-center justify-between rounded-2xl border px-5 py-3.5 text-sm font-semibold text-black transition hover:border-black/20 ${link.isPrimary ? 'border-black/10 bg-black/[0.02] hover:bg-black/[0.04]' : 'border-black/10 hover:bg-black/[0.03]'}`}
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
					<h2 class="mt-2 text-[1.9rem] font-extrabold tracking-[-0.05em] text-black">My Skills</h2>
				</div>

				<div class="mt-6 flex flex-wrap gap-2.5">
					{#each mySkills as skill (skill)}
						<span
							class="inline-flex rounded-full border border-black/10 px-3.5 py-2 text-[12px] font-semibold text-black/72 transition hover:border-black/20 hover:bg-black/[0.03]"
						>
							{skill}
						</span>
					{/each}
				</div>
			</div>
		</div>
	</section>

	{#if education.length > 0}
		<section class="border-t border-black/10 py-10 sm:py-12">
			<div class="flex items-center gap-3">
				<GraduationCap size={18} strokeWidth={2} />
				<div>
					<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
						Education
					</p>
					<h2 class="mt-2 text-[1.9rem] font-extrabold tracking-[-0.05em] text-black">Education</h2>
				</div>
			</div>

			<div class="mt-7 divide-y divide-black/10 border-t border-black/10">
				{#each education as item (`${item.organization}-${item.period}`)}
					<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
						<div class="text-[12px] font-medium text-black/42">
							{item.period}
						</div>

						<div class="mt-3 md:mt-0">
							<h3
								class="text-[1.35rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.8rem]"
							>
								{item.title}
							</h3>

							<p class="mt-2 text-[12px] font-semibold tracking-[0.16em] text-black/38 uppercase">
								{item.organization}
							</p>

							<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
								{item.description}
							</p>
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}

	{#if experiences.length > 0}
		<section class="border-t border-black/10 py-10 sm:py-12">
			<div class="flex items-center gap-3">
				<Briefcase size={18} strokeWidth={2} />
				<div>
					<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
						Experience
					</p>
					<h2 class="mt-2 text-[1.9rem] font-extrabold tracking-[-0.05em] text-black">
						Experience
					</h2>
				</div>
			</div>

			<div class="mt-7 divide-y divide-black/10 border-t border-black/10">
				{#each experiences as item (`${item.organization}-${item.period}`)}
					<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
						<div class="text-[12px] font-medium text-black/42">
							{item.period}
						</div>

						<div class="mt-3 md:mt-0">
							<h3
								class="text-[1.35rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.8rem]"
							>
								{item.title}
							</h3>

							<p class="mt-2 text-[12px] font-semibold tracking-[0.16em] text-black/38 uppercase">
								{item.organization}
							</p>

							<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
								{item.description}
							</p>
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}

	{#if organizations.length > 0}
		<section class="border-t border-black/10 py-10 sm:py-12">
			<div class="flex items-center gap-3">
				<Users size={18} strokeWidth={2} />
				<div>
					<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
						Organization
					</p>
					<h2 class="mt-2 text-[1.9rem] font-extrabold tracking-[-0.05em] text-black">
						Organization
					</h2>
				</div>
			</div>

			<div class="mt-7 divide-y divide-black/10 border-t border-black/10">
				{#each organizations as item (`${item.organization}-${item.period}`)}
					<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
						<div class="text-[12px] font-medium text-black/42">
							{item.period}
						</div>

						<div class="mt-3 md:mt-0">
							<h3
								class="text-[1.35rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.8rem]"
							>
								{item.title}
							</h3>

							<p class="mt-2 text-[12px] font-semibold tracking-[0.16em] text-black/38 uppercase">
								{item.organization}
							</p>

							<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
								{item.description}
							</p>
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}

	{#if awards.length > 0}
		<section class="border-t border-black/10 py-10 sm:py-12">
			<div class="flex items-center gap-3">
				<Award size={18} strokeWidth={2} />
				<div>
					<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
						Awards
					</p>
					<h2 class="mt-2 text-[1.9rem] font-extrabold tracking-[-0.05em] text-black">Awards</h2>
				</div>
			</div>

			<div class="mt-7 divide-y divide-black/10 border-t border-black/10">
				{#each awards as item (`${item.title}-${item.period}`)}
					<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
						<div class="text-[12px] font-medium text-black/42">
							{item.period}
						</div>

						<div class="mt-3 md:mt-0">
							<h3
								class="text-[1.35rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.8rem]"
							>
								{item.title}
							</h3>

							<p class="mt-2 text-[12px] font-semibold tracking-[0.16em] text-black/38 uppercase">
								{item.issuer}
							</p>

							<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
								{item.description}
							</p>
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}

	{#if certifications.length > 0}
		<section class="border-t border-black/10 py-10 sm:py-12">
			<div class="flex items-center gap-3">
				<BadgeCheck size={18} strokeWidth={2} />
				<div>
					<p class="nav-font text-[11px] font-semibold tracking-[0.24em] text-black/35 uppercase">
						Certification
					</p>
					<h2 class="mt-2 text-[1.9rem] font-extrabold tracking-[-0.05em] text-black">
						Certification
					</h2>
				</div>
			</div>

			<div class="mt-7 divide-y divide-black/10 border-t border-black/10">
				{#each certifications as item (`${item.title}-${item.period}`)}
					<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
						<div class="text-[12px] font-medium text-black/42">
							{item.period}
						</div>

						<div class="mt-3 md:mt-0">
							<h3
								class="text-[1.35rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.8rem]"
							>
								{item.title}
							</h3>

							<p class="mt-2 text-[12px] font-semibold tracking-[0.16em] text-black/38 uppercase">
								{item.issuer}
							</p>

							<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
								{item.description}
							</p>
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}
</div>
