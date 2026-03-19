export type BlogPostRow = {
	id: string;
	author_id: string;
	title: string;
	slug: string;
	excerpt: string | null;
	cover_image_url: string | null;
	content_md: string;
	tags: string[];
	is_published: boolean;
	published_at: string | null;
	created_at: string;
	updated_at: string;
};

export type BlogPostListItem = {
	title: string;
	slug: string;
	description: string;
	tags: string[];
	dateIso: string;
	dateLabel: string;
};

export type BlogPostDetail = {
	title: string;
	slug: string;
	description: string;
	coverImageUrl: string | null;
	tags: string[];
	dateIso: string;
	dateLabel: string;
	contentHtml: string;
};
