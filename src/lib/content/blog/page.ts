export const blogPageCopy = {
	title: 'All Posts',
	seoTitle: 'Blog - M. Kaspul Anwar',
	seoDescription: 'Writing by M. Kaspul Anwar on AI, cloud, and modern web engineering.',
	searchPlaceholder: 'Search articles, tags, or dates',
	sortAriaLabel: 'Sort articles',
	noResultsMessage: 'No posts match your search. Try another keyword or clear the sorting and search query.',
	emptyState: {
		title: 'No posts yet.',
		description: 'I have not published any blog entries yet, but drafts are already in progress.',
		mutedDescription: 'Still brewing ideas, editing headlines, and pretending each draft is the final one.',
		links: [
			{ href: '/projects', label: 'View Projects' },
			{ href: '/resume', label: 'Open Resume' }
		]
	}
} as const;
