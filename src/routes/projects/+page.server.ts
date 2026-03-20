import { getPublishedProjects } from '$lib/server/projects-content';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async () => {
	return {
		projects: getPublishedProjects()
	};
};
