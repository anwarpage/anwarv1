import { certifications, experiences } from '$lib/content/resume';
import { getPublishedBlogPosts } from '$lib/server/blog-content';
import { getPublishedProjects } from '$lib/server/projects-content';
import { getPublishedPublications } from '$lib/server/publications-content';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async () => {
	const blogCount = getPublishedBlogPosts().length;
	const publicationsCount = getPublishedPublications().length;

	return {
		stats: {
			projectsCount: getPublishedProjects().length,
			certificatesCount: certifications.length,
			blogPublicationsCount: blogCount + publicationsCount,
			experienceCount: experiences.length
		}
	};
};
