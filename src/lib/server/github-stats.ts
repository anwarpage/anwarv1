import { env } from '$env/dynamic/private';
import sanitizeHtml from 'sanitize-html';

const GITHUB_API_BASE_URL = 'https://api.github.com';
const GITHUB_WEB_BASE_URL = 'https://github.com';
const CACHE_TTL_MS = 30 * 60 * 1000;
const KV_TIMEOUT_MS = 3_000;
const MAX_REPO_PAGES = 10;

type GitHubUserResponse = {
	login: string;
	name: string | null;
	bio: string | null;
	avatar_url: string;
	html_url: string;
	followers: number;
	following: number;
	public_repos: number;
	public_gists: number;
	created_at: string;
};

type GitHubRepoResponse = {
	stargazers_count: number;
	forks_count: number;
	language: string | null;
	archived: boolean;
	fork: boolean;
	open_issues_count: number;
};

type ContributionDay = {
	date: string;
	count: number;
	level: number;
};

export type ContributionYear = {
	id: string;
	year: number;
	selectorLabel: string;
	isRollingWindow: boolean;
	from: string;
	to: string;
	totalContributions: number;
	totalLabel: string;
	includesPrivateContributions: boolean;
	activeDays: number;
	longestStreak: number;
	bestDayDate: string;
	bestDayCount: number;
	days: ContributionDay[];
};

export type GitHubStatistics = {
	username: string;
	displayName: string;
	profileUrl: string;
	avatarUrl: string;
	bio: string;
	accountCreatedAt: string;
	followers: number;
	following: number;
	publicRepos: number;
	publicGists: number;
	totalStars: number;
	totalForks: number;
	totalOpenIssues: number;
	archivedRepos: number;
	forkedRepos: number;
	distinctLanguages: number;
	allTimeContributions: number;
	defaultContributionId: string;
	contributionYears: ContributionYear[];
	fetchedAt: string;
};

type CacheEntry = {
	expiresAt: number;
	payload: GitHubStatistics;
};

const cacheByUsername = new Map<string, CacheEntry>();

