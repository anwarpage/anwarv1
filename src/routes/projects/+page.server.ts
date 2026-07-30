import { getPublishedProjects, resolveFeaturedProject } from '$lib/server/projects-content';
import type { PageServerLoad } from './$types';

export const prerender = true;

export const load: PageServerLoad = async () => {
	const projects = getPublishedProjects();

	return {
		projects,
		featuredProject: resolveFeaturedProject(projects)
	};
};
