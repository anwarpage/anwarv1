export const projectsPageCopy = {
	title: 'All Projects',
	seoTitle: 'Projects - M. Kaspul Anwar',
	seoDescription: 'Selected projects by M. Kaspul Anwar across AI, data, and modern web development.',
	githubButtonLabel: 'GitHub',
	searchPlaceholder: 'Search projects, tags, or dates',
	tagFilterAriaLabel: 'Filter by tag',
	tagFilterAllLabel: 'All tags',
	sortAriaLabel: 'Sort projects',
	noResultsMessage: 'No projects match your search. Try another keyword or reset the tag filter.',
	emptyState: {
		title: 'No projects published yet.',
		description: 'This section is still empty while I prepare selected projects for public release.',
		mutedDescription: 'Shipping soon, after the "just one more polish" phase is finally over.',
		links: [
			{ href: '/blog', label: 'Read Blog' },
			{ href: '/resume', label: 'Open Resume' }
		]
	}
} as const;