function normalizeNumber(value: unknown) {
	return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

function normalizeString(value: unknown) {
	return typeof value === 'string' ? value : '';
}

function normalizeContributionYear(value: unknown): ContributionYear | null {
	if (!value || typeof value !== 'object') {
		return null;
	}

	const source = value as Partial<ContributionYear>;
	const id = normalizeString(source.id);
	const from = normalizeString(source.from);
	const to = normalizeString(source.to);
	if (!id || !from || !to || Number.isNaN(Date.parse(from)) || Number.isNaN(Date.parse(to))) {
		return null;
	}

	const days = Array.isArray(source.days)
		? source.days
				.map((day) => ({
					date: normalizeString(day?.date),
					count: normalizeNumber(day?.count),
					level: normalizeNumber(day?.level)
				}))
				.filter((day) => day.date && !Number.isNaN(Date.parse(day.date)))
		: [];

	return {
		id,
		year: normalizeNumber(source.year),
		selectorLabel: normalizeString(source.selectorLabel) || id,
		isRollingWindow: Boolean(source.isRollingWindow),
		from,
		to,
		totalContributions: normalizeNumber(source.totalContributions),
		totalLabel: normalizeString(source.totalLabel),
		includesPrivateContributions: Boolean(source.includesPrivateContributions),
		activeDays: normalizeNumber(source.activeDays),
		longestStreak: normalizeNumber(source.longestStreak),
		bestDayDate: normalizeString(source.bestDayDate),
		bestDayCount: normalizeNumber(source.bestDayCount),
		days
	};
}

function normalizeGitHubStatistics(value: unknown): GitHubStatistics | null {
	if (!value || typeof value !== 'object') {
		return null;
	}

	const source = value as Partial<GitHubStatistics>;
	const username = normalizeString(source.username);
	if (!username) {
		return null;
	}

	const contributionYears = Array.isArray(source.contributionYears)
		? source.contributionYears
				.map((item) => normalizeContributionYear(item))
				.filter((item): item is ContributionYear => Boolean(item))
		: [];
	const defaultContributionId = contributionYears.some(
		(item) => item.id === source.defaultContributionId
	)
		? normalizeString(source.defaultContributionId)
		: (contributionYears[0]?.id ?? '');

	return {
		username,
		displayName: normalizeString(source.displayName) || username,
		profileUrl:
			normalizeString(source.profileUrl) ||
			`${GITHUB_WEB_BASE_URL}/${encodeURIComponent(username)}`,
		avatarUrl: normalizeString(source.avatarUrl),
		bio: normalizeString(source.bio),
		accountCreatedAt: normalizeString(source.accountCreatedAt) || new Date().toISOString(),
		followers: normalizeNumber(source.followers),
		following: normalizeNumber(source.following),
		publicRepos: normalizeNumber(source.publicRepos),
		publicGists: normalizeNumber(source.publicGists),
		totalStars: normalizeNumber(source.totalStars),
		totalForks: normalizeNumber(source.totalForks),
		totalOpenIssues: normalizeNumber(source.totalOpenIssues),
		archivedRepos: normalizeNumber(source.archivedRepos),
		forkedRepos: normalizeNumber(source.forkedRepos),
		distinctLanguages: normalizeNumber(source.distinctLanguages),
		allTimeContributions: normalizeNumber(source.allTimeContributions),
		defaultContributionId,
		contributionYears,
		fetchedAt: normalizeString(source.fetchedAt) || new Date().toISOString()
	};
}

function buildCacheEntry(payload: GitHubStatistics): CacheEntry {
	const fetchedAt = Date.parse(payload.fetchedAt);
	const createdAt = Number.isNaN(fetchedAt) ? Date.now() : fetchedAt;

	return {
		expiresAt: createdAt + CACHE_TTL_MS,
		payload
	};
}

function buildKvCacheKey(username: string) {
	return `github-stats:v2:${username.toLowerCase()}`;
}

async function runKvPipeline(commands: unknown[][]) {
	const kvRestApiUrl = env.KV_REST_API_URL?.trim();
	const kvRestApiToken = env.KV_REST_API_TOKEN?.trim();
	if (!kvRestApiUrl || !kvRestApiToken) {
		return null;
	}

	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), KV_TIMEOUT_MS);

	try {
		const response = await fetch(`${kvRestApiUrl}/pipeline`, {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${kvRestApiToken}`,
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(commands),
			signal: controller.signal
		});

		if (!response.ok) {
			throw new Error(`KV REST pipeline failed with status ${response.status}`);
		}

		return (await response.json()) as unknown;
	} catch (error) {
		console.error('GitHub statistics KV cache request failed.', error);
		return null;
	} finally {
		clearTimeout(timeout);
	}
}

async function readKvCachedStatistics(username: string) {
	const payload = await runKvPipeline([['GET', buildKvCacheKey(username)]]);
	const firstCommand = Array.isArray(payload) ? payload[0] : null;
	const rawValue =
		firstCommand && typeof firstCommand === 'object' && 'result' in firstCommand
			? (firstCommand as { result?: unknown }).result
			: null;
	if (typeof rawValue !== 'string') {
		return null;
	}

	try {
		const cachedStatistics = normalizeGitHubStatistics(JSON.parse(rawValue));
		return cachedStatistics ? buildCacheEntry(cachedStatistics) : null;
	} catch (error) {
		console.error('GitHub statistics KV cache contained invalid JSON.', error);
		return null;
	}
}

async function writeKvCachedStatistics(username: string, payload: GitHubStatistics) {
	await runKvPipeline([['SET', buildKvCacheKey(username), JSON.stringify(payload)]]);
}

const contributionTextSanitizeOptions: sanitizeHtml.IOptions = {
	allowedTags: ['span', 'strong'],
	allowedAttributes: {
		span: ['class'],
		strong: ['class']
	}
};

function formatDate(date: Date) {
	return date.toISOString().slice(0, 10);
}

function startOfWeekSundayUtc(date: Date) {
	const next = new Date(date);
	next.setUTCDate(next.getUTCDate() - next.getUTCDay());
	return next;
}

function normalizeWhitespace(input: string) {
	return input.replace(/\s+/g, ' ').trim();
}

function decodeHtmlEntities(input: string) {
	return input
		.replaceAll('&nbsp;', ' ')
		.replaceAll('&amp;', '&')
		.replaceAll('&lt;', '<')
		.replaceAll('&gt;', '>')
		.replaceAll('&quot;', '"')
		.replaceAll('&#39;', "'");
}

function parseNumericText(input: string) {
	const digitsOnly = input.replace(/[^\d]/g, '');
	if (!digitsOnly) {
		return 0;
	}
	return Number.parseInt(digitsOnly, 10);
}

function extractHeadingHtml(rawHtml: string) {
	const headingMatch = rawHtml.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
	if (!headingMatch) {
		return '';
	}
	return headingMatch[1]?.trim() ?? '';
}

function stripTags(input: string) {
	return input.replace(/<[^>]+>/g, '');
}

function extractContributionHeading(rawHtml: string) {
	const headingHtml = extractHeadingHtml(rawHtml);
	if (!headingHtml) {
		return '';
	}
	const headingText = decodeHtmlEntities(stripTags(headingHtml));
	return normalizeWhitespace(headingText);
}

function extractContributionCount(headingText: string) {
	const numberMatch = headingText.match(/([\d.,]+)\s+contributions?/i);
	if (!numberMatch || !numberMatch[1]) {
		return 0;
	}
	return parseNumericText(numberMatch[1]);
}

function extractContributionSvg(rawHtml: string) {
	const calendarSpecificMatch = rawHtml.match(
		/<svg[^>]*class="[^"]*js-calendar-graph-svg[^"]*"[\s\S]*?<\/svg>/i
	);
	if (calendarSpecificMatch && calendarSpecificMatch[0]) {
		return calendarSpecificMatch[0];
	}

	const fallbackMatch = rawHtml.match(/<svg[\s\S]*?<\/svg>/i);
	return fallbackMatch?.[0] ?? '';
}

function extractContributionTable(rawHtml: string) {
	const tableMatch = rawHtml.match(
		/<table[^>]*class="[^"]*ContributionCalendar-grid[^"]*"[\s\S]*?<\/table>/i
	);
	return tableMatch?.[0] ?? '';
}

function extractRectAttribute(tag: string, attribute: string) {
	const attributeMatch = tag.match(new RegExp(`${attribute}="([^"]*)"`, 'i'));
	return attributeMatch?.[1] ?? '';
}

