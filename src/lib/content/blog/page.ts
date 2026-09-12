export const blogPageCopy = {
	title: 'Writing & Insights',
	description:
		'Thoughts on machine learning, data engineering, and building AI products — from theory to production.',
	seoTitle: 'Blog - M. Kaspul Anwar',
	seoDescription: 'Writing by M. Kaspul Anwar on AI, cloud, and modern web engineering.',
	searchPlaceholder: 'Search articles…',
	blogTabLabel: 'Blog',
	publicationTabLabel: 'Publications',
	featuredLabel: 'Featured Post',
	tagFilterAriaLabel: 'Filter by tag',
	tagFilterAllLabel: 'All tags',
	sortAriaLabel: 'Sort articles',
	noResultsMessage: 'No posts match your search. Try another keyword.',
	noBlogPostsMessage: 'No blog posts yet. Check back soon for new articles.',
	noPublicationsMessage:
		'No publications yet. Check back soon for research papers and technical publications.',
	emptyState: {
		title: 'No posts yet.',
		description: 'I have not published any blog entries yet, but drafts are already in progress.',
		mutedDescription:
			'Still brewing ideas, editing headlines, and pretending each draft is the final one.',
		links: [
			{ href: '/projects', label: 'View Projects' },
			{ href: '/about', label: 'Learn About Me' }
		]
	}
} as const;
