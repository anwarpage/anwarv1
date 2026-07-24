import { dev } from '$app/environment';
import { error, json } from '@sveltejs/kit';
import {
	buildSearchEntries,
	compactSearchSnippet,
	normalizeSearchValue,
	type SearchResultType
} from '$lib/server/search-index';
import type { RequestHandler } from './$types';

const allowedTypes = new Set<SearchResultType>([
	'Page',
	'Resume',
	'Project',
	'Blog',
	'Publication'
]);

export const GET: RequestHandler = async ({ url }) => {
	if (!dev) {
		throw error(404, 'Not found');
	}

	const query = url.searchParams.get('q')?.trim() ?? '';
	const normalizedQuery = normalizeSearchValue(query);
	const type = (url.searchParams.get('type')?.trim() ?? '') as SearchResultType | '';
	const rawLimit = Number(url.searchParams.get('limit') ?? 200);
	const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(rawLimit, 1), 1000) : 200;

	if (type && !allowedTypes.has(type)) {
		throw error(400, 'Invalid type filter');
	}

	const entries = buildSearchEntries();
	const filteredEntries = entries
		.filter((entry) => (!type ? true : entry.type === type))
		.filter((entry) => (!normalizedQuery ? true : entry.searchText.includes(normalizedQuery)))
		.slice(0, limit);

	const typeCounts = entries.reduce<Record<SearchResultType, number>>(
		(acc, entry) => {
			acc[entry.type] += 1;
			return acc;
		},
		{
			Page: 0,
			Resume: 0,
			Project: 0,
			Blog: 0,
			Publication: 0
		}
	);

	return json({
		meta: {
			totalIndexed: entries.length,
			totalFiltered: filteredEntries.length,
			typeCounts,
			devOnly: true
		},
		filters: {
			query,
			type: type || null,
			limit
		},
		entries: filteredEntries.map((entry) => ({
			title: entry.title,
			href: entry.href,
			type: entry.type,
			priority: entry.priority,
			snippet: compactSearchSnippet(entry.snippet, 260),
			keywords: entry.keywords,
			keywordCount: entry.keywords.length
		}))
	});
};
