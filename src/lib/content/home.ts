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

export const homeSeo = {
	titleSuffix: 'Machine Learning & Data Enthusiast',
	description:
		'Portfolio of M. Kaspul Anwar, focused on AI engineering, data science, and real-world model implementation.'
} as const;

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
