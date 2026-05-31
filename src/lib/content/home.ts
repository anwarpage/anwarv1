export type HomeStatKey = 'projects' | 'certificates' | 'blogAndPublications';

export type HomeStatDataField = 'projectsCount' | 'certificatesCount' | 'blogPublicationsCount';

export type HomeStatDefinition = {
	key: HomeStatKey;
	label: string;
	dataField: HomeStatDataField;
};

export type HomeTechItem = {
	name: string;
	icon: string;
	fallback: string;
	scale?: number;
	grayLight?: number;
	grayDark?: number;
	contrastLight?: number;
	contrastDark?: number;
	darkInvert?: boolean;
};

export const homeSeo = {
	titleSuffix: 'AI Engineer & Full Stack Developer',
	description:
		'Portfolio of M. Kaspul Anwar, focused on AI engineering, data science, and real-world model implementation.'
} as const;

export const homeAssistantPrompts = [
	'What are my key skills?',
	'What projects have I built?'
] as const;

export const homeStatDefinitions: readonly HomeStatDefinition[] = [
	{ key: 'projects', label: 'Featured Projects', dataField: 'projectsCount' },
	{ key: 'certificates', label: 'Certificates', dataField: 'certificatesCount' },
	{ key: 'blogAndPublications', label: 'Writing', dataField: 'blogPublicationsCount' }
] as const;

export const homeSectionCopy = {
	assistantPromptLabel: 'Try asking:',
	assistantCtaLabel: 'Ask My Assistant',
	statsTitle: 'Statistics',
	latestProjectsTitle: 'Latest Projects',
	viewAllProjectsLabel: 'View All Projects',
	viewProjectLabel: 'Explore Project',
	latestBlogTitle: 'Latest Blog',
	viewAllBlogLabel: 'View All Posts',
	readArticleLabel: 'Read Article',
	techStackTitle: 'Tech Stack',
	availabilityTitle: 'Available for AI Engineer Roles',
	availabilityDescription:
		'Open to full-time opportunities and selected collaborations in machine learning, AI systems, and data-driven product development.',
	getInTouchLabel: 'Get in Touch',
	viewResumeLabel: 'View Resume'
} as const;

export const homeTechStackItems: readonly HomeTechItem[] = [
	{
		name: 'Python',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
		fallback: 'Py',
		scale: 1.18,
		grayLight: 0.8,
		grayDark: 1.22
	},
	{
		name: 'JupyterLab',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg',
		fallback: 'JL',
		grayLight: 0.95,
		grayDark: 1.2
	},
	{
		name: 'C++',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
		fallback: 'C++',
		scale: 1.2,
		grayLight: 0.9,
		grayDark: 1.16
	},
	{
		name: 'Svelte',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg',
		fallback: 'Sv',
		grayLight: 0.94,
		grayDark: 1.16
	},
	{
		name: 'Next.js',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
		fallback: 'Nx',
		grayLight: 0.9,
		grayDark: 1.05,
		darkInvert: true
	},
	{
		name: 'FastAPI',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg',
		fallback: 'Fa',
		grayLight: 0.96,
		grayDark: 1.12
	},
	{
		name: 'Git',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
		fallback: 'Git',
		grayLight: 0.94,
		grayDark: 1.12
	},
	{
		name: 'TypeScript',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
		fallback: 'TS',
		grayLight: 0.94,
		grayDark: 1.14
	},
	{
		name: 'Vite',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
		fallback: 'Vi',
		grayLight: 0.95,
		grayDark: 1.14
	},
	{
		name: 'Tailwind',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
		fallback: 'Tw',
		grayLight: 0.95,
		grayDark: 1.14
	},
	{
		name: 'TensorFlow',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
		fallback: 'Tf',
		grayLight: 0.94,
		grayDark: 1.12
	},
	{
		name: 'PyTorch',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',
		fallback: 'Pt',
		grayLight: 0.93,
		grayDark: 1.12
	},
	{
		name: 'Power BI',
		icon: 'https://api.iconify.design/simple-icons:powerbi.svg?color=%23F2C811',
		fallback: 'BI',
		grayLight: 0.94,
		grayDark: 1.14
	},
	{
		name: 'Tableau',
		icon: 'https://api.iconify.design/simple-icons:tableau.svg?color=%23E97627',
		fallback: 'Tb',
		grayLight: 0.94,
		grayDark: 1.14
	},
	{
		name: 'Anaconda',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/anaconda/anaconda-original.svg',
		fallback: 'An',
		grayLight: 0.95,
		grayDark: 1.12
	},
	{
		name: 'Google Colab',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecolab/googlecolab-original.svg',
		fallback: 'GC',
		grayLight: 0.95,
		grayDark: 1.14
	},
	{
		name: 'Appwrite',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/appwrite/appwrite-original.svg',
		fallback: 'Aw',
		grayLight: 0.95,
		grayDark: 1.14
	},
	{
		name: 'Supabase',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
		fallback: 'Sb',
		grayLight: 0.94,
		grayDark: 1.13
	},
	{
		name: 'Vercel',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
		fallback: 'Vc',
		grayLight: 0.86,
		grayDark: 1.04,
		darkInvert: true
	}
];
