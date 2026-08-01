<script lang="ts">
	import { profile } from '$lib/config/site';
	import {
		resumePageCopy,
		shortDescription,
		mySkills,
		leadership,
		awards,
		education,
		experiences
	} from '$lib/content/resume/page';
	import { Download, Globe, GraduationCap, MapPin } from '@lucide/svelte';
	import DescriptionBlock from '$lib/components/content/DescriptionBlock.svelte';

	const personalDetails = [
		{ icon: MapPin, label: resumePageCopy.basedInLabel, value: 'Banjarmasin, Indonesia' },
		{
			icon: GraduationCap,
			label: resumePageCopy.currentlyLabel,
			value: 'Final-Year Information Technology Student'
		},
		{
			icon: Globe,
			label: resumePageCopy.languagesLabel,
			value: 'Indonesian (Native), English (Professional)'
		}
	] as const;
</script>

<svelte:head>
	<title>Resume - {profile.name}</title>
	<meta name="description" content={resumePageCopy.seoDescription} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<!-- ── Header ── -->
	<section class="resume-header pt-14 sm:pt-16 md:pt-20 pb-8 sm:pb-10">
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
						src="/documents/profile-closeup.jpg"
						alt={`Portrait of ${profile.name}`}
						class="resume-profile-img"
					/>
				</div>
				<div class="resume-profile-heading">
					<h2 class="resume-profile-name">{profile.name}</h2>
					<p class="resume-profile-role">{profile.role}</p>
				</div>
			</div>

			<p class="resume-profile-about">{shortDescription}</p>

			<a
				href="/documents/resume.pdf"
				download={resumePageCopy.downloadResumeFileName}
				class="resume-profile-cta"
			>
				<Download size={15} strokeWidth={2} />
				<span>{resumePageCopy.downloadResumeLabel}</span>
			</a>
		</div>
	</section>

	<!-- ── Details + Skills Grid ── -->
	<section class="pb-8 sm:pb-10">
		<div class="resume-grid">
			<div class="resume-grid-card">
				<h3 class="resume-grid-card-heading">Details</h3>
				<div class="resume-details-list">
					{#each personalDetails as detail (detail.label)}
						<div class="resume-detail-row">
							<span class="resume-detail-icon" aria-hidden="true">
								<svelte:component this={detail.icon} size={15} strokeWidth={1.6} />
							</span>
							<div class="min-w-0">
								<span class="resume-detail-label">{detail.label}</span>
								<span class="resume-detail-value">{detail.value}</span>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<div class="resume-grid-card">
				<h3 class="resume-grid-card-heading">{resumePageCopy.skillsHeading}</h3>
				<div class="resume-skills-grid">
					{#each mySkills as skill}
						<span class="resume-skill-chip">{skill}</span>
					{/each}
				</div>
			</div>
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
		border: 2px solid rgb(var(--text-rgb) / 0.08);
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

	.resume-profile-cta {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		margin-top: 1.35rem;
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

	/* ── Two-Column Grid ── */
	.resume-grid {
		display: grid;
		gap: 1rem;
	}

	@media (min-width: 768px) {
		.resume-grid {
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
			gap: 1.25rem;
		}
	}

	.resume-grid-card {
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 1rem;
		background-color: var(--surface);
		padding: 1.25rem 1.35rem;
	}

	@media (min-width: 640px) {
		.resume-grid-card {
			padding: 1.5rem 1.65rem;
		}
	}

	.resume-grid-card-heading {
		margin: 0 0 0.85rem;
		font-family: var(--font-heading);
		font-size: 0.95rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		color: rgb(var(--text-rgb) / 0.78);
	}

	/* ── Details List ── */
	.resume-details-list {
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.resume-detail-row {
		display: flex;
		align-items: flex-start;
		gap: 0.7rem;
		padding: 0.55rem 0;
	}

	.resume-detail-row + .resume-detail-row {
		border-top: 1px solid rgb(var(--text-rgb) / 0.07);
	}

	.resume-detail-icon {
		display: flex;
		align-items: center;
		flex-shrink: 0;
		margin-top: 0.12rem;
		color: rgb(var(--accent-rgb) / 0.5);
	}

	.resume-detail-label {
		display: block;
		font-family: var(--font-mono);
		font-size: 0.62rem;
		font-weight: 600;
		letter-spacing: 0.07em;
		text-transform: uppercase;
		color: rgb(var(--text-rgb) / 0.4);
		line-height: 1.5;
	}

	.resume-detail-value {
		display: block;
		font-size: 0.84rem;
		font-weight: 500;
		line-height: 1.5;
		color: rgb(var(--text-rgb) / 0.68);
	}

	@media (min-width: 640px) {
		.resume-detail-value {
			font-size: 0.875rem;
		}
	}

	/* ── Skills Grid ── */
	.resume-skills-grid {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.resume-skill-chip {
		display: inline-flex;
		align-items: center;
		padding: 0.28rem 0.65rem;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 0.5rem;
		background-color: rgb(var(--text-rgb) / 0.025);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 600;
		letter-spacing: 0.03em;
		color: rgb(var(--text-rgb) / 0.6);
		transition:
			border-color 180ms ease,
			background-color 180ms ease,
			color 180ms ease;
	}

	@media (hover: hover) {
		.resume-skill-chip:hover {
			border-color: rgb(var(--accent-rgb) / 0.32);
			background-color: rgb(var(--accent-rgb) / 0.07);
			color: rgb(var(--accent-rgb) / 0.82);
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
		.resume-skill-chip,
		.resume-card {
			transition: none;
		}
	}
</style>
