import { profileData, shortDescription, expertiseAreas } from './about';
import { education } from './education';
import { experiences } from './experience';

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

export const aboutPageCopy = {
	seoDescription:
		'Learn about M. Kaspul Anwar — an ML & Data enthusiast with experience in AI engineering, academic research, and software development.',
	downloadResumeFileName: 'resume-m-kaspul-anwar.pdf'
} as const;

export { profileData, shortDescription, expertiseAreas, education, experiences };
