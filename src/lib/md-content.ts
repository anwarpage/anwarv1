import 'server-only';

import fs from 'node:fs';
import path from 'node:path';
import { parseFrontmatter } from '@/lib/frontmatter';

export type MdFile = {
	slug: string;
	filePath: string;
	attributes: Record<string, string>;
	body: string;
};

export function normalizeSlug(value: string) {
	return value
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export function titleFromFileStem(fileStem: string) {
	return fileStem
		.split('-')
		.filter(Boolean)
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');
}

const MD_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
	timeZone: 'UTC',
	month: 'short',
	day: 'numeric',
	year: 'numeric'
});

export function formatDateLabel(date: string) {
	const parsed = new Date(date);
	if (Number.isNaN(parsed.getTime())) return date;
	return MD_DATE_FORMATTER.format(parsed);
}

export function extractDescription(markdownContent: string, fallback: string) {
	const withoutCodeBlocks = markdownContent.replace(/```[\s\S]*?```/g, '');
	const paragraphs = withoutCodeBlocks
		.split(/\r?\n\s*\r?\n/)
		.map((paragraph) => paragraph.trim())
		.filter(
			(paragraph) =>
				paragraph &&
				!paragraph.startsWith('#') &&
				!paragraph.startsWith('>') &&
				!paragraph.startsWith('<')
		);

	const firstParagraph = paragraphs[0];
	if (!firstParagraph) {
		return fallback;
	}

	return firstParagraph
		.replace(/!\[([^\]]*)]\([^)]+\)/g, '$1')
		.replace(/\[([^\]]+)]\([^)]+\)/g, '$1')
		.replace(/[*_~`]/g, '')
		.replace(/\s+/g, ' ')
		.trim();
}

function fileStemFromFilename(filePath: string) {
	return filePath.split('/').pop()?.replace(/\.md$/i, '') ?? 'untitled';
}

/**
 * Memoizes a content loader in production, but re-runs it on every call in dev.
 * Markdown is read with fs (not imported), so the dev server never hot-reloads it;
 * re-reading per call makes .md edits show up on a plain page refresh.
 */
export function loadContent<T>(load: () => T): () => T {
	let cached: { value: T } | null = null;
	return () => {
		if (process.env.NODE_ENV === 'development') return load();
		cached ??= { value: load() };
		return cached.value;
	};
}

/**
 * Reads every markdown file in a subdirectory of src/content at build time.
 * Each file is parsed into slug, raw frontmatter attributes, and body content.
 * Used by the project and blog loaders. The path is statically scoped to
 * src/content so Turbopack only traces that subtree.
 */
export function readContentFiles(subdirectory: string): MdFile[] {
	const directory = path.join(process.cwd(), 'src', 'content', subdirectory);
	if (!fs.existsSync(directory)) return [];

	return fs
		.readdirSync(directory, { withFileTypes: true })
		.filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
		.map((entry) => {
			const filePath = path.join(directory, entry.name).replaceAll('\\', '/');
			const rawMarkdown = fs.readFileSync(filePath, 'utf8');
			const { attributes, content } = parseFrontmatter(rawMarkdown);
			const fileStem = fileStemFromFilename(filePath);

			return {
				slug: normalizeSlug(fileStem) || 'untitled',
				filePath,
				attributes,
				body: content
			};
		});
}
