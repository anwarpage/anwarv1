import { env } from '$env/dynamic/private';
import type { PageServerLoad } from './$types';

const GITHUB_USERNAME = 'mkaspulanwar';
const GITHUB_API_BASE = 'https://api.github.com';
const GITHUB_API_VERSION = '2022-11-28';

type GitHubUser = {
	login: string;
	name: string | null;
	avatar_url: string;
	html_url: string;
	followers: number;
	following: number;
	public_repos: number;
	created_at: string;
};

type GitHubRepoStar = {
	stargazers_count: number;
};

type ContributionDay = {
	date: string | null;
	count: number;
	level: number;
	isPlaceholder: boolean;
};

type ContributionWeek = {
	days: ContributionDay[];
};

type MonthLabel = {
	weekIndex: number;
	label: string;
};

type ContributionCalendar = {
	weeks: ContributionWeek[];
	monthLabels: MonthLabel[];
	description: string | null;
	yearOptions: ContributionYearOption[];
	selectedYear: number | null;
};

type ContributionSummary = {
	totalContributions: number | null;
	bestDay: { date: string; count: number } | null;
	thisWeek: number | null;
	dailyAverage: number | null;
};

type ContributionYearOption = {
	year: number;
	selected: boolean;
};

type GitHubProfileStatsFallback = {
	followers: number | null;
	following: number | null;
	publicRepos: number | null;
};

const createGitHubHeaders = (accept = 'application/vnd.github+json') => {
	const headers: Record<string, string> = {
		Accept: accept,
		'User-Agent': 'anwar-dev-github-experiment',
		'X-GitHub-Api-Version': GITHUB_API_VERSION
	};

	if (env.GITHUB_TOKEN) {
		headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
	}

	return headers;
};

const parseDateUtc = (value: string) => new Date(`${value}T00:00:00.000Z`);

const createEmptyContributionSummary = (): ContributionSummary => ({
	totalContributions: 0,
	bestDay: null,
	thisWeek: 0,
	dailyAverage: 0
});

const createEmptyContributionCalendar = (): ContributionCalendar => ({
	weeks: [],
	monthLabels: [],
	description: null,
	yearOptions: [],
	selectedYear: null
});

const clampYear = (year: number, min: number, max: number) => Math.min(max, Math.max(min, year));

async function fetchGitHubJson<T>(fetchFn: typeof fetch, url: string, accept?: string): Promise<T> {
	const response = await fetchFn(url, {
		headers: createGitHubHeaders(accept)
	});

	if (!response.ok) {
		throw new Error(`GitHub request failed: ${response.status}`);
	}

	return (await response.json()) as T;
}

async function fetchUser(fetchFn: typeof fetch) {
	return fetchGitHubJson<GitHubUser>(fetchFn, `${GITHUB_API_BASE}/users/${GITHUB_USERNAME}`);
}

async function fetchTotalStarsFromApi(fetchFn: typeof fetch) {
	let totalStars = 0;
	const maxPages = 5;

	for (let page = 1; page <= maxPages; page += 1) {
		const pageItems = await fetchGitHubJson<GitHubRepoStar[]>(
			fetchFn,
			`${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos?type=owner&sort=updated&per_page=100&page=${page}`
		);
		totalStars += pageItems.reduce((sum, repo) => sum + repo.stargazers_count, 0);
		if (pageItems.length < 100) break;
	}

	return totalStars;
}

async function fetchContributionMarkup(fetchFn: typeof fetch, from?: string, to?: string) {
	const calendarUrl = new URL(`https://github.com/${GITHUB_USERNAME}`);
	calendarUrl.searchParams.set('action', 'show');
	calendarUrl.searchParams.set('controller', 'profiles');
	calendarUrl.searchParams.set('tab', 'contributions');
	calendarUrl.searchParams.set('user_id', GITHUB_USERNAME);

	if (from) {
		calendarUrl.searchParams.set('from', from);
	}

	if (to) {
		calendarUrl.searchParams.set('to', to);
	}

	const response = await fetchFn(calendarUrl, {
		headers: {
			'User-Agent': 'anwar-dev-github-experiment',
			'X-Requested-With': 'XMLHttpRequest'
		}
	});

	if (!response.ok) {
		throw new Error(`Contribution calendar request failed: ${response.status}`);
	}

	return response.text();
}

