export const navItems = [
	{ label: 'Resume', href: '/resume' },
	{ label: 'Projects', href: '/projects' },
	{ label: 'Blog', href: '/blog' },
	{ label: 'Publications', href: '/publications' }
] as const;

export const profile = {
	name: 'M. Kaspul Anwar',
	role: 'AI Engineer & Developer',
	location: 'Indonesia',
	email: 'your@email.com',
	resume: '/resume',
	assistant: '/assistant',
	homeHeadline: 'M. Kaspul Anwar',
	homeDescription:
		'I build projects across AI, data, and modern web development — then document them through writing and publications.'
};

export const techStack = [
	{
		name: 'Python',
		icon: 'https://cdn.simpleicons.org/python'
	},
	{
		name: 'PyTorch',
		icon: 'https://cdn.simpleicons.org/pytorch'
	},
	{
		name: 'TensorFlow',
		icon: 'https://cdn.simpleicons.org/tensorflow'
	},
	{
		name: 'Scikit-learn',
		icon: 'https://cdn.simpleicons.org/scikitlearn'
	},
	{
		name: 'SvelteKit',
		icon: 'https://cdn.simpleicons.org/svelte'
	},
	{
		name: 'TypeScript',
		icon: 'https://cdn.simpleicons.org/typescript'
	},
	{
		name: 'Tailwind CSS',
		icon: 'https://cdn.simpleicons.org/tailwindcss'
	},
	{
		name: 'PostgreSQL',
		icon: 'https://cdn.simpleicons.org/postgresql'
	},
	{
		name: 'Git',
		icon: 'https://cdn.simpleicons.org/git'
	},
	{
		name: 'Vercel',
		icon: 'https://cdn.simpleicons.org/vercel'
	}
] as const;

export const featuredProjects = [
	{
		title: 'Applied AI Portfolio',
		description:
			'A curated body of machine learning, NLP, and intelligent product work with practical implementation and product thinking.',
		date: 'March 2026',
		tags: ['AI', 'Portfolio', 'Engineering'],
		href: '/projects',
		meta: 'AI Engineering'
	},
	{
		title: 'Modern Developer Toolkit',
		description:
			'Utilities, experiments, and developer workflows focused on products that feel fast, clear, and maintainable.',
		date: 'February 2026',
		tags: ['Developer Tools', 'Workflow', 'Web'],
		href: '/projects',
		meta: 'Development'
	},
	{
		title: 'Research to Product',
		description:
			'Work that translates research thinking into usable systems, cleaner interfaces, and real product outcomes.',
		date: 'January 2026',
		tags: ['Research', 'Product', 'Systems'],
		href: '/projects',
		meta: 'AI + Product'
	},
	{
		title: 'Intelligent Dashboard Systems',
		description:
			'Experiments in building data interfaces that turn complex metrics into faster, more readable decision-making tools.',
		date: 'December 2025',
		tags: ['Data', 'Dashboard', 'Experiment'],
		href: '/projects',
		meta: 'Data Product'
	},
	{
		title: 'Fullstack AI Interface',
		description:
			'A modern interface direction for AI-powered applications, focused on clarity, responsiveness, and practical interaction.',
		date: 'November 2025',
		tags: ['Fullstack', 'UI', 'Implementation'],
		href: '/projects',
		meta: 'Web Development'
	}
] as const;

export const writings = [
	{
		title: 'Building AI Agent Workflows with Python & TypeScript',
		date: 'February 9, 2025',
		tags: ['AI', 'LLM', 'Learning'],
		description:
			'Exploring how AI agent workflows work in practice with Python and TypeScript, from orchestration patterns to real implementation.',
		href: '/blog',
		meta: 'AI · LLM · Learning'
	},
	{
		title: 'How to Integrate AI into Your Personal Website',
		date: 'January 21, 2025',
		tags: ['AI', 'Web', 'Personal Branding'],
		description:
			'A practical look at integrating AI into a personal website in a way that feels useful, intentional, and relevant.',
		href: '/blog',
		meta: 'AI · Web · Product'
	},
	{
		title: 'How to Think with Data and Get Insight',
		date: 'July 29, 2024',
		tags: ['Machine Learning', 'Data Science'],
		description:
			'Thinking with data is less about charts first, and more about understanding the problem clearly before analysis begins.',
		href: '/blog',
		meta: 'Machine Learning · Data Science'
	}
] as const;

export const publications = [
	{
		title: 'Literature Review on AI and Intelligent Systems',
		date: '2025',
		tags: ['Publication', 'AI', 'Review'],
		description:
			'A literature-based research work focused on AI and intelligent systems, mapping themes, methods, and recent directions.',
		href: '/publications',
		meta: 'Publication · 2025'
	},
	{
		title: 'Selected Journal and Research Works',
		date: 'Ongoing',
		tags: ['Research', 'Journal', 'Academic'],
		description:
			'A growing collection of academic and technical writing covering research, implementation, and applied engineering.',
		href: '/publications',
		meta: 'Publication · Ongoing'
	}
] as const;