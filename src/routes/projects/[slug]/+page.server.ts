import {
	getPublishedProjectBySlug,
	getPublishedProjectEntries
} from '$lib/server/projects-content';
import { error } from '@sveltejs/kit';
import type { EntryGenerator, PageServerLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = async () => {
	return getPublishedProjectEntries();
};

export const load: PageServerLoad = async ({ params }) => {
	const project = getPublishedProjectBySlug(params.slug);

	if (!project) {
		throw error(404, 'Project not found');
	}

	return { project };
};
