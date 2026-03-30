export const publicationsPageCopy = {
	title: 'All Publications',
	seoTitle: 'Publications - M. Kaspul Anwar',
	seoDescription: 'Published research papers and literature reviews by M. Kaspul Anwar.',
	searchPlaceholder: 'Search title, journal, or year',
	yearFilterAriaLabel: 'Filter by year',
	yearFilterAllLabel: 'All years',
	noResultsMessage:
		'No publications match your search. Try a different keyword or reset the year filter.',
	emptyState: {
		title: 'Publications are coming soon.',
		description: 'I am currently turning ongoing work into publish-ready manuscripts.',
		mutedDescription:
			'Translation: too many edits, too many references, and one classic final-final-v3.docx.',
		links: [
			{ href: '/projects', label: 'View Projects' },
			{ href: '/blog', label: 'Read Blog' }
		]
	}
} as const;
