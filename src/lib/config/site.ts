export const navItems = [
	{ label: 'Resume', href: '/resume' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'Blog', href: '/blog' },
	{ label: 'Contact', href: '/contact' }
] as const;

export const profile = {
	name: 'M. Kaspul Anwar',
	role: 'Machine Learning & Data Enthusiast',
	email: 'mkaspulanwar2002@gmail.com',
	resume: '/resume',
	contact: '/contact',
	homeHeadline: 'Building AI solutions from data to product',
	homeDescription:
		'I combine machine learning, data, and full-stack development to create practical AI applications'
} as const;

export interface SocialLink {
	label: string;
	url: string;
	icon: 'github' | 'linkedin' | 'instagram' | 'medium' | 'mail';
}

export const socialLinks: SocialLink[] = [
	{ label: 'GitHub', url: 'https://github.com/mkaspulanwar', icon: 'github' },
	{ label: 'LinkedIn', url: 'https://linkedin.com/in/mkaspulanwar', icon: 'linkedin' },
	{ label: 'Instagram', url: 'https://instagram.com/mkaspulanwar', icon: 'instagram' },
	{ label: 'Medium', url: 'https://medium.com/@mkaspulanwar', icon: 'medium' },
	{ label: 'Email', url: 'mailto:mkaspulanwar2002@gmail.com', icon: 'mail' }
] as const;
