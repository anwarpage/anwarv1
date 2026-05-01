import { getPublishedBlogPosts } from '$lib/server/blog-content';
import { getPublishedProjects } from '$lib/server/projects-content';
import { getPublishedPublications } from '$lib/server/publications-content';
import type { PageServerLoad } from './$types';

export const prerender = false;
const MANUAL_CERTIFICATES_COUNT = 20;
const AI_ACTIVE_SINCE_YEAR = 2025;
const AI_ACTIVE_SINCE_MONTH_INDEX = 0; // January (0-based)
const AI_ACTIVE_SINCE_DAY = 1;
const ACTIVE_METRIC_TIME_ZONE = 'Asia/Makassar';
const DAY_IN_MS = 24 * 60 * 60 * 1000;

type DateParts = {
	year: number;
	month: number;
	day: number;
};

const dayNumberFromParts = ({ year, month, day }: DateParts) =>
	Math.floor(Date.UTC(year, month - 1, day) / DAY_IN_MS);

function getDatePartsInTimeZone(date: Date, timeZone: string): DateParts {
	const formatter = new Intl.DateTimeFormat('en-US', {
		timeZone,
		year: 'numeric',
		month: '2-digit',
		day: '2-digit'
	});
	const parts = formatter.formatToParts(date);

	const year = Number(parts.find((part) => part.type === 'year')?.value);
	const month = Number(parts.find((part) => part.type === 'month')?.value);
	const day = Number(parts.find((part) => part.type === 'day')?.value);

	return { year, month, day };
}

export const load: PageServerLoad = async () => {
	const blogCount = getPublishedBlogPosts().length;
	const publicationsCount = getPublishedPublications().length;
	const todayInMetricZone = getDatePartsInTimeZone(new Date(), ACTIVE_METRIC_TIME_ZONE);
	const startDayNumber = dayNumberFromParts({
		year: AI_ACTIVE_SINCE_YEAR,
		month: AI_ACTIVE_SINCE_MONTH_INDEX + 1,
		day: AI_ACTIVE_SINCE_DAY
	});
	const todayDayNumber = dayNumberFromParts(todayInMetricZone);
	const daysActiveCount = Math.max(1, todayDayNumber - startDayNumber + 1);

	return {
		stats: {
			projectsCount: getPublishedProjects().length,
			certificatesCount: MANUAL_CERTIFICATES_COUNT,
			blogPublicationsCount: blogCount + publicationsCount,
			daysActiveCount
		}
	};
};
