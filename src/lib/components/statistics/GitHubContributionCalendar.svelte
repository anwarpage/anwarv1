<script lang="ts">
	import type { ContributionYear } from '$lib/server/github-stats';

	export let contributionYears: ContributionYear[] = [];
	export let defaultContributionId = '';

	type HeatmapCell = {
		date: string;
		count: number;
		level: number;
		inRange: boolean;
	};
	type HeatmapModel = {
		weeks: HeatmapCell[][];
		monthSpans: Array<{ label: string; span: number }>;
	};

	const numberFormatter = new Intl.NumberFormat('en-US');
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

	let selectedContributionId = defaultContributionId || contributionYears[0]?.id || '';
	let calendarWrapEl: HTMLDivElement | null = null;
	let floatingTooltip = { visible: false, text: '', x: 0, y: 0 };

	const toUtcDate = (dateText: string) => new Date(`${dateText}T00:00:00.000Z`);
	const isValidDate = (date: Date) => !Number.isNaN(date.getTime());
	const addUtcDays = (date: Date, days: number) => {
		const next = new Date(date);
		next.setUTCDate(next.getUTCDate() + days);
		return next;
	};
	const toIsoDate = (date: Date) => date.toISOString().slice(0, 10);
	const toOrdinalDay = (day: number) => {
		const mod100 = day % 100;
		if (mod100 >= 11 && mod100 <= 13) return `${day}th`;
		const mod10 = day % 10;
		if (mod10 === 1) return `${day}st`;
		if (mod10 === 2) return `${day}nd`;
		if (mod10 === 3) return `${day}rd`;
		return `${day}th`;
	};

	const buildHeatmapModel = (window: ContributionYear): HeatmapModel => {
		const dayByDate = new Map(window.days.map((day) => [day.date, day]));
		const fromDate = toUtcDate(window.from);
		const toDate = toUtcDate(window.to);
		if (!isValidDate(fromDate) || !isValidDate(toDate) || fromDate > toDate) {
			return {
				weeks: [],
				monthSpans: []
			};
		}

		const gridStartDate = addUtcDays(fromDate, -fromDate.getUTCDay());
		const gridEndDate = addUtcDays(toDate, 6 - toDate.getUTCDay());
		const totalDays =
			Math.floor((gridEndDate.getTime() - gridStartDate.getTime()) / (24 * 60 * 60 * 1000)) + 1;
		const weeks: HeatmapCell[][] = Array.from({ length: Math.ceil(totalDays / 7) }, () => []);

		for (let dayOffset = 0; dayOffset < totalDays; dayOffset += 1) {
			const currentDate = addUtcDays(gridStartDate, dayOffset);
			const date = toIsoDate(currentDate);
			const sourceDay = dayByDate.get(date);
			const inRange = currentDate >= fromDate && currentDate <= toDate;
			weeks[Math.floor(dayOffset / 7)].push({
				date,
				count: sourceDay?.count ?? 0,
				level: inRange ? Math.max(0, Math.min(4, sourceDay?.level ?? 0)) : -1,
				inRange
			});
		}

		const monthMarkers: Array<{ weekIndex: number; label: string }> = [];
		for (let weekIndex = 0; weekIndex < weeks.length; weekIndex += 1) {
			const cells = weeks[weekIndex];
			const markerCell =
				weekIndex === 0
					? cells.find((cell) => cell.inRange)
					: cells.find((cell) => cell.inRange && cell.date.endsWith('-01'));
			if (markerCell) {
				monthMarkers.push({
					weekIndex,
					label: monthShortLabels[toUtcDate(markerCell.date).getUTCMonth()] ?? ''
				});
			}
		}

		return {
			weeks,
			monthSpans: monthMarkers.map((marker, index) => ({
				label: marker.label,
				span: (monthMarkers[index + 1]?.weekIndex ?? weeks.length) - marker.weekIndex
			}))
		};
	};

	const formatTooltip = (cell: HeatmapCell) => {
		const date = toUtcDate(cell.date);
		const dateLabel = `${tooltipMonthFormatter.format(date).toLowerCase()} ${toOrdinalDay(date.getUTCDate())}`;
		return cell.count <= 0
			? `No Contribution on ${dateLabel}`
			: `${numberFormatter.format(cell.count)} contribution${cell.count === 1 ? '' : 's'} on ${dateLabel}`;
	};
	const showFloatingTooltip = (event: MouseEvent, cell: HeatmapCell) => {
		const wrapRect = calendarWrapEl?.getBoundingClientRect();
		if (!cell.inRange || !wrapRect) return;
		floatingTooltip = {
			visible: true,
			text: formatTooltip(cell),
			x: Math.max(12, Math.min(event.clientX - wrapRect.left + 12, wrapRect.width - 12)),
			y: Math.max(12, event.clientY - wrapRect.top - 10)
		};
	};
	const hideFloatingTooltip = () => {
		floatingTooltip = { visible: false, text: '', x: 0, y: 0 };
	};

	$: yearSelectorOptions = contributionYears.filter((item) => !item.isRollingWindow);
	$: if (
		contributionYears.length > 0 &&
		!contributionYears.some((item) => item.id === selectedContributionId)
	) {
		selectedContributionId = defaultContributionId || contributionYears[0].id;
	}
	$: selectedContribution =
		contributionYears.find((item) => item.id === selectedContributionId) ?? contributionYears[0];
	$: selectedHeatmap = selectedContribution ? buildHeatmapModel(selectedContribution) : null;
