import { json } from '@sveltejs/kit';
import {
	awards,
	certifications,
	education,
	experiences,
	mySkills,
	organizations,
	shortDescription
} from '$lib/content/resume';
import { navItems } from '$lib/config/site';
import { getPublishedBlogPosts } from '$lib/server/blog-content';
import { getPublishedProjects } from '$lib/server/projects-content';
import { getPublishedPublications } from '$lib/server/publications-content';
import type { RequestHandler } from './$types';

type SearchResultType = 'Page' | 'Resume' | 'Project' | 'Blog' | 'Publication';

type SearchEntry = {
	title: string;
	href: string;
	type: SearchResultType;
	snippet: string;
	keywords: string[];
	priority: number;
	searchText: string;
};

function normalize(value: string) {
	return value.toLowerCase().replace(/\s+/g, ' ').trim();
}

function createHrefWithQuery(path: string, query: string) {
	const trimmedQuery = query.trim();
	if (!trimmedQuery) return path;
	return `${path}?q=${encodeURIComponent(trimmedQuery)}`;
}

function createEntry(params: Omit<SearchEntry, 'searchText'>): SearchEntry {
	const searchText = normalize(
		[params.title, params.snippet, params.keywords.join(' '), params.type].join(' ')
	);

	return {
		...params,
		searchText
	};
}

function buildSearchEntries() {
	const entries: SearchEntry[] = [];

	entries.push(
		createEntry({
			title: 'Home',
			href: '/',
			type: 'Page',
			snippet: 'Landing page and profile overview.',
			keywords: ['home', 'about', 'portfolio', 'landing'],
			priority: 140
		})
	);

	for (const item of navItems) {
		entries.push(
			createEntry({
				title: item.label,
				href: item.href,
				type: 'Page',
				snippet: `Open ${item.label} section.`,
				keywords: [item.label, item.href, 'menu', 'navigation'],
				priority: 130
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
				snippet: `${item.organization} · ${item.period}. ${item.description}`,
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
				snippet: `${item.organization} · ${item.period}. ${item.description}`,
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
				snippet: `${item.organization} · ${item.period}. ${item.description}`,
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
				snippet: `${item.issuer} · ${item.period}. ${item.description}`,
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
				snippet: `${item.issuer} · ${item.period}. ${item.description}`,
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

const searchEntries = buildSearchEntries();

function tokenize(query: string) {
	return normalize(query)
		.split(' ')
		.map((term) => term.trim())
		.filter(Boolean);
}

function scoreEntry(entry: SearchEntry, terms: string[]) {
	if (terms.length === 0) return entry.priority;
	if (!terms.every((term) => entry.searchText.includes(term))) return 0;

	const normalizedTitle = normalize(entry.title);
	const normalizedSnippet = normalize(entry.snippet);
	const normalizedKeywords = normalize(entry.keywords.join(' '));
	const phrase = terms.join(' ');

	let score = entry.priority;

	for (const term of terms) {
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

	if (phrase.length > 1) {
		if (normalizedTitle.includes(phrase)) score += 80;
		if (normalizedSnippet.includes(phrase)) score += 24;
	}

	return score;
}

function compactSnippet(snippet: string, maxLength = 180) {
	const normalized = snippet.replace(/\s+/g, ' ').trim();
	if (normalized.length <= maxLength) return normalized;
	return `${normalized.slice(0, maxLength - 1).trimEnd()}...`;
}

export const GET: RequestHandler = async ({ url }) => {
	const query = url.searchParams.get('q')?.trim() ?? '';
	const rawLimit = Number(url.searchParams.get('limit') ?? 12);
	const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(rawLimit, 1), 20) : 12;
	const terms = tokenize(query);

	const rankedResults = searchEntries
		.map((entry) => ({ entry, score: scoreEntry(entry, terms) }))
		.filter((item) => item.score > 0)
		.sort(
			(a, b) =>
				b.score - a.score ||
				a.entry.title.localeCompare(b.entry.title) ||
				a.entry.href.localeCompare(b.entry.href)
		)
		.slice(0, limit)
		.map(({ entry }) => ({
			title: entry.title,
			href: entry.href,
			type: entry.type,
			snippet: compactSnippet(entry.snippet)
		}));

	return json({
		query,
		results: rankedResults,
		meta: {
			totalIndexed: searchEntries.length
		}
	});
};
