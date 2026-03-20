import { getRecentPublishedPublications } from '$lib/server/publications-content';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async () => {
	return {
		latestPublications: getRecentPublishedPublications(2)
	};
};
