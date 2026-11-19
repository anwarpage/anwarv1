import 'server-only';

import {
	coerceFrontmatter,
	sanitizeSafeUrl,
	type CoercedFrontmatter,
	type FrontmatterFieldType
} from '@/lib/frontmatter';
import {
	extractDescription,
	formatDateLabel,
	normalizeSlug,
	readContentFiles,
	titleFromFileStem
} from '@/lib/md-content';
import { renderMarkdownToHtml } from '@/lib/markdown';

// Canonical frontmatter schema. Authors write these exact keys in the
// markdown files — no aliases. See README "Content management".
const PROJECT_SCHEMA = {
	title: 'string',
	description: 'string',
	description_id: 'string',
	date: 'string',
	category: 'string',
	tags: 'list',
	projectType: 'string',
	team: 'team',
	image: 'string',
	liveUrl: 'string',
	githubUrl: 'list',
	techStack: 'list',
	featured: 'boolean',
	institution: 'list',
	institution_id: 'list'
} as const satisfies Record<string, FrontmatterFieldType>;

export type ProjectGithubLink = {
	url: string;
	label: string | null;
};

export type ProjectMember = {
	name: string;
	githubUrl: string | null;
};

export type ProjectListItem = {
	slug: string;
	title: string;
	date: string;
	dateLabel: string;
	category: string;
	tags: string[];
	projectType: string;
	team: ProjectMember[];
	imageUrl: string | null;
	liveUrl: string | null;
	githubUrl: string | null;
	githubLinks: ProjectGithubLink[];
	techStack: string[];
	description: string;
	descriptionId: string;
	featured: boolean;
	institution: string[];
	institutionId: string[];
};

export type ProjectDetail = ProjectListItem & {
	contentHtml: string;
};

type InternalProject = ProjectDetail;

function asTrimmedString(value: CoercedFrontmatter[keyof CoercedFrontmatter]) {
	return typeof value === 'string' ? value.trim() : '';
}

function asStringList(value: CoercedFrontmatter[keyof CoercedFrontmatter]) {
	return Array.isArray(value) ? value : [];
}

function asFilteredList(value: CoercedFrontmatter[keyof CoercedFrontmatter]) {
	return Array.isArray(value) ? value.filter((item) => item && item !== '-') : [];
}

function asGithubLinks(value: CoercedFrontmatter[keyof CoercedFrontmatter]): ProjectGithubLink[] {
	return asStringList(value).flatMap((entry) => {
		const pipeIndex = entry.indexOf('|');
		const rawLabel = pipeIndex >= 0 ? entry.slice(0, pipeIndex).trim() : '';
		const rawUrl = pipeIndex >= 0 ? entry.slice(pipeIndex + 1).trim() : entry;
		const url = sanitizeSafeUrl(rawUrl);
		return url ? [{ url, label: rawLabel || null }] : [];
	});
}

// Team entries use the same "Name | url" convention as githubUrl; the url is optional.
function asTeam(value: CoercedFrontmatter[keyof CoercedFrontmatter]): ProjectMember[] {
	return asStringList(value).map((entry) => {
		const pipeIndex = entry.indexOf('|');
		if (pipeIndex < 0) return { name: entry.trim(), githubUrl: null };
		return {
			name: entry.slice(0, pipeIndex).trim(),
			githubUrl: sanitizeSafeUrl(entry.slice(pipeIndex + 1))
		};
	});
}

const allProjects: InternalProject[] = readContentFiles('projects')
	.map((file) => {
		const frontmatter = coerceFrontmatter(file.attributes, PROJECT_SCHEMA);
		const date = asTrimmedString(frontmatter.date) || '1970-01-01';
		const title = asTrimmedString(frontmatter.title) || titleFromFileStem(file.slug);
		const description =
			asTrimmedString(frontmatter.description) ||
			extractDescription(file.body, 'Project details are available on this page.');
		const institution = asFilteredList(frontmatter.institution);
		const rawInstitutionId = asFilteredList(frontmatter.institution_id);
		const institutionId = rawInstitutionId.length > 0 ? rawInstitutionId : institution;
		const githubLinks = asGithubLinks(frontmatter.githubUrl);

		return {
			slug: file.slug,
			title,
			date,
			dateLabel: formatDateLabel(date),
			category: asTrimmedString(frontmatter.category) || 'General',
			tags: asStringList(frontmatter.tags),
			projectType: asTrimmedString(frontmatter.projectType) || 'General Software',
			team: asTeam(frontmatter.team),
			imageUrl: sanitizeSafeUrl(frontmatter.image),
			liveUrl: sanitizeSafeUrl(frontmatter.liveUrl),
			githubUrl: githubLinks[0]?.url ?? null,
			githubLinks,
			techStack: asStringList(frontmatter.techStack),
			description,
			descriptionId: asTrimmedString(frontmatter.description_id) || description,
			institution,
			institutionId,
			contentHtml: renderMarkdownToHtml(file.body),
			featured: frontmatter.featured === true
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
		liveUrl: project.liveUrl,
		githubUrl: project.githubUrl,
		githubLinks: project.githubLinks,
		techStack: project.techStack,
		description: project.description,
		descriptionId: project.descriptionId,
		featured: project.featured,
		institution: project.institution,
		institutionId: project.institutionId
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

const projectsBySlug = new Map<string, InternalProject>(
	allProjects.map((project) => [project.slug, project])
);

export function getPublishedProjectBySlug(slug: string): ProjectDetail | null {
	const normalized = normalizeSlug(slug);
	return projectsBySlug.get(normalized) ?? null;
}

export function getPublishedProjectEntries() {
	return allProjects.map((project) => ({ slug: project.slug }));
}