function extractContributionDays(svgMarkup: string) {
	const contributionDays: ContributionDay[] = [];
	const rectTags = svgMarkup.match(/<rect\b[^>]*>/gi) ?? [];

	for (const tag of rectTags) {
		const date = extractRectAttribute(tag, 'data-date');
		const countText = extractRectAttribute(tag, 'data-count');
		const levelText = extractRectAttribute(tag, 'data-level');
		if (!date || !countText) {
			continue;
		}

		const count = Number.parseInt(countText, 10);
		const level = Number.parseInt(levelText, 10);
		if (Number.isNaN(count)) {
			continue;
		}

		contributionDays.push({
			date,
			count,
			level: Number.isNaN(level) ? 0 : level
		});
	}

	return contributionDays;
}

function extractContributionCountsByCellId(rawHtml: string) {
	const countsByCellId = new Map<string, number>();
	const tooltips = rawHtml.match(/<tool-tip\b[^>]*>[\s\S]*?<\/tool-tip>/gi) ?? [];

	for (const tooltip of tooltips) {
		const cellId = extractRectAttribute(tooltip, 'for');
		if (!cellId) {
			continue;
		}

		const text = normalizeWhitespace(decodeHtmlEntities(stripTags(tooltip)));
		const numberMatch = text.match(/(\d+)\s+contributions?/i);
		const count = numberMatch?.[1] ? Number.parseInt(numberMatch[1], 10) : 0;
		countsByCellId.set(cellId, Number.isNaN(count) ? 0 : count);
	}

	return countsByCellId;
}

