import {
	getPublishedProjectBySlug
} from '$lib/server/projects-content';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const project = getPublishedProjectBySlug(params.slug);

	if (!project) {
		throw error(404, 'Project not found');
	}

	return { project };
};
