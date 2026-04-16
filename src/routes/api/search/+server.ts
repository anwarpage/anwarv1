import { json } from '@sveltejs/kit';
import {
	buildSearchEntries,
	compactSearchSnippet,
	scoreSearchEntry,
	tokenizeSearchQuery
} from '$lib/server/search-index';
import type { RequestHandler } from './$types';

const searchEntries = buildSearchEntries();

export const GET: RequestHandler = async ({ url }) => {
	const query = url.searchParams.get('q')?.trim() ?? '';
	const rawLimit = Number(url.searchParams.get('limit') ?? 12);
	const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(rawLimit, 1), 20) : 12;
	const terms = tokenizeSearchQuery(query);

	const rankedResults = searchEntries
		.map((entry) => ({ entry, score: scoreSearchEntry(entry, terms) }))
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
			snippet: compactSearchSnippet(entry.snippet)
		}));

	return json({
		query,
		results: rankedResults,
		meta: {
			totalIndexed: searchEntries.length
		}
	});
};