function extractContributionDaysFromTable(rawHtml: string, tableMarkup: string) {
	const contributionDays: ContributionDay[] = [];
	const countsByCellId = extractContributionCountsByCellId(rawHtml);
	const cellTags = tableMarkup.match(/<td\b[^>]*>/gi) ?? [];

	for (const tag of cellTags) {
		const date = extractRectAttribute(tag, 'data-date');
		if (!date) {
			continue;
		}

		const cellId = extractRectAttribute(tag, 'id');
		const levelText = extractRectAttribute(tag, 'data-level');
		const level = Number.parseInt(levelText, 10);
		const countFromTooltip = cellId ? countsByCellId.get(cellId) : undefined;
		const count = typeof countFromTooltip === 'number' ? countFromTooltip : level > 0 ? level : 0;

		contributionDays.push({
			date,
			count: Number.isNaN(count) ? 0 : count,
			level: Number.isNaN(level) ? 0 : Math.max(0, Math.min(4, level))
		});
	}

	return contributionDays;
}

function computeLongestStreak(days: ContributionDay[]) {
	const sortedDays = [...days].sort((a, b) => a.date.localeCompare(b.date));
	let longest = 0;
	let current = 0;
	let previousDateValue = 0;

	for (const day of sortedDays) {
		const dateValue = Date.parse(day.date);
		if (Number.isNaN(dateValue)) {
			continue;
		}

		if (day.count <= 0) {
			current = 0;
			previousDateValue = dateValue;
			continue;
		}

		if (current === 0) {
			current = 1;
		} else {
			const oneDayMs = 24 * 60 * 60 * 1000;
			current = dateValue - previousDateValue === oneDayMs ? current + 1 : 1;
		}

		previousDateValue = dateValue;
		if (current > longest) {
			longest = current;
		}
	}

	return longest;
}

function computeBestDay(days: ContributionDay[]) {
	let bestDay: ContributionDay = { date: '', count: 0, level: 0 };

	for (const day of days) {
		if (day.count > bestDay.count) {
			bestDay = day;
		}
	}

	return bestDay;
}

function summarizeContributionDays(days: ContributionDay[]) {
	const totalContributions = days.reduce((acc, day) => acc + day.count, 0);
	const activeDays = days.filter((day) => day.count > 0).length;
	const longestStreak = computeLongestStreak(days);
	const bestDay = computeBestDay(days);

	return {
		totalContributions,
		activeDays,
		longestStreak,
		bestDayDate: bestDay.date,
		bestDayCount: bestDay.count
	};
}

async function fetchJson<T>(fetchFn: typeof fetch, url: string) {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'anwar-dev-github-stats'
	};
	if (env.GITHUB_TOKEN) {
		headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
	}

	const response = await fetchFn(url, {
		headers
	});

	if (!response.ok) {
		throw new Error(`GitHub API request failed (${response.status}) for ${url}`);
	}

	return (await response.json()) as T;
}

async function fetchText(fetchFn: typeof fetch, url: string) {
	const response = await fetchFn(url, {
		headers: {
			Accept: 'text/html',
			'User-Agent': 'anwar-dev-github-stats'
		}
	});

	if (!response.ok) {
		throw new Error(`GitHub web request failed (${response.status}) for ${url}`);
	}

	return response.text();
}

