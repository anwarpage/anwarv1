<script lang="ts">
	import { resolve } from '$app/paths';
	import { contactChannels as contactChannelsData, contactPageCopy } from '$lib/content/contact';
	import { profile } from '$lib/config/site';
	import { ArrowUpRight, Github, Instagram, Linkedin, MessageCircle } from '@lucide/svelte';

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

	const quickLinks = [
		{
			label: contactPageCopy.quickLinks[0],
			href: resolve(profile.resume),
			icon: ArrowUpRight
		},
		{
			label: contactPageCopy.quickLinks[1],
			href: resolve(profile.assistant),
			icon: MessageCircle
		}
	] as const;

	const mailtoHref = `mailto:${profile.email}`;
</script>

<svelte:head>
	<title>Contact - {profile.name}</title>
	<meta name="description" content={contactPageCopy.seoDescription} />
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
		<h1 class="type-page-title text-black">{contactPageCopy.title}</h1>
		<p class="type-body-lg mt-4 max-w-3xl text-black/58">
			{contactPageCopy.heroDescription}
		</p>
	</section>

	<section class="pb-10 sm:pb-12" data-aos="fade-up" data-aos-anchor-placement="top-bottom">
		<div class="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.35fr)] lg:gap-10">
			<div class="min-w-0" data-aos="fade-right" data-aos-anchor-placement="top-bottom">
				<p class="type-meta-wide text-black/50">{contactPageCopy.preferredChannelLabel}</p>
				<h2 class="type-section-title mt-3 text-black">{contactPageCopy.preferredChannelTitle}</h2>
				<p class="type-body mt-4 text-black/58">
					{contactPageCopy.preferredChannelDescription}
				</p>

				<a
					href={mailtoHref}
					class="contact-mail-btn type-body-compact mt-5 inline-flex items-center gap-2 rounded-[0.75rem] border px-4 py-2.5 font-semibold focus-visible:ring-2 focus-visible:ring-black/15 focus-visible:outline-none"
				>
					{contactPageCopy.emailButtonLabel}
					<ArrowUpRight size={15} strokeWidth={2} />
				</a>

				<div class="mt-5 flex flex-wrap items-center gap-2">
					{#each contactPageCopy.metaBadges as badge (badge)}
						<span
							class="inline-flex rounded-md border border-black/10 px-2 py-1 text-[11px] font-semibold tracking-[0.08em] text-black/52 uppercase"
						>
							{badge}
						</span>
					{/each}
				</div>
			</div>

			<div
				class="min-w-0"
				data-aos="fade-left"
				data-aos-anchor-placement="top-bottom"
				data-aos-delay="100"
			>
				<p class="type-meta-wide text-black/50">{contactPageCopy.otherChannelsLabel}</p>
				<h2 class="type-section-title mt-3 text-black">{contactPageCopy.otherChannelsTitle}</h2>

				<div class="contact-list mt-5 border-y border-black/10">
					{#each contactChannels as channel, index (channel.label)}
						<a
							href={channel.href}
							target={channel.external ? '_blank' : undefined}
							rel={channel.external ? 'noreferrer' : undefined}
							class="contact-row group"
							data-aos="fade-up"
							data-aos-anchor-placement="top-bottom"
							data-aos-delay={String(index * 50)}
						>
							<div
								class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/12 bg-white"
							>
								<svelte:component this={channel.icon} size={16} strokeWidth={2} />
							</div>

							<div class="min-w-0 flex-1">
								<p class="type-meta-wide text-black/50">{channel.label}</p>
								<p class="type-body-lg mt-1 truncate font-semibold text-black/88">
									{channel.value}
								</p>
								<p class="type-body-compact mt-1 text-black/56">{channel.description}</p>
							</div>

							<span class="contact-arrow shrink-0 text-black/45">
								<ArrowUpRight size={15} strokeWidth={2} />
							</span>
						</a>
					{/each}
				</div>

				<div class="mt-5 flex flex-wrap items-center gap-2.5">
					{#each quickLinks as item (item.label)}
						<a
							href={item.href}
							class="contact-secondary-btn type-body-compact inline-flex items-center gap-2 rounded-[0.75rem] border px-3.5 py-2.5 font-semibold"
						>
							{item.label}
							<svelte:component this={item.icon} size={14} strokeWidth={2} />
						</a>
					{/each}
				</div>
			</div>
		</div>
	</section>
</div>

<style>
	.contact-mail-btn {
		border-color: rgb(var(--text-rgb) / 0.16);
		color: rgb(var(--text-rgb) / 0.82);
		background-color: transparent;
		transition:
			color 140ms ease,
			border-color 140ms ease;
	}

	.contact-mail-btn:hover {
		color: rgb(var(--accent-rgb) / 0.96);
		border-color: rgb(var(--accent-rgb) / 0.42);
	}

	.contact-row {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		padding: 1rem 0;
		text-decoration: none;
	}

	.contact-row + .contact-row {
		border-top: 1px solid rgb(var(--text-rgb) / 0.1);
	}

	.contact-arrow {
		transition: color 140ms ease;
	}

	.group:hover .contact-arrow {
		color: rgb(var(--accent-rgb) / 0.92);
	}

	.contact-secondary-btn {
		color: rgb(var(--text-rgb) / 0.72);
		border-color: rgb(var(--text-rgb) / 0.16);
		background-color: transparent;
		transition:
			color 140ms ease,
			border-color 140ms ease;
	}

	.contact-secondary-btn:hover {
		color: rgb(var(--accent-rgb) / 0.95);
		border-color: rgb(var(--accent-rgb) / 0.42);
	}
</style>
