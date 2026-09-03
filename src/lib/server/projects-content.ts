import 'server-only';

import fs from 'node:fs';
import path from 'node:path';
import { renderMarkdownToHtml } from '$lib/server/markdown';

const PROJECTS_DIRECTORY = path.join(process.cwd(), 'src', 'lib', 'content', 'projects');

function readProjectModules() {
	return Object.fromEntries(
		fs
			.readdirSync(PROJECTS_DIRECTORY, { withFileTypes: true })
			.filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
			.map((entry) => {
				const filePath = path.join(PROJECTS_DIRECTORY, entry.name);
				return [filePath.replaceAll('\\', '/'), fs.readFileSync(filePath, 'utf8')];
			})
	);
}

type ProjectFrontmatter = {
	title?: string;
	date?: string;
	category?: string;
	tags?: string[];
	projectType?: string;
	team?: string[];
	image?: string;
	projectUrl?: string;
	githubUrl?: string;
	techStack?: string[];
	featured?: boolean;
};

export type ProjectListItem = {
	slug: string;
	title: string;
	date: string;
	dateLabel: string;
	category: string;
	tags: string[];
	projectType: string;
	team: string[];
	imageUrl: string | null;
	projectUrl: string | null;
	githubUrl: string | null;
	techStack: string[];
	description: string;
	featured: boolean;
};

export type ProjectDetail = ProjectListItem & {
	contentHtml: string;
};

type InternalProject = ProjectDetail;

const PROJECT_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	day: 'numeric',
	year: 'numeric'
});

function formatDateLabel(date: string) {
	const parsed = new Date(date);
	if (Number.isNaN(parsed.getTime())) return date;
	return PROJECT_DATE_FORMATTER.format(parsed);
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

function parseList(value: string) {
	const normalized = value
		.replace(/^\[(.*)]$/, '$1')
		.split(',')
		.map((item) => stripQuotes(item.trim()))
		.filter(Boolean);

	const seen = new Set<string>();
	const unique: string[] = [];
	for (const item of normalized) {
		const key = item.toLowerCase();
		if (seen.has(key)) continue;
		seen.add(key);
		unique.push(item);
	}

	return unique;
}

function fileStemFromFilename(filePath: string) {
	return filePath.split('/').pop()?.replace(/\.md$/i, '') ?? 'untitled-project';
}

function titleFromFileStem(fileStem: string) {
	return fileStem
		.split('-')
		.filter(Boolean)
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');
}

function normalizeSlug(value: string) {
	return value
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-')
		.replace(/^-+|-+$/g, '');
}

function parseFrontmatter(rawMarkdown: string) {
	const normalizedRawMarkdown = rawMarkdown.replace(/^\uFEFF/, '');
	const frontmatterMatch = normalizedRawMarkdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);

	if (!frontmatterMatch) {
		return {
			frontmatter: {} as ProjectFrontmatter,
			content: normalizedRawMarkdown
		};
	}

	const frontmatterBlock = frontmatterMatch[1];
	const content = normalizedRawMarkdown.slice(frontmatterMatch[0].length);
	const frontmatter: ProjectFrontmatter = {};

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

		if (key === 'category' || key === 'project_category' || key === 'projectCategory') {
			frontmatter.category = value;
			continue;
		}

		if (key === 'tech_stack' || key === 'techStack') {
			frontmatter.techStack = parseList(value);
			continue;
		}

		if (key === 'team' || key === 'team_members' || key === 'teamMembers') {
			frontmatter.team = parseList(value);
			continue;
		}

		if (key === 'title') {
			frontmatter.title = value;
			continue;
		}

		if (key === 'date') {
			frontmatter.date = value;
			continue;
		}

		if (key === 'type' || key === 'project_type' || key === 'projectType') {
			frontmatter.projectType = value;
			continue;
		}

		if (key === 'image' || key === 'image_url' || key === 'imageUrl') {
			frontmatter.image = value;
			continue;
		}

		if (key === 'project_url' || key === 'projectUrl') {
			frontmatter.projectUrl = value;
			continue;
		}

		if (key === 'github_url' || key === 'githubUrl') {
			frontmatter.githubUrl = value;
			continue;
		}

		if (key === 'featured') {
			frontmatter.featured = !['false', '0', 'no'].includes(value.toLowerCase());
		}
	}

	return { frontmatter, content };
}

function extractDescription(markdownContent: string) {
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
		return 'Project details are available on this page.';
	}

	return firstParagraph
		.replace(/!\[([^\]]*)]\([^)]+\)/g, '$1')
		.replace(/\[([^\]]+)]\([^)]+\)/g, '$1')
		.replace(/[*_~`]/g, '')
		.replace(/\s+/g, ' ')
		.trim();
}

const allProjects: InternalProject[] = Object.entries(readProjectModules())
	.map(([filePath, rawMarkdown]) => {
		const fileStem = fileStemFromFilename(filePath);
		const slug = normalizeSlug(fileStem) || 'untitled-project';
		const { frontmatter, content } = parseFrontmatter(rawMarkdown);
		const title = frontmatter.title?.trim() || titleFromFileStem(fileStem);
		const date = frontmatter.date?.trim() || '1970-01-01';

		return {
			slug,
			title,
			date,
			dateLabel: formatDateLabel(date),
			category: frontmatter.category?.trim() || 'General',
			tags: frontmatter.tags ?? [],
			projectType: frontmatter.projectType?.trim() || 'General Software',
			team: frontmatter.team ?? [],
			imageUrl: frontmatter.image?.trim() || null,
			projectUrl: frontmatter.projectUrl?.trim() || null,
			githubUrl: frontmatter.githubUrl?.trim() || null,
			techStack: frontmatter.techStack ?? [],
			description: extractDescription(content),
			contentHtml: renderMarkdownToHtml(content),
			featured: frontmatter.featured ?? false
		};
	})
	.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

function toListItem(project: InternalProject): ProjectListItem {
	return {
		slug: project.slug,
		title: project.title,
		date: project.date,
		dateLabel: project.dateLabel,
		category: project.category,
		tags: project.tags,
		projectType: project.projectType,
		team: project.team,
		imageUrl: project.imageUrl,
		projectUrl: project.projectUrl,
		githubUrl: project.githubUrl,
		techStack: project.techStack,
		description: project.description,
		featured: project.featured
	};
}

export function getPublishedProjects(): ProjectListItem[] {
	return allProjects.map(toListItem);
}

/**
 * Selects the featured project based on the `featured: true` frontmatter field.
 *
 * Resolution order:
 * 1. Most recent project marked `featured: true`
 * 2. `null` — no featured section rendered when nothing is flagged
 *
 * Authors control which project appears by setting `featured: true` in
 * the project's frontmatter. Date order is only used as a tiebreaker.
 */
export function resolveFeaturedProject(projects: ProjectListItem[]): ProjectListItem | null {
	const featuredProjects = projects.filter((project) => project.featured);
	if (featuredProjects.length === 0) return null;
	return featuredProjects[0];
}

export function getPublishedProjectBySlug(slug: string): ProjectDetail | null {
	const normalized = normalizeSlug(slug);
	return allProjects.find((project) => project.slug === normalized) ?? null;
}

export function getPublishedProjectEntries() {
	return allProjects.map((project) => ({ slug: project.slug }));
}
