import { getPublishedBlogPosts } from '$lib/server/blog-content';
import { getPublishedProjects } from '$lib/server/projects-content';
import { getPublishedPublications } from '$lib/server/publications-content';
import type { PageServerLoad } from './$types';

export const prerender = true;
const MANUAL_CERTIFICATES_COUNT = 20;
const AI_ACTIVE_SINCE_YEAR = 2025;
const AI_ACTIVE_SINCE_MONTH_INDEX = 0; // January (0-based)

export const load: PageServerLoad = async () => {
	const blogCount = getPublishedBlogPosts().length;
	const publicationsCount = getPublishedPublications().length;
	const now = new Date();
	const elapsedMonths =
		(now.getFullYear() - AI_ACTIVE_SINCE_YEAR) * 12 +
		(now.getMonth() - AI_ACTIVE_SINCE_MONTH_INDEX) +
		1;
	const yearsActiveCount = Math.max(0.1, Number((elapsedMonths / 12).toFixed(1)));

	return {
		stats: {
			projectsCount: getPublishedProjects().length,
			certificatesCount: MANUAL_CERTIFICATES_COUNT,
			blogPublicationsCount: blogCount + publicationsCount,
			yearsActiveCount
		}
	};
};
