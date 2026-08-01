import { formatResumePeriod } from './helpers';
import type { ResumeTimelineItem } from './page';

export const leadership: readonly ResumeTimelineItem[] = [
	{
		organization: 'Information Technology Student Association',
		title: 'Vice President',
		period: formatResumePeriod('2025-04', '2026-02'),
		logo: '/logos/hmti.webp',
		location: 'Banjarbaru, Indonesia',
		activityType: 'Organization',
		description: [
			'Coordinated cross-functional activities across 5 departments and 8 teams with 47 board members, ensuring alignment and effective execution of organizational initiatives.',
			'Streamlined communication and collaboration among division leaders to improve workflows and strengthen team coordination.',
			'Guided the planning, prioritization, and delivery of 17 organizational programs, contributing to operational effectiveness and timely execution.'
		]
	},
	{
		organization: 'Dicoding Community Network',
		title: 'Community Contributor',
		period: formatResumePeriod('2024-08', '2024-12'),
		logo: '/logos/dicoding.webp',
		location: 'Remote',
		activityType: 'Community',
		description: [
			'Mentored 15 high school students in introductory programming and data literacy through a structured 12-week weekend workshop program.',
			'Designed hands-on exercises using Python and Jupyter Notebooks that made technical concepts accessible to beginners with no prior coding experience.',
			'Three mentees went on to win regional STEM competitions, and two secured scholarships for undergraduate CS programs.'
		]
	},
];