</script>

<div>
	<p class="text-[13px] text-black/58">
		{selectedContribution?.totalLabel ?? 'No contribution data available.'}
	</p>

	<div class="calendar-layout mt-5">
		{#if selectedHeatmap}
			<div class="calendar-main">
				<div
					bind:this={calendarWrapEl}
					class="contrib-calendar-wrap relative rounded-[1.05rem] border border-black/10"
				>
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
												{#if cell}
													<div
														class={`heat-cell ${cell.inRange ? `level-${cell.level}` : 'level-none'}`}
														role="presentation"
														on:mouseenter={(event) => showFloatingTooltip(event, cell)}
														on:mousemove={(event) => showFloatingTooltip(event, cell)}
														on:mouseleave={hideFloatingTooltip}
													></div>
												{/if}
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
						{#each [0, 1, 2, 3, 4] as level}
							<span class={`legend-swatch level-${level}`}></span>
						{/each}
						<span>More</span>
					</div>
				</div>
			</div>
		{:else}
			<div class="rounded-[1rem] border border-black/10 px-4 py-5 text-[13px] text-black/55">
				Contribution graph could not be loaded.
			</div>
		{/if}

		{#if yearSelectorOptions.length > 0}
			<div class="year-rail">
				<div class="year-rail-list">
					{#each yearSelectorOptions as item (item.id)}
						<button
							type="button"
							class:year-pill-active={item.id === selectedContributionId}
							class="year-pill rounded-[0.65rem] border px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.08em] uppercase"
							on:click={() => (selectedContributionId = item.id)}
						>
							{item.selectorLabel}
						</button>
					{/each}
				</div>
			</div>
		{/if}
	</div>
</div>

<style>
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
		background: rgb(var(--surface-rgb) / 0.98);
	}
	.contrib-calendar-scroll {
		overflow-x: auto;
	}
	.contrib-heatmap {
		--cell-size: 11px;
		--cell-gap: 3px;
		width: max-content;
		border-collapse: separate;
		border-spacing: var(--cell-gap);
	}
	.axis-spacer,
	.weekday-label {
		width: 30px;
	}
	.month-label {
		min-width: var(--cell-size);
		padding: 0 0 0.38rem;
		color: rgb(var(--text-rgb) / 0.56);
		font-size: 12px;
		font-weight: 500;
		text-align: center;
		white-space: nowrap;
	}
	.weekday-label {
		padding-right: 0.4rem;
		color: rgb(var(--text-rgb) / 0.52);
		font-size: 10px;
		font-weight: 500;
		text-align: left;
	}
	.cell-wrapper {
		width: var(--cell-size);
		height: var(--cell-size);
		padding: 0;
	}
	.heat-cell,
	.legend-swatch {
		border-radius: 2px;
		background-color: transparent;
	}
	.heat-cell {
		width: var(--cell-size);
		height: var(--cell-size);
		transition: transform 120ms ease;
	}
	.heat-cell:hover {
		transform: scale(1.06);
	}
	.legend-swatch {
		display: inline-flex;
		width: 11px;
		height: 11px;
		border: 1px solid rgb(var(--text-rgb) / 0.08);
		border-radius: 3px;
	}
	.level-0 {
		background-color: #ebedf0;
	}
	.level-1 {
		background-color: #9be9a8;
	}
	.level-2 {
		background-color: #40c463;
	}
	.level-3 {
		background-color: #30a14e;
	}
	.level-4 {
		background-color: #216e39;
	}
	.floating-tooltip {
		position: absolute;
		z-index: 4;
		padding: 0.38rem 0.54rem;
		transform: translate(-50%, calc(-100% - 8px));
		border: 1px solid rgb(var(--text-rgb) / 0.14);
		border-radius: 0.48rem;
		background-color: rgb(var(--surface-rgb) / 0.98);
		color: rgb(var(--text-rgb) / 0.84);
		font-size: 11px;
		font-weight: 600;
		white-space: nowrap;
		pointer-events: none;
	}
	.year-rail {
		width: 100%;
		flex-shrink: 0;
	}
	.year-rail-list {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}
	.year-pill {
		border-color: rgb(var(--text-rgb) / 0.1);
		background-color: rgb(var(--surface-rgb));
		color: rgb(var(--text-rgb) / 0.58);
	}
	.year-pill:hover,
	.year-pill-active {
		border-color: rgb(var(--accent-rgb) / 0.48);
		background-color: rgb(var(--accent-rgb) / 0.14);
		color: rgb(var(--accent-rgb));
	}
	:root.dark .level-0 {
		background-color: #161b22;
	}
	:root.dark .level-1 {
		background-color: #0e4429;
	}
	:root.dark .level-2 {
		background-color: #006d32;
	}
	:root.dark .level-3 {
		background-color: #26a641;
	}
	:root.dark .level-4 {
		background-color: #39d353;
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
		}
		.contrib-calendar-scroll {
			scrollbar-width: none;
		}
		.contrib-calendar-scroll::-webkit-scrollbar {
			display: none;
		}
		.year-rail-list {
			display: grid;
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
