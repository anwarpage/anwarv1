export const navItems = [
	{ label: 'About', href: '/about' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'Blog', href: '/blog' },
	{ label: 'Contact', href: '/contact' }
] as const;

export const profile = {
	name: 'M. Kaspul Anwar',
	role: 'Machine Learning & Data Enthusiast',
	email: 'mkaspulanwar2002@gmail.com',
	photo: '/documents/profile.avif',
	photoSecondary: '/documents/profile-2.avif',
	basedIn: 'Indonesia',
	timezone: 'UTC+8',
	currently: 'Final-Year Information Technology Student',
	languages: 'Indonesian (Native), English (Professional)',
	about: '/about',
	contact: '/contact',
	homeHeadline: 'Where Data Becomes Intelligence',
	homeDescription:
		'I combine machine learning, data, and full-stack development to create practical AI applications'
} as const;

export interface SocialLink {
	label: string;
	url: string;
	icon: 'github' | 'linkedin' | 'instagram' | 'youtube' | 'medium';
	external: boolean;
}

export const socialLinks = [
	{
		label: 'GitHub',
		url: 'https://github.com/mkaspulanwar',
		icon: 'github',
		external: true
	},
	{
		label: 'LinkedIn',
		url: 'https://linkedin.com/in/mkaspulanwar',
		icon: 'linkedin',
		external: true
	},
	{
		label: 'Instagram',
		url: 'https://instagram.com/mkaspulanwar',
		icon: 'instagram',
		external: true
	},
	{
		label: 'YouTube',
		url: 'https://www.youtube.com/@mkaspulanwar',
		icon: 'youtube',
		external: true
	},
	{
		label: 'Medium',
		url: 'https://medium.com/@mkaspulanwar',
		icon: 'medium',
		external: true
	}
] as const satisfies readonly SocialLink[];
