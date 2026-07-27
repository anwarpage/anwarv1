export const projectsPageCopy = {
	title: 'All Projects',
	subtitle: 'A collection of projects I’ve built, explored, and contributed to.',
	seoTitle: 'Projects - M. Kaspul Anwar',
	seoDescription:
		'Selected projects by M. Kaspul Anwar across AI, data, and modern web development.',
	detailButtonLabel: 'View Details',
	projectButtonLabel: 'View Project',
	githubButtonLabel: 'GitHub',
	searchPlaceholder: 'Search project title, category, tags, or type',
	categoryFilterAriaLabel: 'Filter by category',
	categoryFilterAllLabel: 'All Categories',
	typeFilterAriaLabel: 'Filter by type',
	typeFilterAllLabel: 'All Types',
	noResultsMessage: 'No projects match your filters. Try another keyword or reset category/type.',
	emptyState: {
		title: 'No projects published yet.',
		description:
			'This section is still empty while I prepare selected projects for public release.',
		mutedDescription: 'Shipping soon, after the "just one more polish" phase is finally over.',
		links: [
			{ href: '/blog', label: 'Read Blog' },
			{ href: '/resume', label: 'Open Resume' }
		]
	}
} as const;
