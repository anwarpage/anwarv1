<script lang="ts">
	import {
		CalendarDays,
		GitBranch,
		Star,
		Users,
		UserRoundPlus
	} from '@lucide/svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	type StatsData = NonNullable<PageData['stats']>;
	type ContributionWindow = StatsData['contributionYears'][number];
	type HeatmapCell = {
		date: string;
		count: number;
		level: number;
		inRange: boolean;
	};
	type HeatmapMonthSpan = {
		label: string;
		span: number;
	};
	type HeatmapModel = {
		weeks: HeatmapCell[][];
		monthSpans: HeatmapMonthSpan[];
	};

	const numberFormatter = new Intl.NumberFormat('en-US');
	const dateFormatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });
	const tooltipMonthFormatter = new Intl.DateTimeFormat('en-US', { month: 'long' });
	const dayIndexes = [0, 1, 2, 3, 4, 5, 6] as const;
	const dayAxisLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''] as const;
	const monthShortLabels = [
		'Jan',
		'Feb',
		'Mar',
		'Apr',
		'May',
		'Jun',
		'Jul',
		'Aug',
		'Sep',
		'Oct',
		'Nov',
		'Dec'
	];

	let selectedContributionId =
		data.stats?.defaultContributionId ?? data.stats?.contributionYears[0]?.id ?? '';
	let calendarWrapEl: HTMLDivElement | null = null;
	let floatingTooltip = {
		visible: false,
		text: '',
		x: 0,
		y: 0
	};

	const toUtcDate = (dateText: string) => new Date(`${dateText}T00:00:00.000Z`);
	const toOrdinalDay = (day: number) => {
		const mod100 = day % 100;
		if (mod100 >= 11 && mod100 <= 13) return `${day}th`;
		const mod10 = day % 10;
		if (mod10 === 1) return `${day}st`;
		if (mod10 === 2) return `${day}nd`;
		if (mod10 === 3) return `${day}rd`;
		return `${day}th`;
	};
	const addUtcDays = (date: Date, days: number) => {
		const next = new Date(date);
		next.setUTCDate(next.getUTCDate() + days);
		return next;
	};
	const startOfWeekSunday = (date: Date) => addUtcDays(date, -date.getUTCDay());
	const endOfWeekSaturday = (date: Date) => addUtcDays(date, 6 - date.getUTCDay());
	const toIsoDate = (date: Date) => date.toISOString().slice(0, 10);

	const buildHeatmapModel = (window: ContributionWindow): HeatmapModel => {
		const dayByDate = new Map(window.days.map((day) => [day.date, day]));
		const fromDate = toUtcDate(window.from);
		const toDate = toUtcDate(window.to);
		const gridStartDate = startOfWeekSunday(fromDate);
		const gridEndDate = endOfWeekSaturday(toDate);
		const totalDays =
			Math.floor((gridEndDate.getTime() - gridStartDate.getTime()) / (24 * 60 * 60 * 1000)) + 1;
		const weekCount = Math.ceil(totalDays / 7);
		const weeks: HeatmapCell[][] = Array.from({ length: weekCount }, () => []);

		for (let dayOffset = 0; dayOffset < totalDays; dayOffset += 1) {
			const currentDate = addUtcDays(gridStartDate, dayOffset);
			const isoDate = toIsoDate(currentDate);
			const sourceDay = dayByDate.get(isoDate);
			const inRange = currentDate >= fromDate && currentDate <= toDate;
			const level = inRange ? Math.max(0, Math.min(4, sourceDay?.level ?? 0)) : -1;
			const count = sourceDay?.count ?? 0;
			const weekIndex = Math.floor(dayOffset / 7);

			weeks[weekIndex].push({
				date: isoDate,
				count,
				level,
				inRange
			});
		}

		const monthMarkers: Array<{ weekIndex: number; label: string }> = [];
		for (let weekIndex = 0; weekIndex < weeks.length; weekIndex += 1) {
			const weekCells = weeks[weekIndex];
			if (!weekCells) {
				continue;
			}

			if (weekIndex === 0) {
				const firstInRangeCell = weekCells.find((cell) => cell.inRange);
				if (firstInRangeCell) {
					monthMarkers.push({
						weekIndex,
						label: monthShortLabels[toUtcDate(firstInRangeCell.date).getUTCMonth()] ?? ''
					});
				}
				continue;
			}

			const monthStartCell = weekCells.find((cell) => cell.inRange && cell.date.endsWith('-01'));
			if (monthStartCell) {
				monthMarkers.push({
					weekIndex,
					label: monthShortLabels[toUtcDate(monthStartCell.date).getUTCMonth()] ?? ''
				});
			}
		}

		const monthSpans = monthMarkers
			.map((marker, index) => {
				const nextWeekIndex = monthMarkers[index + 1]?.weekIndex ?? weeks.length;
				return {
					label: marker.label,
					span: nextWeekIndex - marker.weekIndex
				};
			})
			.filter((entry) => entry.span > 0);

		return { weeks, monthSpans };
	};

	const formatHeatmapTooltip = (cell: HeatmapCell) => {
		const tooltipDate = toUtcDate(cell.date);
		const monthLabel = tooltipMonthFormatter.format(tooltipDate).toLowerCase();
		const dayLabel = toOrdinalDay(tooltipDate.getUTCDate());
		if (cell.count <= 0) {
			return `No Contribution on ${monthLabel} ${dayLabel}`;
		}

		const contributionLabel =
			cell.count === 1
				? '1 contribution'
				: `${numberFormatter.format(Math.max(0, cell.count))} contributions`;
		return `${contributionLabel} on ${monthLabel} ${dayLabel}`;
	};
	const getHeatmapTooltip = (cell: HeatmapCell) => (cell.inRange ? formatHeatmapTooltip(cell) : '');
	const showFloatingTooltip = (event: MouseEvent, cell: HeatmapCell) => {
		const text = getHeatmapTooltip(cell);
		const wrapRect = calendarWrapEl?.getBoundingClientRect();
		if (!text || !wrapRect) {
			floatingTooltip = {
				visible: false,
				text: '',
				x: 0,
				y: 0
			};
			return;
		}

		const offsetX = event.clientX - wrapRect.left + 12;
		const offsetY = event.clientY - wrapRect.top - 10;
		const clampedX = Math.max(12, Math.min(offsetX, wrapRect.width - 12));
		const clampedY = Math.max(12, offsetY);

		floatingTooltip = {
			visible: true,
			text,
			x: clampedX,
			y: clampedY
		};
	};
	const hideFloatingTooltip = () => {
		floatingTooltip = {
			visible: false,
			text: '',
			x: 0,
			y: 0
		};
	};

	$: contributionYears = data.stats?.contributionYears ?? [];
	$: yearSelectorOptions = contributionYears.filter((item) => !item.isRollingWindow);
	$: if (
		contributionYears.length > 0 &&
		!contributionYears.some((item) => item.id === selectedContributionId)
	) {
		selectedContributionId = data.stats?.defaultContributionId ?? contributionYears[0].id;
	}
	$: selectedContribution =
		contributionYears.find((item) => item.id === selectedContributionId) ?? contributionYears[0];
	$: selectedHeatmap = selectedContribution ? buildHeatmapModel(selectedContribution) : null;
	$: metricCards = data.stats
		? [
				{
					label: `Total Contributions (${selectedContribution?.selectorLabel ?? ''})`,
					value: numberFormatter.format(selectedContribution?.totalContributions ?? 0),
					helper: 'Commits, PRs, issues, reviews, and other tracked activities.',
					icon: CalendarDays
				},
				{
					label: 'Public Repositories',
					value: numberFormatter.format(data.stats.publicRepos),
					helper: `${numberFormatter.format(data.stats.forkedRepos)} forked repositories`,
					icon: GitBranch
				},
				{
					label: 'Followers',
					value: numberFormatter.format(data.stats.followers),
					helper: 'GitHub account followers',
					icon: Users
				},
				{
					label: 'Following',
					value: numberFormatter.format(data.stats.following),
					helper: 'Accounts followed on GitHub',
					icon: UserRoundPlus
				},
				{
					label: 'Total Stars (Public Repos)',
					value: numberFormatter.format(data.stats.totalStars),
					helper: `${numberFormatter.format(data.stats.totalForks)} total forks`,
					icon: Star
				},
				{
					label: 'Profile Since',
					value: dateFormatter.format(new Date(data.stats.accountCreatedAt)),
					helper: `${numberFormatter.format(data.stats.archivedRepos)} archived repos`,
					icon: CalendarDays
				}
			]
		: [];