async function fetchProfileMarkup(fetchFn: typeof fetch) {
	const profileUrl = `https://github.com/${GITHUB_USERNAME}`;
	const response = await fetchFn(profileUrl, {
		headers: {
			'User-Agent': 'anwar-dev-github-experiment'
		}
	});

	if (!response.ok) {
		throw new Error(`Profile markup request failed: ${response.status}`);
	}

	return response.text();
}

function parseStarsFromRepositoriesMarkup(markup: string) {
	const starLinkRegex = /<a[^>]*href="\/[^"\/]+\/[^"\/]+\/stargazers"[^>]*>([\s\S]*?)<\/a>/gi;
	let totalStars = 0;
	let match: RegExpExecArray | null = starLinkRegex.exec(markup);

	while (match) {
		const text = normalizeText(match[1]);
		const valueMatch = text.match(/([\d,]+)$/);
		if (valueMatch) {
			const value = Number(valueMatch[1].replace(/,/g, ''));
			if (Number.isFinite(value)) {
				totalStars += value;
			}
		}
		match = starLinkRegex.exec(markup);
	}

	return totalStars;
}

function parseRepositoryPages(markup: string) {
	const pageRegex = /[?&]page=(\d+)&amp;tab=repositories/gi;
	let maxPage = 1;
	let match: RegExpExecArray | null = pageRegex.exec(markup);

	while (match) {
		const page = Number(match[1]);
		if (Number.isFinite(page)) {
			maxPage = Math.max(maxPage, page);
		}
		match = pageRegex.exec(markup);
	}

	return maxPage;
}

async function fetchTotalStarsFromProfile(fetchFn: typeof fetch) {
	const maxPages = 4;
	let totalStars = 0;

	const firstPage = await fetchFn(`https://github.com/${GITHUB_USERNAME}?tab=repositories`, {
		headers: { 'User-Agent': 'anwar-dev-github-experiment' }
	});

	if (!firstPage.ok) {
		throw new Error(`Repositories markup request failed: ${firstPage.status}`);
	}

	const firstMarkup = await firstPage.text();
	totalStars += parseStarsFromRepositoriesMarkup(firstMarkup);
	const pages = Math.min(parseRepositoryPages(firstMarkup), maxPages);

	for (let page = 2; page <= pages; page += 1) {
		const response = await fetchFn(
			`https://github.com/${GITHUB_USERNAME}?page=${page}&tab=repositories`,
			{
				headers: { 'User-Agent': 'anwar-dev-github-experiment' }
			}
		);
		if (!response.ok) break;
		const markup = await response.text();
		totalStars += parseStarsFromRepositoriesMarkup(markup);
	}

	return totalStars;
}

