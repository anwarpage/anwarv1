import { profileData, shortDescription, expertiseAreas } from './about';
import { education } from './education';
import { experiences } from './experience';
import { leadership } from './leadership';
import { awards, certifications } from './awards';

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

export type ResumeAwardItem = {
	period: string;
	title: string;
	issuer: string;
	description: string | string[] | DescriptionBlock[];
	logo?: string;
	credentialUrl?: string;
};

export const resumePageCopy = {
	title: 'Background',
	description:
		'A snapshot of my journey through machine learning, data science, and software — from academic roots to hands-on engineering work.',
	seoDescription:
		'Explore the resume of M. Kaspul Anwar — an ML & Data enthusiast with experience in AI engineering, academic research, and software development.',
	downloadResumeLabel: 'Download Resume',
	downloadResumeFileName: 'resume-m-kaspul-anwar.pdf',
	basedInLabel: 'Based in',
	currentlyLabel: 'Currently',
	languagesLabel: 'Languages',
	expertiseHeading: 'Areas of Expertise',
	leadershipHeading: 'Leadership & Activities',
	awardsHeading: 'Awards & Recognition',
	experienceHeading: 'Experience',
	educationHeading: 'Education'
} as const;

export {
	profileData,
	shortDescription,
	expertiseAreas,
	education,
	experiences,
	leadership,
	awards,
	certifications
};
