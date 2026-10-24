import { formatResumePeriod } from '@/lib/format-date';

export type DescriptionBlock = string | { bullets: string[] };

export type ResumeTimelineItem = {
	period: string;
	title: string;
	organization: string;
	description: string | string[] | DescriptionBlock[];
	logo?: string;
	gpa?: string;
	location?: string;
	activityType?: string;
};

export const shortDescription = `Passionate about Machine Learning, Data, and Artificial Intelligence, with a focus on building intelligent systems and data-driven applications. I enjoy developing machine learning models, analyzing data, and creating practical software solutions that solve real-world problems. Continuously learning, building, and exploring new technologies to transform data into meaningful impact.`;

export const profileCards = [
	{
		src: '/documents/profile.avif',
		alt: 'M. Kaspul Anwar - Portrait',
		tag: '01',
		title: 'The Builder',
		subtitle: 'Machine Learning & AI',
		cardBadge: 'Indonesia'
	},
	{
		src: '/documents/profile-2.avif',
		alt: 'M. Kaspul Anwar - In Focus',
		tag: '02',
		title: 'The Researcher',
		subtitle: 'Data & Systems Thinking',
		cardBadge: 'Code & Research'
	},
	{
		src: '/documents/profile-3.avif',
		alt: 'M. Kaspul Anwar - Candid',
		tag: '03',
		title: 'Curious Mind',
		subtitle: 'Lifelong Learner',
		cardBadge: 'Still Exploring'
	}
] as const;

export const expertiseAreas = [
	{
		icon: 'brain',
		title: 'Machine Learning',
		description:
			'Building and deploying predictive models — from classical algorithms to deep learning — with a focus on real-world data, experimentation, and production systems.'
	},
	{
		icon: 'bot',
		title: 'AI Agents',
		description:
			'Designing autonomous agent workflows using tool-calling, memory, and reasoning patterns to solve complex, multi-step tasks reliably.'
	},
	{
		icon: 'sparkles',
		title: 'LLM & Generative AI',
		description:
			'Working with large language models for text generation, retrieval-augmented generation, and fine-tuning domain-specific applications.'
	},
	{
		icon: 'server',
		title: 'Backend Development',
		description:
			'Building scalable APIs and data pipelines with FastAPI, PostgreSQL, and cloud infrastructure to serve ML models in production.'
	}
] as const;

export const education: readonly ResumeTimelineItem[] = [
	{
		organization: 'Universitas Islam Negeri Antasari Banjarmasin',
		title: 'Bachelor of Information Technology (S. Kom)',
		period: formatResumePeriod('2023-09'),
		logo: '/logos/uin-antasari.avif',
		gpa: 'GPA: 3.90 / 4.00',
		location: 'Banjarmasin, Indonesia',
		description: [
			'Pursuing a comprehensive curriculum covering artificial intelligence, software engineering, database systems, and human-computer interaction.',
			'Completed advanced coursework in machine learning, natural language processing, and data mining with distinction across all semesters.',
			'Active contributor to the campus AI and data science research group, collaborating on NLP research for low-resource regional languages.',
			'Developed a campus-wide event discovery platform as a capstone project, serving 2,000+ students with personalized recommendations.'
		]
	},
	{
		organization: 'Al Mazaya Islamic Senior High School',
		title: 'Science & Mathematics Major (IPA)',
		period: formatResumePeriod('2018-06', '2021-06'),
		logo: '/logos/amz.avif',
		gpa: 'GPA: 3.80 / 4.00',
		location: 'Banjarmasin, Indonesia',
		description: []
	}
];

export const experiences: readonly ResumeTimelineItem[] = [
	{
		organization: 'Badan Pusat Statistik',
		title: 'Data Analyst / Scientist Intern',
		period: formatResumePeriod('2026-08', '2027-01'),
		logo: '/logos/bps.avif',
		location: 'Martapura, Indonesia',
		activityType: 'Internship',
		description: []
	},
	{
		organization: 'Google Cloud Skills Boost',
		title: 'Google Cloud Arcade Facilitator 2025',
		period: formatResumePeriod('2025-06', '2025-12'),
		logo: 'https://img.icons8.com/color/480/google-cloud.png',
		location: 'Remote',
		activityType: 'Facilitator Program',
		description: [
			'Completed the Machine Learning Engineer learning path, covering Vertex AI, BigQuery ML, and MLOps best practices across 12 hands-on labs.',
			'Facilitated weekly study groups for 30+ participants, breaking down complex GCP concepts into digestible tutorials and Q&A sessions.',
			'Earned 15+ skill badges and contributed to the Arcade community forum with troubleshooting guides and lab walkthroughs.'
		]
	}
];

export const aboutPageCopy = {
	seoDescription:
		'Learn about M. Kaspul Anwar — an ML & Data enthusiast with experience in AI engineering, academic research, and software development.',
	downloadResumeFileName: 'resume-m-kaspul-anwar.pdf',
	portraitLabel: 'A human. Still learning.',
	label: 'A little more about me',
	titleLead: "I'm M. Kaspul Anwar",
	titleEmphasis: 'Curiosity comes first.',
	deckHint: 'Hover to fan out · Click card to shuffle',
	expertiseHeading: 'Where I put my curiosity to work.',
	journeyTitles: { experience: 'Experience', education: 'Education' },
	resumeButtonLabel: 'Download resume',
	duckNote: 'My rubber duck knows my entire career plan. It has notes.'
} as const;
