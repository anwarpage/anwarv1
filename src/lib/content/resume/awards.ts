import { formatResumeMonth } from './helpers';
import type { ResumeAwardItem } from './page';

export const awards: readonly ResumeAwardItem[] = [
	{
		title: 'The 1st Best Novelty in Science and Technology',
		issuer: 'The 8th Borneo Undergraduate Academic Forum 2024',
		period: formatResumeMonth('2024-09'),
		logo: '/logos/uinsi.avif',
		description: 
			'Presented an academic paper titled “Premises Cloud Costscape pada Efisiensi Infrastruktur IT Perguruan Tinggi di Banjarmasin” at the 8th Borneo Undergraduate Academic Forum 2024, Science and Technology panel.',
		
	},
	{
		title: 'The 3rd Best Presentation in Science and Technology',
		issuer: 'The 8th Borneo Undergraduate Academic Forum 2024',
		period: formatResumeMonth('2024-09'),
		logo: '/logos/uinsi.avif',
		description:
			'Presented an academic paper titled “Premises Cloud Costscape pada Efisiensi Infrastruktur IT Perguruan Tinggi di Banjarmasin” at the 8th Borneo Undergraduate Academic Forum 2024, Science and Technology panel.'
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