async function fetchAllPublicRepos(fetchFn: typeof fetch, username: string) {
	const repositories: GitHubRepoResponse[] = [];

	for (let page = 1; page <= MAX_REPO_PAGES; page += 1) {
		const url = `${GITHUB_API_BASE_URL}/users/${encodeURIComponent(
			username
		)}/repos?per_page=100&sort=updated&page=${page}`;
		const pageData = await fetchJson<GitHubRepoResponse[]>(fetchFn, url);
		repositories.push(...pageData);

		if (pageData.length < 100) {
			break;
		}
	}

	return repositories;
}

function extractFirstMatch(input: string, pattern: RegExp) {
	return input.match(pattern)?.[1]?.trim() ?? '';
}

function parseGitHubWebCount(input: string) {
	return parseNumericText(decodeHtmlEntities(stripTags(input)));
}

function extractGitHubWebProfile(rawHtml: string, username: string): GitHubUserResponse {
	const publicRepos = parseGitHubWebCount(
		extractFirstMatch(rawHtml, /Repositories\s*<span[^>]*title="([^"]+)"/i)
	);
	const followers = parseGitHubWebCount(
		extractFirstMatch(rawHtml, /href="[^"]+\?tab=followers"[\s\S]*?<span[^>]*>([\d,.]+)<\/span>/i)
	);
	const following = parseGitHubWebCount(
		extractFirstMatch(rawHtml, /href="[^"]+\?tab=following"[\s\S]*?<span[^>]*>([\d,.]+)<\/span>/i)
	);
	const displayName = decodeHtmlEntities(
		stripTags(
			extractFirstMatch(rawHtml, /<span[^>]*class="[^"]*\bp-name\b[^"]*"[^>]*>([\s\S]*?)<\/span>/i)
		)
	);
	const bio = decodeHtmlEntities(extractFirstMatch(rawHtml, /data-bio-text="([^"]*)"/i));
	const avatarUrl = decodeHtmlEntities(
		extractFirstMatch(rawHtml, /<meta\s+property="og:image"\s+content="([^"]+)"/i)
	);

	if (!/\?tab=followers/i.test(rawHtml) || !/Repositories\s*<span/i.test(rawHtml)) {
		throw new Error('GitHub public profile fallback did not contain expected account metrics.');
	}

	return {
		login: username,
		name: displayName || username,
		bio,
		avatar_url: avatarUrl,
		html_url: `${GITHUB_WEB_BASE_URL}/${encodeURIComponent(username)}`,
		followers,
		following,
		public_repos: publicRepos,
		public_gists: 0,
		created_at: new Date().toISOString()
	};
}

function extractGitHubWebRepos(rawHtml: string): GitHubRepoResponse[] {
	const repositoryItems = rawHtml.match(/<li\b[^>]*itemprop="owns"[\s\S]*?<\/li>/gi) ?? [];

	return repositoryItems.map((item) => ({
		stargazers_count: parseGitHubWebCount(
			extractFirstMatch(item, /href="[^"]+\/stargazers"[\s\S]*?<\/svg>\s*([\d,.]+)/i)
		),
		forks_count: 0,
		language:
			decodeHtmlEntities(
				stripTags(extractFirstMatch(item, /itemprop="programmingLanguage">([\s\S]*?)<\/span>/i))
			) || null,
		archived: /\bArchived\b/i.test(item),
		fork: /\bpublic\s+fork\b/i.test(item),
		open_issues_count: 0
	}));
}

