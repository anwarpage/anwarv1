const projectModules = import.meta.glob('/src/lib/content/projects/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

type ProjectFrontmatter = {
	title?: string;
	slug?: string;
	date?: string;
	tags?: string[];
	category?: string;
	projectType?: string;
	team?: string[];
	image?: string;
	projectUrl?: string;
	githubUrl?: string;
	overview?: string;
	goal?: string;
	solution?: string;
	techStack?: string[];
	impact?: string;
	published?: boolean;
};

export type ProjectListItem = {
	slug: string;
	title: string;
	date: string;
	dateLabel: string;
	tags: string[];
	category: string;
	projectType: string;
	team: string[];
	imageUrl: string | null;
	projectUrl: string | null;
	githubUrl: string | null;
	overview: string;
	goal: string;
	solution: string;
	techStack: string[];
	impact: string | null;
};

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
		.split(',')
		.map((item) => item.trim())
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
			frontmatter: {} as ProjectFrontmatter
		};
	}

	const frontmatterBlock = frontmatterMatch[1];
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

		if (key === 'tech_stack' || key === 'techStack') {
			frontmatter.techStack = parseList(value);
			continue;
		}

		if (key === 'team' || key === 'team_members' || key === 'teamMembers') {
			frontmatter.team = parseList(value);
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

		if (key === 'category' || key === 'project_category' || key === 'projectCategory') {
			frontmatter.category = value;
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

		if (key === 'overview') {
			frontmatter.overview = value;
			continue;
		}

		if (key === 'goal') {
			frontmatter.goal = value;
			continue;
		}

		if (key === 'solution') {
			frontmatter.solution = value;
			continue;
		}

		if (key === 'impact') {
			frontmatter.impact = value;
		}
	}

	return { frontmatter };
}

const allPublishedProjects: ProjectListItem[] = Object.entries(projectModules)
	.map(([filePath, rawMarkdown]) => {
		const fallbackFileStem = fileStemFromFilename(filePath);
		const fallbackSlug = normalizeSlug(fallbackFileStem) || 'untitled-project';
		const { frontmatter } = parseFrontmatter(rawMarkdown);
		const published = frontmatter.published ?? true;

		const slug = normalizeSlug(frontmatter.slug?.trim() || fallbackFileStem) || fallbackSlug;
		const title = frontmatter.title?.trim() || titleFromFileStem(fallbackFileStem);
		const date = frontmatter.date?.trim() || new Date().toISOString().slice(0, 10);
		const overview =
			frontmatter.overview?.trim() ||
			'This project focuses on practical implementation, usability, and measurable outcomes.';

		return {
			published,
			project: {
				slug,
				title,
				date,
				dateLabel: formatDateLabel(date),
				tags: frontmatter.tags ?? [],
				category: frontmatter.category?.trim() || 'Personal Projects',
				projectType: frontmatter.projectType?.trim() || 'General Software',
				team: frontmatter.team ?? [],
				imageUrl: frontmatter.image?.trim() || null,
				projectUrl: frontmatter.projectUrl?.trim() || null,
				githubUrl: frontmatter.githubUrl?.trim() || null,
				overview,
				goal:
					frontmatter.goal?.trim() ||
					'Build a reliable solution for real user and product needs with clear success criteria.',
				solution:
					frontmatter.solution?.trim() ||
					'Iterative delivery from architecture to implementation with a maintainable system design.',
				techStack: frontmatter.techStack ?? [],
				impact: frontmatter.impact?.trim() || null
			}
		};
	})
	.filter((entry) => entry.published)
	.map((entry) => entry.project)
	.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export function getPublishedProjects() {
	return allPublishedProjects;
}

export function getPublishedProjectBySlug(slug: string) {
	const normalized = normalizeSlug(slug);
	return allPublishedProjects.find((project) => project.slug === normalized) ?? null;
}

export function getPublishedProjectEntries() {
	return allPublishedProjects.map((project) => ({ slug: project.slug }));
}
