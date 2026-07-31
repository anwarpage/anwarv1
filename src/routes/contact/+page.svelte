<script lang="ts">
	import { contactChannels as contactChannelsData, contactPageCopy } from '$lib/content/contact';
	import { profile } from '$lib/config/site';
	import { ArrowUpRight, Github, Instagram, Linkedin, Mail } from '@lucide/svelte';

	type ContactChannel = {
		label: string;
		value: string;
		description: string;
		href: string;
		icon: typeof Github;
		external?: boolean;
	};

	const channelIconByLabel = {
		LinkedIn: Linkedin,
		GitHub: Github,
		Instagram: Instagram
	} as const;

	const contactChannels: readonly ContactChannel[] = contactChannelsData.map((item) => ({
		...item,
		icon: channelIconByLabel[item.label]
	}));

	const mailtoHref = `mailto:${profile.email}`;
</script>

<svelte:head>
	<title>Contact - {profile.name}</title>
	<meta name="description" content={contactPageCopy.seoDescription} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<!-- ── Header ── -->
	<section class="contact-header pt-14 sm:pt-16 md:pt-20 pb-8 sm:pb-10">
		<div class="text-center">
			<h1 class="type-page-title text-black">
				{contactPageCopy.title}
			</h1>
			<p class="contact-header-description">
				{contactPageCopy.heroDescription}
			</p>
		</div>
	</section>

	<!-- ── Two-Column Bento ── -->
	<section class="contact-grid pb-12 sm:pb-14 md:pb-16">
		<!-- Left: Email First (spans all rows) -->
		<div class="card card-email">
			<div class="card-email-icon" aria-hidden="true">
				<Mail size={24} strokeWidth={1.6} />
			</div>

			<div class="card-email-content">
				<p class="type-meta-wide text-black/48">{contactPageCopy.preferredChannelLabel}</p>
				<h2 class="card-email-title">{contactPageCopy.preferredChannelTitle}</h2>
				<p class="card-email-desc">
					{contactPageCopy.preferredChannelDescription}
				</p>

				<div class="card-email-actions">
					<a href={mailtoHref} class="card-email-cta">
						<Mail size={15} strokeWidth={2} />
						<span>{contactPageCopy.emailButtonLabel}</span>
						<ArrowUpRight size={14} strokeWidth={2} />
					</a>

					<div class="card-email-badges">
						{#each contactPageCopy.metaBadges as badge (badge)}
							<span class="card-email-badge">{badge}</span>
						{/each}
					</div>
				</div>
			</div>
		</div>

		<!-- Right: LinkedIn, GitHub, Instagram stacked -->
		{#each contactChannels as channel (channel.label)}
			<a
				href={channel.href}
				target={channel.external ? '_blank' : undefined}
				rel={channel.external ? 'noreferrer' : undefined}
				class="card card-social"
			>
				<div class="card-social-icon" aria-hidden="true">
					<svelte:component this={channel.icon} size={20} strokeWidth={1.6} />
				</div>

				<div class="card-social-body">
					<p class="type-meta-wide text-black/48">{channel.label}</p>
					<p class="card-social-value">{channel.value}</p>
					<p class="type-body-compact mt-0.5 text-black/52">{channel.description}</p>
				</div>

				<span class="card-social-arrow">
					<ArrowUpRight size={14} strokeWidth={2} />
				</span>
			</a>
		{/each}
	</section>
</div>

<style>
	/* ── Header ── */

	.contact-header-description {
		margin: 0.75rem auto 0;
		max-width: 36rem;
		font-size: 0.95rem;
		line-height: 1.7;
		color: rgb(var(--text-rgb) / 0.55);
	}

	@media (min-width: 640px) {
		.contact-header-description {
			margin-top: 0.85rem;
			font-size: 1rem;
		}
	}

	/* ── Grid ── */

	.contact-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 1rem;
	}

	@media (min-width: 768px) {
		.contact-grid {
			grid-template-columns: 1fr 1fr;
			gap: 1.25rem;
		}
	}

	/* ── Shared Card ── */

	.card {
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 1rem;
		background-color: var(--surface);
		transition: border-color 200ms ease;
	}

	@media (hover: hover) {
		.card:hover {
			border-color: rgb(var(--accent-rgb) / 0.28);
		}
	}

	/* ── Email Card (left column, spans all rows) ── */

	.card-email {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 2rem 1.75rem;
	}

	@media (min-width: 768px) {
		.card-email {
			grid-row: span 3;
			padding: 2.5rem 2.25rem;
		}
	}

	@media (min-width: 1024px) {
		.card-email {
			padding: 3rem;
		}
	}

	.card-email-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: 3.25rem;
		height: 3.25rem;
		border-radius: 50%;
		background-color: rgb(var(--accent-rgb) / 0.09);
		border: 1px solid rgb(var(--accent-rgb) / 0.22);
		color: rgb(var(--accent-rgb));
		margin-bottom: 1.25rem;
	}

	@media (min-width: 768px) {
		.card-email-icon {
			width: 3.5rem;
			height: 3.5rem;
			margin-bottom: 1.5rem;
		}
	}

	.card-email-content {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.card-email-title {
		margin: 0.35rem 0 0;
		font-family: var(--font-heading);
		font-size: 1.5rem;
		font-weight: 800;
		letter-spacing: -0.05em;
		line-height: 1.15;
		color: rgb(var(--text-rgb));
	}

	@media (min-width: 768px) {
		.card-email-title {
			font-size: 1.72rem;
		}
	}

	@media (min-width: 1024px) {
		.card-email-title {
			font-size: 1.88rem;
		}
	}

	.card-email-desc {
		margin: 0.75rem 0 0;
		max-width: 28rem;
		font-size: 0.925rem;
		line-height: 1.7;
		color: rgb(var(--text-rgb) / 0.55);
	}

	@media (min-width: 768px) {
		.card-email-desc {
			margin-top: 0.85rem;
			font-size: 0.95rem;
		}
	}

	.card-email-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		margin-top: 1.5rem;
	}

	@media (min-width: 768px) {
		.card-email-actions {
			margin-top: 1.75rem;
		}
	}

	.card-email-cta {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.6rem 1.125rem;
		border: 1px solid rgb(var(--accent-rgb) / 0.42);
		border-radius: 0.75rem;
		background-color: rgb(var(--accent-rgb) / 0.1);
		color: rgb(var(--accent-rgb));
		font-family: var(--font-heading);
		font-size: 0.875rem;
		font-weight: 700;
		line-height: 1.4;
		text-decoration: none;
		transition:
			border-color 180ms ease,
			background-color 180ms ease;
	}

	@media (hover: hover) {
		.card-email-cta:hover {
			border-color: rgb(var(--accent-rgb) / 0.6);
			background-color: rgb(var(--accent-rgb) / 0.18);
		}
	}

	.card-email-cta:focus-visible {
		outline: 2px solid rgb(var(--accent-rgb) / 0.5);
		outline-offset: 2px;
	}

	.card-email-badges {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
	}

	.card-email-badge {
		display: inline-flex;
		align-items: center;
		padding: 0.28rem 0.65rem;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 9999px;
		background-color: rgb(var(--text-rgb) / 0.03);
		color: rgb(var(--text-rgb) / 0.48);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		white-space: nowrap;
	}

	/* ── Social Cards (right column, stacked) ── */

	.card-social {
		display: flex;
		align-items: flex-start;
		gap: 0.875rem;
		padding: 1.25rem;
		text-decoration: none;
		color: inherit;
	}

	@media (min-width: 768px) {
		.card-social {
			padding: 1.35rem 1.5rem;
		}
	}

	@media (min-width: 1024px) {
		.card-social {
			padding: 1.5rem 1.65rem;
		}
	}

	.card-social:focus-visible {
		outline: 2px solid rgb(var(--accent-rgb) / 0.5);
		outline-offset: 1px;
		border-radius: 1rem;
	}

	.card-social-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: 50%;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		background-color: rgb(var(--text-rgb) / 0.03);
		color: rgb(var(--text-rgb) / 0.55);
		transition:
			border-color 200ms ease,
			color 200ms ease;
	}

	@media (hover: hover) {
		.card-social:hover .card-social-icon {
			border-color: rgb(var(--accent-rgb) / 0.3);
			color: rgb(var(--accent-rgb) / 0.78);
		}
	}

	.card-social-body {
		flex: 1;
		min-width: 0;
		padding-top: 0.05rem;
	}

	.card-social-value {
		margin-top: 0.15rem;
		font-family: var(--font-heading);
		font-size: 0.95rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		line-height: 1.3;
		color: rgb(var(--text-rgb) / 0.85);
		word-break: break-word;
	}

	@media (min-width: 768px) {
		.card-social-value {
			font-size: 1rem;
		}
	}

	.card-social-arrow {
		display: inline-flex;
		flex-shrink: 0;
		margin-top: 0.15rem;
		color: rgb(var(--text-rgb) / 0.25);
		transition: color 200ms ease;
	}

	@media (hover: hover) {
		.card-social:hover .card-social-arrow {
			color: rgb(var(--accent-rgb) / 0.72);
		}
	}

	/* ── Reduced motion ── */

	@media (prefers-reduced-motion: reduce) {
		.card,
		.card-email-cta,
		.card-social-icon,
		.card-social-arrow {
			transition: none;
		}
	}
</style>