function escapeRegExp(value: string) {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractAttribute(tag: string, attribute: string) {
	const key = escapeRegExp(attribute);
	const doubleQuoted = new RegExp(`${key}="([^"]*)"`, 'i').exec(tag);
	if (doubleQuoted) return doubleQuoted[1];

	const singleQuoted = new RegExp(`${key}='([^']*)'`, 'i').exec(tag);
	if (singleQuoted) return singleQuoted[1];

	return null;
}

function normalizeText(value: string | null | undefined) {
	if (!value) return '';
	return value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function parseTooltipCount(rawTooltipText: string) {
	const text = normalizeText(rawTooltipText);
	if (/^No contributions?\s+on/i.test(text)) {
		return 0;
	}

	const match = /^(\d+)\s+contributions?\s+on/i.exec(text);
	if (!match) return 0;

	const count = Number(match[1]);
	return Number.isFinite(count) ? count : 0;
}

function parseContributionTooltips(markup: string) {
	const tooltipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
	const countById = new Map<string, number>();
	let match: RegExpExecArray | null = tooltipRegex.exec(markup);

	while (match) {
		const dayId = match[1];
		const count = parseTooltipCount(match[2]);
		countById.set(dayId, count);
		match = tooltipRegex.exec(markup);
	}

	return countById;
}

function parseContributionDays(markup: string) {
	const tooltipCountById = parseContributionTooltips(markup);
	const dayTagRegex = /<td[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/gi;
	const map = new Map<string, { count: number; level: number }>();
	let match: RegExpExecArray | null = dayTagRegex.exec(markup);

	while (match) {
		const tag = match[0];
		const date = extractAttribute(tag, 'data-date');
		const dayId = extractAttribute(tag, 'id');
		const levelRaw = extractAttribute(tag, 'data-level');

		if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
			match = dayTagRegex.exec(markup);
			continue;
		}

		const parsedLevel = Number(levelRaw ?? '0');
		const level = Number.isFinite(parsedLevel) ? Math.max(0, Math.min(4, parsedLevel)) : 0;
		const count = dayId ? (tooltipCountById.get(dayId) ?? 0) : 0;
		const existing = map.get(date);
		if (!existing || count > existing.count) {
			map.set(date, { count, level });
		}

		match = dayTagRegex.exec(markup);
	}

	return Array.from(map.entries())
		.sort((a, b) => a[0].localeCompare(b[0]))
		.map(([date, value]) => ({ date, count: value.count, level: value.level }));
}

function parseContributionDescription(markup: string) {
	const headingMatch = /<h2[^>]*id="js-contribution-activity-description"[^>]*>([\s\S]*?)<\/h2>/i.exec(
		markup
	);
	return normalizeText(headingMatch?.[1]);
}

function parseContributionTotalFromDescription(description: string | null) {
	if (!description) return null;
	const match = description.match(/([\d,]+)\s+contributions?/i);
	if (!match) return null;
	const value = Number(match[1].replace(/,/g, ''));
	return Number.isFinite(value) ? value : null;
}

function parseContributionYears(markup: string) {
	const linkRegex = /<a[^>]*id="year-link-(\d{4})"[^>]*>/gi;
	const options: ContributionYearOption[] = [];
	let match: RegExpExecArray | null = linkRegex.exec(markup);

	while (match) {
		const year = Number(match[1]);
		const tag = match[0];
		const className = extractAttribute(tag, 'class') ?? '';
		if (Number.isFinite(year)) {
			options.push({
				year,
				selected: /\bselected\b/i.test(className)
			});
		}
		match = linkRegex.exec(markup);
	}

	return options.sort((a, b) => b.year - a.year);
}

function parseProfileCounterValue(markup: string, pattern: RegExp) {
	const match = pattern.exec(markup);
	if (!match?.[1]) return null;
	const value = Number(match[1].replace(/,/g, ''));
	return Number.isFinite(value) ? value : null;
}

function parseProfileStatsFromMarkup(markup: string): GitHubProfileStatsFallback {
	const followers = parseProfileCounterValue(
		markup,
		/<a[^>]*href="https:\/\/github\.com\/[^"?]+\?tab=followers"[^>]*>[\s\S]*?<span[^>]*class="[^"]*text-bold[^"]*"[^>]*>\s*([\d,]+)\s*<\/span>/i
	);

	const following = parseProfileCounterValue(
		markup,
		/<a[^>]*href="https:\/\/github\.com\/[^"?]+\?tab=following"[^>]*>[\s\S]*?<span[^>]*class="[^"]*text-bold[^"]*"[^>]*>\s*([\d,]+)\s*<\/span>/i
	);

	const publicRepos = parseProfileCounterValue(
		markup,
		/<a[^>]*data-tab-item="repositories"[^>]*>[\s\S]*?<span[^>]*class="[^"]*Counter[^"]*"[^>]*>\s*([\d,]+)\s*<\/span>/i
	);

	return {
		followers,
		following,
		publicRepos
	};
}

