import { formatResumePeriod } from './helpers';
import type { ResumeTimelineItem } from './page';

export const leadership: readonly ResumeTimelineItem[] = [
	{
		organization: 'Dicoding Community Network',
		title: 'Community Contributor',
		period: formatResumePeriod('2025-01', '2025-12'),
		logo: '/logos/dicoding.jpeg',
		location: 'Banjarmasin, Indonesia',
		activityType: 'Community',
		description: [
			'Founded and grew a student-led community of 40+ members passionate about AI, data science, and machine learning.',
			'Organized weekly study groups covering topics from linear algebra foundations to transformer architectures and LLM fine-tuning.',
			'Hosted 6 guest lectures featuring industry practitioners from fintech, e-commerce, and health-tech sectors sharing real-world ML case studies.',
			'Facilitated 3 collaborative projects where members built portfolio-ready ML applications, including a sentiment analysis dashboard and a crop disease classifier.',
			'Secured university sponsorship for community resources including cloud compute credits and access to premium learning platforms.'
		]
	},
	{
		organization: 'Tech for Good Initiative',
		title: 'Volunteer Mentor',
		period: formatResumePeriod('2024-08', '2024-12'),
		logo: '/logos/dbs.png',
		location: 'Remote',
		activityType: 'Volunteering',
		description: [
			'Mentored 15 high school students in introductory programming and data literacy through a structured 12-week weekend workshop program.',
			'Designed hands-on exercises using Python and Jupyter Notebooks that made technical concepts accessible to beginners with no prior coding experience.',
			'Three mentees went on to win regional STEM competitions, and two secured scholarships for undergraduate CS programs.'
		]
	},
	{
		organization: 'Campus Innovation Lab',
		title: 'Research Assistant',
		period: formatResumePeriod('2024-03', '2024-07'),
		logo: '/logos/uin-antasari.png',
		location: 'Banjarbaru, Indonesia',
		activityType: 'Research',
		description: [
			'Supported faculty research on natural language processing for low-resource languages, focusing on Banjarese text classification and sentiment analysis.',
			'Built automated data collection pipelines that gathered and preprocessed 50K+ annotated sentences from regional news sources and social media.',
			'Contributed to a workshop paper accepted at a national NLP conference, presenting findings on cross-lingual transfer learning for under-resourced Indonesian dialects.'
		]
	}
];
