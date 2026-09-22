export type HomeTechItem = {
	name: string;
	icon: string;
	group: 'languages' | 'frameworks' | 'tools';
	scale?: number;
};

type HomeHeroAvatar = {
	name: string;
	icon: string;
	type: 'profile' | 'technology';
	variant: 'python' | 'colab' | 'profile-secondary' | 'profile-primary';
};

const featuredTechnologyIcons = {
	python: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
	googleColab:
		'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecolab/googlecolab-original.svg',
	fastApi: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg'
} as const;

export const homeHeroAvatars: readonly HomeHeroAvatar[] = [
	{
		name: 'Python',
		icon: featuredTechnologyIcons.python,
		type: 'technology',
		variant: 'python'
	},
	{
		name: 'Google Colab',
		icon: featuredTechnologyIcons.googleColab,
		type: 'technology',
		variant: 'colab'
	},
	{
		name: 'M. Kaspul Anwar alternate portrait',
		icon: '/documents/profile-2.avif',
		type: 'profile',
		variant: 'profile-secondary'
	},
	{
		name: 'M. Kaspul Anwar',
		icon: '/documents/profile.avif',
		type: 'profile',
		variant: 'profile-primary'
	}
];

export const homeTechGroups = [
	{ id: 'languages', title: 'Languages', description: 'The foundations of everything I build.' },
	{
		id: 'frameworks',
		title: 'Frameworks & Backend',
		description: 'From learning models to usable products.'
	},
	{
		id: 'tools',
		title: 'Tools & Platforms',
		description: 'A workspace for discovery and delivery.'
	}
] as const;

export const homeTechStackItems: readonly HomeTechItem[] = [
	{
		name: 'Python',
		group: 'languages',
		icon: featuredTechnologyIcons.python,
		scale: 1.18
	},
	{
		name: 'JupyterLab',
		group: 'tools',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg'
	},
	{
		name: 'C++',
		group: 'languages',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
		scale: 1.2
	},
	{
		name: 'Svelte',
		group: 'frameworks',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg'
	},
	{
		name: 'Next.js',
		group: 'frameworks',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg'
	},
	{
		name: 'FastAPI',
		group: 'frameworks',
		icon: featuredTechnologyIcons.fastApi
	},
	{
		name: 'Git',
		group: 'tools',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg'
	},
	{
		name: 'TypeScript',
		group: 'languages',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg'
	},
	{
		name: 'Vite',
		group: 'tools',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg'
	},
	{
		name: 'Tailwind',
		group: 'frameworks',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg'
	},
	{
		name: 'TensorFlow',
		group: 'frameworks',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg'
	},
	{
		name: 'PyTorch',
		group: 'frameworks',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg'
	},
	{
		name: 'Power BI',
		group: 'tools',
		icon: 'https://api.iconify.design/simple-icons:powerbi.svg?color=%23F2C811'
	},
	{
		name: 'Tableau',
		group: 'tools',
		icon: 'https://api.iconify.design/simple-icons:tableau.svg?color=%23E97627'
	},
	{
		name: 'Anaconda',
		group: 'tools',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/anaconda/anaconda-original.svg'
	},
	{
		name: 'Google Colab',
		group: 'tools',
		icon: featuredTechnologyIcons.googleColab
	},
	{
		name: 'Appwrite',
		group: 'frameworks',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/appwrite/appwrite-original.svg'
	},
	{
		name: 'Vercel',
		group: 'tools',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg'
	}
];

// Home page copy. `{name}` resolves to profile.name; `*text*` renders as <em>.
export const homeHeroCopy = {
	titleLines: ['Where Data', 'Becomes Intelligence'] as const,
	ctaLabel: 'See My Work'
} as const;

export const homeAboutCopy = {
	titleLead: 'A little',
	titleEmphasis: 'about me.',
	paragraphs: [
		"I'm {name}, an *Information Technology student* at Universitas Islam Negeri Antasari Banjarmasin, exploring the intersection of machine learning, data, and artificial intelligence.",
		"My work revolves around building data-driven systems, experimenting with machine learning, and turning complex data into practical insights. I'm particularly interested in how AI can move beyond experiments and become useful solutions for real-world problems."
	] as const,
	linkLabel: 'More about me',
	stats: {
		projectsLabel: 'Featured Projects',
		articlesLabel: 'Blog posts'
	}
} as const;

export const homeStackCopy = {
	titleLead: 'My everyday',
	titleEmphasis: 'toolkit.',
	intro: 'The languages, frameworks, and tools I use to move between data, models, and the web.',
	duckNote: 'My debugging partner has zero dependencies. And a beak.'
} as const;

export const homeProjectsCopy = {
	titleLead: 'From ideas',
	titleEmphasis: 'to projects.',
	intro: 'A closer look at the applications and experiments I have built.',
	viewAllLabel: 'View all projects'
} as const;

export const homeWritingCopy = {
	titleLine: 'Writing',
	titleEmphasis: '& ideas.',
	intro: "Notes from my projects, research, and the things I'm learning along the way.",
	mediumLinkLabel: 'Find me on Medium',
	deskLabel: 'From the notebook',
	readOnMediumLabel: 'Read on Medium',
	browseAllLabel: 'Browse all writing'
} as const;

export const homeArtworkSpeech = {
	writing: 'I read the docs. Eventually.',
	project: 'Just one more commit.',
	contact: 'No chatbot here. Every hello gets a quack back.'
} as const;

export const homeDuckNotes = {
	network: 'Still training. Me and the model.'
} as const;
