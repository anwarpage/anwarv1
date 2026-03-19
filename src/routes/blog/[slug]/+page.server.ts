import { getPublishedBlogPostBySlug, getPublishedBlogPostEntries } from '$lib/server/blog-content';
import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = async () => {
	return getPublishedBlogPostEntries();
};

export const load: PageServerLoad = async ({ params }) => {
	const post = getPublishedBlogPostBySlug(params.slug);

	if (!post) {
		throw error(404, 'Article not found');
	}

	return { post };
};
