import { getPublishedBlogPosts } from '$lib/server/blog-content';
import { getPublishedProjects } from '$lib/server/projects-content';
import { getPublishedPublications } from '$lib/server/publications-content';
import { getGitHubStatistics } from '$lib/server/github-stats';
import type { PageServerLoad } from './$types';

export const prerender = false;
const GITHUB_USERNAME = 'mkaspulanwar';
const MANUAL_CERTIFICATES_COUNT = 20;

export const load: PageServerLoad = async ({ fetch }) => {
	const publishedProjects = getPublishedProjects();
	const publishedPosts = getPublishedBlogPosts();
	const blogCount = publishedPosts.length;
	const publicationsCount = getPublishedPublications().length;
	let githubStats = null;

	try {
		githubStats = await getGitHubStatistics(fetch, GITHUB_USERNAME);
	} catch (error) {
		console.error('Failed to load homepage GitHub statistics:', error);
	}

	return {
		latestProjects: publishedProjects.slice(0, 3),
		latestPosts: publishedPosts.slice(0, 3),
		githubStats,
		stats: {
			projectsCount: publishedProjects.length,
			certificatesCount: MANUAL_CERTIFICATES_COUNT,
			blogPublicationsCount: blogCount + publicationsCount
		}
	};
};
