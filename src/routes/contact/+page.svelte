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
	<!-- Header -->
	<section class="contact-header">
		<p class="type-meta-wide contact-header-overline">Get in Touch</p>
		<h1 class="type-page-title mt-4 text-black">{contactPageCopy.title}</h1>
		<p class="type-body-lg mx-auto mt-4 max-w-2xl text-black/58">
			{contactPageCopy.heroDescription}
		</p>
	</section>

	<!-- Contact Content -->
	<section class="contact-content">
		<!-- Featured Email Card -->
		<div class="email-card">
			<div class="email-card-layout">
				<div class="email-icon-shell" aria-hidden="true">
					<Mail size={22} strokeWidth={1.8} />
				</div>

				<div class="email-card-body">
					<p class="type-meta-wide text-black/50">{contactPageCopy.preferredChannelLabel}</p>
					<h2 class="type-section-title mt-2 text-black">{contactPageCopy.preferredChannelTitle}</h2>
					<p class="type-body mt-3 max-w-lg text-black/58">
						{contactPageCopy.preferredChannelDescription}
					</p>

					<div class="email-card-actions">
						<a href={mailtoHref} class="email-cta">
							<Mail size={15} strokeWidth={2} />
							<span>{contactPageCopy.emailButtonLabel}</span>
							<ArrowUpRight size={14} strokeWidth={2} />
						</a>

						<div class="email-badges">
							{#each contactPageCopy.metaBadges as badge (badge)}
								<span class="email-badge">{badge}</span>
							{/each}
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Other Channels Section -->
		<div class="channels-section">
			<p class="type-meta-wide text-black/50">{contactPageCopy.otherChannelsLabel}</p>
			<h2 class="type-section-title mt-2 text-black">{contactPageCopy.otherChannelsTitle}</h2>

			<ul class="channel-list">
				{#each contactChannels as channel (channel.label)}
					<li class="channel-list-item">
						<a
							href={channel.href}
							target={channel.external ? '_blank' : undefined}
							rel={channel.external ? 'noreferrer' : undefined}
							class="channel-row"
						>
							<div class="channel-row-icon" aria-hidden="true">
								<svelte:component this={channel.icon} size={18} strokeWidth={1.8} />
							</div>

							<div class="channel-row-body">
								<p class="type-meta-wide text-black/50">{channel.label}</p>
								<p class="channel-row-value">{channel.value}</p>
								<p class="type-body-compact mt-0.5 text-black/56">{channel.description}</p>
							</div>

							<span class="channel-row-arrow">
								<ArrowUpRight size={14} strokeWidth={2} />
							</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</section>
</div>

<style>
	/* ── Header ── */
	.contact-header {
		padding-top: 3.5rem;
		padding-bottom: 2.5rem;
		text-align: center;
	}

	.contact-header-overline {
		color: rgb(var(--text-rgb) / 0.5);
	}

	/* ── Contact content wrapper ── */
	.contact-content {
		padding-bottom: 2.5rem;
	}

	/* ── Featured Email Card ── */
	.email-card {
		border: 1px solid rgb(var(--accent-rgb) / 0.16);
		border-radius: 1rem;
		background-color: rgb(var(--accent-rgb) / 0.035);
		padding: 1.5rem;
		transition: border-color 160ms ease;
	}

	.email-card-layout {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 1.25rem;
	}

	.email-icon-shell {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: 3rem;
		height: 3rem;
		border-radius: 50%;
		background-color: rgb(var(--accent-rgb) / 0.12);
		border: 1px solid rgb(var(--accent-rgb) / 0.2);
		color: rgb(var(--accent-rgb));
	}

	.email-card-body {
		min-width: 0;
	}

	.email-card-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		margin-top: 1.25rem;
	}

	.email-cta {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.625rem 1.125rem;
		border: 1px solid rgb(var(--accent-rgb) / 0.42);
		border-radius: 0.8rem;
		background-color: rgb(var(--accent-rgb) / 0.14);
		color: rgb(var(--accent-rgb));
		font-size: 0.875rem;
		font-weight: 700;
		line-height: 1.4;
		box-shadow: 0 10px 28px -24px rgb(var(--accent-rgb) / 0.95);
		text-decoration: none;
		transition:
			border-color 160ms ease,
			background-color 160ms ease,
			box-shadow 160ms ease;
	}

	.email-cta:hover {
		border-color: rgb(var(--accent-rgb) / 0.62);
		background-color: rgb(var(--accent-rgb) / 0.22);
		box-shadow: 0 14px 32px -22px rgb(var(--accent-rgb) / 0.58);
	}

	.email-cta:focus-visible {
		outline: 2px solid rgb(var(--accent-rgb) / 0.5);
		outline-offset: 2px;
	}

	.email-badges {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

	.email-badge {
		display: inline-flex;
		align-items: center;
		padding: 0.3rem 0.7rem;
		border: 1px solid rgb(var(--text-rgb) / 0.1);
		border-radius: 9999px;
		background-color: rgb(var(--surface-rgb) / 0.8);
		color: rgb(var(--text-rgb) / 0.5);
		font-family: var(--font-mono);
		font-size: 0.6875rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		white-space: nowrap;
	}

	/* ── Channels Section ── */
	.channels-section {
		margin-top: 3rem;
	}

	/* ── Channel List ── */
	.channel-list {
		margin: 1.25rem 0 0;
		padding: 0;
		list-style: none;
		border-top: 1px solid rgb(var(--text-rgb) / 0.08);
	}

	.channel-list-item {
		border-bottom: 1px solid rgb(var(--text-rgb) / 0.08);
	}

	.channel-row {
		display: flex;
		align-items: flex-start;
		gap: 0.875rem;
		padding: 1rem 0.125rem;
		text-decoration: none;
		color: inherit;
		transition: background-color 160ms ease;
	}

	.channel-row:hover {
		background-color: rgb(var(--accent-rgb) / 0.022);
	}

	.channel-row:focus-visible {
		outline: 2px solid rgb(var(--accent-rgb) / 0.5);
		outline-offset: 1px;
		border-radius: 0.25rem;
	}

	.channel-row-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: 50%;
		border: 1px solid rgb(var(--text-rgb) / 0.12);
		background-color: rgb(var(--surface-rgb));
		color: rgb(var(--text-rgb) / 0.58);
		transition:
			border-color 160ms ease,
			color 160ms ease;
	}

	.channel-row:hover .channel-row-icon {
		border-color: rgb(var(--accent-rgb) / 0.32);
		color: rgb(var(--accent-rgb) / 0.82);
	}

	.channel-row-body {
		flex: 1;
		min-width: 0;
		padding-top: 0.1rem;
	}

	.channel-row-value {
		margin-top: 0.2rem;
		font-family: var(--font-heading);
		font-size: 1rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		line-height: 1.3;
		color: rgb(var(--text-rgb) / 0.88);
		word-break: break-word;
	}

	.channel-row-arrow {
		display: inline-flex;
		flex-shrink: 0;
		margin-top: 0.2rem;
		color: rgb(var(--text-rgb) / 0.3);
		transition: color 160ms ease;
	}

	.channel-row:hover .channel-row-arrow {
		color: rgb(var(--accent-rgb) / 0.8);
	}

	/* ── Responsive: sm (640px+) ── */
	@media (min-width: 640px) {
		.contact-header {
			padding-top: 5rem;
			padding-bottom: 3rem;
		}

		.contact-content {
			padding-bottom: 3rem;
		}

		.email-card {
			padding: 2rem;
		}

		.email-card-layout {
			flex-direction: row;
			align-items: flex-start;
			text-align: left;
			gap: 1.5rem;
		}

		.email-icon-shell {
			width: 3.25rem;
			height: 3.25rem;
		}

		.email-card-actions {
			justify-content: flex-start;
		}

		.channels-section {
			margin-top: 3.5rem;
		}

		.channel-row {
			gap: 1rem;
			padding: 1.125rem 0.25rem;
		}

		.channel-row-body {
			padding-top: 0.05rem;
		}

		.channel-row-value {
			font-size: 1.05rem;
		}
	}

	/* ── Responsive: lg (1024px+) ── */
	@media (min-width: 1024px) {
		.contact-header {
			padding-top: 6rem;
			padding-bottom: 3.5rem;
		}

		.contact-content {
			padding-bottom: 3.5rem;
		}

		.email-card {
			padding: 2.5rem;
		}

		.email-card-layout {
			gap: 2rem;
		}

		.channels-section {
			margin-top: 4rem;
		}

		.channel-row {
			padding: 1.25rem 0.25rem;
		}
	}

	/* ── Reduced motion ── */
	@media (prefers-reduced-motion: reduce) {
		.email-card,
		.email-cta,
		.channel-row,
		.channel-row-icon,
		.channel-row-arrow {
			transition: none;
		}
	}
</style>
