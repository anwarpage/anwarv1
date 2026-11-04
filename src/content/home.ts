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
		icon: '/profile/profile-2.avif',
		type: 'profile',
		variant: 'profile-secondary'
	},
	{
		name: 'M. Kaspul Anwar',
		icon: '/profile/profile.avif',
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

export const homeTechGroupsByLocale = {
	en: homeTechGroups,
	id: [
		{ id: 'languages', title: 'Languages', description: 'Fondasi utama dari setiap sistem yang saya bangun.' },
		{
			id: 'frameworks',
			title: 'Frameworks & Backend',
			description: 'Mengubah model eksperimen menjadi produk siap pakai.'
		},
		{
			id: 'tools',
			title: 'Tools & Platforms',
			description: 'Ekosistem kerja untuk eksplorasi data dan deployment.'
		}
	]
} as const;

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

export const homeHeroCopyByLocale = {
	en: homeHeroCopy,
	id: {
		// Keep iconic hero headline in English so typography and punchline stay sharp.
		titleLines: ['Where Data', 'Becomes Intelligence'] as const,
		ctaLabel: 'Lihat Karya Saya'
	}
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

export const homeAboutCopyByLocale = {
	en: homeAboutCopy,
	id: {
		titleLead: 'Sekilas',
		titleEmphasis: 'tentang saya.',
		paragraphs: [
			'Saya {name}, *mahasiswa Teknologi Informasi* di Universitas Islam Negeri Antasari Banjarmasin yang mendalami irisan antara machine learning, data, dan artificial intelligence.',
			'Fokus saya adalah membangun sistem berbasis data, bereksperimen dengan model machine learning, dan mengolah data kompleks menjadi insight yang aplikatif. Saya tertarik membawa AI melampaui tahap eksperimen menjadi solusi nyata yang bermanfaat.'
		] as const,
		linkLabel: 'Selengkapnya tentang saya',
		stats: {
			projectsLabel: 'Proyek Pilihan',
			articlesLabel: 'Artikel Blog'
		}
	}
} as const;

export const homeStackCopy = {
	titleLead: 'My everyday',
	titleEmphasis: 'toolkit.',
	intro: 'The languages, frameworks, and tools I use to move between data, models, and the web.',
	duckNote: 'My debugging partner has zero dependencies. Just tiny arms.'
} as const;

export const homeStackCopyByLocale = {
	en: homeStackCopy,
	id: {
		titleLead: 'Toolkit',
		titleEmphasis: 'sehari-hari.',
		intro: 'Bahasa pemrograman, framework, dan tools yang saya gunakan untuk menghubungkan data, model, dan aplikasi web.',
		duckNote: 'Partner debugging saya bebas dependency. Modal tangan mungil saja.'
	}
} as const;

export const homeProjectsCopy = {
	titleLead: 'From ideas',
	titleEmphasis: 'to projects.',
	intro: 'A closer look at the applications and experiments I have built.',
	viewAllLabel: 'View all projects'
} as const;

export const homeProjectsCopyByLocale = {
	en: homeProjectsCopy,
	id: {
		titleLead: 'Dari ide',
		titleEmphasis: 'menjadi proyek.',
		intro: 'Berbagai aplikasi, prototipe, dan eksperimen teknis yang telah saya bangun.',
		viewAllLabel: 'Lihat semua proyek'
	}
} as const;

export const homeWritingCopy = {
	titleLine: 'Writing',
	titleEmphasis: '& ideas.',
	intro: "Notes from my projects, research, and the things I'm learning along the way.",
	mediumLinkLabel: 'Find me on Medium',
	deskLabel: 'From the notebook',
	readOnMediumLabel: 'Read on Medium',
	browseAllLabel: 'Browse all writing',
	articleSingular: 'article',
	articlePlural: 'articles'
} as const;

export const homeWritingCopyByLocale = {
	en: homeWritingCopy,
	id: {
		titleLine: 'Tulisan',
		titleEmphasis: '& catatan.',
		intro: 'Catatan dari proyek, riset, dan hal-hal teknis yang saya pelajari di sepanjang perjalanan.',
		mediumLinkLabel: 'Temukan saya di Medium',
		deskLabel: 'Dari buku catatan',
		readOnMediumLabel: 'Baca di Medium',
		browseAllLabel: 'Lihat semua tulisan',
		articleSingular: 'artikel',
		articlePlural: 'artikel'
	}
} as const;

export const homeArtworkSpeech = {
	writing: 'I read the docs. Eventually.',
	project: 'Just one more commit.',
	contact: 'I check my email every hour.',
	error: 'Works on my machine.'
} as const;

export const homeArtworkSpeechByLocale = {
	en: homeArtworkSpeech,
	id: {
		writing: 'Baca dokumentasinya kok. Nanti.',
		project: 'Satu commit lagi, janji.',
		contact: 'Rutin cek inbox setiap jam.',
		error: 'Di laptop saya jalan kok.'
	}
} as const;

export const homeDuckNotes = {
	network: 'Still training. Me and the model.',
	networkCaption: 'How a neural network connects the dots.'
} as const;

export const homeDuckNotesByLocale = {
	en: homeDuckNotes,
	id: {
		network: 'Masih sama-sama belajar—saya dan modelnya.',
		networkCaption: 'Bagaimana neural network menghubungkan pola.'
	}
} as const;
