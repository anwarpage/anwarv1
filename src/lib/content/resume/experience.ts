import { formatResumePeriod } from './helpers';
import type { ResumeTimelineItem } from './page';

export const experiences: readonly ResumeTimelineItem[] = [
	{
		organization: 'Badan Pusat Statistik',
		title: 'Data Analyst / Scientist Intern',
		period: formatResumePeriod('2026-08', '2027-01'),
		logo: '/logos/bps.avif',
		location: 'Martapura, Indonesia',
		activityType: 'Internship',
		description: [
			
		]
	},
	// {
	// 	organization: 'DBS Coding Camp 2026',
	// 	title: 'AI Engineer Cohort (Progressif)',
	// 	period: formatResumePeriod('2026-02'),
	// 	logo: '/logos/dbs.png',
	// 	location: 'Remote',
	// 	activityType: 'Cohort Program',
	// 	description: [
	// 		'Selected for the prestigious AI Engineer Cohort alongside 50 other participants from a competitive applicant pool of 2,000+ candidates across Indonesia.',
	// 		{
	// 			bullets: [
	// 				'Designed and deployed an end-to-end customer churn prediction pipeline using XGBoost and FastAPI, reducing manual review overhead by 40%.',
	// 				'Collaborated with a cross-functional team of 8 engineers to build a real-time fraud detection dashboard processing 50K+ daily transactions.',
	// 				'Containerized ML microservices with Docker and orchestrated model retraining workflows on Google Cloud Run.',
	// 				'Presented technical deep-dives on transformer architectures and RAG pipelines to a cohort of 60+ peers during weekly knowledge-sharing sessions.',
	// 				'Integrated CI/CD pipelines with automated model validation gates, ensuring zero regressions across three production deployments.'
	// 			]
	// 		},
	// 		'The program emphasized production-grade ML engineering — from experimentation and prototyping through deployment, monitoring, and iterative improvement.'
	// 	]
	// },
	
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
