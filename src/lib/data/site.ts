export const navItems = [
	{ label: 'Resume', href: '/resume'},
	{ label: 'Projects', href: '/project' },
	{ label: 'Blog', href: '/writing' },
	{ label: 'Publications', href: '/publications' }
] as const;

export const profile = {
	name: 'M. Kaspul Anwar',
	role: 'AI Engineer & Developer',
	location: 'Indonesia',
	intro:
		'I build thoughtful products across artificial intelligence, software engineering, and technical writing.',
	description:
		'This website is a curated home for selected projects, writing, and publications — shaped with a product mindset, calm visual taste, and practical engineering.',
	email: 'your@email.com',
	resume: '/resume'
};

export const techStack = [
	'Python',
	'PyTorch',
	'TensorFlow',
	'Scikit-learn',
	'SvelteKit',
	'TypeScript',
	'Tailwind CSS',
	'PostgreSQL',
	'Git',
	'Vercel'
];

export const featuredProjects = [
	{
		title: 'Applied AI Portfolio',
		description:
			'A curated body of machine learning, NLP, and intelligent product work with practical implementation and product thinking.',
		meta: 'AI Engineering'
	},
	{
		title: 'Modern Developer Toolkit',
		description:
			'Utilities, experiments, and developer workflows focused on products that feel fast, clear, and maintainable.',
		meta: 'Development'
	},
	{
		title: 'Research to Product',
		description:
			'Work that translates research thinking into usable systems, cleaner interfaces, and real product outcomes.',
		meta: 'AI + Product'
	}
];

export const writings = [
	{
		title: 'Building AI Agent Workflows with Python & TypeScript',
		meta: 'AI · LLM · Learning'
	},
	{
		title: 'How to Integrate AI into Your Personal Website',
		meta: 'AI · Web · Product'
	},
	{
		title: 'How to Think with Data and Get Insight',
		meta: 'Machine Learning · Data Science'
	}
];

export const publications = [
	{
		title: 'Literature Review on AI and Intelligent Systems',
		meta: 'Publication · 2025'
	},
	{
		title: 'Selected Journal and Research Works',
		meta: 'Publication · Ongoing'
	}
];