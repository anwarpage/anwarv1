import { getPublishedBlogPosts } from '$lib/server/blog-content';
import { getPublishedProjects } from '$lib/server/projects-content';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => {
	const publishedProjects = getPublishedProjects();
	const publishedPosts = getPublishedBlogPosts();

	return {
		latestProjects: publishedProjects.slice(0, 3),
		latestPosts: publishedPosts.slice(0, 3)
	};
};
