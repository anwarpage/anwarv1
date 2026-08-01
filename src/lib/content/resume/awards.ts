import { formatResumeMonth } from './helpers';
import type { ResumeAwardItem } from './page';

export const awards: readonly ResumeAwardItem[] = [
	{
		title: 'Best Technical Paper Award',
		issuer: 'National Student Conference on AI & Informatics 2025',
		period: formatResumeMonth('2025-11'),
		logo: '/logos/uinsi.png',
		description: [
			'Selected from 80+ submissions across 30 universities for research on lightweight transformer models for Indonesian text classification.',
			'Proposed a novel knowledge distillation approach that reduced model size by 60% while retaining 97% of the original BERT-based model\'s accuracy.',
			'Presented findings to a panel of 5 judges and an audience of 200+ conference attendees during a 20-minute oral presentation session.'
		]
	},
	{
		title: 'Outstanding Project Showcase — 1st Place',
		issuer: 'Banjarmasin Data Science Hackathon 2025',
		period: formatResumeMonth('2025-08'),
		logo: '/logos/dicoding.jpeg',
		description: [
			'Won first place among 25 teams for building a predictive analytics dashboard that visualizes flood risk patterns using historical weather data and ensemble ML models.',
			'Engineered a feature pipeline combining satellite rainfall estimates, river level sensor data, and topographic features to achieve 92% prediction accuracy.',
			'The dashboard was recognized by the local disaster management agency for its potential application in early-warning systems.'
		]
	},
	{
		title: 'Top 5 Finalist — AI for Social Impact Challenge',
		issuer: 'Southeast Asia Tech Fellowship 2024',
		period: formatResumeMonth('2024-11'),
		logo: '/logos/dbs.png',
		description:
			'Selected as a top 5 finalist from 200+ applicants across Southeast Asia for proposing an ML-driven early warning system for river pollution detection using satellite imagery and water quality sensor data.'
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
