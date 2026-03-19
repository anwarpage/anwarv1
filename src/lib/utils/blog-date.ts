const BLOG_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
	weekday: 'long',
	month: 'long',
	day: 'numeric',
	year: 'numeric'
});

export function getPostDateIso(publishedAt: string | null, createdAt: string) {
	return publishedAt ?? createdAt;
}

export function formatBlogDate(dateIso: string) {
	const date = new Date(dateIso);
	if (Number.isNaN(date.getTime())) return dateIso;
	return BLOG_DATE_FORMATTER.format(date);
}

