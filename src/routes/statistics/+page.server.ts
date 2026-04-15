import { getGitHubStatistics } from '$lib/server/github-stats';
import type { PageServerLoad } from './$types';

const GITHUB_USERNAME = 'mkaspulanwar';

export const prerender = false;

export const load: PageServerLoad = async ({ fetch }) => {
	try {
		const stats = await getGitHubStatistics(fetch, GITHUB_USERNAME);
		return {
			stats,
			loadError: ''
		};
	} catch (error) {
		console.error('Failed to load GitHub statistics:', error);

		return {
			stats: null,
			loadError: 'GitHub statistics are temporarily unavailable. Please try again in a moment.'
		};
	}
};
