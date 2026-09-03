import 'server-only';

import fs from 'node:fs';
import path from 'node:path';
import { profile } from '$lib/config/site';
import { renderMarkdownToHtml } from '$lib/server/markdown';

type RawMarkdownModuleMap = Record<string, string>;

export type ContentType = 'blog' | 'publication';

type BlogPostFrontmatter = {
	title?: string;
	slug?: string;
	excerpt?: string;
	date?: string;
	category?: string;
	tags?: string[];
	coverImageUrl?: string;
	published?: boolean;
	featured?: boolean;
	type?: ContentType;
};

export type BlogPostListItem = {
	title: string;
	slug: string;
	description: string;
	category: string;
	tags: string[];
	date: string;
	dateLabel: string;
	coverImageUrl: string | null;
	featured: boolean;
	type: ContentType;
};

export type BlogPostDetail = BlogPostListItem & {
	contentHtml: string;
	readTimeMinutes: number;
	suggestedArticles: {
		title: string;
		slug: string;
		dateLabel: string;
	}[];
	author: {
		name: string;
		role: string;
	};
};

const BLOG_DIRECTORY = path.join(process.cwd(), 'src', 'lib', 'content', 'blog');

const markdownModules: RawMarkdownModuleMap = Object.fromEntries(
	fs
		.readdirSync(BLOG_DIRECTORY, { withFileTypes: true })
		.filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
		.map((entry) => {
			const filePath = path.join(BLOG_DIRECTORY, entry.name);
			return [filePath.replaceAll('\\', '/'), fs.readFileSync(filePath, 'utf8')];
		})
);

const BLOG_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	year: 'numeric'
});

function formatBlogDate(date: string) {
	const parsedDate = new Date(date);
	if (Number.isNaN(parsedDate.getTime())) return date;
	return BLOG_DATE_FORMATTER.format(parsedDate);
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
	return filePath.split('/').pop()?.replace(/\.md$/i, '') ?? 'untitled-post';
}

function titleFromSlug(slug: string) {
	return slug
		.split('-')
		.filter(Boolean)
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');
}

function parseTags(value: string) {
	return value
		.split(',')
		.map((tag) => tag.trim())
		.filter(Boolean);
}

function toUniqueTags(values: readonly string[]) {
	return Array.from(new Set(values.map((value) => value.trim()).filter(Boolean)));
}

function normalizeTag(tag: string) {
	return tag.trim().toLowerCase();
}

function countSharedTags(sourceTags: readonly string[], candidateTags: readonly string[]) {
	const sourceTagSet = new Set(sourceTags.map(normalizeTag).filter(Boolean));
	if (sourceTagSet.size === 0) return 0;

	let sharedCount = 0;
	for (const tag of candidateTags) {
		if (sourceTagSet.has(normalizeTag(tag))) {
			sharedCount += 1;
		}
	}

	return sharedCount;
}

function parseFrontmatter(rawMarkdown: string) {
	const frontmatterMatch = rawMarkdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);

	if (!frontmatterMatch) {
		return {
			frontmatter: {} as BlogPostFrontmatter,
			content: rawMarkdown
		};
	}

	const frontmatterBlock = frontmatterMatch[1];
	const content = rawMarkdown.slice(frontmatterMatch[0].length);
	const frontmatter: BlogPostFrontmatter = {};

	for (const line of frontmatterBlock.split(/\r?\n/)) {
		const trimmed = line.trim();
		if (!trimmed || trimmed.startsWith('#')) continue;

		const delimiterIndex = trimmed.indexOf(':');
		if (delimiterIndex === -1) continue;

		const key = trimmed.slice(0, delimiterIndex).trim();
		const value = stripQuotes(trimmed.slice(delimiterIndex + 1).trim());

		if (!value) continue;

		if (key === 'category' || key === 'post_category' || key === 'postCategory') {
			frontmatter.category = value;
			continue;
		}

		if (key === 'tags') {
			const parsedTags = parseTags(value);
			frontmatter.tags = parsedTags;

			if (!frontmatter.category) {
				frontmatter.category = parsedTags[0];
			}
			continue;
		}

		if (key === 'published') {
			frontmatter.published = !['false', '0', 'no'].includes(value.toLowerCase());
			continue;
		}

		if (key === 'featured') {
			frontmatter.featured = !['false', '0', 'no'].includes(value.toLowerCase());
			continue;
		}

		if (key === 'type') {
			const normalized = value.toLowerCase().trim();
			frontmatter.type = normalized === 'publication' ? 'publication' : 'blog';
			continue;
		}

		if (key === 'cover_image_url') {
			frontmatter.coverImageUrl = value;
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

		if (key === 'excerpt') {
			frontmatter.excerpt = value;
			continue;
		}

		if (key === 'date') {
			frontmatter.date = value;
			continue;
		}

		if (key === 'coverImageUrl') {
			frontmatter.coverImageUrl = value;
		}
	}

	return { frontmatter, content };
}

