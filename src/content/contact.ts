import { socialLinks } from '@/content/site';

export const contactPageCopy = {
	seoDescription:
		'Contact M. Kaspul Anwar for AI engineering, machine learning, and data science opportunities.',
	label: 'Contact',
	headingLead: 'Good things start',
	headingEmphasis: 'with a hello.',
	intro:
		"Have a project in mind, a question about my work, or an opportunity to share? I'd love to hear what you're thinking.",
	emailCardTitle: 'Straight to my inbox.',
	emailCardBody:
		"A little context goes a long way. Tell me about your idea, your team, or the problem you're working on.",
	writeEmailLabel: 'Write an email',
	metaLine: 'Based in {basedIn} · {timezone}',
	socialNavLabel: 'Other ways to connect',
	promptTitle: 'Not sure where to start?',
	promptBody:
		'A simple hello is welcome. For collaborations, a few lines about your goal, timeline, and how I could help are a great starting point.'
} as const;

const descriptions = {
	linkedin: 'Talk opportunities and connect professionally.',
	github: 'Explore my code and ongoing experiments.',
	instagram: 'Say hello beyond the code.'
} as const;

export const contactChannels = socialLinks
	.filter((link) => link.icon === 'linkedin' || link.icon === 'github' || link.icon === 'instagram')
	.map((link) => ({
		label: link.label,
		icon: link.icon,
		href: link.url,
		description: descriptions[link.icon as keyof typeof descriptions]
	}));
