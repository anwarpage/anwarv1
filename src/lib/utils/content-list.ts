export type SortBy = 'newest' | 'oldest' | 'title';

type ContentListItem = {
	title: string;
	date?: string;
	tags?: readonly string[];
	meta?: string;
};

const DEFAULT_TAG_SPLIT_PATTERN = /[|+,]/;

export function getItemTags(
	item: Pick<ContentListItem, 'tags' | 'meta'>,
	splitPattern: RegExp = DEFAULT_TAG_SPLIT_PATTERN
) {
	if (item.tags?.length) return item.tags;
	if (!item.meta) return [];

	return item.meta
		.split(splitPattern)
		.map((tag) => tag.trim())
		.filter(Boolean);
}

export function getDateSortValue(date?: string) {
	if (!date) return 0;

	const parsed = Date.parse(date);
	if (!Number.isNaN(parsed)) return parsed;

	const yearOnly = Number(date);
	if (!Number.isNaN(yearOnly) && yearOnly > 0) {
		return new Date(yearOnly, 0, 1).getTime();
	}

	return 0;
}

export function sortContentItems<T extends Pick<ContentListItem, 'title' | 'date'>>(
	items: T[],
	sortBy: SortBy
) {
	return [...items].sort((a, b) => {
		if (sortBy === 'title') {
			return a.title.localeCompare(b.title);
		}

		const aDate = getDateSortValue(a.date);
		const bDate = getDateSortValue(b.date);

		if (sortBy === 'oldest') return aDate - bDate;
		return bDate - aDate;
	});
}
