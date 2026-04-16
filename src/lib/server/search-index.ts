import { searchPageProfiles } from '$lib/content/search-pages';
import {
	awards,
	certifications,
	education,
	experiences,
	mySkills,
	organizations,
	shortDescription
} from '$lib/content/resume';
import { getPublishedBlogPosts } from '$lib/server/blog-content';
import { getPublishedProjects } from '$lib/server/projects-content';
import { getPublishedPublications } from '$lib/server/publications-content';

export type SearchResultType = 'Page' | 'Resume' | 'Project' | 'Blog' | 'Publication';

export type SearchEntry = {
	title: string;
	href: string;
	type: SearchResultType;
	snippet: string;
	keywords: string[];
	priority: number;
	searchText: string;
};

export function normalizeSearchValue(value: string) {
	return value.toLowerCase().replace(/\s+/g, ' ').trim();
}

function createHrefWithQuery(path: string, query: string) {
	const trimmedQuery = query.trim();
	if (!trimmedQuery) return path;
	return `${path}?q=${encodeURIComponent(trimmedQuery)}`;
}

function createEntry(params: Omit<SearchEntry, 'searchText'>): SearchEntry {
	const searchText = normalizeSearchValue(
		[params.title, params.snippet, params.keywords.join(' '), params.type].join(' ')
	);

	return {
		...params,
		searchText
	};
}

export function buildSearchEntries() {
	const entries: SearchEntry[] = [];

	for (const profile of searchPageProfiles) {
		entries.push(
			createEntry({
				title: profile.title,
				href: profile.href,
				type: 'Page',
				snippet: profile.snippet,
				keywords: profile.keywords,
				priority: profile.priority
			})
		);
	}

	entries.push(
		createEntry({
			title: 'Resume Overview',
			href: '/resume',
			type: 'Resume',
			snippet: shortDescription,
			keywords: ['resume', 'profile', 'summary', ...mySkills],
			priority: 160
		})
	);

	entries.push(
		createEntry({
			title: 'Skills',
			href: '/resume',
			type: 'Resume',
			snippet: mySkills.join(', '),
			keywords: ['skills', 'tools', ...mySkills],
			priority: 155
		})
	);

	for (const item of education) {
		entries.push(
			createEntry({
				title: item.title,
				href: '/resume',
				type: 'Resume',
				snippet: `${item.organization} - ${item.period}. ${item.description}`,
				keywords: ['education', item.organization, item.period],
				priority: 120
			})
		);
	}

	for (const item of experiences) {
		entries.push(
			createEntry({
				title: item.title,
				href: '/resume',
				type: 'Resume',
				snippet: `${item.organization} - ${item.period}. ${item.description}`,
				keywords: ['experience', item.organization, item.period],
				priority: 125
			})
		);
	}

	for (const item of organizations) {
		entries.push(
			createEntry({
				title: item.title,
				href: '/resume',
				type: 'Resume',
				snippet: `${item.organization} - ${item.period}. ${item.description}`,
				keywords: ['organization', 'leadership', item.organization, item.period],
				priority: 110
			})
		);
	}

	for (const item of awards) {
		entries.push(
			createEntry({
				title: item.title,
				href: '/resume',
				type: 'Resume',
				snippet: `${item.issuer} - ${item.period}. ${item.description}`,
				keywords: ['award', 'achievement', item.issuer, item.period],
				priority: 115
			})
		);
	}

	for (const item of certifications) {
		entries.push(
			createEntry({
				title: item.title,
				href: '/resume',
				type: 'Resume',
				snippet: `${item.issuer} - ${item.period}. ${item.description}`,
				keywords: ['certification', 'certificate', item.issuer, item.period],
				priority: 118
			})
		);
	}

	for (const item of getPublishedProjects()) {
		entries.push(
			createEntry({
				title: item.title,
				href: `/projects/${item.slug}`,
				type: 'Project',
				snippet: `${item.dateLabel}. ${item.overview}`,
				keywords: [
					'project',
					item.category,
					item.projectType,
					...item.tags,
					...item.techStack,
					...item.team
				],
				priority: 105
			})
		);
	}

	for (const item of getPublishedBlogPosts()) {
		entries.push(
			createEntry({
				title: item.title,
				href: `/blog/${item.slug}`,
				type: 'Blog',
				snippet: `${item.dateLabel}. ${item.description}`,
				keywords: ['blog', 'article', item.category],
				priority: 108
			})
		);
	}

	for (const item of getPublishedPublications()) {
		entries.push(
			createEntry({
				title: item.title,
				href: createHrefWithQuery('/publications', item.title),
				type: 'Publication',
				snippet: `${item.dateLabel}. ${item.journal}. ${item.description}`,
				keywords: [
					'publication',
					'paper',
					item.type,
					item.journal,
					...item.tags,
					...item.indexedIn
				],
				priority: 102
			})
		);
	}

	return entries;
}

export function tokenizeSearchQuery(query: string) {
	return normalizeSearchValue(query)
		.split(' ')
		.map((term) => term.trim())
		.filter(Boolean);
}

export function scoreSearchEntry(entry: SearchEntry, terms: string[]) {
	if (terms.length === 0) return entry.priority;

	const matchedTerms = terms.filter((term) => entry.searchText.includes(term));
	if (matchedTerms.length === 0) return 0;

	const normalizedTitle = normalizeSearchValue(entry.title);
	const normalizedSnippet = normalizeSearchValue(entry.snippet);
	const normalizedKeywords = normalizeSearchValue(entry.keywords.join(' '));
	const phrase = terms.join(' ');
	const phraseMatched =
		phrase.length > 1 &&
		(normalizedTitle.includes(phrase) ||
			normalizedSnippet.includes(phrase) ||
			normalizedKeywords.includes(phrase));
	const minimumTermMatches = terms.length >= 3 ? Math.ceil(terms.length * 0.6) : terms.length;
	if (matchedTerms.length < minimumTermMatches && !phraseMatched) return 0;

	let score = entry.priority;

	for (const term of matchedTerms) {
		if (normalizedTitle === term) {
			score += 180;
		} else if (normalizedTitle.startsWith(term)) {
			score += 125;
		} else if (normalizedTitle.includes(term)) {
			score += 90;
		}

		if (normalizedKeywords.includes(term)) {
			score += 42;
		}

		if (normalizedSnippet.includes(term)) {
			score += 20;
		}
	}

	if (phraseMatched) {
		if (normalizedTitle.includes(phrase)) score += 80;
		if (normalizedSnippet.includes(phrase)) score += 24;
		if (normalizedKeywords.includes(phrase)) score += 20;
	}

	return score;
}

export function compactSearchSnippet(snippet: string, maxLength = 180) {
	const normalized = snippet.replace(/\s+/g, ' ').trim();
	if (normalized.length <= maxLength) return normalized;
	return `${normalized.slice(0, maxLength - 1).trimEnd()}...`;
}
