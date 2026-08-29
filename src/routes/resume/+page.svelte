<script lang="ts">
	import {
		profileData,
		resumePageCopy,
		shortDescription,
		expertiseAreas,
		leadership,
		awards,
		education,
		experiences
	} from '$lib/content/resume/page';
	import {
		Brain,
		Bot,
		Download,
		Globe,
		GraduationCap,
		MapPin,
		Server,
		Sparkles
	} from '@lucide/svelte';
	import DescriptionBlock from '$lib/components/content/DescriptionBlock.svelte';

	const expertiseIcons: Record<string, typeof Brain> = {
		brain: Brain,
		bot: Bot,
		sparkles: Sparkles,
		server: Server
	};

	const profileBadges = [
		{ icon: MapPin, value: profileData.basedIn },
		{ icon: GraduationCap, value: profileData.currently },
		{ icon: Globe, value: profileData.languages }
	] as const;
</script>

<svelte:head>
	<title>Resume - {profileData.name}</title>
	<meta name="description" content={resumePageCopy.seoDescription} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<!-- ── Header ── -->
	<section class="resume-header pt-14 pb-8 sm:pt-16 sm:pb-10 md:pt-20">
		<div class="text-center">
			<h1 class="type-page-title text-black">{resumePageCopy.title}</h1>
			<p class="resume-header-desc">{resumePageCopy.description}</p>
		</div>
	</section>

	<!-- ── Profile Card ── -->
	<section class="pb-8 sm:pb-10">
		<div class="resume-profile">
			<div class="resume-profile-hero">
				<div class="resume-profile-photo">
					<img
						src={profileData.photo}
						alt={`Portrait of ${profileData.name}`}
						class="resume-profile-img"
					/>
				</div>
				<div class="resume-profile-heading">
					<h2 class="resume-profile-name">{profileData.name}</h2>
					<p class="resume-profile-role">{profileData.role}</p>
				</div>
			</div>

			<p class="resume-profile-about">{shortDescription}</p>

			<div class="resume-profile-actions">
				<div class="resume-profile-badges">
					{#each profileBadges as badge}
						<span class="resume-profile-badge">
							<svelte:component this={badge.icon} size={13} strokeWidth={1.6} />
							<span>{badge.value}</span>
						</span>
					{/each}
				</div>

				<a
					href="/documents/resume.pdf"
					download={resumePageCopy.downloadResumeFileName}
					class="resume-profile-cta"
				>
					<Download size={15} strokeWidth={2} />
					<span>{resumePageCopy.downloadResumeLabel}</span>
				</a>
			</div>
		</div>
	</section>

	<!-- ── Areas of Expertise ── -->
	<section class="pb-8 sm:pb-10">
		<div class="resume-timeline-header">
			<h2 class="type-section-title text-black">{resumePageCopy.expertiseHeading}</h2>
			<span class="resume-timeline-count">{expertiseAreas.length}</span>
		</div>

		<div class="resume-expertise-grid">
			{#each expertiseAreas as area}
				<div class="resume-expertise-card">
					<div class="resume-expertise-icon">
						<svelte:component this={expertiseIcons[area.icon]} size={20} strokeWidth={1.8} />
					</div>
					<div class="resume-expertise-body">
						<h3 class="resume-expertise-title">{area.title}</h3>
						<p class="resume-expertise-desc">{area.description}</p>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<!-- ── Education ── -->
	{#if education.length > 0}
		<section class="resume-timeline-section">
			<div class="resume-timeline-header">
				<h2 class="type-section-title text-black">{resumePageCopy.educationHeading}</h2>
				<span class="resume-timeline-count">{education.length}</span>
			</div>

			<div class="resume-timeline-cards">
				{#each education as item, index (`${item.organization}-${item.period}-${index}`)}
					<article class="resume-card">
						<div class="resume-card-period type-meta-wide">{item.period}</div>
						<div class="resume-card-head">
							{#if item.logo}
								<img src={item.logo} alt="" class="resume-card-logo" loading="lazy" />
							{/if}
							<div class="min-w-0">
								<h3 class="resume-card-title">{item.organization}</h3>
								<p class="resume-card-subtitle">{item.title}</p>
							</div>
						</div>
						{#if item.gpa || item.location}
							<div class="resume-card-tags">
								{#if item.gpa}
									<span class="resume-tag resume-tag-accent">{item.gpa}</span>
								{/if}
								{#if item.location}
									<span class="resume-tag">{item.location}</span>
								{/if}
							</div>
						{/if}
						<DescriptionBlock description={item.description} />
					</article>
				{/each}
			</div>
		</section>
	{/if}

	<!-- ── Experience ── -->
	{#if experiences.length > 0}
		<section class="resume-timeline-section">
			<div class="resume-timeline-header">
				<h2 class="type-section-title text-black">{resumePageCopy.experienceHeading}</h2>
				<span class="resume-timeline-count">{experiences.length}</span>
			</div>

			<div class="resume-timeline-cards">
				{#each experiences as item, index (`${item.organization}-${item.period}-${index}`)}
					<article class="resume-card">
						<div class="resume-card-period type-meta-wide">{item.period}</div>
						<div class="resume-card-head">
							{#if item.logo}
								<img src={item.logo} alt="" class="resume-card-logo" loading="lazy" />
							{/if}
							<div class="min-w-0">
								<h3 class="resume-card-title">{item.title}</h3>
								<p class="resume-card-subtitle">{item.organization}</p>
							</div>
						</div>
						{#if item.location || item.activityType}
							<div class="resume-card-tags">
								{#if item.location}
									<span class="resume-tag">{item.location}</span>
								{/if}
								{#if item.activityType}
									<span class="resume-tag">{item.activityType}</span>
								{/if}
							</div>
						{/if}
						<DescriptionBlock description={item.description} />
					</article>
				{/each}
			</div>
		</section>
	{/if}

	<!-- ── Leadership & Activities ── -->
	{#if leadership.length > 0}
		<section class="resume-timeline-section">
			<div class="resume-timeline-header">
				<h2 class="type-section-title text-black">{resumePageCopy.leadershipHeading}</h2>
				<span class="resume-timeline-count">{leadership.length}</span>
			</div>

			<div class="resume-timeline-cards">
				{#each leadership as item, index (`${item.organization}-${item.period}-${index}`)}
					<article class="resume-card">
						<div class="resume-card-period type-meta-wide">{item.period}</div>
						<div class="resume-card-head">
							{#if item.logo}
								<img src={item.logo} alt="" class="resume-card-logo" loading="lazy" />
							{/if}
							<div class="min-w-0">
								<h3 class="resume-card-title">{item.title}</h3>
								<p class="resume-card-subtitle">{item.organization}</p>
							</div>
						</div>
						{#if item.location || item.activityType}
							<div class="resume-card-tags">
								{#if item.location}
									<span class="resume-tag">{item.location}</span>
								{/if}
								{#if item.activityType}
									<span class="resume-tag">{item.activityType}</span>
								{/if}
							</div>
						{/if}
						<DescriptionBlock description={item.description} />
					</article>
				{/each}
			</div>
		</section>
	{/if}

	<!-- ── Awards & Recognition ── -->
	{#if awards.length > 0}
		<section class="resume-timeline-section pb-12 sm:pb-14 md:pb-16">
			<div class="resume-timeline-header">
				<h2 class="type-section-title text-black">{resumePageCopy.awardsHeading}</h2>
				<span class="resume-timeline-count">{awards.length}</span>
			</div>

			<div class="resume-timeline-cards">
				{#each awards as item, index (`${item.title}-${item.period}-${index}`)}
					<article class="resume-card">
						<div class="resume-card-period type-meta-wide">{item.period}</div>
						<div class="resume-card-head">
							{#if item.logo}
								<img src={item.logo} alt="" class="resume-card-logo" loading="lazy" />
							{/if}
							<div class="min-w-0">
								<h3 class="resume-card-title">{item.title}</h3>
								<p class="resume-card-subtitle">{item.issuer}</p>
							</div>
						</div>
						<DescriptionBlock description={item.description} />
					</article>
				{/each}
			</div>
		</section>
	{/if}
</div>

<style>
	/* ── Header ── */
	.resume-header-desc {
		margin: 0.75rem auto 0;
		max-width: 34rem;
		font-size: 0.95rem;
		line-height: 1.7;
		color: rgb(var(--text-rgb) / 0.55);
	}

	@media (min-width: 640px) {
		.resume-header-desc {
			margin-top: 0.85rem;
			font-size: 1rem;
		}
	}

	/* ── Profile Card ── */
	.resume-profile {
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 1.25rem;
		background-color: var(--surface);
		padding: 1.5rem;
	}

	@media (min-width: 640px) {
		.resume-profile {
			padding: 2rem;
		}
	}

	@media (min-width: 768px) {
		.resume-profile {
			padding: 2.25rem 2.5rem;
		}
	}

	.resume-profile-hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 1.1rem;
	}

	@media (min-width: 640px) {
		.resume-profile-hero {
			flex-direction: row;
			align-items: center;
			text-align: left;
			gap: 1.5rem;
		}
	}

	.resume-profile-photo {
		flex-shrink: 0;
		width: 110px;
		height: 110px;
		border-radius: 50%;
		overflow: hidden;
		border: 2px solid rgb(var(--accent-rgb) / 0.3);
	}

	@media (min-width: 640px) {
		.resume-profile-photo {
			width: 124px;
			height: 124px;
		}
	}

	.resume-profile-img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.resume-profile-heading {
		min-width: 0;
	}

	.resume-profile-name {
		margin: 0;
		font-family: var(--font-heading);
		font-size: 1.55rem;
		font-weight: 800;
		letter-spacing: -0.04em;
		line-height: 1.08;
		color: rgb(var(--text-rgb));
	}

	@media (min-width: 640px) {
		.resume-profile-name {
			font-size: 1.72rem;
		}
	}

	@media (min-width: 768px) {
		.resume-profile-name {
			font-size: 1.88rem;
		}
	}

	.resume-profile-role {
		margin: 0.3rem 0 0;
		font-size: 0.9rem;
		font-weight: 500;
		line-height: 1.5;
		color: rgb(var(--text-rgb) / 0.5);
	}

	@media (min-width: 640px) {
		.resume-profile-role {
			font-size: 0.95rem;
		}
	}

	.resume-profile-about {
		margin: 1.35rem 0 0;
		font-size: 0.875rem;
		line-height: 1.75;
		color: rgb(var(--text-rgb) / 0.56);
		white-space: pre-line;
	}

	@media (min-width: 640px) {
		.resume-profile-about {
			font-size: 0.9rem;
			margin-top: 1.5rem;
		}
	}

	/* ── Profile Actions Row ── */
	.resume-profile-actions {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.85rem;
		margin-top: 1.35rem;
	}

	@media (min-width: 640px) {
		.resume-profile-actions {
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			gap: 1rem;
		}
	}

	.resume-profile-badges {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.45rem;
	}

	.resume-profile-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.32rem 0.65rem;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 0.5rem;
		background-color: rgb(var(--text-rgb) / 0.025);
		font-size: 0.75rem;
		font-weight: 500;
		line-height: 1.4;
		color: rgb(var(--text-rgb) / 0.58);
	}

	.resume-profile-badge :global(svg) {
		color: rgb(var(--accent-rgb) / 0.48);
		flex-shrink: 0;
	}

	.resume-profile-cta {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.52rem 1.15rem;
		border: 1px solid rgb(var(--accent-rgb) / 0.35);
		border-radius: 0.6rem;
		background-color: rgb(var(--accent-rgb) / 0.09);
		color: rgb(var(--accent-rgb));
		font-family: var(--font-heading);
		font-size: 0.82rem;
		font-weight: 700;
		letter-spacing: -0.01em;
		text-decoration: none;
		width: fit-content;
		flex-shrink: 0;
		box-shadow: 0 4px 14px -12px rgb(var(--accent-rgb) / 0.5);
		transition:
			border-color 180ms ease,
			background-color 180ms ease,
			box-shadow 180ms ease;
	}

	@media (hover: hover) {
		.resume-profile-cta:hover {
			border-color: rgb(var(--accent-rgb) / 0.54);
			background-color: rgb(var(--accent-rgb) / 0.17);
			box-shadow: 0 8px 22px -14px rgb(var(--accent-rgb) / 0.48);
		}
	}

	.resume-profile-cta:focus-visible {
		outline: 2px solid rgb(var(--accent-rgb) / 0.5);
		outline-offset: 2px;
	}

	/* ── Areas of Expertise ── */
	.resume-expertise-grid {
		display: grid;
		gap: 0.75rem;
	}

	@media (min-width: 640px) {
		.resume-expertise-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.85rem;
		}
	}

	.resume-expertise-card {
		display: flex;
		align-items: flex-start;
		gap: 0.9rem;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 1rem;
		background-color: var(--surface);
		padding: 1.15rem 1.25rem;
		transition: border-color 180ms ease;
	}

	@media (min-width: 640px) {
		.resume-expertise-card {
			padding: 1.3rem 1.4rem;
			gap: 1rem;
		}
	}

	@media (hover: hover) {
		.resume-expertise-card:hover {
			border-color: rgb(var(--text-rgb) / 0.18);
		}
	}

	.resume-expertise-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: 2.25rem;
		height: 2.25rem;
		border-radius: 0.6rem;
		background: linear-gradient(
			135deg,
			rgb(var(--accent-rgb) / 0.12) 0%,
			rgb(var(--accent-rgb) / 0.05) 100%
		);
		border: 1px solid rgb(var(--accent-rgb) / 0.14);
		color: rgb(var(--accent-rgb) / 0.7);
	}

	.resume-expertise-body {
		min-width: 0;
	}

	.resume-expertise-title {
		margin: 0;
		font-family: var(--font-heading);
		font-size: 0.92rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		line-height: 1.25;
		color: rgb(var(--text-rgb) / 0.82);
	}

	@media (min-width: 640px) {
		.resume-expertise-title {
			font-size: 0.95rem;
		}
	}

	.resume-expertise-desc {
		margin: 0.3rem 0 0;
		font-size: 0.8rem;
		line-height: 1.6;
		color: rgb(var(--text-rgb) / 0.5);
	}

	@media (min-width: 640px) {
		.resume-expertise-desc {
			font-size: 0.825rem;
		}
	}

	/* ── Timeline Sections ── */
	.resume-timeline-section {
		padding: 1.5rem 0;
	}

	@media (min-width: 640px) {
		.resume-timeline-section {
			padding: 2rem 0;
		}
	}

	.resume-timeline-header {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 1.25rem;
	}

	@media (min-width: 640px) {
		.resume-timeline-header {
			margin-bottom: 1.5rem;
		}
	}

	.resume-timeline-count {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 1.55rem;
		height: 1.55rem;
		padding: 0 0.35rem;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		border-radius: 9999px;
		font-family: var(--font-mono);
		font-size: 0.65rem;
		font-weight: 700;
		color: rgb(var(--text-rgb) / 0.45);
	}

	.resume-timeline-cards {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	@media (min-width: 640px) {
		.resume-timeline-cards {
			gap: 0.85rem;
		}
	}

	/* ── Shared Card ── */
	.resume-card {
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 1rem;
		background-color: var(--surface);
		padding: 1.15rem 1.25rem;
		transition: border-color 180ms ease;
	}

	@media (min-width: 640px) {
		.resume-card {
			padding: 1.35rem 1.5rem;
		}
	}

	@media (hover: hover) {
		.resume-card:hover {
			border-color: rgb(var(--text-rgb) / 0.18);
		}
	}

	.resume-card-period {
		display: inline-block;
		margin-bottom: 0.65rem;
		font-size: 0.68rem;
		color: rgb(var(--text-rgb) / 0.45);
	}

	.resume-card-head {
		display: flex;
		align-items: flex-start;
		gap: 0.7rem;
	}

	.resume-card-logo {
		height: 2.4rem;
		width: 2.4rem;
		flex-shrink: 0;
		border-radius: 0.5rem;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		background-color: var(--surface);
		object-fit: contain;
		padding: 0.3rem;
	}

	.resume-card-title {
		margin: 0;
		font-family: var(--font-heading);
		font-size: 1.02rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		line-height: 1.25;
		color: rgb(var(--text-rgb));
	}

	@media (min-width: 640px) {
		.resume-card-title {
			font-size: 1.08rem;
		}
	}

	.resume-card-subtitle {
		margin: 0.15rem 0 0;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		color: rgb(var(--text-rgb) / 0.48);
	}

	.resume-card-tags {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.4rem;
		margin-top: 0.6rem;
	}

	.resume-tag {
		display: inline-flex;
		align-items: center;
		padding: 0.15rem 0.5rem;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 0.35rem;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		font-weight: 600;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: rgb(var(--text-rgb) / 0.48);
	}

	.resume-tag-accent {
		border-color: rgb(var(--accent-rgb) / 0.2);
		background-color: rgb(var(--accent-rgb) / 0.06);
		color: rgb(var(--accent-rgb) / 0.76);
	}

	/* ── Reduced Motion ── */
	@media (prefers-reduced-motion: reduce) {
		.resume-profile-cta,
		.resume-expertise-card,
		.resume-card {
			transition: none;
		}
	}
</style>