async function fetchGitHubWebFallback(fetchFn: typeof fetch, username: string) {
	const encodedUsername = encodeURIComponent(username);
	const profileHtml = await fetchText(fetchFn, `${GITHUB_WEB_BASE_URL}/${encodedUsername}`);
	const userProfile = extractGitHubWebProfile(profileHtml, username);
	const repositories: GitHubRepoResponse[] = [];
	let nextUrl = `${GITHUB_WEB_BASE_URL}/${encodedUsername}?tab=repositories&sort=updated`;

	for (let page = 1; page <= MAX_REPO_PAGES && nextUrl; page += 1) {
		const pageHtml = await fetchText(fetchFn, nextUrl);
		repositories.push(...extractGitHubWebRepos(pageHtml));
		const nextHref = decodeHtmlEntities(
			extractFirstMatch(pageHtml, /<a[^>]*class="next_page"[^>]*href="([^"]+)"/i)
		);
		nextUrl = nextHref ? new URL(nextHref, GITHUB_WEB_BASE_URL).toString() : '';
	}

	return { userProfile, repositories, usedWebFallback: true };
}

async function fetchGitHubAccountData(fetchFn: typeof fetch, username: string) {
	try {
		const [userProfile, repositories] = await Promise.all([
			fetchJson<GitHubUserResponse>(
				fetchFn,
				`${GITHUB_API_BASE_URL}/users/${encodeURIComponent(username)}`
			),
			fetchAllPublicRepos(fetchFn, username)
		]);

		return { userProfile, repositories, usedWebFallback: false };
	} catch (error) {
		console.warn('GitHub REST API failed. Using public web fallback.', error);
		return fetchGitHubWebFallback(fetchFn, username);
	}
}

async function fetchStreakAllTimeContributions(fetchFn: typeof fetch, username: string) {
	try {
		const rawSvg = await fetchText(
			fetchFn,
			`https://streak-stats.demolab.com?user=${encodeURIComponent(username)}&hide_border=true`
		);
		const totalText = extractFirstMatch(
			rawSvg,
			/<!--\s*Total Contributions big number\s*-->[\s\S]*?<text\b[^>]*>\s*([\d,.\s]+)\s*<\/text>/i
		);
		return parseNumericText(totalText);
	} catch (error) {
		console.warn('GitHub streak total contribution fallback failed.', error);
		return 0;
	}
}

function buildRecentContributionYears() {
	const currentYear = new Date().getUTCFullYear();
	return [currentYear, currentYear - 1].map((year) => ({
		id: `year-${year}`,
		year,
		selectorLabel: String(year),
		isRollingWindow: false,
		from: `${year}-01-01`,
		to: `${year}-12-31`
	}));
}

function buildContributionYears(accountCreatedAt: string) {
	const now = new Date();
	const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
	const createdAtSource = new Date(accountCreatedAt);
	const accountCreatedUtc = Number.isNaN(createdAtSource.getTime())
		? todayUtc
		: new Date(
				Date.UTC(
					createdAtSource.getUTCFullYear(),
					createdAtSource.getUTCMonth(),
					createdAtSource.getUTCDate()
				)
			);
	const windows: Array<{
		id: string;
		year: number;
		selectorLabel: string;
		isRollingWindow: boolean;
		from: string;
		to: string;
	}> = [];

	for (
		let year = todayUtc.getUTCFullYear();
		year >= accountCreatedUtc.getUTCFullYear();
		year -= 1
	) {
		const yearStart = new Date(Date.UTC(year, 0, 1));
		const yearEnd = new Date(Date.UTC(year, 11, 31));
		const fromDate = yearStart;
		const toDate = yearEnd;
		if (fromDate > toDate) {
			continue;
		}

		windows.push({
			id: `year-${year}`,
			year,
			selectorLabel: String(year),
			isRollingWindow: false,
			from: formatDate(fromDate),
			to: formatDate(toDate)
		});
	}

	return windows;
}

function createIsoDateRange(fromDate: Date, toDate: Date) {
	const days: string[] = [];
	const cursor = new Date(fromDate);

	while (cursor <= toDate) {
		days.push(formatDate(cursor));
		cursor.setUTCDate(cursor.getUTCDate() + 1);
	}

	return days;
}

