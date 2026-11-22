import { formatResumePeriod } from '@/lib/format-date';
import type { Locale } from '@/content/site';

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

export const shortDescriptionByLocale: Record<Locale, string> = {
	en: shortDescription,
	id: `Berfokus pada Machine Learning, Data, dan Artificial Intelligence untuk membangun sistem cerdas serta aplikasi berbasis data. Saya senang mengembangkan model machine learning, menganalisis data, dan merancang solusi perangkat lunak yang menjawab permasalahan nyata. Terus belajar, membangun, dan mengeksplorasi teknologi baru untuk mengubah data menjadi dampak yang bermakna.`
};

export const profileCards = [
	{
		src: '/profile/profile.avif',
		alt: 'M. Kaspul Anwar - Portrait',
		tag: '01',
		title: 'The Builder',
		subtitle: 'Machine Learning & AI',
		cardBadge: 'Indonesia'
	},
	{
		src: '/profile/profile-2.avif',
		alt: 'M. Kaspul Anwar - In Focus',
		tag: '02',
		title: 'The Researcher',
		subtitle: 'Data & Systems Thinking',
		cardBadge: 'Code & Research'
	},
	{
		src: '/profile/profile-3.avif',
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
		description: 'Training and deploying predictive and deep learning models on real-world data.'
	},
	{
		icon: 'bot',
		title: 'AI Agents',
		description: 'Designing tool-using agent workflows for complex, multi-step reasoning tasks.'
	},
	{
		icon: 'sparkles',
		title: 'LLM & Generative AI',
		description:
			'Building RAG pipelines and domain-specific applications with large language models.'
	},
	{
		icon: 'server',
		title: 'Backend Development',
		description:
			'Developing FastAPI services, PostgreSQL pipelines, and cloud infrastructure for ML.'
	}
] as const;

export const expertiseAreasByLocale = {
	en: expertiseAreas,
	id: [
		{
			icon: 'brain',
			title: 'Machine Learning',
			description:
				'Melatih dan men-deploy model prediktif serta deep learning untuk data dunia nyata.'
		},
		{
			icon: 'bot',
			title: 'AI Agents',
			description:
				'Merancang workflow agent berbasis tool untuk tugas penalaran multi-tahap yang kompleks.'
		},
		{
			icon: 'sparkles',
			title: 'LLM & Generative AI',
			description:
				'Membangun pipeline RAG dan aplikasi spesifik domain dengan Large Language Models.'
		},
		{
			icon: 'server',
			title: 'Backend Development',
			description:
				'Mengembangkan layanan FastAPI, pipeline PostgreSQL, dan infrastruktur cloud untuk kebutuhan ML.'
		}
	]
} as const;

export function getEducation(locale: Locale = 'en'): readonly ResumeTimelineItem[] {
	if (locale === 'id') {
		return [
			{
				organization: 'Universitas Islam Negeri Antasari Banjarmasin',
				title: 'S1 Teknologi Informasi (S.Kom)',
				period: formatResumePeriod('2023-09', undefined, 'id'),
				logo: '/logos/uin-antasari.avif',
				gpa: 'IPK: 3.90 / 4.00',
				location: 'Banjarmasin, Indonesia',
				description: [
					'Menempuh kurikulum komprehensif yang mencakup artificial intelligence, rekayasa perangkat lunak, sistem basis data, dan interaksi manusia-komputer.',
					'Menyelesaikan mata kuliah lanjutan machine learning, natural language processing, dan data mining dengan predikat sangat memuaskan di setiap semester.',
					'Aktif berkontribusi dalam kelompok riset AI dan data science kampus, berkolaborasi pada riset NLP untuk bahasa daerah.',
					'Mengembangkan platform penemuan acara kampus sebagai proyek capstone yang melayani 2.000+ mahasiswa dengan rekomendasi terpersonalisasi.'
				]
			},
			{
				organization: 'SMA Islam Al Mazaya',
				title: 'Jurusan Matematika & Ilmu Pengetahuan Alam (MIPA)',
				period: formatResumePeriod('2018-06', '2021-06', 'id'),
				logo: '/logos/amz.avif',
				gpa: 'Nilai Rata-rata: 3.80 / 4.00',
				location: 'Banjarmasin, Indonesia',
				description: []
			}
		];
	}

	return [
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
}

export const education: readonly ResumeTimelineItem[] = getEducation('en');

export function getExperiences(locale: Locale = 'en'): readonly ResumeTimelineItem[] {
	if (locale === 'id') {
		return [
			{
				organization: 'Badan Pusat Statistik',
				title: 'Data Analyst / Scientist Intern',
				period: formatResumePeriod('2026-08', '2027-01', 'id'),
				logo: '/logos/bps.avif',
				location: 'Martapura, Indonesia',
				activityType: 'Internship',
				description: []
			},
			{
				organization: 'Google Cloud Skills Boost',
				title: 'Google Cloud Arcade Facilitator 2025',
				period: formatResumePeriod('2025-06', '2025-12', 'id'),
				logo: 'https://img.icons8.com/color/480/google-cloud.png',
				location: 'Remote',
				activityType: 'Facilitator Program',
				description: [
					'Menyelesaikan alur belajar Machine Learning Engineer yang mencakup Vertex AI, BigQuery ML, dan praktik terbaik MLOps melalui 12 lab praktik langsung.',
					'Memfasilitasi kelompok belajar mingguan untuk 30+ peserta dengan menyederhanakan konsep GCP yang kompleks menjadi tutorial dan sesi diskusi terarah.',
					'Meraih 15+ skill badge serta berkontribusi di forum komunitas Arcade melalui panduan troubleshooting dan walkthrough lab.'
				]
			}
		];
	}

	return [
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
}

export const experiences: readonly ResumeTimelineItem[] = getExperiences('en');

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
	beliefsButtonLabel: 'Things I believe',
	chapterSummaryLabel: 'More about this chapter',
	languagesValue: 'Indonesian (Native), English (Professional)',
	duckNote: 'My debugging dino knows my entire career plan. It keeps logs.'
} as const;

export const aboutPageCopyByLocale = {
	en: aboutPageCopy,
	id: {
		...aboutPageCopy,
		label: 'Lebih dekat tentang saya',
		titleLead: 'Saya M. Kaspul Anwar',
		titleEmphasis: 'Berangkat dari rasa ingin tahu.',
		expertiseHeading: 'Bidang yang saya tekuni.',
		journeyTitles: { experience: 'Pengalaman', education: 'Pendidikan' },
		resumeButtonLabel: 'Unduh CV / Resume',
		beliefsButtonLabel: 'Hal yang saya yakini',
		chapterSummaryLabel: 'Detail pengalaman ini',
		languagesValue: 'Bahasa Indonesia (Native), Inggris (Professional)',
		duckNote: 'Dino debugging saya hafal seluruh rencana karier saya. Semua tercatat di log.'
	}
} as const;
