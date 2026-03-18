<script lang="ts">
	import { profile } from '$lib/data/site';
	import {
		Download,
		Instagram,
		Linkedin,
		Github,
		Mail,
		GraduationCap,
		Users,
		Award
	} from '@lucide/svelte';

	const shortDescription = `I'm M. Kaspul Anwar, an undergraduate student majoring in Information Technology at Universitas Islam Negeri Antasari. I'm passionate about data science and machine learning, with a solid foundation in Python, machine learning algorithms, TensorFlow, and database systems. I thrive on turning complex data into actionable insights and building intelligent solutions that solve real-world problems. I'm driven by curiosity, and committed to contributing to impactful, data-driven projects that make a difference.`;

	const mySkills = [
		'Artificial Intelligence',
		'Machine Learning',
		'Natural Language Processing',
		'Data Analysis',
		'Data Visualization',
		'Fullstack Web Development',
		'UI Implementation',
		'API Development',
		'Research Writing',
		'Technical Writing',
		'Python',
		'TypeScript'
	];

	const education = [
		{
			institution: 'Universitas Islam Negeri Antasari',
			major: 'S1 Teknologi Informasi',
			period: '2022 - Sekarang',
			description:
				'Focused on artificial intelligence, software development, and data-related work through coursework, academic projects, and independent exploration.'
		},
		{
			institution: 'SMA / MA / SMK Anda',
			major: 'Tambahkan jurusan atau peminatan',
			period: '2019 - 2022',
			description:
				'Add a short description of your school background, interests, or activities that helped shape your academic direction.'
		}
	];

	const organizations = [
		{
			name: 'Tambahkan nama organisasi',
			role: 'Tambahkan jabatan',
			period: 'Tambahkan periode',
			description:
				'Tambahkan kontribusi, tanggung jawab, atau kegiatan penting yang pernah Anda lakukan di organisasi ini.'
		}
	];

	const awards = [
		{
			title: 'Tambahkan nama award / achievement',
			issuer: 'Penyelenggara / institusi',
			period: 'Tahun / periode',
			description: 'Tambahkan penjelasan singkat mengenai award atau pencapaian ini.'
		}
	];
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->`n

<svelte:head>
	<title>Resume - {profile.name}</title>
	<meta name="description" content={`Resume of ${profile.name}.`} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="border-b border-black/10 py-10 sm:py-12">
		<div class="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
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

				<div class="mt-8 flex max-w-md flex-col gap-3">
					<a
						href="/resume.pdf"
						target="_blank"
						rel="noreferrer"
						class="group inline-flex items-center justify-between rounded-2xl border border-black/10 bg-black/[0.02] px-5 py-3.5 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.04]"
					>
						<span>Download CV</span>
						<Download size={16} strokeWidth={2} class="transition group-hover:translate-y-[-1px]" />
					</a>

					<a
						href={`mailto:${profile.email}`}
						class="group inline-flex items-center justify-between rounded-2xl border border-black/10 px-5 py-3.5 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03]"
					>
						<span>Email</span>
						<Mail size={16} strokeWidth={2} class="transition group-hover:translate-x-[1px]" />
					</a>

					<a
						href="https://linkedin.com/in/mkaspulanwar"
						target="_blank"
						rel="noreferrer"
						class="group inline-flex items-center justify-between rounded-2xl border border-black/10 px-5 py-3.5 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03]"
					>
						<span>LinkedIn</span>
						<Linkedin size={16} strokeWidth={2} class="transition group-hover:translate-x-[1px]" />
					</a>

					<a
						href="https://github.com/mkaspulanwar"
						target="_blank"
						rel="noreferrer"
						class="group inline-flex items-center justify-between rounded-2xl border border-black/10 px-5 py-3.5 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03]"
					>
						<span>GitHub</span>
						<Github size={16} strokeWidth={2} class="transition group-hover:translate-x-[1px]" />
					</a>

					<a
						href="https://instagram.com/yourusername"
						target="_blank"
						rel="noreferrer"
						class="group inline-flex items-center justify-between rounded-2xl border border-black/10 px-5 py-3.5 text-sm font-semibold text-black transition hover:border-black/20 hover:bg-black/[0.03]"
					>
						<span>Instagram</span>
						<Instagram size={16} strokeWidth={2} class="transition group-hover:translate-x-[1px]" />
					</a>
				</div>
			</div>
		</div>
	</section>

	<section class="py-10 sm:py-12">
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
	</section>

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
			{#each education as item (`${item.institution}-${item.period}`)}
				<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
					<div class="text-[12px] font-medium text-black/42">
						{item.period}
					</div>

					<div class="mt-3 md:mt-0">
						<h3
							class="text-[1.35rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.8rem]"
						>
							{item.major}
						</h3>

						<p class="mt-2 text-[12px] font-semibold tracking-[0.16em] text-black/38 uppercase">
							{item.institution}
						</p>

						<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
							{item.description}
						</p>
					</div>
				</article>
			{/each}
		</div>
	</section>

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
			{#each organizations as item (`${item.name}-${item.period}`)}
				<article class="py-6 sm:py-7 md:grid md:grid-cols-[170px_minmax(0,1fr)] md:gap-8">
					<div class="text-[12px] font-medium text-black/42">
						{item.period}
					</div>

					<div class="mt-3 md:mt-0">
						<h3
							class="text-[1.35rem] leading-tight font-extrabold tracking-[-0.05em] text-black sm:text-[1.8rem]"
						>
							{item.role}
						</h3>

						<p class="mt-2 text-[12px] font-semibold tracking-[0.16em] text-black/38 uppercase">
							{item.name}
						</p>

						<p class="mt-4 max-w-3xl text-[15px] leading-7 text-black/58 sm:text-[16px]">
							{item.description}
						</p>
					</div>
				</article>
			{/each}
		</div>
	</section>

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
</div>
