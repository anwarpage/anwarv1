import { profile } from '$lib/content/site';

const publicationModules = import.meta.glob('/src/lib/content/publications/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

type PublicationFrontmatter = {
	title?: string;
	slug?: string;
	date?: string;
	type?: string;
	journal?: string;
	indexedIn?: string[];
	doi?: string;
	journalUrl?: string;
	tags?: string[];
	published?: boolean;
	description?: string;
	author?: string;
};

export type PublicationListItem = {
	title: string;
	slug: string;
	date: string;
	dateLabel: string;
	yearLabel: string;
	type: string;
	journal: string;
	indexedIn: string[];
	doi: string | null;
	journalUrl: string | null;
	description: string;
	tags: string[];
	author: string;
};

const PUBLICATION_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
	month: 'long',
	day: 'numeric',
	year: 'numeric'
});

function formatDateLabel(date: string) {
	const parsed = new Date(date);
	if (Number.isNaN(parsed.getTime())) return date;
	return PUBLICATION_DATE_FORMATTER.format(parsed);
}

function yearFromDate(date: string) {
	const parsed = new Date(date);
	if (!Number.isNaN(parsed.getTime())) {
		return String(parsed.getFullYear());
	}

	const yearOnly = Number(date);
	if (!Number.isNaN(yearOnly) && yearOnly > 0) {
		return String(yearOnly);
	}

	return 'Recent';
}

function stripQuotes(value: string) {
	if (
		(value.startsWith('"') && value.endsWith('"')) ||
		(value.startsWith("'") && value.endsWith("'"))
	) {
		return value.slice(1, -1);
	}

	return value;
}

function slugFromFilename(filePath: string) {
	return filePath.split('/').pop()?.replace(/\.md$/i, '') ?? 'untitled-publication';
}

function titleFromSlug(slug: string) {
	return slug
		.split('-')
		.filter(Boolean)
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');
}

function parseList(value: string) {
	return value
		.split(',')
		.map((item) => item.trim())
		.filter(Boolean);
}

function parseFrontmatter(rawMarkdown: string) {
	const normalizedRawMarkdown = rawMarkdown.replace(/^\uFEFF/, '');
	const frontmatterMatch = normalizedRawMarkdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);

	if (!frontmatterMatch) {
		return {
			frontmatter: {} as PublicationFrontmatter,
			content: normalizedRawMarkdown
		};
	}

	const frontmatterBlock = frontmatterMatch[1];
	const content = normalizedRawMarkdown.slice(frontmatterMatch[0].length);
	const frontmatter: PublicationFrontmatter = {};

	for (const line of frontmatterBlock.split(/\r?\n/)) {
		const trimmed = line.trim();
		if (!trimmed || trimmed.startsWith('#')) continue;

		const delimiterIndex = trimmed.indexOf(':');
		if (delimiterIndex === -1) continue;

		const key = trimmed.slice(0, delimiterIndex).trim();
		const value = stripQuotes(trimmed.slice(delimiterIndex + 1).trim());
		if (!value) continue;

		if (key === 'tags') {
			frontmatter.tags = parseList(value);
			continue;
		}

		if (key === 'indexed_in' || key === 'indexedIn') {
			frontmatter.indexedIn = parseList(value);
			continue;
		}

		if (key === 'published') {
			frontmatter.published = !['false', '0', 'no'].includes(value.toLowerCase());
			continue;
		}

		if (key === 'title') {
			frontmatter.title = value;
			continue;
		}

		if (key === 'slug') {
			frontmatter.slug = value;
			continue;
		}

		if (key === 'date') {
			frontmatter.date = value;
			continue;
		}

		if (key === 'type') {
			frontmatter.type = value;
			continue;
		}

		if (key === 'journal') {
			frontmatter.journal = value;
			continue;
		}

		if (key === 'doi') {
			frontmatter.doi = value;
			continue;
		}

		if (key === 'journal_url' || key === 'journalUrl') {
			frontmatter.journalUrl = value;
			continue;
		}

		if (key === 'description' || key === 'excerpt') {
			frontmatter.description = value;
			continue;
		}

		if (key === 'author') {
			frontmatter.author = value;
		}
	}

	return { frontmatter, content };
}

function extractDescription(content: string) {
	const firstLine = content
		.split(/\r?\n/)
		.map((line) => line.trim())
		.find(Boolean);

	return firstLine ?? 'No description available.';
}

const allPublishedPublications: PublicationListItem[] = Object.entries(publicationModules)
	.map(([filePath, rawMarkdown]) => {
		const fallbackSlug = slugFromFilename(filePath);
		const { frontmatter, content } = parseFrontmatter(rawMarkdown);
		const published = frontmatter.published ?? true;

		const slug = frontmatter.slug?.trim() || fallbackSlug;
		const title = frontmatter.title?.trim() || titleFromSlug(slug);
		const date = frontmatter.date?.trim() || new Date().toISOString().slice(0, 10);
		const description = frontmatter.description?.trim() || extractDescription(content);

		return {
			published,
			publication: {
				title,
				slug,
				date,
				dateLabel: formatDateLabel(date),
				yearLabel: yearFromDate(date),
				type: frontmatter.type?.trim() || 'Publication',
				journal: frontmatter.journal?.trim() || 'Journal name not provided',
				indexedIn: frontmatter.indexedIn ?? [],
				doi: frontmatter.doi?.trim() || null,
				journalUrl: frontmatter.journalUrl?.trim() || null,
				description,
				tags: frontmatter.tags ?? [],
				author: frontmatter.author?.trim() || profile.name
			}
		};
	})
	.filter((entry) => entry.published)
	.map((entry) => entry.publication)
	.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export function getPublishedPublications() {
	return allPublishedPublications;
}

export function getRecentPublishedPublications(limit = 2) {
	return allPublishedPublications.slice(0, limit);
}
