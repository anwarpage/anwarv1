import { assistantPageCopy, assistantSearchKeywords } from '$lib/content/assistant';
import { blogPageCopy } from '$lib/content/blog/page';
import { contactChannels, contactPageCopy, contactSearchKeywords } from '$lib/content/contact';
import { homeAssistantPrompts, homeSectionCopy } from '$lib/content/home';
import { projectsPageCopy } from '$lib/content/projects/page';
import { publicationsPageCopy } from '$lib/content/publications/page';
import {
	certifications,
	education,
	experiences,
	mySkills,
	shortDescription
} from '$lib/content/resume';
import { navItems, profile } from '$lib/config/site';

export type SearchPageProfile = {
	title: string;
	href: string;
	snippet: string;
	keywords: string[];
	priority: number;
};

function uniqueKeywords(values: readonly string[]) {
	const seen = new Set<string>();
	const results: string[] = [];
	for (const rawValue of values) {
		const value = rawValue.trim();
		if (!value) continue;
		const normalized = value.toLowerCase();
		if (seen.has(normalized)) continue;
		seen.add(normalized);
		results.push(value);
	}
	return results;
}

const staticProfileByHref: Record<string, SearchPageProfile> = {
	'/': {
		title: 'Home',
		href: '/',
		snippet: profile.homeDescription,
		keywords: uniqueKeywords([
			'home',
			'portfolio',
			profile.name,
			profile.role,
			profile.homeHeadline,
			...homeAssistantPrompts,
			homeSectionCopy.assistantPromptLabel,
			homeSectionCopy.assistantCtaLabel,
			homeSectionCopy.statsTitle,
			homeSectionCopy.techStackTitle,
			homeSectionCopy.availabilityTitle,
			homeSectionCopy.availabilityDescription
		]),
		priority: 146
	},
	'/resume': {
		title: 'Resume',
		href: '/resume',
		snippet: shortDescription,
		keywords: uniqueKeywords([
			'resume',
			'education',
			'experience',
			'awards',
			'certification',
			...mySkills,
			...education.map((item) => item.organization),
			...experiences.map((item) => `${item.organization} ${item.title}`),
			...certifications.map((item) => `${item.issuer} ${item.title}`)
		]),
		priority: 144
	},
	'/projects': {
		title: projectsPageCopy.title,
		href: '/projects',
		snippet: projectsPageCopy.seoDescription,
		keywords: uniqueKeywords([
			'projects',
			projectsPageCopy.searchPlaceholder,
			projectsPageCopy.tagFilterAllLabel,
			projectsPageCopy.typeFilterAllLabel,
			projectsPageCopy.detailButtonLabel,
			projectsPageCopy.githubButtonLabel
		]),
		priority: 140
	},
	'/blog': {
		title: blogPageCopy.title,
		href: '/blog',
		snippet: blogPageCopy.seoDescription,
		keywords: uniqueKeywords([
			'blog',
			'posts',
			'articles',
			blogPageCopy.searchPlaceholder,
			blogPageCopy.detailButtonLabel,
			blogPageCopy.tagFilterAllLabel,
			blogPageCopy.sortAriaLabel
		]),
		priority: 140
	},
	'/assistant': {
		title: assistantPageCopy.title,
		href: '/assistant',
		snippet: assistantPageCopy.seoDescription,
		keywords: uniqueKeywords(assistantSearchKeywords),
		priority: 145
	},
	'/contact': {
		title: contactPageCopy.title,
		href: '/contact',
		snippet: contactPageCopy.heroDescription,
		keywords: uniqueKeywords([
			...contactSearchKeywords,
			...contactChannels.map((item) => item.href),
			profile.email
		]),
		priority: 145
	},
	'/publications': {
		title: publicationsPageCopy.title,
		href: '/publications',
		snippet: publicationsPageCopy.seoDescription,
		keywords: uniqueKeywords([
			'publications',
			'research',
			'journal',
			'paper',
			publicationsPageCopy.searchPlaceholder,
			publicationsPageCopy.yearFilterAllLabel
		]),
		priority: 140
	}
};

const fallbackNavProfiles = navItems
	.filter((item) => !staticProfileByHref[item.href])
	.map((item) => ({
		title: item.label,
		href: item.href,
		snippet: `Open ${item.label} section.`,
		keywords: [item.label, item.href, 'menu', 'navigation'],
		priority: 130
	}));

export const searchPageProfiles: readonly SearchPageProfile[] = [
	staticProfileByHref['/'],
	...navItems
		.map((item) => staticProfileByHref[item.href])
		.filter((item): item is SearchPageProfile => Boolean(item)),
	...fallbackNavProfiles
];
