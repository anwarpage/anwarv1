export const navItems = [
	{ label: 'Resume', href: '/resume' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'Blog', href: '/blog' },
	{ label: 'Assistant', href: '/assistant' },
	{ label: 'Contact', href: '/contact' },
	{ label: 'Publications', href: '/publications' }
] as const;

export const profile = {
	name: 'M. Kaspul Anwar',
	role: 'AI Engineer & Data Scientist',
	email: 'mkaspulanwar2002@gmail.com',
	resume: '/resume',
	contact: '/contact',
	assistant: '/assistant',
	homeHeadline: 'M. Kaspul Anwar',
	homeDescription:
		'I build applied AI and data science solutions, from experimentation and model development to deployment-ready systems with measurable impact.'
} as const;