function extractExcerpt(markdownContent: string) {
	const withoutCodeBlocks = markdownContent.replace(/```[\s\S]*?```/g, '');
	const lines = withoutCodeBlocks
		.split(/\r?\n/)
		.map((line) => line.replace(/[#>*`_[\]-]/g, '').trim())
		.filter(Boolean);

	return lines[0] ?? 'No excerpt available.';
}

function estimateReadTimeMinutes(markdownContent: string) {
	const plainText = markdownContent
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/`[^`]*`/g, ' ')
		.replace(/!\[[^\]]*]\([^)]+\)/g, ' ')
		.replace(/\[[^\]]*]\([^)]+\)/g, ' ')
		.replace(/[>#*_~-]/g, ' ');

	const words = plainText
		.split(/\s+/)
		.map((word) => word.trim())
		.filter(Boolean);

	const wordsPerMinute = 220;
	return Math.max(1, Math.ceil(words.length / wordsPerMinute));
}

type InternalBlogPost = {
	title: string;
	slug: string;
	description: string;
	category: string;
	tags: string[];
	date: string;
	dateLabel: string;
	coverImageUrl: string | null;
	featured: boolean;
	type: ContentType;
	contentHtml: string;
	readTimeMinutes: number;
	author: {
		name: string;
		role: string;
	};
};

const allPublishedPosts: InternalBlogPost[] = Object.entries(markdownModules)
	.map(([filePath, rawMarkdown]) => {
		const fallbackSlug = slugFromFilename(filePath);
		const { frontmatter, content } = parseFrontmatter(rawMarkdown);

		const slug = frontmatter.slug?.trim() || fallbackSlug;
		const title = frontmatter.title?.trim() || titleFromSlug(slug);
		const date = frontmatter.date?.trim() || new Date().toISOString().slice(0, 10);
		const description = frontmatter.excerpt?.trim() || extractExcerpt(content);
		const tags = toUniqueTags(frontmatter.tags ?? []);
		const category = frontmatter.category?.trim() || 'General';
		const coverImageUrl = frontmatter.coverImageUrl?.trim() || null;
		const published = frontmatter.published ?? true;

		return {
			published,
			post: {
				title,
				slug,
				description,
				category,
				tags,
				date,
				dateLabel: formatBlogDate(date),
				coverImageUrl,
				featured: frontmatter.featured ?? false,
				type:
					frontmatter.type ?? (category.toLowerCase() === 'publications' ? 'publication' : 'blog'),
				contentHtml: renderMarkdownToHtml(content),
				readTimeMinutes: estimateReadTimeMinutes(content),
				author: {
					name: profile.name,
					role: profile.role
				}
			}
		};
	})
	.filter((item) => item.published)
	.map((item) => item.post)
	.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export function getPublishedBlogPosts(): BlogPostListItem[] {
	return allPublishedPosts.map((post) => ({
		title: post.title,
		slug: post.slug,
		description: post.description,
		category: post.category,
		tags: post.tags,
		date: post.date,
		dateLabel: post.dateLabel,
		coverImageUrl: post.coverImageUrl,
		featured: post.featured,
		type: post.type
	}));
}

export function getPublishedBlogPostBySlug(slug: string): BlogPostDetail | null {
	const foundIndex = allPublishedPosts.findIndex((post) => post.slug === slug);
	const foundPost = foundIndex >= 0 ? allPublishedPosts[foundIndex] : null;
	if (!foundPost) return null;

	const suggestedArticles = allPublishedPosts
		.filter((post) => post.slug !== foundPost.slug)
		.map((post) => ({
			title: post.title,
			slug: post.slug,
			date: post.date,
			dateLabel: post.dateLabel,
			sharedTagCount: countSharedTags(foundPost.tags, post.tags)
		}))
		.sort((a, b) => {
			if (b.sharedTagCount !== a.sharedTagCount) {
				return b.sharedTagCount - a.sharedTagCount;
			}

			return Date.parse(b.date) - Date.parse(a.date);
		})
		.slice(0, 3)
		.map(({ title, slug: suggestedSlug, dateLabel }) => ({
			title,
			slug: suggestedSlug,
			dateLabel
		}));

	return {
		title: foundPost.title,
		slug: foundPost.slug,
		description: foundPost.description,
		category: foundPost.category,
		tags: foundPost.tags,
		date: foundPost.date,
		dateLabel: foundPost.dateLabel,
		coverImageUrl: foundPost.coverImageUrl,
		featured: foundPost.featured,
		type: foundPost.type,
		contentHtml: foundPost.contentHtml,
		readTimeMinutes: foundPost.readTimeMinutes,
		suggestedArticles,
		author: foundPost.author
	};
}

export function getPublishedBlogPostEntries() {
	return allPublishedPosts.map((post) => ({ slug: post.slug }));
}
