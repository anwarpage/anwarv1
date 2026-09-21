import { socialLinks } from '@/lib/config/site';

export const contactPageCopy = {
	seoDescription:
		'Contact M. Kaspul Anwar for AI engineering, machine learning, and data science opportunities.'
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
