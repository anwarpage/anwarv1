import type { SortBy } from '$lib/utils/content-list';

export type SortOption = {
	value: SortBy;
	label: string;
};

export const defaultSortOptions: readonly SortOption[] = [
	{ value: 'newest', label: 'Newest first' },
	{ value: 'oldest', label: 'Oldest first' },
	{ value: 'title', label: 'Title A-Z' }
];
