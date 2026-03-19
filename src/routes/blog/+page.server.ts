import { getPublishedBlogPosts } from '$lib/server/blog-content';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async () => {
	return {
		posts: getPublishedBlogPosts()
	};
};
