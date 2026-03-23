export type ResumeTimelineItem = {
	period: string;
	title: string;
	organization: string;
	description: string;
	logo?: string;
};

export type ResumeAwardItem = {
	period: string;
	title: string;
	issuer: string;
	description: string;
	logo?: string;
};

export const shortDescription =
	"I'm M. Kaspul Anwar, an undergraduate student majoring in Information Technology at Universitas Islam Negeri Antasari. I'm passionate about data science and machine learning, with a solid foundation in Python, machine learning algorithms, TensorFlow, and database systems. I thrive on turning complex data into actionable insights and building intelligent solutions that solve real-world problems. I'm driven by curiosity, and committed to contributing to impactful, data-driven projects that make a difference.";

export const mySkills = [
	'Artificial Intelligence',
	'Machine Learning',
	'Natural Language Processing',
	'Data Analysis',
	'Data Visualization',
	'Fullstack Web Development',
	'UI Implementation',
	'API Development',
	'Research Writing',
	'Technical Writing',
	'Python',
	'TypeScript'
] as const;

export const education: readonly ResumeTimelineItem[] = [
	{
		organization: 'Universitas Islam Negeri Antasari Banjarmasin',
		title: 'Bachelor of Information Technology - S. kom',
		period: 'Sep 2023 - Now',
		description:
			'Focused on artificial intelligence, software development, and data-related work through coursework, academic projects, and independent exploration.'
	},
	{
		organization: 'SMA AL Mazaya Islamic High School',
		title: 'Science & Mathematics Major',
		period: 'Jul 2018 - Mei 2021',
		description:
			'Excelled in science and mathematics subjects, participated in various science competitions, and developed a strong foundation for pursuing a career in technology and data science.'
	}
];

export const experiences: readonly ResumeTimelineItem[] = [
	{
		organization: 'DBS Coding Camp 2026',
		title: 'AI Engineer Cohort (Progressif)',
		period: 'Feb 2026 - Now',
		description:
			'Selected for the prestigious AI Engineer Cohort in the DBS Coding Camp 2026, where I am currently undergoing intensive training and hands-on projects to develop advanced AI solutions and applications.'
	},
	{
		organization: 'Google Cloud Skills Boost',
		title: 'Google Cloud Arcade Facilitator 2025',
		period: 'Jun 2025 - Des 2025',
		description:
			'Mastered the Machine Learning path on Google Cloud through intensive, hands-on learning and practical application in the Google Cloud Arcade 2025 program.'
	}
];

export const organizations: readonly ResumeTimelineItem[] = [
	{
		organization: 'Antasari Programming Team',
		title: 'Active Member',
		period: 'Jan 2024 - Now',
		description:
			'Contributed to various programming projects, participated in coding competitions, and collaborated with fellow members to enhance our collective coding skills and knowledge.'
	},

	{
		organization: 'Himpunan Mahasiswa Teknologi Informasi',
		title: 'Vice President',
		period: 'Jan 2025 - Des 2026',
		description:
			'Assist the President in managing organizational duties and ensuring consistency across internal operations.'
	}

];

export const awards: readonly ResumeAwardItem[] = [
	{
		title: 'The 1st Best Novelty in Science and Technology',
		issuer: 'The 8th Borneo Undergraduate Academic Forum 2024',
		period: 'Sept 2024',
		description:
			'Awarded for the most innovative and original research project in the field of science and technology, demonstrating creativity and significant contribution to the academic community.'
	},

	{
		title: 'The 3rd Best Presentation in Science and Technology',
		issuer: 'The 8th Borneo Undergraduate Academic Forum 2024',
		period: 'Sept 2024',
		description:
			'Recognized for delivering an outstanding presentation that effectively communicated complex scientific concepts and research findings, engaging the audience and showcasing strong communication skills.'
	}
];

export const certifications: readonly ResumeAwardItem[] = [
	{
		title: 'TensorFlow Developer Certificate',
		issuer: 'TensorFlow',
		period: 'Apr 2025',
		description:
			'Certified in building, training, and deploying deep learning models using TensorFlow for computer vision and sequence-based tasks.'
	}
];
