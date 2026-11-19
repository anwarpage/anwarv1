import 'server-only';

import { coerceFrontmatter, sanitizeSafeUrl, type CoercedFrontmatter } from '@/lib/frontmatter';
import {
	extractDescription,
	formatDateLabel,
	loadContent,
	readContentFiles,
	titleFromFileStem
} from '@/lib/md-content';

// Canonical frontmatter schema. Blog posts are metadata cards that link out
// to Medium — there is no local detail page, so only list data is loaded.
// `date` is optional — posts without one still build and render, they just
// show no date in the UI.
const BLOG_SCHEMA = {
	title: 'string',
	description: 'string',
	date: 'string',
	category: 'string',
	mediumUrl: 'string'
} as const satisfies Record<string, 'string' | 'list' | 'boolean'>;

export type BlogListItem = {
	slug: string;
	title: string;
	date: string;
	dateLabel: string | null;
	category: string;
	description: string;
	mediumUrl: string | null;
};

function asTrimmedString(value: CoercedFrontmatter[keyof CoercedFrontmatter]) {
	return typeof value === 'string' ? value.trim() : '';
}

const getAllPosts = loadContent((): BlogListItem[] => readContentFiles('blog')
	.map((file) => {
		const frontmatter = coerceFrontmatter(file.attributes, BLOG_SCHEMA);
		const date = asTrimmedString(frontmatter.date);
		const title = asTrimmedString(frontmatter.title) || titleFromFileStem(file.slug);

		return {
			slug: file.slug,
			title,
			date: date || '1970-01-01',
			dateLabel: date ? formatDateLabel(date) : null,
			category: asTrimmedString(frontmatter.category) || 'General',
			description:
				asTrimmedString(frontmatter.description) ||
				extractDescription(file.body, 'Read the full article.'),
			mediumUrl: sanitizeSafeUrl(frontmatter.mediumUrl)
		};
	})
	.sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
);

export function getPublishedBlogPosts(): BlogListItem[] {
	return getAllPosts().map((post) => ({ ...post }));
}