function buildContributionCalendar(
	markup: string,
	days: Array<{ date: string; count: number; level: number }>
) {
	const description = parseContributionDescription(markup) || null;
	const yearOptions = parseContributionYears(markup);
	const selectedYear = yearOptions.find((option) => option.selected)?.year ?? yearOptions[0]?.year ?? null;

	if (days.length === 0) {
		return {
			calendar: {
				...createEmptyContributionCalendar(),
				description,
				yearOptions,
				selectedYear
			},
			summary: createEmptyContributionSummary()
		};
	}

	const weeks: ContributionWeek[] = [];
	for (let index = 0; index < days.length; index += 7) {
		const weekChunk: ContributionDay[] = days.slice(index, index + 7).map((day) => ({
			date: day.date,
			count: day.count,
			level: day.level,
			isPlaceholder: false
		}));

		while (weekChunk.length < 7) {
			weekChunk.push({
				date: null,
				count: 0,
				level: 0,
				isPlaceholder: true
			});
		}

		weeks.push({ days: weekChunk });
	}

	const monthLabels: MonthLabel[] = [];
	const seenMonths = new Set<string>();
	for (let weekIndex = 0; weekIndex < weeks.length; weekIndex += 1) {
		const firstDay = weeks[weekIndex].days.find((day) => !day.isPlaceholder && day.date);
		if (!firstDay?.date) continue;
		const monthKey = firstDay.date.slice(0, 7);
		if (seenMonths.has(monthKey)) continue;
		const label = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' }).format(
			parseDateUtc(firstDay.date)
		);
		monthLabels.push({ weekIndex, label });
		seenMonths.add(monthKey);
	}

	const totalFromDescription = parseContributionTotalFromDescription(description);
	const totalFromDays = days.reduce((sum, day) => sum + day.count, 0);
	let totalContributions = totalFromDescription ?? totalFromDays;
	let bestDay: { date: string; count: number } | null = null;
	for (const day of days) {
		if (!bestDay || day.count > bestDay.count) {
			bestDay = { date: day.date, count: day.count };
		}
	}

	if (!Number.isFinite(totalContributions)) {
		totalContributions = 0;
	}

	const thisWeek = days.slice(-7).reduce((sum, day) => sum + day.count, 0);

	const dailyAverage = days.length > 0 ? Number((totalContributions / days.length).toFixed(1)) : null;

	return {
		calendar: {
			weeks,
			monthLabels,
			description,
			yearOptions,
			selectedYear
		} as ContributionCalendar,
		summary: {
			totalContributions,
			bestDay,
			thisWeek,
			dailyAverage
		} as ContributionSummary
	};
}

async function fetchYearContributionTotal(fetchFn: typeof fetch, year: number) {
	const markup = await fetchContributionMarkup(fetchFn, `${year}-12-01`, `${year}-12-31`);
	const description = parseContributionDescription(markup);
	return parseContributionTotalFromDescription(description);
}

