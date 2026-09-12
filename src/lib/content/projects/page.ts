export const projectsPageCopy = {
	title: 'Selected Work',
	description:
		'A curated collection of projects exploring machine learning, AI, and data-driven solutions — from concepts to deployed products.',
	seoTitle: 'Projects - M. Kaspul Anwar',
	seoDescription:
		'Selected projects by M. Kaspul Anwar across Machine Learning, AI, data, and modern Software Engineering.',
	detailButtonLabel: 'View Details',
	projectButtonLabel: 'View Project',
	githubButtonLabel: 'GitHub',
	searchPlaceholder: 'Search project title, category, tags, or type',
	categoryFilterAriaLabel: 'Filter by category',
	categoryFilterAllLabel: 'All Categories',
	typeFilterAriaLabel: 'Filter by type',
	typeFilterAllLabel: 'All Types',
	featuredLabel: 'Featured Project',
	noResultsMessage: 'No projects match your filters. Try another keyword or reset category/type.',
	emptyState: {
		title: 'No projects published yet.',
		description:
			'This section is still empty while I prepare selected projects for public release.',
		mutedDescription: 'Shipping soon, after the "just one more polish" phase is finally over.',
		links: [
			{ href: '/blog', label: 'Read Blog' },
			{ href: '/about', label: 'Learn About Me' }
		]
	}
} as const;
