export type ContactChannelItem = {
	label: 'LinkedIn' | 'GitHub' | 'Instagram';
	value: string;
	description: string;
	href: string;
	external?: boolean;
};

export const contactPageCopy = {
	seoDescription:
		'Contact M. Kaspul Anwar for AI engineering, machine learning, and data science opportunities.',
	title: 'Contact Me',
	heroDescription:
		'For opportunities, product collaboration, or AI engineering work, feel free to reach out. I keep the process straightforward and communication clear.',
	preferredChannelLabel: 'Preferred Channel',
	preferredChannelTitle: 'Email First',
	preferredChannelDescription:
		'Send a short message with context about your team, role, or project scope. I usually respond within one business day.',
	emailButtonLabel: 'Send Email',
	otherChannelsLabel: 'Other Channels',
	otherChannelsTitle: 'Social & Professional',
	metaBadges: ['UTC+8', 'Reply within 24h'] as const,
	quickLinks: ['View Resume', 'Ask My Assistant'] as const
} as const;

export const contactChannels: readonly ContactChannelItem[] = [
	{
		label: 'LinkedIn',
		value: 'linkedin.com/in/mkaspulanwar',
		description: 'For professional networking and role-related outreach.',
		href: 'https://linkedin.com/in/mkaspulanwar',
		external: true
	},
	{
		label: 'GitHub',
		value: 'github.com/mkaspulanwar',
		description: 'Explore repositories and ongoing engineering work.',
		href: 'https://github.com/mkaspulanwar',
		external: true
	},
	{
		label: 'Instagram',
		value: 'instagram.com/mkasplanwar',
		description: 'For quick updates and direct social contact.',
		href: 'https://instagram.com/mkasplanwar',
		external: true
	}
] as const;

export const contactSearchKeywords = [
	contactPageCopy.title,
	contactPageCopy.heroDescription,
	contactPageCopy.preferredChannelLabel,
	contactPageCopy.preferredChannelTitle,
	contactPageCopy.preferredChannelDescription,
	contactPageCopy.otherChannelsLabel,
	contactPageCopy.otherChannelsTitle,
	contactPageCopy.emailButtonLabel,
	...contactPageCopy.metaBadges,
	...contactPageCopy.quickLinks,
	...contactChannels.flatMap((item) => [item.label, item.value, item.description])
] as const;
