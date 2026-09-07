export type HomeTechItem = {
	name: string;
	icon: string;
	fallback: string;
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

export const homeSectionCopy = {
	techStackTitle: 'Tech Stack',
	availabilityTitle: 'Open to Opportunities',
	availabilityDescription:
		'Open to internship, part-time, remote, and full-time opportunities. Always excited to learn, collaborate, and build impactful solutions.',
	getInTouchLabel: 'Get in Touch',
	viewResumeLabel: 'View Resume'
} as const;

export const homeTechStackItems: readonly HomeTechItem[] = [
	{
		name: 'Python',
		icon: featuredTechnologyIcons.python,
		fallback: 'Py',
		scale: 1.18
	},
	{
		name: 'JupyterLab',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg',
		fallback: 'JL'
	},
	{
		name: 'C++',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
		fallback: 'C++',
		scale: 1.2
	},
	{
		name: 'Svelte',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg',
		fallback: 'Sv'
	},
	{
		name: 'Next.js',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
		fallback: 'Nx'
	},
	{
		name: 'FastAPI',
		icon: featuredTechnologyIcons.fastApi,
		fallback: 'Fa'
	},
	{
		name: 'Git',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
		fallback: 'Git'
	},
	{
		name: 'TypeScript',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
		fallback: 'TS'
	},
	{
		name: 'Vite',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
		fallback: 'Vi'
	},
	{
		name: 'Tailwind',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
		fallback: 'Tw'
	},
	{
		name: 'TensorFlow',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg',
		fallback: 'Tf'
	},
	{
		name: 'PyTorch',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg',
		fallback: 'Pt'
	},
	{
		name: 'Power BI',
		icon: 'https://api.iconify.design/simple-icons:powerbi.svg?color=%23F2C811',
		fallback: 'BI'
	},
	{
		name: 'Tableau',
		icon: 'https://api.iconify.design/simple-icons:tableau.svg?color=%23E97627',
		fallback: 'Tb'
	},
	{
		name: 'Anaconda',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/anaconda/anaconda-original.svg',
		fallback: 'An'
	},
	{
		name: 'Google Colab',
		icon: featuredTechnologyIcons.googleColab,
		fallback: 'GC'
	},
	{
		name: 'Appwrite',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/appwrite/appwrite-original.svg',
		fallback: 'Aw'
	},
	{
		name: 'Vercel',
		icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
		fallback: 'Vc'
	}
];