function createRollingContributionWindow(yearlyWindows: ContributionYear[]) {
	const now = new Date();
	const toDate = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
	const oneYearBack = new Date(toDate);
	oneYearBack.setUTCDate(oneYearBack.getUTCDate() - 364);
	const fromDate = startOfWeekSundayUtc(oneYearBack);

	const dayByDate = new Map<string, ContributionDay>();
	for (const window of yearlyWindows) {
		for (const day of window.days) {
			dayByDate.set(day.date, day);
		}
	}

	const rangeDays = createIsoDateRange(fromDate, toDate);
	const rollingDays = rangeDays.map((dateText) => {
		const day = dayByDate.get(dateText);
		if (day) {
			return day;
		}

		return {
			date: dateText,
			count: 0,
			level: 0
		} satisfies ContributionDay;
	});

	const summary = summarizeContributionDays(rollingDays);
	const includesPrivateContributions = yearlyWindows.some(
		(window) => window.includesPrivateContributions
	);

	return {
		id: 'rolling-12-months',
		year: toDate.getUTCFullYear(),
		selectorLabel: 'Last 12 Months',
		isRollingWindow: true,
		from: formatDate(fromDate),
		to: formatDate(toDate),
		totalContributions: summary.totalContributions,
		totalLabel: `${summary.totalContributions.toLocaleString('en-US')} contributions in the last 12 months`,
		includesPrivateContributions,
		activeDays: summary.activeDays,
		longestStreak: summary.longestStreak,
		bestDayDate: summary.bestDayDate,
		bestDayCount: summary.bestDayCount,
		days: rollingDays
	} satisfies ContributionYear;
}

async function fetchContributionYear(
	fetchFn: typeof fetch,
	username: string,
	id: string,
	year: number,
	selectorLabel: string,
	isRollingWindow: boolean,
	from: string,
	to: string
) {
	const contributionsUrl = `${GITHUB_WEB_BASE_URL}/users/${encodeURIComponent(
		username
	)}/contributions?from=${from}&to=${to}`;

	const response = await fetchFn(contributionsUrl, {
		headers: {
			Accept: 'text/html',
			'User-Agent': 'anwar-dev-github-stats'
		}
	});

	if (!response.ok) {
		throw new Error(
			`GitHub contribution request failed (${response.status}) for ${contributionsUrl}`
		);
	}

	const rawHtml = await response.text();
	const headingText = extractContributionHeading(rawHtml);
	const tableMarkup = extractContributionTable(rawHtml);
	const svgMarkup = extractContributionSvg(rawHtml);
	const contributionDays = tableMarkup
		? extractContributionDaysFromTable(rawHtml, tableMarkup)
		: extractContributionDays(svgMarkup);
	const daySummary = summarizeContributionDays(contributionDays);
	const fallbackTotal = daySummary.totalContributions;
	const headingTotal = extractContributionCount(headingText);
	const totalContributions = headingTotal || fallbackTotal;
	const includesPrivateContributions = /private contributions?/i.test(rawHtml);
	const sanitizedLabel = sanitizeHtml(headingText, contributionTextSanitizeOptions);

	return {
		id,
		year,
		selectorLabel,
		isRollingWindow,
		from,
		to,
		totalContributions,
		totalLabel: sanitizedLabel || `${totalContributions.toLocaleString('en-US')} contributions`,
		includesPrivateContributions,
		activeDays: daySummary.activeDays,
		longestStreak: daySummary.longestStreak,
		bestDayDate: daySummary.bestDayDate,
		bestDayCount: daySummary.bestDayCount,
		days: contributionDays
	} satisfies ContributionYear;
}

