export type ResumeTimelineItem = {
	period: string;
	title: string;
	organization: string;
	description: string;
	logo?: string;
	gpa?: string;
	location?: string;
	activityType?: string;
};

export type ResumeAwardItem = {
	period: string;
	title: string;
	issuer: string;
	description: string;
	logo?: string;
	credentialUrl?: string;
};

const RESUME_PERIOD_FORMATTER = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	year: 'numeric'
});

function formatResumeMonth(value: string) {
	const match = value.match(/^(\d{4})-(\d{2})$/);
	if (!match) return value;

	const year = Number(match[1]);
	const month = Number(match[2]);
	if (month < 1 || month > 12) return value;

	return RESUME_PERIOD_FORMATTER.format(new Date(year, month - 1, 1));
}

function formatResumePeriod(start: string, end?: string) {
	const startLabel = formatResumeMonth(start);
	const endLabel = end ? formatResumeMonth(end) : 'Present';
	return `${startLabel} - ${endLabel}`;
}

export const shortDescription = `I’m M. Kaspul Anwar, an Information Technology undergraduate student at Universitas Islam Negeri Antasari with a strong interest in Machine Learning, Data Analytics, and Artificial Intelligence.

I enjoy working with data, building machine learning models, and turning information into practical insights. Through academic, personal, and learning-based projects, I have gained experience with Python, TensorFlow, databases, and software implementation.

Currently, I’m continuing to improve my skills in machine learning and data-focused development, while being open to opportunities where I can learn, contribute, and grow in AI-related fields.`;

export const mySkills = [
	'Artificial Intelligence',
	'Machine Learning',
	'Natural Language Processing',
	'Data Analysis',
	'Analytical Thinking',
	'Communication',
	'Teamwork',
	'Adaptability',
	'Initiative',
	'Resilience',
	'Leadership'
] as const;

export const education: readonly ResumeTimelineItem[] = [
	{
		organization: 'Universitas Islam Negeri Antasari Banjarmasin',
		title: 'Bachelor of Information Technology (S. Kom)',
		period: formatResumePeriod('2023-09'),
		logo: '/logos/uin-antasari.png',
		gpa: 'GPA: 3.90/4.00',
		location: 'Banjarmasin, Indonesia',
		description:
			'Focused on artificial intelligence, software development, and data-related work through coursework, academic projects, and independent exploration.'
	},
	{
		organization: 'SMA AL Mazaya Islamic Senior High School',
		title: 'Science & Mathematics Major',
		period: formatResumePeriod('2018-07', '2021-05'),
		logo: '/logos/amz.png',
		location: 'Banjarmasin, Indonesia',
		description: 'Built a strong foundation in mathematics, science, and analytical thinking.'
	},
	{
		organization: 'SMA AL Mazaya Islamic Senior High School',
		title: 'Science & Mathematics Major',
		period: formatResumePeriod('2018-07', '2021-05'),
		logo: '/logos/amz.png',
		location: 'Banjarmasin, Indonesia',
		description: 'Built a strong foundation in mathematics, science, and analytical thinking.'
	}
];

export const experiences: readonly ResumeTimelineItem[] = [
	{
		organization: 'DBS Coding Camp 2026',
		title: 'AI Engineer Cohort (Progressif)',
		period: formatResumePeriod('2026-02'),
		logo: '/logos/dbs.png',
		location: 'Remote',
		activityType: 'Cohort Program',
		description:
			'Selected for the prestigious AI Engineer Cohort in the DBS Coding Camp 2026, where I am currently undergoing intensive training and hands-on projects to develop advanced AI solutions and applications.'
	},
	{
		organization: 'Himpunan Mahasiswa Teknologi Informasi',
		title: 'Vice President',
		period: formatResumePeriod('2025-04', '2026-02'),
		logo: '/logos/hmti.png',
		location: 'Banjarbaru, Indonesia',
		activityType: 'Organization',
		description:
			'Assist the President in managing organizational duties and ensuring consistency across internal operations.'
	},
	{
		organization: 'Google Cloud Skills Boost',
		title: 'Google Cloud Arcade Facilitator 2025',
		period: formatResumePeriod('2025-06', '2025-12'),
		logo: 'https://img.icons8.com/color/480/google-cloud.png',
		location: 'Remote',
		activityType: 'Facilitator Program',
		description:
			'Mastered the Machine Learning path on Google Cloud through intensive, hands-on learning and practical application in the Google Cloud Arcade 2025 program.'
	},
	{
		organization: 'Himpunan Mahasiswa Teknologi Informasi',
		title: 'Vice President',
		period: formatResumePeriod('2025-04', '2026-02'),
		logo: '/logos/hmti.png',
		location: 'Banjarbaru, Indonesia',
		activityType: 'Organization',
		description:
			'Assist the President in managing organizational duties and ensuring consistency across internal operations.'
	}
];

export const organizations: readonly ResumeTimelineItem[] = [];

export const awards: readonly ResumeAwardItem[] = [
	{
		title: 'The 1st Best Novelty in Science and Technology',
		issuer: 'The 8th Borneo Undergraduate Academic Forum 2024',
		period: formatResumeMonth('2024-09'),
		logo: '/logos/uinsi.png',
		description:
			'Awarded for the most innovative and original research project in the field of science and technology, demonstrating creativity and significant contribution to the academic community.'
	},

	{
		title: 'The 3rd Best Presentation in Science and Technology',
		issuer: 'The 8th Borneo Undergraduate Academic Forum 2024',
		period: formatResumeMonth('2024-09'),
		logo: '/logos/uinsi.png',
		description:
			'Recognized for delivering an outstanding presentation that effectively communicated complex scientific concepts and research findings, engaging the audience and showcasing strong communication skills.'
	}
];

export const certifications: readonly ResumeAwardItem[] = [
	{
		title: 'Belajar Machine Learning untuk Pemula',
		issuer: 'Dicoding Indonesia',
		period: formatResumeMonth('2025-04'),
		logo: '/logos/dicoding.jpeg',
		credentialUrl: 'https://www.dicoding.com/certificates/L4PQ96262PO1',
		description:
			'Certified in building, training, and deploying deep learning models using TensorFlow for computer vision and sequence-based tasks.'
	},
	{
		title: 'Belajar Data Science',
		issuer: 'Dicoding Indonesia',
		period: formatResumeMonth('2025-04'),
		logo: '/logos/dicoding.jpeg',
		credentialUrl: 'https://www.dicoding.com/certificates/JLX15J4L5Z72',
		description:
			'Certified in building, training, and deploying deep learning models using TensorFlow for computer vision and sequence-based tasks.'
	}
];