export const load: PageServerLoad = async ({ fetch, setHeaders, url }) => {
	setHeaders({
		'cache-control': 'public, max-age=0, s-maxage=1800, stale-while-revalidate=86400'
	});

	const warnings: string[] = [];
	const now = new Date();
	const currentYear = now.getUTCFullYear();
	const requestedYear = Number(url.searchParams.get('year') ?? currentYear);

	let user: GitHubUser | null = null;
	let profileStatsFallback: GitHubProfileStatsFallback = {
		followers: null,
		following: null,
		publicRepos: null
	};
	let totalStars = 0;
	let contributionCalendar = createEmptyContributionCalendar();
	let contributionSummary = createEmptyContributionSummary();
	let totalContributionsAllTime: number | null = null;

	let earliestYear = currentYear - 5;
	let userApiFailed = false;

	try {
		user = await fetchUser(fetch);
		const createdYear = new Date(user.created_at).getUTCFullYear();
		if (Number.isFinite(createdYear)) {
			earliestYear = Math.min(createdYear, currentYear);
		}
	} catch {
		userApiFailed = true;
	}

	try {
		const profileMarkup = await fetchProfileMarkup(fetch);
		profileStatsFallback = parseProfileStatsFromMarkup(profileMarkup);
	} catch {}

	if (!user && (profileStatsFallback.followers !== null || profileStatsFallback.publicRepos !== null)) {
		user = {
			login: GITHUB_USERNAME,
			name: null,
			avatar_url: `https://github.com/${GITHUB_USERNAME}.png`,
			html_url: `https://github.com/${GITHUB_USERNAME}`,
			followers: profileStatsFallback.followers ?? 0,
			following: profileStatsFallback.following ?? 0,
			public_repos: profileStatsFallback.publicRepos ?? 0,
			created_at: new Date(Date.UTC(currentYear, 0, 1)).toISOString()
		};
	}

	if (!user && userApiFailed) {
		warnings.push('Profile stats (followers/following/repositories) gagal dimuat sementara.');
	}

	try {
		totalStars = await fetchTotalStarsFromApi(fetch);
	} catch {
		try {
			totalStars = await fetchTotalStarsFromProfile(fetch);
		} catch {
			warnings.push('Stars metric belum bisa dimuat sementara.');
		}
	}

	try {
		const defaultMarkup = await fetchContributionMarkup(fetch);
		const defaultDays = parseContributionDays(defaultMarkup);
		const defaultContributionResult = buildContributionCalendar(defaultMarkup, defaultDays);
		const defaultYearOptions = defaultContributionResult.calendar.yearOptions;
		const defaultSelectedYear =
			defaultContributionResult.calendar.selectedYear ?? defaultYearOptions[0]?.year ?? currentYear;

		const availableYears = defaultYearOptions.map((option) => option.year);
		const normalizedRequestedYear = Number.isInteger(requestedYear) ? requestedYear : defaultSelectedYear;
		const requestedAvailable =
			Number.isInteger(normalizedRequestedYear) && availableYears.includes(normalizedRequestedYear);

		let contributionResult = defaultContributionResult;
		if (requestedAvailable && normalizedRequestedYear !== defaultSelectedYear) {
			const from = `${normalizedRequestedYear}-12-01`;
			const to = `${normalizedRequestedYear}-12-31`;
			const yearlyMarkup = await fetchContributionMarkup(fetch, from, to);
			const yearlyDays = parseContributionDays(yearlyMarkup);
			const yearlyResult = buildContributionCalendar(yearlyMarkup, yearlyDays);
			contributionResult = {
				...yearlyResult,
				calendar: {
					...yearlyResult.calendar,
					yearOptions: defaultYearOptions.map((option) => ({
						year: option.year,
						selected: option.year === normalizedRequestedYear
					})),
					selectedYear: normalizedRequestedYear
				}
			};
		} else {
			contributionResult = {
				...defaultContributionResult,
				calendar: {
					...defaultContributionResult.calendar,
					yearOptions: defaultYearOptions.map((option) => ({
						year: option.year,
						selected: option.year === defaultSelectedYear
					})),
					selectedYear: defaultSelectedYear
				}
			};
		}

		contributionCalendar = contributionResult.calendar;
		contributionSummary = contributionResult.summary;
		if (contributionCalendar.yearOptions.length > 0) {
			const years = contributionCalendar.yearOptions.map((option) => option.year);
			earliestYear = Math.min(...years);

			const settled = await Promise.allSettled(
				years.map((year) => fetchYearContributionTotal(fetch, year))
			);
			let sum = 0;
			let hasAny = false;
			for (const item of settled) {
				if (item.status === 'fulfilled' && typeof item.value === 'number') {
					sum += item.value;
					hasAny = true;
				}
			}
			if (hasAny) {
				totalContributionsAllTime = sum;
			}
		}
	} catch {
		warnings.push('Contribution calendar belum bisa dimuat saat ini.');
	}

	const selectedYear = contributionCalendar.selectedYear ?? currentYear;
	const clampedSelectedYear = clampYear(selectedYear, earliestYear, currentYear);

	return {
		username: GITHUB_USERNAME,
		profileUrl: `https://github.com/${GITHUB_USERNAME}`,
		user,
		totalStars,
		contributionSummary,
		totalContributionsAllTime:
			typeof totalContributionsAllTime === 'number'
				? totalContributionsAllTime
				: contributionSummary.totalContributions,
		contributionCalendar,
		selectedYear: clampedSelectedYear,
		currentYear,
		earliestYear,
		warnings
	};
};