function aggregateRepoMetrics(repositories: GitHubRepoResponse[]) {
	let totalStars = 0;
	let totalForks = 0;
	let totalOpenIssues = 0;
	let archivedRepos = 0;
	let forkedRepos = 0;
	const languages = new Set<string>();

	for (const repository of repositories) {
		totalStars += repository.stargazers_count;
		totalForks += repository.forks_count;
		totalOpenIssues += repository.open_issues_count;
		if (repository.archived) {
			archivedRepos += 1;
		}
		if (repository.fork) {
			forkedRepos += 1;
		}
		if (repository.language) {
			languages.add(repository.language);
		}
	}

	return {
		totalStars,
		totalForks,
		totalOpenIssues,
		archivedRepos,
		forkedRepos,
		distinctLanguages: languages.size
	};
}

export async function getGitHubStatistics(fetchFn: typeof fetch, username: string) {
	const cacheKey = username.toLowerCase();
	const cachedEntry = cacheByUsername.get(cacheKey);
	if (cachedEntry && cachedEntry.expiresAt > Date.now()) {
		const cachedStatistics = normalizeGitHubStatistics(cachedEntry.payload);
		if (cachedStatistics) {
			return cachedStatistics;
		}

		cacheByUsername.delete(cacheKey);
	}

	const kvCachedEntry = await readKvCachedStatistics(cacheKey);
	if (kvCachedEntry?.expiresAt && kvCachedEntry.expiresAt > Date.now()) {
		cacheByUsername.set(cacheKey, kvCachedEntry);
		return kvCachedEntry.payload;
	}
	const lastKnownGoodEntry = cachedEntry ?? kvCachedEntry;

	try {
		const { userProfile, repositories, usedWebFallback } = await fetchGitHubAccountData(
			fetchFn,
			username
		);

		const contributionWindows = usedWebFallback
			? buildRecentContributionYears()
			: buildContributionYears(userProfile.created_at);
		const contributionResults = await Promise.allSettled(
			contributionWindows.map(({ id, year, selectorLabel, isRollingWindow, from, to }) =>
				fetchContributionYear(fetchFn, username, id, year, selectorLabel, isRollingWindow, from, to)
			)
		);
		const yearlyContributionWindows = contributionResults
			.filter(
				(result): result is PromiseFulfilledResult<ContributionYear> =>
					result.status === 'fulfilled'
			)
			.map((result) => result.value);
		const rollingContributionWindow = createRollingContributionWindow(yearlyContributionWindows);
		const contributionYears = [rollingContributionWindow, ...yearlyContributionWindows];
		const allTimeContributions = usedWebFallback
			? await fetchStreakAllTimeContributions(fetchFn, username)
			: yearlyContributionWindows.reduce((total, window) => total + window.totalContributions, 0);

		const repoSummary = aggregateRepoMetrics(repositories);
		const payload: GitHubStatistics = {
			username: userProfile.login,
			displayName: userProfile.name || userProfile.login,
			profileUrl: userProfile.html_url,
			avatarUrl: userProfile.avatar_url,
			bio: userProfile.bio || '',
			accountCreatedAt: userProfile.created_at,
			followers: userProfile.followers,
			following: userProfile.following,
			publicRepos: userProfile.public_repos,
			publicGists: userProfile.public_gists,
			totalStars: repoSummary.totalStars,
			totalForks: repoSummary.totalForks,
			totalOpenIssues: repoSummary.totalOpenIssues,
			archivedRepos: repoSummary.archivedRepos,
			forkedRepos: repoSummary.forkedRepos,
			distinctLanguages: repoSummary.distinctLanguages,
			allTimeContributions,
			defaultContributionId: 'rolling-12-months',
			contributionYears,
			fetchedAt: new Date().toISOString()
		};

		cacheByUsername.set(cacheKey, buildCacheEntry(payload));
		await writeKvCachedStatistics(cacheKey, payload);

		return payload;
	} catch (error) {
		if (lastKnownGoodEntry) {
			console.warn('Using last known good GitHub statistics cache after refresh failed.', error);
			cacheByUsername.set(cacheKey, lastKnownGoodEntry);
			return lastKnownGoodEntry.payload;
		}

		throw error;
	}
}
