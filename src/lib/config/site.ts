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
	role: 'Machine Learning & Data Enthusiast',
	email: 'mkaspulanwar2002@gmail.com',
	resume: '/resume',
	contact: '/contact',
	assistant: '/assistant',
	homeHeadline: 'Building AI solutions from data to product',
	homeDescription:
		'I combine machine learning, data, and full-stack development to create practical AI applications'
} as const;
