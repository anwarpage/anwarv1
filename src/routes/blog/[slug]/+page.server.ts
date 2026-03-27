import { getPublishedBlogPostBySlug } from '$lib/server/blog-content';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const post = getPublishedBlogPostBySlug(params.slug);

	if (!post) {
		throw error(404, 'Article not found');
	}

	return { post };
};
