import { formatResumePeriod } from './helpers';
import type { ResumeTimelineItem } from './page';

export const education: readonly ResumeTimelineItem[] = [
	{
		organization: 'Universitas Islam Negeri Antasari Banjarmasin',
		title: 'Bachelor of Information Technology (S. Kom)',
		period: formatResumePeriod('2023-09'),
		logo: '/logos/uin-antasari.webp',
		gpa: 'GPA: 3.90 / 4.00',
		location: 'Indonesia',
		description: [
			'Pursuing a comprehensive curriculum covering artificial intelligence, software engineering, database systems, and human-computer interaction.',
			'Completed advanced coursework in machine learning, natural language processing, and data mining with distinction across all semesters.',
			'Active contributor to the campus AI and data science research group, collaborating on NLP research for low-resource regional languages.',
			'Developed a campus-wide event discovery platform as a capstone project, serving 2,000+ students with personalized recommendations.'
		]
	}
];