</script>

<svelte:head>
	<title>GitHub Statistics - M. Kaspul Anwar</title>
	<meta
		name="description"
		content="Modern GitHub statistics dashboard for @mkaspulanwar with contribution calendar and key account metrics."
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-7 py-12 sm:px-7 md:px-9 lg:px-10">
	{#if data.stats}
		<section class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
			{#each metricCards as card (`${card.label}-${card.value}`)}
				<article class="metric-card rounded-[1.25rem] border border-black/10 p-5">
					<div class="flex items-start justify-between gap-3">
						<div>
							<p class="text-[11px] font-semibold tracking-[0.16em] text-black/48 uppercase">
								{card.label}
							</p>
							<p class="mt-3 text-[2rem] leading-none font-extrabold tracking-[-0.06em] text-black">
								{card.value}
							</p>
						</div>
						<span
							class="inline-flex h-10 w-10 items-center justify-center rounded-[0.85rem] border border-black/10 bg-white/95"
						>
							<svelte:component this={card.icon} size={17} strokeWidth={2} class="text-black/65" />
						</span>
					</div>
					<p class="mt-4 text-[13px] leading-6 text-black/55">{card.helper}</p>
				</article>
			{/each}
		</section>

		<section class="mt-10">
			<div>
				<h2 class="type-item-title-lg text-black">GitHub Contribution Calendar</h2>
				<p class="mt-1 text-[13px] text-black/58">
					{selectedContribution?.totalLabel ?? 'No contribution data available.'}
				</p>
			</div>

			<div class="calendar-layout mt-5">
				{#if selectedHeatmap}
					<div class="calendar-main">
						<div bind:this={calendarWrapEl} class="contrib-calendar-wrap relative rounded-[1.05rem] border border-black/10">
							<div class="contrib-calendar-scroll">
								<table
									class="contrib-heatmap"
									role="grid"
									aria-label={`GitHub contribution graph for ${selectedContribution?.selectorLabel ?? 'selected range'}`}
									on:mouseleave={hideFloatingTooltip}
								>
									<thead>
										<tr>
											<th class="axis-spacer" aria-hidden="true"></th>
											{#each selectedHeatmap.monthSpans as month (`${month.label}-${month.span}`)}
												<th class="month-label" colspan={month.span}>{month.label}</th>
											{/each}
										</tr>
									</thead>
									<tbody>
										{#each dayIndexes as dayIndex}
											<tr>
												<th class="weekday-label">{dayAxisLabels[dayIndex]}</th>
												{#each selectedHeatmap.weeks as week, weekIndex (`week-${weekIndex}`)}
													{@const cell = week[dayIndex]}
													<td class="cell-wrapper">
														<div
															class={`heat-cell ${cell.inRange ? `level-${cell.level}` : 'level-none'}`}
															role="presentation"
															on:mouseenter={(event) => showFloatingTooltip(event, cell)}
															on:mousemove={(event) => showFloatingTooltip(event, cell)}
															on:mouseleave={hideFloatingTooltip}
														></div>
													</td>
												{/each}
											</tr>
										{/each}
									</tbody>
								</table>
							</div>

							{#if floatingTooltip.visible}
								<div
									class="floating-tooltip"
									style={`left:${floatingTooltip.x}px;top:${floatingTooltip.y}px;`}
									role="status"
									aria-live="polite"
								>
									{floatingTooltip.text}
								</div>
							{/if}
						</div>

						<div class="mt-3 flex flex-wrap items-center justify-between gap-3">
							<p class="text-[12px] text-black/55">Hover a day cell to see contribution details.</p>

							<div class="legend-row inline-flex items-center gap-2 text-[12px] text-black/58">
								<span>Less</span>
								<span class="legend-swatch level-0"></span>
								<span class="legend-swatch level-1"></span>
								<span class="legend-swatch level-2"></span>
								<span class="legend-swatch level-3"></span>
								<span class="legend-swatch level-4"></span>
								<span>More</span>
							</div>
						</div>
					</div>
				{:else}
					<div
						class="rounded-[1rem] border border-black/10 bg-white/72 px-4 py-5 text-[13px] text-black/55"
					>
						Contribution graph could not be loaded for this year.
					</div>
				{/if}

				{#if yearSelectorOptions.length > 0}
					<div class="year-rail">
						<div class="year-rail-list">
							{#each yearSelectorOptions as item (item.id)}
								<button
									type="button"
									class={`year-pill year-pill-rail rounded-[1.05rem] border px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.08em] uppercase ${
										item.id === selectedContributionId
											? 'year-pill-active border-black/20 text-black'
											: 'border-black/10 text-black/58'
									}`}
									on:click={() => (selectedContributionId = item.id)}
								>
									{item.selectorLabel}
								</button>
							{/each}
						</div>
					</div>
				{/if}
			</div>
		</section>

		<section class="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
			<article class="detail-card rounded-[1.1rem] border border-black/10 px-4 py-4">
				<p class="text-[11px] font-semibold tracking-[0.14em] text-black/48 uppercase">
					GitHub Streak
				</p>
				<a
					class="streak-badge-link mt-3 inline-flex w-full overflow-hidden rounded-[0.75rem] border border-black/10 bg-white"
					href="https://git.io/streak-stats"
					target="_blank"
					rel="noreferrer"
					aria-label="View GitHub streak stats"
				>
					<img
						class="streak-badge-image w-full"
						src={`https://streak-stats.demolab.com?user=${encodeURIComponent(data.stats.username)}`}
						alt="GitHub Streak"
						loading="lazy"
					/>
				</a>
			</article>

			<article class="detail-card rounded-[1.1rem] border border-black/10 px-4 py-4">
				<p class="text-[11px] font-semibold tracking-[0.14em] text-black/48 uppercase">
					Top Languages
				</p>
				<a
					class="language-badge-link mt-3 inline-flex w-full justify-center"
					href={`https://github.com/${encodeURIComponent(data.stats.username)}`}
					target="_blank"
					rel="noreferrer"
					aria-label="View GitHub profile"
				>
					<img
						class="language-badge-image w-[78%] max-w-[300px]"
						src="https://github-readme-stats.vercel.app/api/top-langs/?username=mkaspulanwar&layout=compact&theme=default&size_weight=0.5&count_weight=0.5&hide=html,css"
						alt="Top Languages"
						loading="lazy"
					/>
				</a>
			</article>
		</section>
	{/if}
	{#if !data.stats}
		<div class="rounded-[1rem] border border-black/10 bg-white/72 px-4 py-5 text-[13px] text-black/55">
			{data.loadError}
		</div>
	{/if}
</div>

<style>
	.metric-card {
		background:
			linear-gradient(180deg, rgb(var(--surface-rgb)), rgb(var(--surface-rgb) / 0.95)),
			radial-gradient(circle at top right, rgb(var(--accent-rgb) / 0.1), transparent 48%);
		box-shadow: 0 12px 30px -28px rgb(12 18 28 / 0.7);
	}

	.calendar-layout {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.calendar-main {
		min-width: 0;
	}

	.contrib-calendar-wrap {
		display: inline-block;
		max-width: 100%;
		padding: 0.8rem 0.9rem;
		background:
			linear-gradient(180deg, rgb(var(--surface-rgb) / 0.98), rgb(var(--surface-rgb))),
			radial-gradient(circle at left top, rgb(var(--accent-rgb) / 0.08), transparent 42%);
	}

	.contrib-calendar-scroll {
		overflow-x: auto;
	}

	.year-pill {
		background-color: rgb(var(--surface-rgb));
		transition:
			border-color 180ms ease,
			background-color 180ms ease,
			color 180ms ease;
	}

	.year-pill-rail {
		width: 100%;
		text-align: center;
	}

	.year-pill:hover {
		border-color: rgb(var(--accent-rgb) / 0.56);
		color: rgb(var(--accent-rgb));
	}

	.year-pill-active {
		background-color: rgb(var(--accent-rgb) / 0.14);
		border-color: rgb(var(--accent-rgb) / 0.48);
		color: rgb(var(--accent-rgb));
	}

	.detail-card {
		background:
			linear-gradient(180deg, rgb(var(--surface-rgb) / 0.98), rgb(var(--surface-rgb) / 0.95)),
			radial-gradient(circle at top right, rgb(var(--accent-rgb) / 0.08), transparent 46%);
	}

	.legend-row {
		letter-spacing: 0.01em;
	}

	.legend-swatch {
		display: inline-flex;
		width: 11px;
		height: 11px;
		border-radius: 3px;
		border: 1px solid rgb(var(--text-rgb) / 0.08);
	}

	.legend-swatch.level-0 {
		background-color: #ebedf0;
	}

	.legend-swatch.level-1 {
		background-color: #9be9a8;
	}

	.legend-swatch.level-2 {
		background-color: #40c463;
	}

	.legend-swatch.level-3 {
		background-color: #30a14e;
	}

	.legend-swatch.level-4 {
		background-color: #216e39;
	}

	.contrib-heatmap {
		--cell-size: 11px;
		--cell-gap: 3px;
		border-collapse: separate;
		border-spacing: var(--cell-gap);
		width: max-content;
	}

	.axis-spacer {
		width: 30px;
	}

	.month-label {
		min-width: var(--cell-size);
		padding: 0 0 0.38rem;
		text-align: center;
		font-size: 12px;
		font-weight: 500;
		color: rgb(var(--text-rgb) / 0.56);
		white-space: nowrap;
	}

	.weekday-label {
		width: 30px;
		padding-right: 0.4rem;
		text-align: left;
		font-size: 10px;
		font-weight: 500;
		color: rgb(var(--text-rgb) / 0.52);
	}

	.cell-wrapper {
		padding: 0;
		width: var(--cell-size);
		height: var(--cell-size);
	}

	.heat-cell {
		width: var(--cell-size);
		height: var(--cell-size);
		border-radius: 2px;
		transition:
			transform 120ms ease,
			filter 120ms ease;
	}

	.heat-cell:hover {
		transform: scale(1.06);
		filter: brightness(1.03);
	}

	.floating-tooltip {
		position: absolute;
		z-index: 4;
		pointer-events: none;
		transform: translate(-50%, calc(-100% - 8px));
		white-space: nowrap;
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		background-color: rgb(var(--surface-rgb) / 0.98);
		padding: 0.38rem 0.54rem;
		border-radius: 0.48rem;
		font-size: 11px;
		font-weight: 600;
		color: rgb(var(--text-rgb) / 0.84);
		box-shadow: 0 10px 30px -20px rgb(10 10 10 / 0.65);
	}

	.heat-cell.level-none {
		background-color: transparent;
	}

	.heat-cell.level-0 {
		background-color: #ebedf0;
	}

	.heat-cell.level-1 {
		background-color: #9be9a8;
	}

	.heat-cell.level-2 {
		background-color: #40c463;
	}

	.heat-cell.level-3 {
		background-color: #30a14e;
	}

	.heat-cell.level-4 {
		background-color: #216e39;
	}

	:root.dark .legend-swatch.level-0,
	:root.dark .heat-cell.level-0 {
		background-color: #161b22;
	}

	:root.dark .legend-swatch.level-1,
	:root.dark .heat-cell.level-1 {
		background-color: #0e4429;
	}

	:root.dark .legend-swatch.level-2,
	:root.dark .heat-cell.level-2 {
		background-color: #006d32;
	}

	:root.dark .legend-swatch.level-3,
	:root.dark .heat-cell.level-3 {
		background-color: #26a641;
	}

	:root.dark .legend-swatch.level-4,
	:root.dark .heat-cell.level-4 {
		background-color: #39d353;
	}

	:root.dark .month-label,
	:root.dark .weekday-label {
		color: rgb(var(--text-rgb) / 0.66);
	}

	.year-rail {
		flex-shrink: 0;
		align-self: flex-start;
		width: 100%;
	}

	.year-rail-list {
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	@media (min-width: 1024px) {
		.calendar-layout {
			flex-direction: row;
			align-items: flex-start;
			gap: 1.2rem;
		}

		.year-rail {
			width: 112px;
		}

		.year-rail-list {
			flex-direction: column;
			flex-wrap: nowrap;
		}
	}

	@media (max-width: 640px) {
		.contrib-heatmap {
			--cell-size: 9px;
			--cell-gap: 3px;
		}
	}
</style>
